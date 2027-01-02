(()=>{var G3=Object.defineProperty;var Nv=(n,e)=>{for(var t in e)G3(n,t,{get:e[t],enumerable:!0})};var cx=0,yg=1,hx=2;var yu=1,ux=2,Oc=3,Eo=0,ia=1,Hi=2,Sl=0,Bc=1,ss=2,vg=3,xg=4,ep=5;var Vs=100,fx=101,dx=102,px=103,mx=104,tp=200,gx=201,yx=202,vx=203,wg=204,_g=205,xx=206,wx=207,np=208,_x=209,bx=210,Sx=211,Mx=212,Tx=213,Ax=214,Ad=0,Rc=1,Ed=2,Cc=3,Rd=4,Cd=5,Id=6,Pd=7,bg=0,Ex=1,Rx=2,os=0,Sg=1,Mg=2,Tg=3,Ag=4,Eg=5,Rg=6,Cg=7;var Ig=300,Hs=301,Ro=302,vu=303,xu=304,vl=1e3,Qr=1001,kd=1002,Un=1003,ip=1004;var Pg=1005;var Ii=1006,Cx=1007;var ls=1008;var Ca=1009,kg=1010,Lg=1011,Vc=1012,ap=1013,Er=1014,da=1015,Rr=1016,rp=1017,sp=1018,Ml=1020,Dg=35902,zg=35899,Ng=1021,Ug=1022,Ia=1023,ts=1026,cs=1027,Fg=1028,op=1029,Co=1030,lp=1031;var cp=1033,wu=33776,_u=33777,bu=33778,Su=33779,hp=35840,up=35841,fp=35842,dp=35843,pp=36196,mp=37492,gp=37496,yp=37488,vp=37489,Mu=37490,xp=37491,wp=37808,_p=37809,bp=37810,Sp=37811,Mp=37812,Tp=37813,Ap=37814,Ep=37815,Rp=37816,Cp=37817,Ip=37818,Pp=37819,kp=37820,Lp=37821,Dp=36492,zp=36494,Np=36495,Up=36283,Fp=36284,Tu=36285,Op=36286;var tu=2300,Ld=2301,Md=2302,hg=2303,ug=2400,fg=2401,dg=2402;var Ix=3200;var Og=0,Px=1,Ja="",Aa="srgb",xl="srgb-linear",nu="linear",un="srgb";var Td=7680;var kx=519,Lx=512,Dx=513,zx=514,Bg=515,Nx=516,Ux=517,Vg=518,Hg=519,Fx=35044;var Gs="300 es",Ya=2e3,iu=2001;function W3(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var q3={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q3.Float16Array=Float16Array);function X3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function au(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ox(){let n=au("canvas");return n.style.display="block",n}var Uv={},Ic=null;function Gg(...n){let e="THREE."+n.shift();Ic?Ic("log",e,...n):console.log(e,...n)}function Bx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Tt(...n){n=Bx(n);let e="THREE."+n.shift();if(Ic)Ic("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function vt(...n){n=Bx(n);let e="THREE."+n.shift();if(Ic)Ic("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function es(...n){let e=n.join(" ");e in Uv||(Uv[e]=!0,Tt(...n))}function Vx(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Hx={[Ad]:Ad,[Ed]:Id,[Rd]:Rd,[Cc]:Cd,[Rc]:Rc,[Id]:Ed,[Pd]:Pd,[Cd]:Cc},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vm=Math.PI/180,Dd=180/Math.PI;function Au(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bi[n&255]+Bi[n>>8&255]+Bi[n>>16&255]+Bi[n>>24&255]+"-"+Bi[e&255]+Bi[e>>8&255]+"-"+Bi[e>>16&15|64]+Bi[e>>24&255]+"-"+Bi[t&63|128]+Bi[t>>8&255]+"-"+Bi[t>>16&255]+Bi[t>>24&255]+Bi[i&255]+Bi[i>>8&255]+Bi[i>>16&255]+Bi[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function Y3(n,e){return(n%e+e)%e}function Hm(n,e,t){return(1-t)*n+t*e}function Bp(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Z3(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function K3(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Kg=class Kg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*a+e.x,this.y=r*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kg.prototype.isVector2=!0;var zt=Kg,Wt=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,s,o){let l=i[a+0],c=i[a+1],h=i[a+2],f=i[a+3],u=r[s+0],p=r[s+1],d=r[s+2],x=r[s+3];if(f!==x||l!==u||c!==p||h!==d){let g=l*u+c*p+h*d+f*x;g<0&&(u=-u,p=-p,d=-d,x=-x,g=-g);let y=1-o;if(g<.9995){let b=Math.acos(g),C=Math.sin(b);y=Math.sin(y*b)/C,o=Math.sin(o*b)/C,l=l*y+u*o,c=c*y+p*o,h=h*y+d*o,f=f*y+x*o}else{l=l*y+u*o,c=c*y+p*o,h=h*y+d*o,f=f*y+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],f=r[s],u=r[s+1],p=r[s+2],d=r[s+3];return e[t]=o*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-o*p,e[t+2]=c*d+h*p+o*u-l*f,e[t+3]=h*d-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),f=o(r/2),u=l(i/2),p=l(a/2),d=l(r/2);switch(s){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(s-a)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-a)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+a*c-r*l,this._y=a*h+s*l+r*o-i*c,this._z=r*h+s*c+i*l-a*o,this._w=s*h-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jg=class Jg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*i),h=2*(o*t-r*a),f=2*(r*i-s*t);return this.x=t+l*c+s*f-o*h,this.y=i+l*h+o*c-r*f,this.z=a+l*f+r*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gm.copy(this).projectOnVector(e),this.sub(Gm)}reflect(e){return this.sub(Gm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jg.prototype.isVector3=!0;var W=Jg,Gm=new W,Fv=new Wt,$g=class $g{constructor(e,t,i,a,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c)}set(e,t,i,a,r,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],x=a[0],g=a[3],y=a[6],b=a[1],C=a[4],A=a[7],_=a[2],R=a[5],w=a[8];return r[0]=s*x+o*b+l*_,r[3]=s*g+o*C+l*R,r[6]=s*y+o*A+l*w,r[1]=c*x+h*b+f*_,r[4]=c*g+h*C+f*R,r[7]=c*y+h*A+f*w,r[2]=u*x+p*b+d*_,r[5]=u*g+p*C+d*R,r[8]=u*y+p*A+d*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*r*h+i*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*s-o*c,u=o*l-h*r,p=c*r-s*l,d=t*f+i*u+a*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return e[0]=f*x,e[1]=(a*c-h*i)*x,e[2]=(o*i-a*s)*x,e[3]=u*x,e[4]=(h*t-a*l)*x,e[5]=(a*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(s*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wm.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wm.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$g.prototype.isMatrix3=!0;var At=$g,Wm=new At,Ov=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bv=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J3(){let n={enabled:!0,workingColorSpace:xl,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===un&&(a.r=Os(a.r),a.g=Os(a.g),a.b=Os(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===un&&(a.r=Ec(a.r),a.g=Ec(a.g),a.b=Ec(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ja?nu:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xl]:{primaries:e,whitePoint:i,transfer:nu,toXYZ:Ov,fromXYZ:Bv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Aa},outputColorSpaceConfig:{drawingBufferColorSpace:Aa}},[Aa]:{primaries:e,whitePoint:i,transfer:un,toXYZ:Ov,fromXYZ:Bv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Aa}}}),n}var Vt=J3();function Os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ec(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pc,zd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pc===void 0&&(pc=au("canvas")),pc.width=e.width,pc.height=e.height;let a=pc.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=pc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=au("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Os(r[s]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Os(t[i]/255)*255):t[i]=Os(t[i]);return{data:t,width:e.width,height:e.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$3=0,Pc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$3++}),this.uuid=Au(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(qm(a[s].image)):r.push(qm(a[s]))}else r=qm(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function qm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var j3=0,Xm=new W,Pi=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qr,a=Qr,r=Ii,s=ls,o=Ia,l=Ca,c=n.DEFAULT_ANISOTROPY,h=Ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j3++}),this.uuid=Au(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xm).x}get height(){return this.source.getSize(Xm).y}get depth(){return this.source.getSize(Xm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Tt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vl:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vl:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=Ig;Pi.DEFAULT_ANISOTROPY=1;var jg=class jg{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Kt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],x=l[2],g=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,A=(p+1)/2,_=(y+1)/2,R=(h+u)/4,w=(f+x)/4,T=(d+g)/4;return C>A&&C>_?C<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(C),a=R/i,r=w/i):A>_?A<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(A),i=R/a,r=T/a):_<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(_),i=w/r,a=T/r),this.set(i,a,r,t),this}let b=Math.sqrt((g-d)*(g-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(f-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this.w=Kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this.w=Kt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jg.prototype.isVector4=!0;var dn=jg,Nd=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new Pi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Pc(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class extends Nd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ru=class extends Pi{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Un,this.minFilter=Un,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ud=class extends Pi{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Un,this.minFilter=Un,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qd=class Qd{constructor(e,t,i,a,r,s,o,l,c,h,f,u,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c,h,f,u,p,d,x,g)}set(e,t,i,a,r,s,o,l,c,h,f,u,p,d,x,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=a,y[1]=r,y[5]=s,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=f,y[14]=u,y[3]=p,y[7]=d,y[11]=x,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/mc.setFromMatrixColumn(e,0).length(),r=1/mc.setFromMatrixColumn(e,1).length(),s=1/mc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=s*h,p=s*f,d=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,x=c*f;t[0]=u+x*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*h,t[9]=-o,t[2]=p*o-d,t[6]=x+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,x=c*f;t[0]=u-x*o,t[4]=-s*f,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*h,t[9]=x-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,p=s*f,d=o*h,x=o*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,d=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=d*f+p,t[1]=f,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-x*f}else if(e.order==="XZY"){let u=s*l,p=s*c,d=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=s*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q3,e,eS)}lookAt(e,t,i){let a=this.elements;return Ma.subVectors(e,t),Ma.lengthSq()===0&&(Ma.z=1),Ma.normalize(),yo.crossVectors(i,Ma),yo.lengthSq()===0&&(Math.abs(i.z)===1?Ma.x+=1e-4:Ma.z+=1e-4,Ma.normalize(),yo.crossVectors(i,Ma)),yo.normalize(),Qf.crossVectors(Ma,yo),a[0]=yo.x,a[4]=Qf.x,a[8]=Ma.x,a[1]=yo.y,a[5]=Qf.y,a[9]=Ma.y,a[2]=yo.z,a[6]=Qf.z,a[10]=Ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],x=i[6],g=i[10],y=i[14],b=i[3],C=i[7],A=i[11],_=i[15],R=a[0],w=a[4],T=a[8],N=a[12],D=a[1],B=a[5],H=a[9],L=a[13],V=a[2],Z=a[6],j=a[10],J=a[14],le=a[3],$=a[7],he=a[11],Ce=a[15];return r[0]=s*R+o*D+l*V+c*le,r[4]=s*w+o*B+l*Z+c*$,r[8]=s*T+o*H+l*j+c*he,r[12]=s*N+o*L+l*J+c*Ce,r[1]=h*R+f*D+u*V+p*le,r[5]=h*w+f*B+u*Z+p*$,r[9]=h*T+f*H+u*j+p*he,r[13]=h*N+f*L+u*J+p*Ce,r[2]=d*R+x*D+g*V+y*le,r[6]=d*w+x*B+g*Z+y*$,r[10]=d*T+x*H+g*j+y*he,r[14]=d*N+x*L+g*J+y*Ce,r[3]=b*R+C*D+A*V+_*le,r[7]=b*w+C*B+A*Z+_*$,r[11]=b*T+C*H+A*j+_*he,r[15]=b*N+C*L+A*J+_*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],x=e[7],g=e[11],y=e[15],b=l*p-c*u,C=o*p-c*f,A=o*u-l*f,_=s*p-c*h,R=s*u-l*h,w=s*f-o*h;return t*(x*b-g*C+y*A)-i*(d*b-g*_+y*R)+a*(d*C-x*_+y*w)-r*(d*A-x*R+g*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-i*(r*h-o*l)+a*(r*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],x=e[13],g=e[14],y=e[15],b=t*o-i*s,C=t*l-a*s,A=t*c-r*s,_=i*l-a*o,R=i*c-r*o,w=a*c-r*l,T=h*x-f*d,N=h*g-u*d,D=h*y-p*d,B=f*g-u*x,H=f*y-p*x,L=u*y-p*g,V=b*L-C*H+A*B+_*D-R*N+w*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return e[0]=(o*L-l*H+c*B)*Z,e[1]=(a*H-i*L-r*B)*Z,e[2]=(x*w-g*R+y*_)*Z,e[3]=(u*R-f*w-p*_)*Z,e[4]=(l*D-s*L-c*N)*Z,e[5]=(t*L-a*D+r*N)*Z,e[6]=(g*A-d*w-y*C)*Z,e[7]=(h*w-u*A+p*C)*Z,e[8]=(s*H-o*D+c*T)*Z,e[9]=(i*D-t*H-r*T)*Z,e[10]=(d*R-x*A+y*b)*Z,e[11]=(f*A-h*R-p*b)*Z,e[12]=(o*N-s*B-l*T)*Z,e[13]=(t*B-i*N+a*T)*Z,e[14]=(x*C-d*_-g*b)*Z,e[15]=(h*_-f*C+u*b)*Z,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,s=e.x,o=e.y,l=e.z,c=r*s,h=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*s,0,c*l-a*o,h*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,s){return this.set(1,i,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,h=s+s,f=o+o,u=r*c,p=r*h,d=r*f,x=s*h,g=s*f,y=o*f,b=l*c,C=l*h,A=l*f,_=i.x,R=i.y,w=i.z;return a[0]=(1-(x+y))*_,a[1]=(p+A)*_,a[2]=(d-C)*_,a[3]=0,a[4]=(p-A)*R,a[5]=(1-(u+y))*R,a[6]=(g+b)*R,a[7]=0,a[8]=(d+C)*w,a[9]=(g-b)*w,a[10]=(1-(u+x))*w,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let s=mc.set(a[0],a[1],a[2]).length(),o=mc.set(a[4],a[5],a[6]).length(),l=mc.set(a[8],a[9],a[10]).length();r<0&&(s=-s),br.copy(this);let c=1/s,h=1/o,f=1/l;return br.elements[0]*=c,br.elements[1]*=c,br.elements[2]*=c,br.elements[4]*=h,br.elements[5]*=h,br.elements[6]*=h,br.elements[8]*=f,br.elements[9]*=f,br.elements[10]*=f,t.setFromRotationMatrix(br),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,a,r,s,o=Ya,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-a),u=(t+e)/(t-e),p=(i+a)/(i-a),d,x;if(l)d=r/(s-r),x=s*r/(s-r);else if(o===Ya)d=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===iu)d=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,r,s,o=Ya,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-a),u=-(t+e)/(t-e),p=-(i+a)/(i-a),d,x;if(l)d=1/(s-r),x=s/(s-r);else if(o===Ya)d=-2/(s-r),x=-(s+r)/(s-r);else if(o===iu)d=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qd.prototype.isMatrix4=!0;var Ct=Qd,mc=new W,br=new Ct,Q3=new W(0,0,0),eS=new W(1,1,1),yo=new W,Qf=new W,Ma=new W,Vv=new Ct,Hv=new Wt,Za=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],f=a[2],u=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hv.setFromEuler(this),this.setFromQuaternion(Hv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Za.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tS=0,Gv=new W,gc=new Wt,Ds=new Ct,ed=new W,$h=new W,nS=new W,iS=new Wt,Wv=new W(1,0,0),qv=new W(0,1,0),Xv=new W(0,0,1),Yv={type:"added"},aS={type:"removed"},yc={type:"childadded",child:null},Ym={type:"childremoved",child:null},Zm=!0,Km=!0,Ka=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=Au(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new Za,i=new Wt,a=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ct},normalMatrix:{value:new At}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Zm,this.matrixWorldAutoUpdate=Km,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gc.setFromAxisAngle(e,t),this.quaternion.multiply(gc),this}rotateOnWorldAxis(e,t){return gc.setFromAxisAngle(e,t),this.quaternion.premultiply(gc),this}rotateX(e){return this.rotateOnAxis(Wv,e)}rotateY(e){return this.rotateOnAxis(qv,e)}rotateZ(e){return this.rotateOnAxis(Xv,e)}translateOnAxis(e,t){return Gv.copy(e).applyQuaternion(this.quaternion),this.position.add(Gv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wv,e)}translateY(e){return this.translateOnAxis(qv,e)}translateZ(e){return this.translateOnAxis(Xv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ed.copy(e):ed.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),$h.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt($h,ed,this.up):Ds.lookAt(ed,$h,this.up),this.quaternion.setFromRotationMatrix(Ds),a&&(Ds.extractRotation(a.matrixWorld),gc.setFromRotationMatrix(Ds),this.quaternion.premultiply(gc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yv),yc.child=e,this.dispatchEvent(yc),yc.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(aS),Ym.child=e,this.dispatchEvent(Ym),Ym.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yv),yc.child=e,this.dispatchEvent(yc),yc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($h,e,nS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($h,iS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*a,r[13]+=i-r[1]*t-r[5]*i-r[9]*a,r[14]+=a-r[2]*t-r[6]*i-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),f=s(e.shapes),u=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=a,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Km}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Km=e}};Ka.DEFAULT_UP=new W(0,1,0);var Ht=class extends Ka{constructor(){super(),this.isGroup=!0,this.type="Group"}},rS={type:"move"},kc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),y=this._getHandJoint(c,x);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rS)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Jm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tn=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Aa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Vt.workingColorSpace){if(e=Y3(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Jm(s,r,e+1/3),this.g=Jm(s,r,e),this.b=Jm(s,r,e-1/3)}return Vt.colorSpaceToWorking(this,a),this}setStyle(e,t=Aa){function i(r){r!==void 0&&parseFloat(r)<1&&Tt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Tt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Aa){let i=Gx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}copyLinearToSRGB(e){return this.r=Ec(e.r),this.g=Ec(e.g),this.b=Ec(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Aa){return Vt.workingToColorSpace(Vi.copy(this),e),Math.round(Kt(Vi.r*255,0,255))*65536+Math.round(Kt(Vi.g*255,0,255))*256+Math.round(Kt(Vi.b*255,0,255))}getHexString(e=Aa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Vi.copy(this),t);let i=Vi.r,a=Vi.g,r=Vi.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let f=s-o;switch(c=h<=.5?f/(s+o):f/(2-s-o),s){case i:l=(a-r)/f+(a<r?6:0);break;case a:l=(r-i)/f+2;break;case r:l=(i-a)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Vi.copy(this),t),e.r=Vi.r,e.g=Vi.g,e.b=Vi.b,e}getStyle(e=Aa){Vt.workingToColorSpace(Vi.copy(this),e);let t=Vi.r,i=Vi.g,a=Vi.b;return e!==Aa?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(dl),Sr.s===0&&(Sr.h=dl.h),dl.s===0&&(dl.h=Sr.h);let i=Hm(Sr.h,dl.h,t),a=Hm(Sr.s,dl.s,t),r=Hm(Sr.l,dl.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vi=new tn;tn.NAMES=Gx;var su=class extends Ka{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Za,this.environmentIntensity=1,this.environmentRotation=new Za,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mr=new W,zs=new W,$m=new W,Ns=new W,vc=new W,xc=new W,Zv=new W,jm=new W,Qm=new W,eg=new W,tg=new dn,ng=new dn,ig=new dn,ou=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Mr.subVectors(e,t),a.cross(Mr);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){Mr.subVectors(a,t),zs.subVectors(i,t),$m.subVectors(e,t);let s=Mr.dot(Mr),o=Mr.dot(zs),l=Mr.dot($m),c=zs.dot(zs),h=zs.dot($m),f=s*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,d=(s*h-o*l)*u;return r.set(1-p-d,d,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Ns)===null?!1:Ns.x>=0&&Ns.y>=0&&Ns.x+Ns.y<=1}static getInterpolation(e,t,i,a,r,s,o,l){return this.getBarycoord(e,t,i,a,Ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ns.x),l.addScaledVector(s,Ns.y),l.addScaledVector(o,Ns.z),l)}static getInterpolatedAttribute(e,t,i,a,r,s){return tg.setScalar(0),ng.setScalar(0),ig.setScalar(0),tg.fromBufferAttribute(e,t),ng.fromBufferAttribute(e,i),ig.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(tg,r.x),s.addScaledVector(ng,r.y),s.addScaledVector(ig,r.z),s}static isFrontFacing(e,t,i,a){return Mr.subVectors(i,t),zs.subVectors(e,t),Mr.cross(zs).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mr.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),Mr.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,s,o;vc.subVectors(a,i),xc.subVectors(r,i),jm.subVectors(e,i);let l=vc.dot(jm),c=xc.dot(jm);if(l<=0&&c<=0)return t.copy(i);Qm.subVectors(e,a);let h=vc.dot(Qm),f=xc.dot(Qm);if(h>=0&&f<=h)return t.copy(a);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(i).addScaledVector(vc,s);eg.subVectors(e,r);let p=vc.dot(eg),d=xc.dot(eg);if(d>=0&&p<=d)return t.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(xc,o);let g=h*d-p*f;if(g<=0&&f-h>=0&&p-d>=0)return Zv.subVectors(r,a),o=(f-h)/(f-h+(p-d)),t.copy(a).addScaledVector(Zv,o);let y=1/(g+x+u);return s=x*y,o=u*y,t.copy(i).addScaledVector(vc,s).addScaledVector(xc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_o=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Tr):Tr.fromBufferAttribute(r,s),Tr.applyMatrix4(e.matrixWorld),this.expandByPoint(Tr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),td.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),td.copy(i.boundingBox)),td.applyMatrix4(e.matrixWorld),this.union(td)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Tr),Tr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jh),nd.subVectors(this.max,jh),wc.subVectors(e.a,jh),_c.subVectors(e.b,jh),bc.subVectors(e.c,jh),!ag(sS,wc,_c,bc,nd)))return!1;vo.subVectors(_c,wc),xo.subVectors(bc,_c),pl.subVectors(wc,bc);let t=[0,-vo.z,vo.y,0,-xo.z,xo.y,0,-pl.z,pl.y,vo.z,0,-vo.x,xo.z,0,-xo.x,pl.z,0,-pl.x,-vo.y,vo.x,0,-xo.y,xo.x,0,-pl.y,pl.x,0];return ag(t,wc,_c,bc,nd)?(id.crossVectors(vo,xo),t=[id.x,id.y,id.z],ag(t,wc,_c,bc,nd)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Us=[new W,new W,new W,new W,new W,new W,new W,new W],Tr=new W,td=new _o,wc=new W,_c=new W,bc=new W,vo=new W,xo=new W,pl=new W,jh=new W,nd=new W,id=new W,ml=new W,sS=[1,0,0,0,1,0,0,0,1];function ag(n,e,t,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){ml.fromArray(n,r);let o=a.x*Math.abs(ml.x)+a.y*Math.abs(ml.y)+a.z*Math.abs(ml.z),l=e.dot(ml),c=t.dot(ml),h=i.dot(ml);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var oi=new W,ad=new zt,oS=0,Gt=class extends ns{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fx,this.updateRanges=[],this.gpuType=da,this.version=0,this._normalizationScale=e!==void 0?Wg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ad.fromBufferAttribute(this,t),ad.applyMatrix3(e),this.setXY(t,ad.x,ad.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix3(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Z3(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):K3(e,this.array)}};var Lc=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Dc=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yi=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},lS=new _o,Qh=new W,rg=new W,zc=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lS.setFromPoints(e).getCenter(i);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qh.subVectors(e,this.center);let t=Qh.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Qh,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qh.copy(e.center).add(rg)),this.expandByPoint(Qh.copy(e.center).sub(rg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cS=0,Xa=new Ct,sg=new Ka,Sc=new W,Ta=new _o,eu=new _o,$r=new W,rd=new W,sd=new W,jn=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=Au(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W3(e)?Dc:Lc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new At().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xa.makeRotationFromQuaternion(e),this.applyMatrix4(Xa),this}rotateX(e){return Xa.makeRotationX(e),this.applyMatrix4(Xa),this}rotateY(e){return Xa.makeRotationY(e),this.applyMatrix4(Xa),this}rotateZ(e){return Xa.makeRotationZ(e),this.applyMatrix4(Xa),this}translate(e,t,i){return Xa.makeTranslation(e,t,i),this.applyMatrix4(Xa),this}scale(e,t,i){return Xa.makeScale(e,t,i),this.applyMatrix4(Xa),this}lookAt(e){return sg.lookAt(e),sg.updateMatrix(),this.applyMatrix4(sg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sc).negate(),this.translate(Sc.x,Sc.y,Sc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new yi(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];Ta.setFromBufferAttribute(r),this.morphTargetsRelative?(rd.addVectors(this.boundingBox.min,Ta.min),sd.addVectors(this.boundingBox.max,Ta.max),this.boundingBox.expandByPoint(rd),this.boundingBox.expandByPoint(sd)):(this.boundingBox.expandByPoint(Ta.min),this.boundingBox.expandByPoint(Ta.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Ta.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];eu.setFromBufferAttribute(o),this.morphTargetsRelative?(rd.addVectors(Ta.min,eu.min),sd.addVectors(Ta.max,eu.max),Ta.expandByPoint(rd),Ta.expandByPoint(sd)):(Ta.expandByPoint(eu.min),Ta.expandByPoint(eu.max))}Ta.getCenter(i);let a=0;for(let r=0,s=e.count;r<s;r++)$r.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared($r));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$r.fromBufferAttribute(o,c),l&&(Sc.fromBufferAttribute(e,c),$r.add(Sc)),a=Math.max(a,i.distanceToSquared($r))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new W,l[N]=new W;let h=new W,f=new W,u=new W,p=new zt,d=new zt,x=new zt,g=new W,y=new W;function b(N,D,B){c[N]=c[D]=c[B]=1,h.fromBufferAttribute(i,N),f.fromBufferAttribute(i,D),u.fromBufferAttribute(i,B),p.fromBufferAttribute(r,N),d.fromBufferAttribute(r,D),x.fromBufferAttribute(r,B),f.sub(h),u.sub(h),d.sub(p),x.sub(p);let H=1/(d.x*x.y-x.x*d.y);isFinite(H)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(H),y.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(H),o[N].add(g),o[D].add(g),o[B].add(g),l[N].add(y),l[D].add(y),l[B].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,D=C.length;N<D;++N){let B=C[N],H=B.start,L=B.count;for(let V=H,Z=Math.min(e.count,H+L);V<Z;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let A=new W,_=new W,R=new W,w=new W;function T(N){R.fromBufferAttribute(a,N),w.copy(R);let D=o[N];A.copy(D),A.sub(R.multiplyScalar(R.dot(D))).normalize(),A.lengthSq()===0&&(Math.abs(w.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(w,A).normalize()),_.crossVectors(w,D);let H=_.dot(l[N])<0?-1:1;s.setXYZW(N,A.x,A.y,A.z,H)}for(let N=0,D=i.count;N<D;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let a=new W,r=new W,s=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);a.fromBufferAttribute(t,d),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),h.subVectors(s,r),f.subVectors(a,r),h.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)a.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,r),f.subVectors(a,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$r.fromBufferAttribute(e,t),$r.normalize(),e.setXYZ(t,$r.x,$r.y,$r.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let y=0;y<h;y++)u[d++]=c[p++]}return new Gt(u,h,f)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var og=new W,hS=new W,uS=new At,Ar=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=og.subVectors(i,t).cross(hS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(og),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||uS.getNormalMatrix(e),a=this.coplanarPoint(og).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fS=0,wl=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fS++}),this.uuid=Au(),this.name="",this.type="Material",this.blending=Bc,this.side=Eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wg,this.blendDst=_g,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tn(0,0,0),this.blendAlpha=0,this.depthFunc=Cc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Td,this.stencilZFail=Td,this.stencilZPass=Td,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Tt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ar().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fs=new W,lg=new W,od=new W,ld=new W,lu=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fs.copy(this.origin).addScaledVector(this.direction,t),Fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){lg.copy(e).add(t).multiplyScalar(.5),od.copy(t).sub(e).normalize(),ld.copy(this.origin).sub(lg);let r=e.distanceTo(t)*.5,s=-this.direction.dot(od),o=ld.dot(this.direction),l=-ld.dot(od),c=ld.lengthSq(),h=Math.abs(1-s*s),f,u,p,d;if(h>0)if(f=s*l-o,u=s*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,p=f*(f+s*u+2*o)+u*(s*f+u+2*l)+c}else u=r,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-s*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(s*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=s>0?-r:r,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(lg).addScaledVector(od,u),p}intersectSphere(e,t){if(e.radius<0)return null;Fs.subVectors(e.center,this.origin);let i=Fs.dot(this.direction),a=Fs.dot(Fs)-i*i,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,s,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Fs)!==null}intersectTriangle(e,t,i,a,r){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-s.x,u=e.y-s.y,p=e.z-s.z,d=t.x-s.x,x=t.y-s.y,g=t.z-s.z,y=i.x-s.x,b=i.y-s.y,C=i.z-s.z,A=Math.abs(l),_=Math.abs(c),R=Math.abs(h),w,T,N,D,B,H,L,V,Z,j,J,le;if(A>=_&&A>=R?(N=l,H=f,Z=d,le=y,l>=0?(w=c,T=h,D=u,B=p,L=x,V=g,j=b,J=C):(w=h,T=c,D=p,B=u,L=g,V=x,j=C,J=b)):_>=R?(N=c,H=u,Z=x,le=b,c>=0?(w=h,T=l,D=p,B=f,L=g,V=d,j=C,J=y):(w=l,T=h,D=f,B=p,L=d,V=g,j=y,J=C)):(N=h,H=p,Z=g,le=C,h>=0?(w=l,T=c,D=f,B=u,L=d,V=x,j=y,J=b):(w=c,T=l,D=u,B=f,L=x,V=d,j=b,J=y)),N===0)return null;let $=w/N,he=T/N,Ce=1/N,Be=D-$*H,St=B-he*H,ce=L-$*Z,Ie=V-he*Z,$e=j-$*le,qe=J-he*le,Ae=$e*Ie-qe*ce,yt=Be*qe-St*$e,Hn=ce*St-Ie*Be;if(a){if(Ae<0||yt<0||Hn<0)return null}else if((Ae<0||yt<0||Hn<0)&&(Ae>0||yt>0||Hn>0))return null;let pt=Ae+yt+Hn;if(pt===0)return null;let rn=Ce*(Ae*H+yt*Z+Hn*le);return(pt>0?rn<0:rn>0)?null:this.at(rn/pt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_l=class extends wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Za,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kv=new Ct,gl=new lu,cd=new zc,Jv=new W,hd=new W,ud=new W,fd=new W,$v=new W,jv=new W,Qv=new W,dd=new zt,pd=new zt,md=new zt,cg=new dn,gd=new dn,ex=new W,yd=new W,Ve=class extends Ka{constructor(e=new jn,t=new _l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let a=this.geometry,r=a.attributes[e],s=a.morphAttributes[e],o=a.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(s&&l){gd.setScalar(0);for(let c=0,h=s.length;c<h;c++){let f=l[c];f!==0&&(cg.fromBufferAttribute(s[c],t),o?gd.addScaledVector(cg,f):gd.addScaledVector(cg.sub(i),f))}i.add(gd)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cd.copy(i.boundingSphere),cd.applyMatrix4(r),gl.copy(e.ray).recast(e.near),!(cd.containsPoint(gl.origin)===!1&&(gl.intersectSphere(cd,Jv)===null||gl.origin.distanceToSquared(Jv)>(e.far-e.near)**2))&&(Kv.copy(r).invert(),gl.copy(e.ray).applyMatrix4(Kv),!(i.boundingBox!==null&&gl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}_computeIntersections(e,t,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,x=u.length;d<x;d++){let g=u[d],y=s[g.materialIndex],b=Math.max(g.start,p.start),C=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let A=b,_=C;A<_;A+=3){let R=o.getX(A),w=o.getX(A+1),T=o.getX(A+2);a=vd(this,y,e,i,c,h,f,R,w,T),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,y=x;g<y;g+=3){let b=o.getX(g),C=o.getX(g+1),A=o.getX(g+2);a=vd(this,s,e,i,c,h,f,b,C,A),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let d=0,x=u.length;d<x;d++){let g=u[d],y=s[g.materialIndex],b=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let A=b,_=C;A<_;A+=3){let R=A,w=A+1,T=A+2;a=vd(this,y,e,i,c,h,f,R,w,T),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,y=x;g<y;g+=3){let b=g,C=g+1,A=g+2;a=vd(this,s,e,i,c,h,f,b,C,A),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function dS(n,e,t,i,a,r,s,o){let l;if(e.side===ia?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,e.side===Eo,o),l===null)return null;yd.copy(o),yd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yd);return c<t.near||c>t.far?null:{distance:c,point:yd.clone(),object:n}}function vd(n,e,t,i,a,r,s,o,l,c){n.getVertexAttribute("position",o,hd),n.getVertexAttribute("position",l,ud),n.getVertexAttribute("position",c,fd);let h=dS(n,e,t,i,hd,ud,fd,ex);if(h){let f=new W;ou.getBarycoord(ex,hd,ud,fd,f),a&&(n.getVertexAttribute("uv",o,dd),n.getVertexAttribute("uv",l,pd),n.getVertexAttribute("uv",c,md),h.uv=new zt().addScaledVector(dd,f.x).addScaledVector(pd,f.y).addScaledVector(md,f.z)),r&&(n.getVertexAttribute("uv1",o,dd),n.getVertexAttribute("uv1",l,pd),n.getVertexAttribute("uv1",c,md),h.uv1=new zt().addScaledVector(dd,f.x).addScaledVector(pd,f.y).addScaledVector(md,f.z)),s&&(n.getVertexAttribute("normal",o,$v),n.getVertexAttribute("normal",l,jv),n.getVertexAttribute("normal",c,Qv),h.normal=new W().addScaledVector($v,f.x).addScaledVector(jv,f.y).addScaledVector(Qv,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};ou.getNormal(hd,ud,fd,u.normal),h.face=u,h.barycoord=f}return h}var Nc=class extends Pi{constructor(e=null,t=1,i=1,a,r,s,o,l,c=Un,h=Un,f,u){super(null,s,o,l,c,h,a,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yl=new zc,pS=new zt(.5,.5),xd=new W,bl=class{constructor(e=new Ar,t=new Ar,i=new Ar,a=new Ar,r=new Ar,s=new Ar){this.planes=[e,t,i,a,r,s]}set(e,t,i,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ya,i=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],x=r[9],g=r[10],y=r[11],b=r[12],C=r[13],A=r[14],_=r[15];if(a[0].setComponents(c-s,p-h,y-d,_-b).normalize(),a[1].setComponents(c+s,p+h,y+d,_+b).normalize(),a[2].setComponents(c+o,p+f,y+x,_+C).normalize(),a[3].setComponents(c-o,p-f,y-x,_-C).normalize(),i)a[4].setComponents(l,u,g,A).normalize(),a[5].setComponents(c-l,p-u,y-g,_-A).normalize();else if(a[4].setComponents(c-l,p-u,y-g,_-A).normalize(),t===Ya)a[5].setComponents(c+l,p+u,y+g,_+A).normalize();else if(t===iu)a[5].setComponents(l,u,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yl)}intersectsSprite(e){yl.center.set(0,0,0);let t=pS.distanceTo(e.center);return yl.radius=.7071067811865476+t,yl.applyMatrix4(e.matrixWorld),this.intersectsSphere(yl)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(xd.x=a.normal.x>0?e.max.x:e.min.x,xd.y=a.normal.y>0?e.max.y:e.min.y,xd.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(xd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tx=new Ct,Fd=class n{constructor(){this.coordinateSystem=Ya,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let r=t[a];tx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[a]===void 0&&(i[a]=new bl),i[a].setFromProjectionMatrix(tx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new bl),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var cu=class extends Pi{constructor(e=[],t=Hs,i,a,r,s,o,l,c,h){super(e,t,i,a,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bo=class extends Pi{constructor(e,t,i,a,r,s,o,l,c){super(e,t,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends Pi{constructor(e,t,i=Er,a,r,s,o=Un,l=Un,c,h=ts,f=1){if(h!==ts&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,a,r,s,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hu=class extends Bs{constructor(e,t=Er,i=Hs,a,r,s=Un,o=Un,l,c=ts){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,a,r,s,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uu=class extends Pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},So=class n extends jn{constructor(e=1,t=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,t,e,s,r,0),d("z","y","x",1,-1,i,t,-e,s,r,1),d("x","z","y",1,1,e,i,t,a,s,2),d("x","z","y",1,-1,e,i,-t,a,s,3),d("x","y","z",1,-1,e,t,i,a,r,4),d("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new yi(c,3)),this.setAttribute("normal",new yi(h,3)),this.setAttribute("uv",new yi(f,2));function d(x,g,y,b,C,A,_,R,w,T,N){let D=A/w,B=_/T,H=A/2,L=_/2,V=R/2,Z=w+1,j=T+1,J=0,le=0,$=new W;for(let he=0;he<j;he++){let Ce=he*B-L;for(let Be=0;Be<Z;Be++){let St=Be*D-H;$[x]=St*b,$[g]=Ce*C,$[y]=V,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[y]=R>0?1:-1,h.push($.x,$.y,$.z),f.push(Be/w),f.push(1-he/T),J+=1}}for(let he=0;he<T;he++)for(let Ce=0;Ce<w;Ce++){let Be=u+Ce+Z*he,St=u+Ce+Z*(he+1),ce=u+(Ce+1)+Z*(he+1),Ie=u+(Ce+1)+Z*he;l.push(Be,St,Ie),l.push(St,ce,Ie),le+=6}o.addGroup(p,le,N),p+=le,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Uc=class n extends jn{constructor(e=1,t=1,i=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,x=[],g=i/2,y=0;b(),s===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new yi(f,3)),this.setAttribute("normal",new yi(u,3)),this.setAttribute("uv",new yi(p,2));function b(){let A=new W,_=new W,R=0,w=(t-e)/i;for(let T=0;T<=r;T++){let N=[],D=T/r,B=D*(t-e)+e;for(let H=0;H<=a;H++){let L=H/a,V=L*l+o,Z=Math.sin(V),j=Math.cos(V);_.x=B*Z,_.y=-D*i+g,_.z=B*j,f.push(_.x,_.y,_.z),A.set(Z,w,j).normalize(),u.push(A.x,A.y,A.z),p.push(L,1-D),N.push(d++)}x.push(N)}for(let T=0;T<a;T++)for(let N=0;N<r;N++){let D=x[N][T],B=x[N+1][T],H=x[N+1][T+1],L=x[N][T+1];(e>0||N!==0)&&(h.push(D,B,L),R+=3),(t>0||N!==r-1)&&(h.push(B,H,L),R+=3)}c.addGroup(y,R,0),y+=R}function C(A){let _=d,R=new zt,w=new W,T=0,N=A===!0?e:t,D=A===!0?1:-1;for(let H=1;H<=a;H++)f.push(0,g*D,0),u.push(0,D,0),p.push(.5,.5),d++;let B=d;for(let H=0;H<=a;H++){let V=H/a*l+o,Z=Math.cos(V),j=Math.sin(V);w.x=N*j,w.y=g*D,w.z=N*Z,f.push(w.x,w.y,w.z),u.push(0,D,0),R.x=Z*.5+.5,R.y=j*.5*D+.5,p.push(R.x,R.y),d++}for(let H=0;H<a;H++){let L=_+H,V=B+H;A===!0?h.push(V,V+1,L):h.push(V+1,V,L),T+=3}c.addGroup(y,T,A===!0?1:2),y+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fu=class n extends jn{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,f=e/o,u=t/l,p=[],d=[],x=[],g=[];for(let y=0;y<h;y++){let b=y*u-s;for(let C=0;C<c;C++){let A=C*f-r;d.push(A,-b,0),x.push(0,0,1),g.push(C/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let b=0;b<o;b++){let C=b+c*y,A=b+c*(y+1),_=b+1+c*(y+1),R=b+1+c*y;p.push(C,A,R),p.push(A,_,R)}this.setIndex(p),this.setAttribute("position",new yi(d,3)),this.setAttribute("normal",new yi(x,3)),this.setAttribute("uv",new yi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var du=class n extends jn{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],f=new W,u=new W,p=[],d=[],x=[],g=[];for(let y=0;y<=i;y++){let b=[],C=y/i,A=s+C*o,_=e*Math.cos(A),R=Math.sqrt(e*e-_*_),w=0;y===0&&s===0?w=.5/t:y===i&&l===Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){let N=T/t,D=a+N*r;f.x=-R*Math.cos(D),f.y=_,f.z=R*Math.sin(D),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(N+w,1-C),b.push(c++)}h.push(b)}for(let y=0;y<i;y++)for(let b=0;b<t;b++){let C=h[y][b+1],A=h[y][b],_=h[y+1][b],R=h[y+1][b+1];(y!==0||s>0)&&p.push(C,A,R),(y!==i-1||l<Math.PI)&&p.push(A,_,R)}this.setIndex(p),this.setAttribute("position",new yi(d,3)),this.setAttribute("normal",new yi(x,3)),this.setAttribute("uv",new yi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Tl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(nx(a))a.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(nx(a[0])){let r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][i]=r}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Gi(n){let e={};for(let t=0;t<n.length;t++){let i=Tl(n[t]);for(let a in i)e[a]=i[a]}return e}function nx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var Wx={clone:Tl,merge:Gi},gS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,as=class extends wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gS,this.fragmentShader=yS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tl(e.uniforms),this.uniformsGroups=mS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new tn().setHex(a.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new W().fromArray(a.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(a.value);break;case"m3":this.uniforms[i].value=new At().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rs=class extends as{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Od=class extends wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bd=class extends wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Mo=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=t[++i],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=i[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vd=class extends Mo{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ug,endingEnd:ug}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case fg:r=e,o=2*t-i;break;case dg:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fg:s=e,l=2*i-t;break;case dg:s=1,l=i+a[1]-a[0];break;default:s=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-t)/(a-t),x=d*d,g=x*d,y=-u*g+2*u*x-u*d,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*d+1,C=(-1-p)*g+(1.5+p)*x+.5*d,A=p*g-p*x;for(let _=0;_!==o;++_)r[_]=y*s[h+_]+b*s[c+_]+C*s[l+_]+A*s[f+_];return r}},Hd=class extends Mo{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(a-t),f=1-h;for(let u=0;u!==o;++u)r[u]=s[c+u]*f+s[l+u]*h;return r}},Gd=class extends Mo{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Wd=class extends Mo{interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-t)/(a-t),x=1-d;for(let g=0;g!==o;++g)r[g]=s[c+g]*x+s[l+g]*d;return r}let u=o*2,p=e-1;for(let d=0;d!==o;++d){let x=s[c+d],g=s[l+d],y=p*u+d*2,b=f[y],C=f[y+1],A=e*u+d*2,_=h[A],R=h[A+1],w=xS(i,t,b,_,a);r[d]=qx(w,x,C,R,g)}return r}};function qx(n,e,t,i,a){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*a}function vS(n,e,t,i,a){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(a-i)}function xS(n,e,t,i,a){let r=(n-e)/(a-e);for(let s=0;s<8;s++){let o=qx(r,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let l=vS(r,e,t,i,a);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ra=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mc(t,this.TimeBufferType),this.values=Mc(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Mc(e.times,Array),values:Mc(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),wd(e.settings)&&(i.settings={inTangents:Mc(e.settings.inTangents,Array),outTangents:Mc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tu:t=this.InterpolantFactoryMethodDiscrete;break;case Ld:t=this.InterpolantFactoryMethodLinear;break;case Md:t=this.InterpolantFactoryMethodSmooth;break;case hg:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tu;case this.InterpolantFactoryMethodLinear:return Ld;case this.InterpolantFactoryMethodSmooth:return Md;case this.InterpolantFactoryMethodBezier:return hg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;wd(this.settings)&&(ix(this.settings.inTangents,e),ix(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;wd(this.settings)&&(ax(this.settings.inTangents,e),ax(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<e;)++r;for(;s!==-1&&i[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){vt("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&X3(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){vt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Md,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(a)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let x=t[f+d];if(x!==t[u+d]||x!==t[p+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,u=s*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,wd(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function ix(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ra.prototype.ValueTypeName="";Ra.prototype.TimeBufferType=Float32Array;Ra.prototype.ValueBufferType=Float32Array;Ra.prototype.DefaultInterpolation=Ld;var To=class extends Ra{constructor(e,t,i){super(e,t,i)}};To.prototype.ValueTypeName="bool";To.prototype.ValueBufferType=Array;To.prototype.DefaultInterpolation=tu;To.prototype.InterpolantFactoryMethodLinear=void 0;To.prototype.InterpolantFactoryMethodSmooth=void 0;var qd=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}};qd.prototype.ValueTypeName="color";var Xd=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}};Xd.prototype.ValueTypeName="number";var Yd=class extends Mo{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,s,c-o,s,c,l);return r}},pu=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Yd(this.times,this.values,this.getValueSize(),e)}};pu.prototype.ValueTypeName="quaternion";pu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Ra{constructor(e,t,i){super(e,t,i)}};Ao.prototype.ValueTypeName="string";Ao.prototype.ValueBufferType=Array;Ao.prototype.DefaultInterpolation=tu;Ao.prototype.InterpolantFactoryMethodLinear=void 0;Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Zd=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}};Zd.prototype.ValueTypeName="vector";var Kd=class{constructor(e,t,i){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&a.onStart!==void 0&&a.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,a.onProgress!==void 0&&a.onProgress(h,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xx=new Kd,Jd=class{constructor(e){this.manager=e!==void 0?e:Xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jd.DEFAULT_MATERIAL_NAME="__DEFAULT";var _d=new W,bd=new Wt,jr=new W,mu=class extends Ka{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Ya,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_d,bd,jr),jr.x===1&&jr.y===1&&jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_d,bd,jr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(_d,bd,jr),jr.x===1&&jr.y===1&&jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_d,bd,jr.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},wo=new W,rx=new zt,sx=new zt,na=class extends mu{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dd*2*Math.atan(Math.tan(Vm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wo.x,wo.y).multiplyScalar(-e/wo.z),wo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wo.x,wo.y).multiplyScalar(-e/wo.z)}getViewSize(e,t){return this.getViewBounds(e,rx,sx),t.subVectors(sx,rx)}setViewOffset(e,t,i,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vm*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $d=class extends mu{constructor(e=-1,t=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,s=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Tc=-90,Ac=1,Fc=class extends Ka{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new na(Tc,Ac,e,t);a.layers=this.layers,this.add(a);let r=new na(Tc,Ac,e,t);r.layers=this.layers,this.add(r);let s=new na(Tc,Ac,e,t);s.layers=this.layers,this.add(s);let o=new na(Tc,Ac,e,t);o.layers=this.layers,this.add(o);let l=new na(Tc,Ac,e,t);l.layers=this.layers,this.add(l);let c=new na(Tc,Ac,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===Ya)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===iu)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},jd=class extends na{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xg="\\[\\]\\.:\\/",wS=new RegExp("["+Xg+"]","g"),Yg="[^"+Xg+"]",_S="[^"+Xg.replace("\\.","")+"]",bS=/((?:WC+[\/:])*)/.source.replace("WC",Yg),SS=/(WCOD+)?/.source.replace("WCOD",_S),MS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yg),TS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yg),AS=new RegExp("^"+bS+SS+MS+TS+"$"),ES=["material","materials","bones","map"],Sd=["__proto__","constructor","prototype"],pg=class{constructor(e,t,i){let a=i||Cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Cn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wS,"")}static parseTrackName(e){let t=AS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);ES.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sd.includes(i)||Sd.includes(t.objectIndex)||Sd.includes(a)||Sd.includes(r)){vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=pg;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nI=new Float32Array(1);var ox=new Ct,gu=class{constructor(e,t,i=0,a=1/0){this.ray=new lu(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):vt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ox.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ox),this}intersectObject(e,t=!0,i=[]){return mg(e,this,i,t),i.sort(lx),i}intersectObjects(e,t=!0,i=[]){for(let a=0,r=e.length;a<r;a++)mg(e[a],this,i,t);return i.sort(lx),i}};function lx(n,e){return n.distance-e.distance}function mg(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)mg(r[s],e,t,!0)}}var Qg=class Qg{constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};Qg.prototype.isMatrix2=!0;var gg=Qg;function Zg(n,e,t,i){let a=RS(i);switch(t){case Ng:return n*e;case Fg:return n*e/a.components*a.byteLength;case op:return n*e/a.components*a.byteLength;case Co:return n*e*2/a.components*a.byteLength;case lp:return n*e*2/a.components*a.byteLength;case Ug:return n*e*3/a.components*a.byteLength;case Ia:return n*e*4/a.components*a.byteLength;case cp:return n*e*4/a.components*a.byteLength;case wu:case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bu:case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case up:case dp:return Math.max(n,16)*Math.max(e,8)/4;case hp:case fp:return Math.max(n,8)*Math.max(e,8)/2;case pp:case mp:case yp:case vp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gp:case Mu:case xp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ip:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case kp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dp:case zp:case Np:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Up:case Fp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tu:case Op:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function RS(n){switch(n){case Ca:case kg:return{byteLength:1,components:1};case Vc:case Lg:case Rr:return{byteLength:2,components:1};case rp:case sp:return{byteLength:2,components:4};case Er:case ap:case da:return{byteLength:4,components:1};case Dg:case zg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function p2(){let n=null,e=!1,t=null,i=null;function a(r,s){i=n.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function US(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(a);let p=0;for(let d=1;d<u.length;d++){let x=u[p],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:s,update:o}}var FS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OS=`#ifdef USE_ALPHAHASH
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
#endif`,BS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WS=`#ifdef USE_AOMAP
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
#endif`,qS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XS=`#ifdef USE_BATCHING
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
#endif`,YS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$S=`#ifdef USE_IRIDESCENCE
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
#endif`,jS=`#ifdef USE_BUMPMAP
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
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oM=`#define PI 3.141592653589793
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
} // validated`,lM=`vec3 transformedNormal = objectNormal;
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
#endif`,cM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dM="gl_FragColor = linearToOutputTexel( gl_FragColor );",pM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mM=`#ifdef USE_ENVMAP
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
#endif`,gM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yM=`#ifdef USE_ENVMAP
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
#endif`,vM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_M=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MM=`#ifdef USE_GRADIENTMAP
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
}`,TM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,EM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,CM=`#ifdef USE_ANISOTROPY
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
#endif`,IM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,DM=`PhysicalMaterial material;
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
#endif`,zM=`uniform sampler2D dfgLUT;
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
}`,NM=`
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
#endif`,UM=`#if defined( RE_IndirectDiffuse )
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
#endif`,FM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,BM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,YM=`#if defined( USE_POINTS_UV )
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
#endif`,ZM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$M=`#if defined( USE_MORPHCOLORS )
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
#endif`,jM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QM=`#ifdef USE_MORPHTARGETS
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
#endif`,e5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s5=`#ifdef USE_NORMALMAP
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
#endif`,o5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b5=`float getShadowMask() {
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
}`,S5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M5=`#ifdef USE_SKINNING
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
#endif`,T5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A5=`#ifdef USE_SKINNING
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
#endif`,E5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P5=`#ifdef USE_TRANSMISSION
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
#endif`,k5=`#ifdef USE_TRANSMISSION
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
#endif`,L5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F5=`uniform sampler2D t2D;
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
}`,O5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B5=`uniform float backgroundBlurriness;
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
}`,V5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G5=`#include <common>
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
}`,W5=`#if DEPTH_PACKING == 3200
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
}`,q5=`#define DISTANCE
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
}`,X5=`#define DISTANCE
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
}`,Y5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K5=`uniform float scale;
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
}`,J5=`uniform vec3 diffuse;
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
}`,$5=`#include <common>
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
}`,j5=`uniform vec3 diffuse;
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
}`,Q5=`#define LAMBERT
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
}`,eT=`#define LAMBERT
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
}`,tT=`#define MATCAP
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
}`,nT=`#define MATCAP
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
}`,iT=`#define NORMAL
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
}`,aT=`#define NORMAL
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
}`,rT=`#define PHONG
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
}`,sT=`#define PHONG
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
}`,oT=`#define STANDARD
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
}`,lT=`#define STANDARD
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
}`,cT=`#define TOON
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
}`,hT=`#define TOON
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
}`,uT=`uniform float size;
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
}`,fT=`uniform vec3 diffuse;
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
}`,dT=`#include <common>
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
}`,pT=`uniform vec3 color;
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
}`,mT=`uniform float rotation;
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
}`,gT=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:FS,alphahash_pars_fragment:OS,alphamap_fragment:BS,alphamap_pars_fragment:VS,alphatest_fragment:HS,alphatest_pars_fragment:GS,aomap_fragment:WS,aomap_pars_fragment:qS,batching_pars_vertex:XS,batching_vertex:YS,begin_vertex:ZS,beginnormal_vertex:KS,bsdfs:JS,iridescence_fragment:$S,bumpmap_pars_fragment:jS,clipping_planes_fragment:QS,clipping_planes_pars_fragment:eM,clipping_planes_pars_vertex:tM,clipping_planes_vertex:nM,color_fragment:iM,color_pars_fragment:aM,color_pars_vertex:rM,color_vertex:sM,common:oM,defaultnormal_vertex:lM,displacementmap_pars_vertex:cM,displacementmap_vertex:hM,emissivemap_fragment:uM,emissivemap_pars_fragment:fM,colorspace_fragment:dM,colorspace_pars_fragment:pM,envmap_fragment:mM,envmap_common_pars_fragment:gM,envmap_pars_fragment:yM,envmap_pars_vertex:vM,envmap_physical_pars_fragment:CM,envmap_vertex:xM,fog_vertex:wM,fog_pars_vertex:_M,fog_fragment:bM,fog_pars_fragment:SM,gradientmap_pars_fragment:MM,lightmap_pars_fragment:TM,lights_lambert_fragment:AM,lights_lambert_pars_fragment:EM,lights_pars_begin:RM,lights_toon_fragment:IM,lights_toon_pars_fragment:PM,lights_phong_fragment:kM,lights_phong_pars_fragment:LM,lights_physical_fragment:DM,lights_physical_pars_fragment:zM,lights_fragment_begin:NM,lights_fragment_maps:UM,lights_fragment_end:FM,lightprobes_pars_fragment:OM,logdepthbuf_fragment:BM,logdepthbuf_pars_fragment:VM,logdepthbuf_pars_vertex:HM,logdepthbuf_vertex:GM,map_fragment:WM,map_pars_fragment:qM,map_particle_fragment:XM,map_particle_pars_fragment:YM,metalnessmap_fragment:ZM,metalnessmap_pars_fragment:KM,morphinstance_vertex:JM,morphcolor_vertex:$M,morphnormal_vertex:jM,morphtarget_pars_vertex:QM,morphtarget_vertex:e5,normal_fragment_begin:t5,normal_fragment_maps:n5,normal_pars_fragment:i5,normal_pars_vertex:a5,normal_vertex:r5,normalmap_pars_fragment:s5,clearcoat_normal_fragment_begin:o5,clearcoat_normal_fragment_maps:l5,clearcoat_pars_fragment:c5,iridescence_pars_fragment:h5,opaque_fragment:u5,packing:f5,premultiplied_alpha_fragment:d5,project_vertex:p5,dithering_fragment:m5,dithering_pars_fragment:g5,roughnessmap_fragment:y5,roughnessmap_pars_fragment:v5,shadowmap_pars_fragment:x5,shadowmap_pars_vertex:w5,shadowmap_vertex:_5,shadowmask_pars_fragment:b5,skinbase_vertex:S5,skinning_pars_vertex:M5,skinning_vertex:T5,skinnormal_vertex:A5,specularmap_fragment:E5,specularmap_pars_fragment:R5,tonemapping_fragment:C5,tonemapping_pars_fragment:I5,transmission_fragment:P5,transmission_pars_fragment:k5,uv_pars_fragment:L5,uv_pars_vertex:D5,uv_vertex:z5,worldpos_vertex:N5,background_vert:U5,background_frag:F5,backgroundCube_vert:O5,backgroundCube_frag:B5,cube_vert:V5,cube_frag:H5,depth_vert:G5,depth_frag:W5,distance_vert:q5,distance_frag:X5,equirect_vert:Y5,equirect_frag:Z5,linedashed_vert:K5,linedashed_frag:J5,meshbasic_vert:$5,meshbasic_frag:j5,meshlambert_vert:Q5,meshlambert_frag:eT,meshmatcap_vert:tT,meshmatcap_frag:nT,meshnormal_vert:iT,meshnormal_frag:aT,meshphong_vert:rT,meshphong_frag:sT,meshphysical_vert:oT,meshphysical_frag:lT,meshtoon_vert:cT,meshtoon_frag:hT,points_vert:uT,points_frag:fT,shadow_vert:dT,shadow_frag:pT,sprite_vert:mT,sprite_frag:gT},Cu=class extends Ea{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new cu(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new So(5,5,5),r=new as({name:"CubemapFromEquirect",uniforms:Tl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ia,blending:Sl});r.uniforms.tEquirect.value=t;let s=new Ve(a,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=Ii),new Fc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}},Gp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fc(1,10,null),this._boxMesh=new Ve(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hs||e.mapping===Ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wp(n,e,t){return new Cu(n,{minFilter:ls,generateMipmaps:e,type:Rr,colorSpace:xl,depthBuffer:t})}function Gc(n,e,t){return new as({name:n,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:ia,blending:Sl,depthTest:!1,depthWrite:!1})}function Yx(n){return Gc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zx(n){return Gc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yT=256,Kx=256,vT=512,n1=class{constructor(e){this._cubeMapGenerator=new Gp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(Bp(6/r),16),yT),o=Math.min(2*s,Kx),l=2/o,c=2/s,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Wp(s,!1,!1),i.texture.minFilter=Ii);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xT());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=s>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===Hs||e.mapping===Ro?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Bp(a),Kx),vT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xT(){return Gc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new tn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new tn(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},us={basic:{uniforms:Gi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Gi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new tn(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Gi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new tn(0)},specular:{value:new tn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Gi([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new tn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Gi([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new tn(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Gi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Gi([Ze.points,Ze.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Gi([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Gi([Ze.common,Ze.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Gi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Gi([Ze.sprite,Ze.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:Gi([Ze.common,Ze.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:Gi([Ze.lights,Ze.fog,{color:{value:new tn(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};us.physical={uniforms:Gi([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new tn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new tn(0)},specularColor:{value:new tn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Vp={r:0,b:0,g:0},wT=new Ct,m2=new At;m2.set(-1,0,0,0,1,0,0,0,1);function _T(n,e,t,i,a,r){let s=new tn(0),o=a===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function x(_){let R=_.isScene===!0?_.background:null;if(R&&R.isTexture){let w=R.mapping;(w===Hs||w===Ro||w===vu||w===xu)&&_.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=g(_):R=e.get(R)}return R}function g(_){let R=_.background,w=p.get(_);w===void 0&&(w={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){w.texture.removeEventListener("dispose",w.onTextureDispose),w.texture=null,w.renderTarget.dispose(),w.renderTarget=null}},p.set(_,w));let T=_.backgroundBlurriness;if(w.texture!==R||w.version!==R.pmremVersion||w.blurriness!==T){let N=R.image;if(!(N&&(R.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;d===null&&(d=new n1(n)),w.renderTarget=d.fromTexture(R,T,w.renderTarget),w.texture!==R&&(w.texture!==null&&w.texture.removeEventListener("dispose",w.onTextureDispose),R.addEventListener("dispose",w.onTextureDispose),w.texture=R),w.version=R.pmremVersion,w.blurriness=T}return w.renderTarget.texture}function y(_){let R=!1,w=x(_);w===null?C(s,o):w&&w.isColor&&(C(w,1),R=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(_,R){let w=x(R);w&&w.isCubeTexture?(c===void 0&&(c=new Ve(new So(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:Tl(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wT.makeRotationFromEuler(R.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(m2),c.material.toneMapped=Vt.getTransfer(w.colorSpace)!==un,(h!==w||f!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ve(new fu(2,2),new as({name:"BackgroundMaterial",uniforms:Tl(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:Eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(w.colorSpace)!==un,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function C(_,R){_.getRGB(Vp,qg(n)),t.buffers.color.setClear(Vp.r,Vp.g,Vp.b,R,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return s},setClearColor:function(_,R=1){s.set(_),o=R,C(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,C(s,o)},render:y,addToRenderList:b,dispose:A}}function bT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=u(null),r=a,s=!1;function o(B,H,L,V,Z){let j=!1,J=f(B,V,L,H);r!==J&&(r=J,c(r.object)),j=p(B,V,L,Z),j&&d(B,V,L,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,A(B,H,L,V),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function f(B,H,L,V){let Z=V.wireframe===!0,j=i[H.id];j===void 0&&(j={},i[H.id]=j);let J=B.isInstancedMesh===!0?B.id:0,le=j[J];le===void 0&&(le={},j[J]=le);let $=le[L.id];$===void 0&&($={},le[L.id]=$);let he=$[Z];return he===void 0&&(he=u(l()),$[Z]=he),he}function u(B){let H=[],L=[],V=[];for(let Z=0;Z<t;Z++)H[Z]=0,L[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:L,attributeDivisors:V,object:B,attributes:{},index:null}}function p(B,H,L,V){let Z=r.attributes,j=H.attributes,J=0,le=L.getAttributes();for(let $ in le)if(le[$].location>=0){let Ce=Z[$],Be=j[$];if(Be===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(Be=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(Be=B.instanceColor)),Ce===void 0||Ce.attribute!==Be||Be&&Ce.data!==Be.data)return!0;J++}return r.attributesNum!==J||r.index!==V}function d(B,H,L,V){let Z={},j=H.attributes,J=0,le=L.getAttributes();for(let $ in le)if(le[$].location>=0){let Ce=j[$];Ce===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(Ce=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(Ce=B.instanceColor));let Be={};Be.attribute=Ce,Ce&&Ce.data&&(Be.data=Ce.data),Z[$]=Be,J++}r.attributes=Z,r.attributesNum=J,r.index=V}function x(){let B=r.newAttributes;for(let H=0,L=B.length;H<L;H++)B[H]=0}function g(B){y(B,0)}function y(B,H){let L=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;L[B]=1,V[B]===0&&(n.enableVertexAttribArray(B),V[B]=1),Z[B]!==H&&(n.vertexAttribDivisor(B,H),Z[B]=H)}function b(){let B=r.newAttributes,H=r.enabledAttributes;for(let L=0,V=H.length;L<V;L++)H[L]!==B[L]&&(n.disableVertexAttribArray(L),H[L]=0)}function C(B,H,L,V,Z,j,J){J===!0?n.vertexAttribIPointer(B,H,L,Z,j):n.vertexAttribPointer(B,H,L,V,Z,j)}function A(B,H,L,V){x();let Z=V.attributes,j=L.getAttributes(),J=H.defaultAttributeValues;for(let le in j){let $=j[le];if($.location>=0){let he=Z[le];if(he===void 0&&(le==="instanceMatrix"&&B.instanceMatrix&&(he=B.instanceMatrix),le==="instanceColor"&&B.instanceColor&&(he=B.instanceColor)),he!==void 0){let Ce=he.normalized,Be=he.itemSize,St=e.get(he);if(St===void 0)continue;let ce=St.buffer,Ie=St.type,$e=St.bytesPerElement,qe=Ie===n.INT||Ie===n.UNSIGNED_INT||he.gpuType===ap;if(he.isInterleavedBufferAttribute){let Ae=he.data,yt=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Hn=he.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let pt=0;pt<$.locationSize;pt++)y($.location+pt,Ae.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let pt=0;pt<$.locationSize;pt++)g($.location+pt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let pt=0;pt<$.locationSize;pt++)C($.location+pt,Be/$.locationSize,Ie,Ce,yt*$e,(Hn+Be/$.locationSize*pt)*$e,qe)}else{if(he.isInstancedBufferAttribute){for(let Ae=0;Ae<$.locationSize;Ae++)y($.location+Ae,he.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ae=0;Ae<$.locationSize;Ae++)g($.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Ae=0;Ae<$.locationSize;Ae++)C($.location+Ae,Be/$.locationSize,Ie,Ce,Be*$e,Be/$.locationSize*Ae*$e,qe)}}else if(J!==void 0){let Ce=J[le];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv($.location,Ce);break;case 3:n.vertexAttrib3fv($.location,Ce);break;case 4:n.vertexAttrib4fv($.location,Ce);break;default:n.vertexAttrib1fv($.location,Ce)}}}}b()}function _(){N();for(let B in i){let H=i[B];for(let L in H){let V=H[L];for(let Z in V){let j=V[Z];for(let J in j)h(j[J].object),delete j[J];delete V[Z]}}delete i[B]}}function R(B){if(i[B.id]===void 0)return;let H=i[B.id];for(let L in H){let V=H[L];for(let Z in V){let j=V[Z];for(let J in j)h(j[J].object),delete j[J];delete V[Z]}}delete i[B.id]}function w(B){for(let H in i){let L=i[H];for(let V in L){let Z=L[V];if(Z[B.id]===void 0)continue;let j=Z[B.id];for(let J in j)h(j[J].object),delete j[J];delete Z[B.id]}}}function T(B){for(let H in i){let L=i[H],V=B.isInstancedMesh===!0?B.id:0,Z=L[V];if(Z!==void 0){for(let j in Z){let J=Z[j];for(let le in J)h(J[le].object),delete J[le];delete Z[j]}delete L[V],Object.keys(L).length===0&&delete i[H]}}}function N(){D(),s=!0,r!==a&&(r=a,c(r.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:_,releaseStatesOfGeometry:R,releaseStatesOfObject:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function ST(n,e,t){let i;function a(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function MT(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==Ia&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===Rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ca&&w!==da&&!T&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:A,maxSamples:_,samples:R}}function TT(n){let e=this,t=null,i=0,a=!1,r=!1,s=new Ar,o=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||a;return a=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,y=n.get(f);if(!a||d===null||d.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,C=b*4,A=y.clippingState||null;l.value=A,A=h(d,u,C,p);for(let _=0;_!==C;++_)A[_]=t[_];y.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,d){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let y=p+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<y)&&(g=new Float32Array(y));for(let C=0,A=p;C!==x;++C,A+=4)s.copy(f[C]).applyMatrix4(b,o),s.normal.toArray(g,A),g[A+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Jx=256,AT=3,ET=20,g2=256,y2=16,RT=3,CT=new W,IT=new tn,qp=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,r={}){let{size:s=256,position:o=CT}=r,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(IT));let g=new Fc(i,a,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jx,Bp(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Ro?this._setSize(e.image.length===0?Jx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wp(e,!1,!1),i=Math.log2(e)-AT;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wp(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=PT(),this._integrationMaterial=kT());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/y2);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-RT)r.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(g2*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=LT());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function PT(){return Gc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g2}u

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
	`)}function kT(){return Gc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y2}},`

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
	`)}function LT(){return Gc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ET}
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
	`)}function DT(n){let e=new WeakMap,t=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?s(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===vu||p===xu)if(e.has(u)){let d=e.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new Cu(d.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===vu||p===xu,x=p===Hs||p===Ro;if(d||x){let g=t.get(u),y=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return i===null&&(i=new qp(n)),g=d?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return d&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new qp(n)),g=d?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===vu?u.mapping=Hs:p===xu&&(u.mapping=Ro),u}function l(u){let p=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function zT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&es("WebGLRenderer: "+i+" extension not supported."),a}}}function NT(n,e,t,i){let a={},r=new WeakMap,s=new FinalizationRegistry(d=>delete a[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete a[d.id],s.unregister(d);let x=r.get(d);x&&(e.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),s.register(x,x.id,x),t.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function f(d){let x=d.index,g=d.attributes.position,y=0;if(g===void 0)return;let b=x!==null?x.count:g.count-1,C=g.count>=65535?Dc:Lc,A=new C(Math.ceil(b/3)*6,1),_=A.array;if(x!==null){let w=x.array;y=x.version;for(let T=0,N=0;T<b;T+=3){let D=w[T+0],B=w[T+1],H=w[T+2];_[N++]=D,_[N++]=B,_[N++]=B,_[N++]=H,_[N++]=H,_[N++]=D}}else{y=g.version;for(let w=0,T=0;w<b;w+=3){let N=w+0,D=w+1,B=w+2;_[T++]=N,_[T++]=D,_[T++]=D,_[T++]=B,_[T++]=B,_[T++]=N}}A.version=y;let R=r.get(d);R&&e.remove(R),r.set(d,A)}function u(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in a){let x=a[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function UT(n,e,t){let i;function a(f){i=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*s),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*s,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function FT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:vt("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function OT(n,e,t){let i=new WeakMap,a=new dn;function r(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let N=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;p===!0&&(C=1),d===!0&&(C=2),x===!0&&(C=3);let A=o.attributes.position.count*C,_=1;A>e.maxTextureSize&&(_=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let R=new Float32Array(A*_*4*f),w=new ru(R,A,_,f);w.type=da,w.needsUpdate=!0;let T=C*4;for(let D=0;D<f;D++){let B=g[D],H=y[D],L=b[D],V=A*_*4*D;for(let Z=0;Z<B.count;Z++){let j=Z*T;p===!0&&(a.fromBufferAttribute(B,Z),R[V+j+0]=a.x,R[V+j+1]=a.y,R[V+j+2]=a.z,R[V+j+3]=0),d===!0&&(a.fromBufferAttribute(H,Z),R[V+j+4]=a.x,R[V+j+5]=a.y,R[V+j+6]=a.z,R[V+j+7]=0),x===!0&&(a.fromBufferAttribute(L,Z),R[V+j+8]=a.x,R[V+j+9]=a.y,R[V+j+10]=a.z,R[V+j+11]=L.itemSize===4?a.w:1)}}u={count:f,texture:w,size:new zt(A,_)},i.set(o,u),o.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function BT(n,e,t,i,a){let r=new WeakMap;function s(c){let h=a.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var VT={[Sg]:"LINEAR_TONE_MAPPING",[Mg]:"REINHARD_TONE_MAPPING",[Tg]:"CINEON_TONE_MAPPING",[Ag]:"ACES_FILMIC_TONE_MAPPING",[Rg]:"AGX_TONE_MAPPING",[Cg]:"NEUTRAL_TONE_MAPPING",[Eg]:"CUSTOM_TONE_MAPPING"};function HT(n,e,t,i,a,r){let s=new Ea(e,t,{type:n,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new jn;h.setAttribute("position",new yi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yi([0,2,0,0,2,0],2));let f=new rs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ve(h,f),p=new $d(-1,1,1,-1,0,1),d=null,x=null,g=!1,y,b=null,C=[],A=!1,_=performance.now();this.setSize=function(R,w){s.setSize(R,w),o!==null&&o.setSize(R,w),l!==null&&l.setSize(R,w);for(let T=0;T<C.length;T++){let N=C[T];N.setSize&&N.setSize(R,w)}},this.setEffects=function(R){C=R,A=C.length>0&&C[0].isRenderPass===!0;let w=s.width,T=s.height;C.length>0&&o===null&&(o=new Ea(w,T,{type:Rr,depthBuffer:!1,stencilBuffer:!1}),l=new Ea(w,T,{type:Rr,depthBuffer:!1,stencilBuffer:!1}));let N=a===!0&&C.some(D=>D.needsDepthTexture===!0);N!==(s.depthTexture!==null)&&(N===!0&&c===null&&(c=new Bs(w,T),r===!0&&(c.format=cs,c.type=Ml)),s.dispose(),s.depthTexture=N?c:null,s.resolveDepthBuffer=N,s.storeMultisampledDepthBuffer=N);for(let D=0;D<C.length;D++){let B=C[D];B.setSize&&B.setSize(w,T),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(R,w){if(g||R.toneMapping===os&&C.length===0)return!1;if(b=w,w!==null){let T=w.width,N=w.height;(s.width!==T||s.height!==N)&&this.setSize(T,N)}return A===!1&&R.setRenderTarget(s),y=R.toneMapping,R.toneMapping=os,!0},this.hasRenderPass=function(){return A},this.end=function(R){R.toneMapping=y,g=!0;let w=performance.now(),T=(w-_)/1e3;_=w;let N=s,D=o;for(let B=0;B<C.length;B++){let H=C[B];H.enabled!==!1&&(H.render(R,D,N,T),H.needsSwap!==!1&&(N=D,D=D===o?l:o))}if(d!==R.outputColorSpace||x!==R.toneMapping){d=R.outputColorSpace,x=R.toneMapping,f.defines={},Vt.getTransfer(d)===un&&(f.defines.SRGB_TRANSFER="");let B=VT[x];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,R.setRenderTarget(b),R.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var v2=new Pi,x2=new Bs(1,1),w2=new hu(1),_2=new ru,b2=new Ud,S2=new cu,$x=[],jx=[],Qx=new Float32Array(16),e2=new Float32Array(9),t2=new Float32Array(4);function Wc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=$x[a];if(r===void 0&&(r=new Float32Array(a),$x[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function vi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yp(n,e){let t=jx[e];t===void 0&&(t=new Int32Array(e),jx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function GT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function WT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;n.uniform2fv(this.addr,e),xi(t,e)}}function qT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vi(t,e))return;n.uniform3fv(this.addr,e),xi(t,e)}}function XT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;n.uniform4fv(this.addr,e),xi(t,e)}}function YT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xi(t,e)}else{if(vi(t,i))return;t2.set(i),n.uniformMatrix2fv(this.addr,!1,t2),xi(t,i)}}function ZT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xi(t,e)}else{if(vi(t,i))return;e2.set(i),n.uniformMatrix3fv(this.addr,!1,e2),xi(t,i)}}function KT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xi(t,e)}else{if(vi(t,i))return;Qx.set(i),n.uniformMatrix4fv(this.addr,!1,Qx),xi(t,i)}}function JT(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $T(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;n.uniform2iv(this.addr,e),xi(t,e)}}function jT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;n.uniform3iv(this.addr,e),xi(t,e)}}function QT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;n.uniform4iv(this.addr,e),xi(t,e)}}function eA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;n.uniform2uiv(this.addr,e),xi(t,e)}}function nA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;n.uniform3uiv(this.addr,e),xi(t,e)}}function iA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;n.uniform4uiv(this.addr,e),xi(t,e)}}function Zp(n){return n.version===0&&(n.compareFunction=Hg,n.needsUpdate=!0),n}function aA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zp(x2):r=v2,t.setTexture2D(e||r,a)}function rA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||b2,a)}function sA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zp(w2):r=S2,t.setTextureCube(e||r,a)}function oA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||_2,a)}function lA(n){switch(n){case 5126:return GT;case 35664:return WT;case 35665:return qT;case 35666:return XT;case 35674:return YT;case 35675:return ZT;case 35676:return KT;case 5124:case 35670:return JT;case 35667:case 35671:return $T;case 35668:case 35672:return jT;case 35669:case 35673:return QT;case 5125:return eA;case 36294:return tA;case 36295:return nA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return rA;case 35680:case 36300:case 36308:case 36293:return sA;case 36289:case 36303:case 36311:case 36292:return oA}}function cA(n,e){n.uniform1fv(this.addr,e)}function hA(n,e){let t=Wc(e,this.size,2);n.uniform2fv(this.addr,t)}function uA(n,e){let t=Wc(e,this.size,3);n.uniform3fv(this.addr,t)}function fA(n,e){let t=Wc(e,this.size,4);n.uniform4fv(this.addr,t)}function dA(n,e){let t=Wc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pA(n,e){let t=Wc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mA(n,e){let t=Wc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gA(n,e){n.uniform1iv(this.addr,e)}function yA(n,e){n.uniform2iv(this.addr,e)}function vA(n,e){n.uniform3iv(this.addr,e)}function xA(n,e){n.uniform4iv(this.addr,e)}function wA(n,e){n.uniform1uiv(this.addr,e)}function _A(n,e){n.uniform2uiv(this.addr,e)}function bA(n,e){n.uniform3uiv(this.addr,e)}function SA(n,e){n.uniform4uiv(this.addr,e)}function MA(n,e,t){let i=this.cache,a=e.length,r=Yp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));let s;this.type===n.SAMPLER_2D_SHADOW?s=Zp(x2):s=v2;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function TA(n,e,t){let i=this.cache,a=e.length,r=Yp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||b2,r[s])}function AA(n,e,t){let i=this.cache,a=e.length,r=Yp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Zp(w2):s=S2;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||s,r[o])}function EA(n,e,t){let i=this.cache,a=e.length,r=Yp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||_2,r[s])}function RA(n){switch(n){case 5126:return cA;case 35664:return hA;case 35665:return uA;case 35666:return fA;case 35674:return dA;case 35675:return pA;case 35676:return mA;case 5124:case 35670:return gA;case 35667:case 35671:return yA;case 35668:case 35672:return vA;case 35669:case 35673:return xA;case 5125:return wA;case 36294:return _A;case 36295:return bA;case 36296:return SA;case 35678:case 36198:case 36298:case 36306:case 35682:return MA;case 35679:case 36299:case 36307:return TA;case 35680:case 36300:case 36308:case 36293:return AA;case 36289:case 36303:case 36311:case 36292:return EA}}var i1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lA(t.type)}},a1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=RA(t.type)}},r1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],i)}}},e1=/(\w+)(\])?(\[|\.)?/g;function n2(n,e){n.seq.push(e),n.map[e.id]=e}function CA(n,e,t){let i=n.name,a=i.length;for(e1.lastIndex=0;;){let r=e1.exec(i),s=e1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){n2(t,c===void 0?new i1(o,n,e):new a1(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new r1(o),n2(t,f)),t=f}}}var Hc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);CA(o,l,this)}let a=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&i.push(s)}return i}};function i2(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var IA=37297,PA=0;function kA(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var a2=new At;function LA(n){Vt._getMatrix(a2,Vt.workingColorSpace,n);let e=`mat3( ${a2.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(n)){case nu:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function r2(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kA(n.getShaderSource(e),o)}else return r}function DA(n,e){let t=LA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zA={[Sg]:"Linear",[Mg]:"Reinhard",[Tg]:"Cineon",[Ag]:"ACESFilmic",[Rg]:"AgX",[Cg]:"Neutral",[Eg]:"Custom"};function NA(n,e){let t=zA[e];return t===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hp=new W;function UA(){Vt.getLuminanceCoefficients(Hp);let n=Hp.x.toFixed(4),e=Hp.y.toFixed(4),t=Hp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ru).join(`
`)}function OA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Ru(n){return n!==""}function s2(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function o2(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var VA=/^[ \t]*#include +<([\w\d./]+)>/gm;function s1(n){return n.replace(VA,HA)}function HA(n,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return s1(t)}var GA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l2(n){return n.replace(GA,WA)}function WA(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function c2(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var qA={[yu]:"SHADOWMAP_TYPE_PCF",[Oc]:"SHADOWMAP_TYPE_VSM"};function XA(n){return qA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YA={[Ro]:"ENVMAP_MODE_REFRACTION"};function ZA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":YA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KA={[bg]:"ENVMAP_BLENDING_MULTIPLY",[Ex]:"ENVMAP_BLENDING_MIX",[Rx]:"ENVMAP_BLENDING_ADD"};function JA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":KA[n.combine]||"ENVMAP_BLENDING_NONE"}function $A(n,e,t,i){let a=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=XA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ZA(t),f=JA(t),u=FA(t),p=OA(r),d=a.createProgram(),x,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ru).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ru).join(`
`),g.length>0&&(g+=`
`)):(x=[c2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ru).join(`
`),g=[c2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?Nt.tonemapping_pars_fragment:"",t.toneMapping!==os?NA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,DA("linearToOutputTexel",t.outputColorSpace),UA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ru).join(`
`)),s=s1(s),s=s2(s,t),s=o2(s,t),o=s1(o),o=s2(o,t),o=o2(o,t),s=l2(s),o=l2(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=y+x+s,C=y+g+o,A=i2(a,a.VERTEX_SHADER,b),_=i2(a,a.FRAGMENT_SHADER,C);a.attachShader(d,A),a.attachShader(d,_),t.index0AttributeName!==void 0?a.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(d,0,"position"),a.linkProgram(d);function R(D){if(n.debug.checkShaderErrors){let B=a.getProgramInfoLog(d)||"",H=a.getShaderInfoLog(A)||"",L=a.getShaderInfoLog(_)||"",V=B.trim(),Z=H.trim(),j=L.trim(),J=!0,le=!0;if(a.getProgramParameter(d,a.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,d,A,_);else{let $=r2(a,A,"vertex"),he=r2(a,_,"fragment");vt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(d,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+$+`
`+he)}else V!==""?Tt("WebGLProgram: Program Info Log:",V):(Z===""||j==="")&&(le=!1);le&&(D.diagnostics={runnable:J,programLog:V,vertexShader:{log:Z,prefix:x},fragmentShader:{log:j,prefix:g}})}a.deleteShader(A),a.deleteShader(_),w=new Hc(a,d),T=BA(a,d)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(d,IA)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=PA++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=A,this.fragmentShader=_,this}var jA=0,o1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new l1(e),t.set(e,i)),i}},l1=class{constructor(e){this.id=jA++,this.code=e,this.usedTimes=0}};function QA(n){return n===Co||n===Mu||n===Tu}function e4(n,e,t,i,a,r){let s=new is,o=new o1,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(w){return l.add(w),w===0?"uv":`uv${w}`}function d(w,T,N,D,B,H){let L=D.fog,V=B.geometry,Z=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,j=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,J=e.get(w.envMap||Z,j),le=u[w.type],$=i.precision;w.precision!==null&&($=i.getMaxPrecision(w.precision),$!==w.precision&&Tt("WebGLProgram.getParameters:",w.precision,"not supported, using",$,"instead."));let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ce=he!==void 0?he.length:0,Be=0;V.morphAttributes.position!==void 0&&(Be=1),V.morphAttributes.normal!==void 0&&(Be=2),V.morphAttributes.color!==void 0&&(Be=3);let St,ce,Ie,$e;if(le){let Ye=us[le];St=Ye.vertexShader,ce=Ye.fragmentShader}else{St=w.vertexShader,ce=w.fragmentShader;let Ye=o.getVertexShaderStage(w),Dt=o.getFragmentShaderStage(w);o.update(w,Ye,Dt),Ie=Ye.id,$e=Dt.id}let qe=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),yt=B.isInstancedMesh===!0,Hn=B.isBatchedMesh===!0,pt=!!w.map,rn=!!w.matcap,xn=!!J,Yt=xn&&J.isPMREMTexture===!0,Ri=!!w.aoMap,Gn=!!w.lightMap,Ha=!!w.bumpMap&&w.wireframe===!1,kn=!!w.normalMap,xr=!!w.displacementMap,Ci=!!w.emissiveMap,Sa=!!w.metalnessMap,Ga=!!w.roughnessMap,Wa=w.anisotropy>0,K=w.clearcoat>0,qa=w.diffuseRoughness>0,Ln=w.dispersion>0,Dn=w.retroreflectivity>0,ze=w.iridescence>0,mi=w.sheen>0,wt=w.transmission>0,Et=Wa&&!!w.anisotropyMap,U=K&&!!w.clearcoatMap,I=K&&!!w.clearcoatNormalMap,Q=K&&!!w.clearcoatRoughnessMap,we=qa&&!!w.diffuseRoughnessMap,ye=ze&&!!w.iridescenceMap,Pe=ze&&!!w.iridescenceThicknessMap,Ne=mi&&!!w.sheenColorMap,de=mi&&!!w.sheenRoughnessMap,me=!!w.specularMap,De=!!w.specularColorMap,Qe=!!w.specularIntensityMap,O=wt&&!!w.transmissionMap,ue=wt&&!!w.thicknessMap,_e=!!w.gradientMap,Ee=!!w.alphaMap,Ge=w.alphaTest>0,Xe=!!w.alphaHash,_t=!!w.extensions,be=os;w.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(be=n.toneMapping);let Lt=Yt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,rt={shaderID:le,shaderType:w.type,shaderName:w.name,vertexShader:St,fragmentShader:ce,defines:w.defines,customVertexShaderID:Ie,customFragmentShaderID:$e,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:$,batching:Hn,batchingColor:Hn&&B._colorsTexture!==null,instancing:yt,instancingColor:yt&&B.instanceColor!==null,instancingMorph:yt&&B.morphTexture!==null,outputColorSpace:qe===null?n.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:pt,matcap:rn,envMap:xn,envMapMode:xn&&J.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Lt.length-1:null,envMapSize:Yt?Lt[0].width:null,aoMap:Ri,lightMap:Gn,bumpMap:Ha,normalMap:kn,displacementMap:xr,emissiveMap:Ci,normalMapObjectSpace:kn&&w.normalMapType===Px,normalMapTangentSpace:kn&&w.normalMapType===Og,packedNormalMap:kn&&w.normalMapType===Og&&QA(w.normalMap.format),metalnessMap:Sa,roughnessMap:Ga,anisotropy:Wa,anisotropyMap:Et,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:I,clearcoatRoughnessMap:Q,diffuseRoughness:qa,diffuseRoughnessMap:we,dispersion:Ln,retroreflection:Dn,iridescence:ze,iridescenceMap:ye,iridescenceThicknessMap:Pe,sheen:mi,sheenColorMap:Ne,sheenRoughnessMap:de,specularMap:me,specularColorMap:De,specularIntensityMap:Qe,transmission:wt,transmissionMap:O,thicknessMap:ue,gradientMap:_e,opaque:w.transparent===!1&&w.blending===Bc&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ge,alphaHash:Xe,combine:w.combine,mapUv:pt&&p(w.map.channel),aoMapUv:Ri&&p(w.aoMap.channel),lightMapUv:Gn&&p(w.lightMap.channel),bumpMapUv:Ha&&p(w.bumpMap.channel),normalMapUv:kn&&p(w.normalMap.channel),displacementMapUv:xr&&p(w.displacementMap.channel),emissiveMapUv:Ci&&p(w.emissiveMap.channel),metalnessMapUv:Sa&&p(w.metalnessMap.channel),roughnessMapUv:Ga&&p(w.roughnessMap.channel),anisotropyMapUv:Et&&p(w.anisotropyMap.channel),clearcoatMapUv:U&&p(w.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(w.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(w.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(w.sheenRoughnessMap.channel),specularMapUv:me&&p(w.specularMap.channel),specularColorMapUv:De&&p(w.specularColorMap.channel),specularIntensityMapUv:Qe&&p(w.specularIntensityMap.channel),transmissionMapUv:O&&p(w.transmissionMap.channel),thicknessMapUv:ue&&p(w.thicknessMap.channel),alphaMapUv:Ee&&p(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(kn||Wa),vertexNormals:!!V.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(pt||Ee),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||V.attributes.normal===void 0&&kn===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Be,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ye=>Ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:pt&&w.map.isVideoTexture===!0&&Vt.getTransfer(w.map.colorSpace)===un,decodeVideoTextureEmissive:Ci&&w.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(w.emissiveMap.colorSpace)===un,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Hi,flipSided:w.side===ia,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_t&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&w.extensions.multiDraw===!0||Hn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function x(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)T.push(N),T.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(g(T,w),y(T,w)),T.push(w.customProgramCacheKey),T.join()}function g(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapPMREM),w.push(T.envMapMaxLod),w.push(T.envMapSize),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.diffuseRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.numSunLights),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numSunLightShadows),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbeGrids),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function y(w,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),w.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),w.push(s.mask)}function b(w){let T=u[w.type],N;if(T){let D=us[T];N=Wx.clone(D.uniforms)}else N=w.uniforms;return N}function C(w,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new $A(n,T,w,a),c.push(N),h.set(T,N)),N}function A(w){if(--w.usedTimes===0){let T=c.indexOf(w);c[T]=c[c.length-1],c.pop(),h.delete(w.cacheKey),w.destroy()}}function _(w){o.remove(w)}function R(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:_,programs:c,dispose:R}}function t4(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function n4(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function h2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function u2(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,x,g,y){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:p,material:d,materialVariant:s(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:y},n[e]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=d,b.materialVariant=s(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=g,b.group=y),e++,b}function l(u,p,d,x,g,y,b){b.reversedDepth===!0&&(g=-g);let C=o(u,p,d,x,g,y);d.transmission>0?i.push(C):d.transparent===!0?a.push(C):t.push(C)}function c(u,p,d,x,g,y){let b=o(u,p,d,x,g,y);d.transmission>0?i.unshift(b):d.transparent===!0?a.unshift(b):t.unshift(b)}function h(u,p){t.length>1&&t.sort(u||n4),i.length>1&&i.sort(p||h2),a.length>1&&a.sort(p||h2)}function f(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:f,sort:h}}function i4(){let n=new WeakMap;function e(i,a){let r=n.get(i),s;return r===void 0?(s=new u2,n.set(i,[s])):a>=r.length?(s=new u2,r.push(s)):s=r[a],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function a4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new tn};break;case"SpotLight":t={position:new W,direction:new W,color:new tn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new tn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new tn,groundColor:new tn};break;case"RectAreaLight":t={color:new tn,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function r4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var s4=0;function o4(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l4(n){let e=new a4,t=r4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new W,r=new Ct,s=new Ct;function o(c){let h=0,f=0,u=0,p=0,d=0,x=0,g=0,y=0,b=0,C=0,A=0,_=0,R=0,w=0,T=0,N=0;c.sort(o4);for(let B=0,H=c.length;B<H;B++){let L=c[B],V=L.color,Z=L.intensity,j=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Co?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*Z,f+=V.g*Z,u+=V.b*Z;else if(L.isSunLight){let le=e.get(L);if(le.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,he=t.get(L);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[d]=he,i.sunShadowMap[d]=J;let Ce=$.getViewportCount();for(let Be=0;Be<Ce;Be++)i.sunShadowMatrix[x+Be]=$.getMatrix(Be),i.sunShadowCascade[x+Be]=$._cascadeData[Be];x+=Ce,d++}i.sun[p]=le,p++}else if(L.isDirectionalLight){let le=e.get(L);if(le.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,he=t.get(L);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize=$.mapSize,i.directionalShadow[g]=he,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=L.shadow.matrix,_++}i.directional[g]=le,g++}else if(L.isSpotLight){let le=e.get(L);le.position.setFromMatrixPosition(L.matrixWorld),le.color.copy(V).multiplyScalar(Z),le.distance=j,le.coneCos=Math.cos(L.angle),le.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),le.decay=L.decay,i.spot[b]=le;let $=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,$.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[b]=$.matrix,L.castShadow){let he=t.get(L);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize=$.mapSize,i.spotShadow[b]=he,i.spotShadowMap[b]=J,w++}b++}else if(L.isRectAreaLight){let le=e.get(L);le.color.copy(V).multiplyScalar(Z),le.halfWidth.set(L.width*.5,0,0),le.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=le,C++}else if(L.isPointLight){let le=e.get(L);if(le.color.copy(L.color).multiplyScalar(L.intensity),le.distance=L.distance,le.decay=L.decay,L.castShadow){let $=L.shadow,he=t.get(L);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize=$.mapSize,he.shadowCameraNear=$.camera.near,he.shadowCameraFar=$.camera.far,i.pointShadow[y]=he,i.pointShadowMap[y]=J,i.pointShadowMatrix[y]=L.shadow.matrix,R++}i.point[y]=le,y++}else if(L.isHemisphereLight){let le=e.get(L);le.skyColor.copy(L.color).multiplyScalar(Z),le.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[A]=le,A++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2):(i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==y||D.spotLength!==b||D.rectAreaLength!==C||D.hemiLength!==A||D.numSunShadows!==d||D.numDirectionalShadows!==_||D.numPointShadows!==R||D.numSpotShadows!==w||D.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=C,i.point.length=y,i.hemi.length=A,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,D.sunLength=p,D.directionalLength=g,D.pointLength=y,D.spotLength=b,D.rectAreaLength=C,D.hemiLength=A,D.numSunShadows=d,D.numDirectionalShadows=_,D.numPointShadows=R,D.numSpotShadows=w,D.numSpotMaps=T,i.version=s4++)}function l(c,h){let f=0,u=0,p=0,d=0,x=0,g=0,y=h.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){let A=c[b];if(A.isSunLight){let _=i.sun[f];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(y),f++}else if(A.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(y),u++}else if(A.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(y),_.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(y),d++}else if(A.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(y),s.identity(),r.copy(A.matrixWorld),r.premultiply(y),s.extractRotation(r),_.halfWidth.set(A.width*.5,0,0),_.halfHeight.set(0,A.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),x++}else if(A.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(A.matrixWorld),_.position.applyMatrix4(y),p++}else if(A.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(A.matrixWorld),_.direction.transformDirection(y),g++}}}return{setup:o,setupView:l,state:i}}function f2(n){let e=new l4(n),t=[],i=[],a=[];function r(f){h.camera=f,t.length=0,i.length=0,a.length=0}function s(f){f.isLightProbeGrid?a.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),a.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function c4(n){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new f2(n),e.set(a,[o])):r>=s.length?(o=new f2(n),s.push(o)):o=s[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var h4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u4=`uniform sampler2D shadow_pass;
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
}`,f4=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],d4=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],d2=new Ct,Eu=new W,t1=new W;function p4(n,e,t){let i=new bl,a=new zt,r=new zt,s=new dn,o=new Od,l=new Bd,c={},h=t.maxTextureSize,f={[Eo]:ia,[ia]:Eo,[Hi]:Hi},u=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:h4,fragmentShader:u4}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new jn;d.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let y=this.type;this.render=function(R,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===ux&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yu);let N=n.getRenderTarget(),D=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Sl),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let L=y!==this.type;L&&w.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=R.length;V<Z;V++){let j=R[V],J=j.shadow;if(J===void 0){Tt("WebGLShadowMap:",j,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;a.copy(J.mapSize);let le=J.getFrameExtents();a.multiply(le),r.copy(J.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/le.x),a.x=r.x*le.x,J.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/le.y),a.y=r.y*le.y,J.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=$,J.map===null||L===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Oc){if(j.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Ea(a.x,a.y,{format:Co,type:Rr,minFilter:Ii,magFilter:Ii,generateMipmaps:!1}),J.map.texture.name=j.name+".shadowMap",J.map.depthTexture=new Bs(a.x,a.y,da),J.map.depthTexture.name=j.name+".shadowMapDepth",J.map.depthTexture.format=ts,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Un,J.map.depthTexture.magFilter=Un}else j.isPointLight?(J.map=new Cu(a.x),J.map.depthTexture=new hu(a.x,Er)):(J.map=new Ea(a.x,a.y),J.map.depthTexture=new Bs(a.x,a.y,Er)),J.map.depthTexture.name=j.name+".shadowMap",J.map.depthTexture.format=ts,this.type===yu?(J.map.depthTexture.compareFunction=$?Vg:Bg,J.map.depthTexture.minFilter=Ii,J.map.depthTexture.magFilter=Ii):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Un,J.map.depthTexture.magFilter=Un);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==a.x||J.map.height!==a.y)&&J.map.setSize(a.x,a.y);let he=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();j.isPointLight!==!0&&J.updateMatrices(j,T);let Ce=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:T.layers;for(let Be=0;Be<he;Be++){let St=J.getCamera(Be);if(j.isPointLight){let ce=J.camera,Ie=J.matrix,$e=j.distance||ce.far;$e!==ce.far&&(ce.far=$e,ce.updateProjectionMatrix()),Eu.setFromMatrixPosition(j.matrixWorld),ce.position.copy(Eu),t1.copy(ce.position),t1.add(f4[Be]),ce.up.copy(d4[Be]),ce.lookAt(t1),ce.updateMatrixWorld(),Ie.makeTranslation(-Eu.x,-Eu.y,-Eu.z),d2.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J._frustum.setFromProjectionMatrix(d2,ce.coordinateSystem,ce.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,Be),n.clear();else{Be===0&&(n.setRenderTarget(J.map),n.clear());let ce=J.getViewport(Be);s.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),H.viewport(s)}i=J.getFrustum(Be),A(w,T,St,j,Ce,this.type)}J.isPointLightShadow!==!0&&this.type===Oc&&b(J,T),J.needsUpdate=!1}y=this.type,g.needsUpdate=!1,n.setRenderTarget(N,D,B)};function b(R,w){let T=e.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ea(a.x,a.y,{format:Co,type:Rr}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(w,null,T,u,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(w,null,T,p,x,null)}function C(R,w,T,N){let D=null,B=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)D=B;else if(D=T.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let H=D.uuid,L=w.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let Z=V[L];Z===void 0&&(Z=D.clone(),V[L]=Z,w.addEventListener("dispose",_)),D=Z}if(D.visible=w.visible,D.wireframe=w.wireframe,N===Oc?D.side=w.shadowSide!==null?w.shadowSide:w.side:D.side=w.shadowSide!==null?w.shadowSide:f[w.side],D.alphaMap=w.alphaMap,D.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,D.map=w.map,D.clipShadows=w.clipShadows,D.clippingPlanes=w.clippingPlanes,D.clipIntersection=w.clipIntersection,D.displacementMap=w.displacementMap,D.displacementScale=w.displacementScale,D.displacementBias=w.displacementBias,D.wireframeLinewidth=w.wireframeLinewidth,D.linewidth=w.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=n.properties.get(D);H.light=T}return D}function A(R,w,T,N,D,B){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===Oc)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let V=e.update(R),Z=R.material;if(Array.isArray(Z)){let j=V.groups;for(let J=0,le=j.length;J<le;J++){let $=j[J],he=Z[$.materialIndex];if(he&&he.visible){let Ce=C(R,he,N,B);R.onBeforeShadow(n,R,w,T,V,Ce,$),n.renderBufferDirect(T,null,V,Ce,R,$),R.onAfterShadow(n,R,w,T,V,Ce,$)}}}else if(Z.visible){let j=C(R,Z,N,B);R.onBeforeShadow(n,R,w,T,V,j,null),n.renderBufferDirect(T,null,V,j,R,null),R.onAfterShadow(n,R,w,T,V,j,null)}}let L=R.children;for(let V=0,Z=L.length;V<Z;V++)A(L[V],w,T,N,D,B)}function _(R){R.target.removeEventListener("dispose",_);for(let T in c){let N=c[T],D=R.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function m4(n,e){function t(){let O=!1,ue=new dn,_e=null,Ee=new dn(0,0,0,0);return{setMask:function(Ge){_e!==Ge&&!O&&(n.colorMask(Ge,Ge,Ge,Ge),_e=Ge)},setLocked:function(Ge){O=Ge},setClear:function(Ge,Xe,_t,be,Lt){Lt===!0&&(Ge*=be,Xe*=be,_t*=be),ue.set(Ge,Xe,_t,be),Ee.equals(ue)===!1&&(n.clearColor(Ge,Xe,_t,be),Ee.copy(ue))},reset:function(){O=!1,_e=null,Ee.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,_e=null,Ee=null,Ge=null;return{setReversed:function(Xe){if(ue!==Xe){let _t=e.get("EXT_clip_control");Xe?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),ue=Xe;let be=Ge;Ge=null,this.setClear(be)}},getReversed:function(){return ue},setTest:function(Xe){Xe?Ae(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(Xe){_e!==Xe&&!O&&(n.depthMask(Xe),_e=Xe)},setFunc:function(Xe){if(ue&&(Xe=Hx[Xe]),Ee!==Xe){switch(Xe){case Ad:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Ed:n.depthFunc(n.LESS);break;case Cc:n.depthFunc(n.LEQUAL);break;case Rd:n.depthFunc(n.EQUAL);break;case Cd:n.depthFunc(n.GEQUAL);break;case Id:n.depthFunc(n.GREATER);break;case Pd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Xe}},setLocked:function(Xe){O=Xe},setClear:function(Xe){Ge!==Xe&&(Ge=Xe,ue&&(Xe=1-Xe),n.clearDepth(Xe))},reset:function(){O=!1,_e=null,Ee=null,Ge=null,ue=!1}}}function a(){let O=!1,ue=null,_e=null,Ee=null,Ge=null,Xe=null,_t=null,be=null,Lt=null;return{setTest:function(rt){O||(rt?Ae(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!O&&(n.stencilMask(rt),ue=rt)},setFunc:function(rt,Ye,Dt){(_e!==rt||Ee!==Ye||Ge!==Dt)&&(n.stencilFunc(rt,Ye,Dt),_e=rt,Ee=Ye,Ge=Dt)},setOp:function(rt,Ye,Dt){(Xe!==rt||_t!==Ye||be!==Dt)&&(n.stencilOp(rt,Ye,Dt),Xe=rt,_t=Ye,be=Dt)},setLocked:function(rt){O=rt},setClear:function(rt){Lt!==rt&&(n.clearStencil(rt),Lt=rt)},reset:function(){O=!1,ue=null,_e=null,Ee=null,Ge=null,Xe=null,_t=null,be=null,Lt=null}}}let r=new t,s=new i,o=new a,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],x=null,g=!1,y=null,b=null,C=null,A=null,_=null,R=null,w=null,T=new tn(0,0,0),N=0,D=!1,B=null,H=null,L=null,V=null,Z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,le=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec($)[1]),J=le>=1):$.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),J=le>=2);let he=null,Ce={},Be=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),ce=new dn().fromArray(Be),Ie=new dn().fromArray(St);function $e(O,ue,_e,Ee){let Ge=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(O,Xe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<_e;_t++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(ue+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return Xe}let qe={};qe[n.TEXTURE_2D]=$e(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=$e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[n.TEXTURE_2D_ARRAY]=$e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=$e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),s.setFunc(Cc),kn(!1),xr(yg),Ae(n.CULL_FACE),Gn(Sl);function Ae(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function yt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Hn(O,ue){return O===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ue&&u[n.READ_FRAMEBUFFER]===ue?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ue),u[n.DRAW_FRAMEBUFFER]=ue,u[n.READ_FRAMEBUFFER]=ue,!0):u[O]===ue?!1:(n.bindFramebuffer(O,ue),u[O]=ue,!0)}function pt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),u[O]||null}function rn(O,ue){let _e=d,Ee=!1;if(O){_e=p.get(ue),_e===void 0&&(_e=[],p.set(ue,_e));let Ge=O.textures;if(_e.length!==Ge.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,_t=Ge.length;Xe<_t;Xe++)_e[Xe]=n.COLOR_ATTACHMENT0+Xe;_e.length=Ge.length,Ee=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(_e)}function xn(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Yt={[Vs]:n.FUNC_ADD,[fx]:n.FUNC_SUBTRACT,[dx]:n.FUNC_REVERSE_SUBTRACT};Yt[px]=n.MIN,Yt[mx]=n.MAX;let Ri={[tp]:n.ZERO,[gx]:n.ONE,[yx]:n.SRC_COLOR,[wg]:n.SRC_ALPHA,[bx]:n.SRC_ALPHA_SATURATE,[np]:n.DST_COLOR,[xx]:n.DST_ALPHA,[vx]:n.ONE_MINUS_SRC_COLOR,[_g]:n.ONE_MINUS_SRC_ALPHA,[_x]:n.ONE_MINUS_DST_COLOR,[wx]:n.ONE_MINUS_DST_ALPHA,[Sx]:n.CONSTANT_COLOR,[Mx]:n.ONE_MINUS_CONSTANT_COLOR,[Tx]:n.CONSTANT_ALPHA,[Ax]:n.ONE_MINUS_CONSTANT_ALPHA};function Gn(O,ue,_e,Ee,Ge,Xe,_t,be,Lt,rt){if(O===Sl){g===!0&&(yt(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),O!==ep){if(O!==y||rt!==D){if((b!==Vs||_!==Vs)&&(n.blendEquation(n.FUNC_ADD),b=Vs,_=Vs),rt)switch(O){case Bc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFunc(n.ONE,n.ONE);break;case vg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:vt("WebGLState: Invalid blending: ",O);break}else switch(O){case Bc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vg:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xg:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",O);break}C=null,A=null,R=null,w=null,T.set(0,0,0),N=0,y=O,D=rt}return}Ge=Ge||ue,Xe=Xe||_e,_t=_t||Ee,(ue!==b||Ge!==_)&&(n.blendEquationSeparate(Yt[ue],Yt[Ge]),b=ue,_=Ge),(_e!==C||Ee!==A||Xe!==R||_t!==w)&&(n.blendFuncSeparate(Ri[_e],Ri[Ee],Ri[Xe],Ri[_t]),C=_e,A=Ee,R=Xe,w=_t),(be.equals(T)===!1||Lt!==N)&&(n.blendColor(be.r,be.g,be.b,Lt),T.copy(be),N=Lt),y=O,D=!1}function Ha(O,ue){O.side===Hi?yt(n.CULL_FACE):Ae(n.CULL_FACE);let _e=O.side===ia;ue&&(_e=!_e),kn(_e),O.blending===Bc&&O.transparent===!1?Gn(Sl):Gn(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ee=O.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Sa(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kn(O){B!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),B=O)}function xr(O){O!==cx?(Ae(n.CULL_FACE),O!==H&&(O===yg?n.cullFace(n.BACK):O===hx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),H=O}function Ci(O){O!==L&&(J&&n.lineWidth(O),L=O)}function Sa(O,ue,_e){O?(Ae(n.POLYGON_OFFSET_FILL),(V!==ue||Z!==_e)&&(V=ue,Z=_e,s.getReversed()&&(ue=-ue,_e=-_e),n.polygonOffset(ue,_e))):yt(n.POLYGON_OFFSET_FILL)}function Ga(O){O?Ae(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Wa(O){O===void 0&&(O=n.TEXTURE0+j-1),he!==O&&(n.activeTexture(O),he=O)}function K(O,ue,_e){_e===void 0&&(he===null?_e=n.TEXTURE0+j-1:_e=he);let Ee=Ce[_e];Ee===void 0&&(Ee={type:void 0,texture:void 0},Ce[_e]=Ee),(Ee.type!==O||Ee.texture!==ue)&&(he!==_e&&(n.activeTexture(_e),he=_e),n.bindTexture(O,ue||qe[O]),Ee.type=O,Ee.texture=ue)}function qa(){let O=Ce[he];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ln(){try{n.compressedTexImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function Dn(){try{n.compressedTexImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function ze(){try{n.texSubImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function mi(){try{n.texSubImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function U(){try{n.texStorage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function Q(){try{n.texImage2D(...arguments)}catch(O){vt("WebGLState:",O)}}function we(){try{n.texImage3D(...arguments)}catch(O){vt("WebGLState:",O)}}function ye(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function Pe(O,ue){f[O]!==ue&&(n.pixelStorei(O,ue),f[O]=ue)}function Ne(O){ce.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ce.copy(O))}function de(O){Ie.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Ie.copy(O))}function me(O,ue){let _e=c.get(ue);_e===void 0&&(_e=new WeakMap,c.set(ue,_e));let Ee=_e.get(O);Ee===void 0&&(Ee=n.getUniformBlockIndex(ue,O.name),n.uniformBlockBinding(ue,Ee,Ee),_e.set(O,Ee))}function De(O,ue,_e){let Ge=c.get(ue).get(O);l[Ge]!==_e&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ge,_e),l[Ge]=_e)}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},he=null,Ce={},u={},l={},p=new WeakMap,d=[],x=null,g=!1,y=null,b=null,C=null,A=null,_=null,R=null,w=null,T=new tn(0,0,0),N=0,D=!1,B=null,H=null,L=null,V=null,Z=null,ce.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Ae,disable:yt,bindFramebuffer:Hn,getBoundFramebuffer:pt,drawBuffers:rn,useProgram:xn,setBlending:Gn,setMaterial:Ha,setFlipSided:kn,setCullFace:xr,setLineWidth:Ci,setPolygonOffset:Sa,setScissorTest:Ga,activeTexture:Wa,bindTexture:K,unbindTexture:qa,compressedTexImage2D:Ln,compressedTexImage3D:Dn,texImage2D:Q,texImage3D:we,pixelStorei:Pe,getParameter:ye,updateUBOMapping:me,uniformBlockBinding:De,texStorage2D:U,texStorage3D:I,texSubImage2D:ze,texSubImage3D:mi,compressedTexSubImage2D:wt,compressedTexSubImage3D:Et,scissor:Ne,viewport:de,reset:Qe}}function g4(n,e,t,i,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,x=new FinalizationRegistry(U=>d.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,I){return g?new OffscreenCanvas(U,I):au("canvas")}function b(U,I,Q){let we=1,ye=Et(U);if((ye.width>Q||ye.height>Q)&&(we=Q/Math.max(ye.width,ye.height)),we<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Pe=Math.floor(we*ye.width),Ne=Math.floor(we*ye.height);u===void 0&&(u=y(Pe,Ne));let de=I?y(Pe,Ne):u;return de.width=Pe,de.height=Ne,de.getContext("2d").drawImage(U,0,0,Pe,Ne),Tt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Pe+"x"+Ne+")."),de}else return"data"in U&&Tt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),U;return U}function C(U){return U.type===da&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function A(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(U,I,Q,we,ye,Pe=!1){if(U!==null){if(n[U]!==void 0)return n[U];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ne;we&&(Ne=e.get("EXT_texture_norm16"),Ne||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=I;if(I===n.RED&&(Q===n.FLOAT&&(de=n.R32F),Q===n.HALF_FLOAT&&(de=n.R16F),Q===n.UNSIGNED_BYTE&&(de=n.R8),Q===n.UNSIGNED_SHORT&&Ne&&(de=Ne.R16_EXT),Q===n.SHORT&&Ne&&(de=Ne.R16_SNORM_EXT)),I===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.R8UI),Q===n.UNSIGNED_SHORT&&(de=n.R16UI),Q===n.UNSIGNED_INT&&(de=n.R32UI),Q===n.BYTE&&(de=n.R8I),Q===n.SHORT&&(de=n.R16I),Q===n.INT&&(de=n.R32I)),I===n.RG&&(Q===n.FLOAT&&(de=n.RG32F),Q===n.HALF_FLOAT&&(de=n.RG16F),Q===n.UNSIGNED_BYTE&&(de=n.RG8),Q===n.UNSIGNED_SHORT&&Ne&&(de=Ne.RG16_EXT),Q===n.SHORT&&Ne&&(de=Ne.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RG8UI),Q===n.UNSIGNED_SHORT&&(de=n.RG16UI),Q===n.UNSIGNED_INT&&(de=n.RG32UI),Q===n.BYTE&&(de=n.RG8I),Q===n.SHORT&&(de=n.RG16I),Q===n.INT&&(de=n.RG32I)),I===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(de=n.RGB16UI),Q===n.UNSIGNED_INT&&(de=n.RGB32UI),Q===n.BYTE&&(de=n.RGB8I),Q===n.SHORT&&(de=n.RGB16I),Q===n.INT&&(de=n.RGB32I)),I===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),Q===n.UNSIGNED_INT&&(de=n.RGBA32UI),Q===n.BYTE&&(de=n.RGBA8I),Q===n.SHORT&&(de=n.RGBA16I),Q===n.INT&&(de=n.RGBA32I)),I===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ne&&(de=Ne.RGB16_EXT),Q===n.SHORT&&Ne&&(de=Ne.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),I===n.RGBA){let me=Pe?nu:Vt.getTransfer(ye);Q===n.FLOAT&&(de=n.RGBA32F),Q===n.HALF_FLOAT&&(de=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(de=me===un?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ne&&(de=Ne.RGBA16_EXT),Q===n.SHORT&&Ne&&(de=Ne.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function w(U,I){let Q;return U?I===null||I===Er||I===Ml?Q=n.DEPTH24_STENCIL8:I===da?Q=n.DEPTH32F_STENCIL8:I===Vc&&(Q=n.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Er||I===Ml?Q=n.DEPTH_COMPONENT24:I===da?Q=n.DEPTH_COMPONENT32F:I===Vc&&(Q=n.DEPTH_COMPONENT16),Q}function T(U,I){return C(U)===!0||U.isFramebufferTexture&&U.minFilter!==Un&&U.minFilter!==Ii?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function N(U){let I=new WeakRef(U);i.get(U).__ref=I,d.add(I),x.register(U,I,I)}function D(U){let I=i.get(U).__ref;I!==void 0&&(d.delete(I),x.unregister(I))}function B(U){L(U.target)}function H(U){V(U.target)}function L(U){U.removeEventListener("dispose",B),D(U),j(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function V(U){U.removeEventListener("dispose",H),D(U),le(U)}function Z(){for(let U of d){let I=U.deref();I!==void 0&&(I.isRenderTarget===!0?V(I):L(I))}d.clear(),f.clear()}function j(U){let I=i.get(U);if(I.__webglInit===void 0)return;let Q=U.source,we=p.get(Q);if(we){let ye=we[I.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&J(U),Object.keys(we).length===0&&p.delete(Q)}i.remove(U)}function J(U){let I=i.get(U);n.deleteTexture(I.__webglTexture);let Q=U.source,we=p.get(Q);delete we[I.__cacheKey],s.memory.textures--}function le(U){let I=i.get(U);I.__depthDisposeCallback&&I.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&L(Q),U.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(I.__webglFramebuffer[ye]))for(let Pe=0;Pe<I.__webglFramebuffer[ye].length;Pe++)n.deleteFramebuffer(I.__webglFramebuffer[ye][Pe]);else n.deleteFramebuffer(I.__webglFramebuffer[ye]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ye])}else{if(Array.isArray(I.__webglFramebuffer))for(let ye=0;ye<I.__webglFramebuffer.length;ye++)n.deleteFramebuffer(I.__webglFramebuffer[ye]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ye=0;ye<I.__webglColorRenderbuffer.length;ye++)I.__webglColorRenderbuffer[ye]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ye]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let we=U.textures;for(let ye=0,Pe=we.length;ye<Pe;ye++){let Ne=i.get(we[ye]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),s.memory.textures--),i.remove(we[ye])}i.remove(U)}let $=0;function he(){$=0}function Ce(){return $}function Be(U){$=U}function St(){let U=$;return U>=a.maxTextures&&Tt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+a.maxTextures),$+=1,U}function ce(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.mipmapsAutoUpdate),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function Ie(U,I){let Q=i.get(U);if(U.isVideoTexture&&mi(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let we=U.image;if(we===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gn(Q,U,I);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+I)}function $e(U,I){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Gn(Q,U,I);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+I)}function qe(U,I){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Gn(Q,U,I);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+I)}function Ae(U,I){let Q=i.get(U);if(U.version>0&&Q.__version!==U.version){Ha(Q,U,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+I)}let yt={[vl]:n.REPEAT,[Qr]:n.CLAMP_TO_EDGE,[kd]:n.MIRRORED_REPEAT},Hn={[Un]:n.NEAREST,[ip]:n.NEAREST_MIPMAP_NEAREST,[Pg]:n.NEAREST_MIPMAP_LINEAR,[Ii]:n.LINEAR,[Cx]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},pt={[Lx]:n.NEVER,[Hg]:n.ALWAYS,[Dx]:n.LESS,[Bg]:n.LEQUAL,[zx]:n.EQUAL,[Vg]:n.GEQUAL,[Nx]:n.GREATER,[Ux]:n.NOTEQUAL};function rn(U,I){let Q=I.magFilter,we=I.minFilter;if(I.type===da&&I.format!==ts&&I.format!==cs&&e.has("OES_texture_float_linear")===!1&&((Q!==Un||we!==Un&&we!==ip)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Un,we=we!==Un&&we!==Ii&&I.mipmaps.length>0?ip:Un),n.texParameteri(U,n.TEXTURE_WRAP_S,yt[I.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,yt[I.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,yt[I.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Hn[Q]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Hn[we]),I.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,pt[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Un||I.minFilter!==Pg&&I.minFilter!==ls||I.type===da&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,a.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function xn(U,I){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",B),N(I));let we=I.source,ye=p.get(we);ye===void 0&&(ye={},p.set(we,ye));let Pe=ce(I);if(Pe!==U.__cacheKey){ye[Pe]===void 0&&(ye[Pe]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Q=!0),ye[Pe].usedTimes++;let Ne=ye[U.__cacheKey];Ne!==void 0&&(ye[U.__cacheKey].usedTimes--,Ne.usedTimes===0&&J(I)),U.__cacheKey=Pe,U.__webglTexture=ye[Pe].texture}return Q}function Yt(U,I,Q){return Math.floor(Math.floor(U/Q)/I)}function Ri(U,I,Q,we){let Pe=U.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,Q,we,I.data);else{Pe.sort((Qe,O)=>Qe.start-O.start);let Ne=0;for(let Qe=1;Qe<Pe.length;Qe++){let O=Pe[Ne],ue=Pe[Qe],_e=O.start+O.count,Ee=Yt(ue.start,I.width,4),Ge=Yt(O.start,I.width,4);ue.start<=_e+1&&Ee===Ge&&Yt(ue.start+ue.count-1,I.width,4)===Ee?O.count=Math.max(O.count,ue.start+ue.count-O.start):(++Ne,Pe[Ne]=ue)}Pe.length=Ne+1;let de=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),De=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Qe=0,O=Pe.length;Qe<O;Qe++){let ue=Pe[Qe],_e=Math.floor(ue.start/4),Ee=Math.ceil(ue.count/4),Ge=_e%I.width,Xe=Math.floor(_e/I.width),_t=Ee,be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(n.TEXTURE_2D,0,Ge,Xe,_t,be,Q,we,I.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function Gn(U,I,Q){let we=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(we=n.TEXTURE_3D);let ye=xn(U,I),Pe=I.source;t.bindTexture(we,U.__webglTexture,n.TEXTURE0+Q);let Ne=i.get(Pe);if(Pe.version!==Ne.__version||ye===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let be=Vt.getPrimaries(Vt.workingColorSpace),Lt=I.colorSpace===Ja?null:Vt.getPrimaries(I.colorSpace),rt=I.colorSpace===Ja||be===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let me=b(I.image,!1,a.maxTextureSize);me=wt(I,me);let De=r.convert(I.format,I.colorSpace),Qe=r.convert(I.type),O=R(I.internalFormat,De,Qe,I.normalized,I.colorSpace,I.isVideoTexture);rn(we,I);let ue,_e=I.mipmaps,Ee=I.isVideoTexture!==!0,Ge=Ne.__version===void 0||ye===!0,Xe=Pe.dataReady,_t=T(I,me);if(I.isDepthTexture)O=w(I.format===cs,I.type),Ge&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,O,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,O,me.width,me.height,0,De,Qe,null));else if(I.isDataTexture)if(_e.length>0){Ee&&Ge&&t.texStorage2D(n.TEXTURE_2D,_t,O,_e[0].width,_e[0].height);for(let be=0,Lt=_e.length;be<Lt;be++)ue=_e[be],Ee?Xe&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ue.width,ue.height,De,Qe,ue.data):t.texImage2D(n.TEXTURE_2D,be,O,ue.width,ue.height,0,De,Qe,ue.data);I.generateMipmaps=!1}else Ee?(Ge&&t.texStorage2D(n.TEXTURE_2D,_t,O,me.width,me.height),Xe&&Ri(I,me,De,Qe)):t.texImage2D(n.TEXTURE_2D,0,O,me.width,me.height,0,De,Qe,me.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ee&&Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,O,_e[0].width,_e[0].height,me.depth);for(let be=0,Lt=_e.length;be<Lt;be++)if(ue=_e[be],I.format!==Ia)if(De!==null)if(Ee){if(Xe)if(I.layerUpdates.size>0){let rt=Zg(ue.width,ue.height,I.format,I.type);for(let Ye of I.layerUpdates){let Dt=ue.data.subarray(Ye*rt/ue.data.BYTES_PER_ELEMENT,(Ye+1)*rt/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ye,ue.width,ue.height,1,De,Dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,ue.width,ue.height,me.depth,De,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,O,ue.width,ue.height,me.depth,0,ue.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,ue.width,ue.height,me.depth,De,Qe,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,O,ue.width,ue.height,me.depth,0,De,Qe,ue.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Ee&&Ge&&t.texStorage2D(n.TEXTURE_2D,_t,O,_e[0].width,_e[0].height);for(let be=0,Lt=_e.length;be<Lt;be++)ue=_e[be],I.format!==Ia?De!==null?Ee?Xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,be,O,ue.width,ue.height,0,ue.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Xe&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ue.width,ue.height,De,Qe,ue.data):t.texImage2D(n.TEXTURE_2D,be,O,ue.width,ue.height,0,De,Qe,ue.data)}else if(I.isDataArrayTexture)if(Ee){if(Ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,O,me.width,me.height,me.depth),Xe)if(I.layerUpdates.size>0){let be=Zg(me.width,me.height,I.format,I.type);for(let Lt of I.layerUpdates){let rt=me.data.subarray(Lt*be/me.data.BYTES_PER_ELEMENT,(Lt+1)*be/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,me.width,me.height,1,De,Qe,rt)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,De,Qe,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,me.width,me.height,me.depth,0,De,Qe,me.data);else if(I.isData3DTexture)Ee?(Ge&&t.texStorage3D(n.TEXTURE_3D,_t,O,me.width,me.height,me.depth),Xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,De,Qe,me.data)):t.texImage3D(n.TEXTURE_3D,0,O,me.width,me.height,me.depth,0,De,Qe,me.data);else if(I.isFramebufferTexture){if(Ge)if(Ee)t.texStorage2D(n.TEXTURE_2D,_t,O,me.width,me.height);else{let be=me.width,Lt=me.height;for(let rt=0;rt<_t;rt++)t.texImage2D(n.TEXTURE_2D,rt,O,be,Lt,0,De,Qe,null),be>>=1,Lt>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let be=n.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==be){be.appendChild(me),f.add(I),be.onpaint=Dt=>{let si=Dt.changedElements;for(let wr of f)si.includes(wr.image)&&(wr.needsUpdate=!0)},be.requestPaint();return}let Lt;try{Lt=be.getElementImageDefaultSize(me)}catch(Dt){if(Dt.name!=="InvalidStateError")throw Dt;be.requestPaint();return}let rt=Math.ceil(Lt.width),Ye=Math.ceil(Lt.height);if(rt===0||Ye===0)return;(Ge||U.__width!==rt||U.__height!==Ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,rt,Ye,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=rt,U.__height=Ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,me,{width:rt,height:Ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ee&&Ge){let be=Et(_e[0]);t.texStorage2D(n.TEXTURE_2D,_t,O,be.width,be.height)}for(let be=0,Lt=_e.length;be<Lt;be++)ue=_e[be],Ee?Xe&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,De,Qe,ue):t.texImage2D(n.TEXTURE_2D,be,O,De,Qe,ue);I.generateMipmaps=!1}else if(Ee){if(Ge){let be=Et(me);t.texStorage2D(n.TEXTURE_2D,_t,O,be.width,be.height)}Xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De,Qe,me)}else t.texImage2D(n.TEXTURE_2D,0,O,De,Qe,me);C(I)&&I.mipmapsAutoUpdate===!0&&A(we),Ne.__version=Pe.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function Ha(U,I,Q){if(I.image.length!==6)return;let we=xn(U,I),ye=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Q);let Pe=i.get(ye);if(ye.version!==Pe.__version||we===!0){t.activeTexture(n.TEXTURE0+Q);let Ne=Vt.getPrimaries(Vt.workingColorSpace),de=I.colorSpace===Ja?null:Vt.getPrimaries(I.colorSpace),me=I.colorSpace===Ja||Ne===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let De=I.isCompressedTexture||I.image[0].isCompressedTexture,Qe=I.image[0]&&I.image[0].isDataTexture,O=[];for(let Ye=0;Ye<6;Ye++)!De&&!Qe?O[Ye]=b(I.image[Ye],!0,a.maxCubemapSize):O[Ye]=Qe?I.image[Ye].image:I.image[Ye],O[Ye]=wt(I,O[Ye]);let ue=O[0],_e=r.convert(I.format,I.colorSpace),Ee=r.convert(I.type),Ge=R(I.internalFormat,_e,Ee,I.normalized,I.colorSpace),Xe=I.isVideoTexture!==!0,_t=Pe.__version===void 0||we===!0,be=ye.dataReady,Lt=T(I,ue);rn(n.TEXTURE_CUBE_MAP,I);let rt;if(I.isDepthTexture){if(Ge=w(I.format===cs,I.type),_t)if(Xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ge,ue.width,ue.height);else for(let Ye=0;Ye<6;Ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Ge,ue.width,ue.height,0,_e,Ee,null)}else if(De){Xe&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Ge,ue.width,ue.height);for(let Ye=0;Ye<6;Ye++){rt=O[Ye].mipmaps;for(let Dt=0;Dt<rt.length;Dt++){let si=rt[Dt];I.format!==Ia?_e!==null?Xe?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,0,0,si.width,si.height,_e,si.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,Ge,si.width,si.height,0,si.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,0,0,si.width,si.height,_e,Ee,si.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt,Ge,si.width,si.height,0,_e,Ee,si.data)}}}else{if(rt=I.mipmaps,Xe&&_t){rt.length>0&&Lt++;let Ye=Et(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Ge,Ye.width,Ye.height)}for(let Ye=0;Ye<6;Ye++)if(Qe){Xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,O[Ye].width,O[Ye].height,_e,Ee,O[Ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Ge,O[Ye].width,O[Ye].height,0,_e,Ee,O[Ye].data);for(let Dt=0;Dt<rt.length;Dt++){let wr=rt[Dt].image[Ye].image;Xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,0,0,wr.width,wr.height,_e,Ee,wr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,Ge,wr.width,wr.height,0,_e,Ee,wr.data)}}else{Xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,_e,Ee,O[Ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Ge,_e,Ee,O[Ye]);for(let Dt=0;Dt<rt.length;Dt++){let si=rt[Dt];Xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,0,0,_e,Ee,si.image[Ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Dt+1,Ge,_e,Ee,si.image[Ye])}}}C(I)&&I.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),Pe.__version=ye.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function kn(U,I,Q,we,ye,Pe){let Ne=r.convert(Q.format,Q.colorSpace),de=r.convert(Q.type),me=R(Q.internalFormat,Ne,de,Q.normalized,Q.colorSpace),De=i.get(I),Qe=i.get(Q);if(Qe.__renderTarget=I,!De.__hasExternalTextures){let O=Math.max(1,I.width>>Pe),ue=Math.max(1,I.height>>Pe);ye===n.TEXTURE_3D||ye===n.TEXTURE_2D_ARRAY?t.texImage3D(ye,Pe,me,O,ue,I.depth,0,Ne,de,null):t.texImage2D(ye,Pe,me,O,ue,0,Ne,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ze(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ye,Qe.__webglTexture,0,Dn(I)):(ye===n.TEXTURE_2D||ye>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,ye,Qe.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xr(U,I,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),I.depthBuffer){let we=I.depthTexture,ye=we&&we.isDepthTexture?we.type:null,Pe=w(I.stencilBuffer,ye),Ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ze(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dn(I),Pe,I.width,I.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dn(I),Pe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,U)}else{let we=I.textures;for(let ye=0;ye<we.length;ye++){let Pe=we[ye],Ne=r.convert(Pe.format,Pe.colorSpace),de=r.convert(Pe.type),me=R(Pe.internalFormat,Ne,de,Pe.normalized,Pe.colorSpace);ze(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dn(I),me,I.width,I.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dn(I),me,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,me,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ci(U,I,Q){let we=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=i.get(I.depthTexture);ye.__renderTarget=I;let Pe=we?I.depthTexture.image[0]:I.depthTexture.image;(!ye.__webglTexture||Pe.width!==I.width||Pe.height!==I.height)&&(Pe.width=I.width,Pe.height=I.height,I.depthTexture.needsUpdate=!0),we?Ae(I.depthTexture,0):Ie(I.depthTexture,0);let Ne=ye.__webglTexture,de=Dn(I),me=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,De=I.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===ts)ze(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,me,Ne,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,De,me,Ne,0);else if(I.depthTexture.format===cs)ze(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,De,me,Ne,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,De,me,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sa(U){let I=i.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let we=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),we){let ye=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,we.removeEventListener("dispose",ye)};we.addEventListener("dispose",ye),I.__depthDisposeCallback=ye}I.__boundDepthTexture=we}if(U.depthTexture&&!I.__autoAllocateDepthBuffer)if(Q)for(let we=0;we<6;we++)Ci(I.__webglFramebuffer[we],U,we);else U.texture.mipmaps.length>0?Ci(I.__webglFramebuffer[0],U,0):Ci(I.__webglFramebuffer,U,0);else if(Q){I.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[we]),I.__webglDepthbuffer[we]===void 0)I.__webglDepthbuffer[we]=n.createRenderbuffer(),xr(I.__webglDepthbuffer[we],U,!1);else{let ye=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=I.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,Pe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),xr(I.__webglDepthbuffer,U,!1);else{let ye=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ga(U,I,Q){let we=i.get(U);I!==void 0&&kn(we.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Sa(U)}function Wa(U){let I=U.texture,Q=i.get(U),we=i.get(I);U.addEventListener("dispose",H),N(U);let ye=U.textures,Pe=U.isWebGLCubeRenderTarget===!0,Ne=ye.length>1;if(Ne||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=I.version,s.memory.textures++),Pe){Q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(I.mipmaps.length>0){Q.__webglFramebuffer[de]=[];for(let me=0;me<I.mipmaps.length;me++)Q.__webglFramebuffer[de][me]=n.createFramebuffer()}else Q.__webglFramebuffer[de]=n.createFramebuffer()}else{if(I.mipmaps.length>0){Q.__webglFramebuffer=[];for(let de=0;de<I.mipmaps.length;de++)Q.__webglFramebuffer[de]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let de=0,me=ye.length;de<me;de++){let De=i.get(ye[de]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),s.memory.textures++)}if(U.samples>0&&ze(U)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let de=0;de<ye.length;de++){let me=ye[de];Q.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[de]);let De=r.convert(me.format,me.colorSpace),Qe=r.convert(me.type),O=R(me.internalFormat,De,Qe,me.normalized,me.colorSpace,U.isXRRenderTarget===!0),ue=Dn(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,O,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,Q.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),xr(Q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),rn(n.TEXTURE_CUBE_MAP,I);for(let de=0;de<6;de++)if(I.mipmaps.length>0)for(let me=0;me<I.mipmaps.length;me++)kn(Q.__webglFramebuffer[de][me],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,me);else kn(Q.__webglFramebuffer[de],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);C(I)?A(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let de=0,me=ye.length;de<me;de++){let De=ye[de],Qe=i.get(De),O=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Qe.__webglTexture),rn(O,De),kn(Q.__webglFramebuffer,U,De,n.COLOR_ATTACHMENT0+de,O,0),C(De)&&A(O)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,we.__webglTexture),rn(de,I),I.mipmaps.length>0)for(let me=0;me<I.mipmaps.length;me++)kn(Q.__webglFramebuffer[me],U,I,n.COLOR_ATTACHMENT0,de,me);else kn(Q.__webglFramebuffer,U,I,n.COLOR_ATTACHMENT0,de,0);C(I)?A(de):I.mipmaps.length>0&&n.texParameteri(de,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Sa(U)}function K(U){let I=U.textures;for(let Q=0,we=I.length;Q<we;Q++){let ye=I[Q];if(C(ye)&&ye.mipmapsAutoUpdate===!0){let Pe=_(U),Ne=i.get(ye).__webglTexture;t.bindTexture(Pe,Ne),A(Pe),t.unbindTexture()}}}let qa=[];function Ln(U){if(U.samples>0){if(ze(U)===!1){let I=U.textures,Q=U.width,we=U.height,ye=n.COLOR_BUFFER_BIT,Pe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(U),de=I.length>1;if(de)for(let De=0;De<I.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let De=0;De<I.length;De++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ye|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ye|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);let Qe=i.get(I[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,Q,we,0,0,Q,we,ye,n.NEAREST),l===!0&&(qa.length=0,qa.push(n.COLOR_ATTACHMENT0+De),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&qa.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qa))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let De=0;De<I.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);let Qe=i.get(I[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let I=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Dn(U){return Math.min(a.maxSamples,U.samples)}function ze(U){let I=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function mi(U){let I=s.render.frame;h.get(U)!==I&&(h.set(U,I),U.update())}function wt(U,I){let Q=U.colorSpace,we=U.format,ye=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==xl&&Q!==Ja&&(Vt.getTransfer(Q)===un?(we!==Ia||ye!==Ca)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",Q)),I}function Et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=he,this.getTextureUnits=Ce,this.setTextureUnits=Be,this.setTexture2D=Ie,this.setTexture2DArray=$e,this.setTexture3D=qe,this.setTextureCube=Ae,this.rebindTextures=Ga,this.setupRenderTarget=Wa,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ln,this.setupDepthRenderbuffer=Sa,this.setupFrameBufferTexture=kn,this.useMultisampledRTT=ze,this.dispose=Z}function y4(n,e){function t(i,a=Ja){let r,s=Vt.getTransfer(a);if(i===Ca)return n.UNSIGNED_BYTE;if(i===rp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kg)return n.BYTE;if(i===Lg)return n.SHORT;if(i===Vc)return n.UNSIGNED_SHORT;if(i===ap)return n.INT;if(i===Er)return n.UNSIGNED_INT;if(i===da)return n.FLOAT;if(i===Rr)return n.HALF_FLOAT;if(i===Ng)return n.ALPHA;if(i===Ug)return n.RGB;if(i===Ia)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===Fg)return n.RED;if(i===op)return n.RED_INTEGER;if(i===Co)return n.RG;if(i===lp)return n.RG_INTEGER;if(i===cp)return n.RGBA_INTEGER;if(i===wu||i===_u||i===bu||i===Su)if(s===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_u)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_u)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Su)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hp||i===up||i===fp||i===dp)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===up)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pp||i===mp||i===gp||i===yp||i===vp||i===Mu||i===xp)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pp||i===mp)return s===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yp)return r.COMPRESSED_R11_EAC;if(i===vp)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mu)return r.COMPRESSED_RG11_EAC;if(i===xp)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wp||i===_p||i===bp||i===Sp||i===Mp||i===Tp||i===Ap||i===Ep||i===Rp||i===Cp||i===Ip||i===Pp||i===kp||i===Lp)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_p)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ap)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ep)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ip)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dp||i===zp||i===Np)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Dp)return s===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Np)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Up||i===Fp||i===Tu||i===Op)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Up)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Op)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ml?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var v4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x4=`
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

}`,c1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new as({vertexShader:v4,fragmentShader:x4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new fu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h1=class extends ns{constructor(e,t){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new c1,y={},b=t.getContextAttributes(),C=null,A=null,_=[],R=[],w=new zt,T=null,N=null,D=new na;D.viewport=new dn;let B=new na;B.viewport=new dn;let H=[D,B],L=new jd,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Ie=_[ce];return Ie===void 0&&(Ie=new kc,_[ce]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ce){let Ie=_[ce];return Ie===void 0&&(Ie=new kc,_[ce]=Ie),Ie.getGripSpace()},this.getHand=function(ce){let Ie=_[ce];return Ie===void 0&&(Ie=new kc,_[ce]=Ie),Ie.getHandSpace()};function j(ce){let Ie=R.indexOf(ce.inputSource);if(Ie===-1)return;let $e=_[Ie];$e!==void 0&&($e.update(ce.inputSource,ce.frame,c||s),$e.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",J),a.removeEventListener("inputsourceschange",le);for(let ce=0;ce<_.length;ce++){let Ie=R[ce];Ie!==null&&(R[ce]=null,_[ce].disconnect(Ie))}V=null,Z=null,g.reset();for(let ce in y)delete y[ce];if(e.setRenderTarget(C),p=null,u=null,f=null,a=null,A=null,St.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),N!==null){let ce=N.camera;ce.fov=N.fov,ce.zoom=N.zoom,ce.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,i.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){o=ce,i.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return d},this.getSession=function(){return a},this.setSession=async function(ce){if(a=ce,a!==null){if(C=e.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",J),a.addEventListener("inputsourceschange",le),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $e=null,qe=null,Ae=null;b.depth&&(Ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$e=b.stencil?cs:ts,qe=b.stencil?Ml:Er);let yt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(yt),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new Ea(u.textureWidth,u.textureHeight,{format:Ia,type:Ca,depthTexture:new Bs(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,$e),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let $e={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,$e),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Ea(p.framebufferWidth,p.framebufferHeight,{format:Ia,type:Ca,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),St.setContext(a),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(ce){for(let Ie=0;Ie<ce.removed.length;Ie++){let $e=ce.removed[Ie],qe=R.indexOf($e);qe>=0&&(R[qe]=null,_[qe].disconnect($e))}for(let Ie=0;Ie<ce.added.length;Ie++){let $e=ce.added[Ie],qe=R.indexOf($e);if(qe===-1){for(let yt=0;yt<_.length;yt++)if(yt>=R.length){R.push($e),qe=yt;break}else if(R[yt]===null){R[yt]=$e,qe=yt;break}if(qe===-1)break}let Ae=_[qe];Ae&&Ae.connect($e)}}function $(ce,Ie){Ie===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Ie.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(a===null)return;let Ie=ce.near,$e=ce.far;g.texture!==null&&(g.depthNear>0&&(Ie=g.depthNear),g.depthFar>0&&($e=g.depthFar)),L.near=B.near=D.near=Ie,L.far=B.far=D.far=$e,(V!==L.near||Z!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,Z=L.far),L.layers.mask=ce.layers.mask|6,D.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let qe=ce.parent,Ae=L.cameras;$(L,qe);for(let yt=0;yt<Ae.length;yt++)$(Ae[yt],qe);L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&ce.isPerspectiveCamera&&(N={camera:ce,fov:ce.fov,zoom:ce.zoom}),he(ce,L,qe)};function he(ce,Ie,$e){$e===null?ce.matrix.copy(Ie.matrixWorld):(ce.matrix.copy($e.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Ie.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Ie.projectionMatrix),ce.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Dd*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ce){l=ce,u!==null&&(u.fixedFoveation=ce),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ce)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(ce){return y[ce]};let Ce=null;function Be(ce,Ie){if(h=Ie.getViewerPose(c||s),d=Ie,h!==null){let $e=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let qe=!1;$e.length!==L.cameras.length&&(L.cameras.length=0,qe=!0);for(let pt=0;pt<$e.length;pt++){let rn=$e[pt],xn=null;if(p!==null)xn=p.getViewport(rn);else{let Ri=f.getViewSubImage(u,rn);xn=Ri.viewport,pt===0&&(e.setRenderTargetTextures(A,Ri.colorTexture,Ri.depthStencilTexture),e.setRenderTarget(A))}let Yt=H[pt];Yt===void 0&&(Yt=new na,Yt.layers.enable(pt),Yt.viewport=new dn,H[pt]=Yt),Yt.matrix.fromArray(rn.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(rn.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(xn.x,xn.y,xn.width,xn.height),pt===0&&(L.matrix.copy(Yt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),qe===!0&&L.cameras.push(Yt)}let Ae=a.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let pt=f.getDepthInformation($e[0]);pt&&pt.isValid&&pt.texture&&g.init(pt,a.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let pt=0;pt<$e.length;pt++){let rn=$e[pt].camera;if(rn){let xn=y[rn];xn||(xn=new uu,y[rn]=xn);let Yt=f.getCameraImage(rn);xn.sourceTexture=Yt}}}}for(let $e=0;$e<_.length;$e++){let qe=R[$e],Ae=_[$e];qe!==null&&Ae!==void 0&&Ae.update(qe,Ie,c||s)}Ce&&Ce(ce,Ie),Ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ie}),d=null}let St=new p2;St.setAnimationLoop(Be),this.setAnimationLoop=function(ce){Ce=ce},this.dispose=function(){}}},w4=new Ct,M2=new At;M2.set(-1,0,0,0,1,0,0,0,1);function _4(n,e){function t(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function i(g,y){y.color.getRGB(g.fogColor.value,qg(n)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function a(g,y,b,C,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(g,y):y.isMeshLambertMaterial?(r(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(g,y),f(g,y)):y.isMeshPhongMaterial?(r(g,y),h(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(g,y),u(g,y),y.isMeshPhysicalMaterial&&p(g,y,A)):y.isMeshMatcapMaterial?(r(g,y),d(g,y)):y.isMeshDepthMaterial?r(g,y):y.isMeshDistanceMaterial?(r(g,y),x(g,y)):y.isMeshNormalMaterial?r(g,y):y.isLineBasicMaterial?(s(g,y),y.isLineDashedMaterial&&o(g,y)):y.isPointsMaterial?l(g,y,b,C):y.isSpriteMaterial?c(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,t(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===ia&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,t(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===ia&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,t(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,t(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);let b=e.get(y),C=b.envMap,A=b.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(w4.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(M2),g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,g.aoMapTransform))}function s(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform))}function o(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function l(g,y,b,C){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*b,g.scale.value=C*.5,y.map&&(g.map.value=y.map,t(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function c(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function h(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function f(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function u(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function p(g,y,b){g.ior.value=y.ior,y.diffuseRoughness>0&&(g.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ia&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.retroreflectivity>0&&(g.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,y){y.matcap&&(g.matcap.value=y.matcap)}function x(g,y){let b=e.get(y).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function b4(n,e,t,i){let a={},r={};function s(b,C){let A=C.program;i.uniformBlockBinding(b,A,a[b.id])}function o(b,C){let A=a[b.id];A===void 0&&(d(b),A=l(b),a[b.id]=A,b.addEventListener("dispose",g));let _=C.program;i.updateUBOMapping(b,_);let R=e.render.frame;r[b.id]!==R&&(c(b),r[b.id]=R)}function l(b){let C=n.createBuffer(),A=b.__size,_=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,A,_),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(b){let C=a[b.id],A=b.uniforms,_=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let R=0,w=A.length;R<w;R++){let T=A[R];if(Array.isArray(T))for(let N=0,D=T.length;N<D;N++)h(T[N],R,N,_);else h(T,R,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,C,A,_){if(u(b,C,A,_)===!0){let R=b.__offset,w=b.value;if(Array.isArray(w)){let T=0;for(let N=0;N<w.length;N++){let D=w[N],B=x(D,!0);f(D,b.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(w,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,b.__data)}}function f(b,C,A){typeof b=="number"||typeof b=="boolean"?C[A]=b:b.isMatrix3?(C[A]=b.elements[0],C[A+1]=b.elements[1],C[A+2]=b.elements[2],C[A+3]=0,C[A+4]=b.elements[3],C[A+5]=b.elements[4],C[A+6]=b.elements[5],C[A+7]=0,C[A+8]=b.elements[6],C[A+9]=b.elements[7],C[A+10]=b.elements[8],C[A+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-A),A):b.toArray(C,A)}function u(b,C,A,_){let R=b.value,w=C+"_"+A;if(Array.isArray(R)){_[w]===void 0&&(_[w]=[]);let T=_[w],N=!1;for(let D=0;D<R.length;D++)p(R[D],T,D)===!0&&(N=!0);return N}return p(R,_,w)}function p(b,C,A){if(C[A]===void 0)return typeof b=="number"||typeof b=="boolean"?C[A]=b:ArrayBuffer.isView(b)?C[A]=b.slice():C[A]=b.clone(),!0;{let _=C[A];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return C[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(_.equals(b)===!1)return _.copy(b),!0}}return!1}function d(b){let C=b.uniforms,A=0,_=16;for(let w=0,T=C.length;w<T;w++){let N=Array.isArray(C[w])?C[w]:[C[w]];for(let D=0,B=N.length;D<B;D++){let H=N[D],L=Array.isArray(H.value)?H.value:[H.value],V=Array.isArray(C[w])||Array.isArray(H.value),Z=A;for(let J=0,le=L.length;J<le;J++){let $=L[J],he=x($,V),Ce=A%_,Be=Ce%he.boundary,St=Ce+Be;A+=Be,St!==0&&_-St<he.storage&&(A+=_-St),J===0&&(Z=A),A+=he.storage}let j=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new j((A-Z)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Z}}let R=A%_;return R>0&&(A+=_-R),b.__size=A,b.__cache={},this}function x(b,C){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(b){let C=b.target;C.removeEventListener("dispose",g),n.deleteBuffer(a[C.id]),delete a[C.id],delete r[C.id]}function y(){for(let b in a)n.deleteBuffer(a[b]);a={},r={}}return{bind:s,update:o,dispose:y}}var S4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function M4(){return hs===null&&(hs=new Nc(S4,16,16,Co,Rr),hs.name="DFG_LUT",hs.minFilter=Ii,hs.magFilter=Ii,hs.wrapS=Qr,hs.wrapT=Qr,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var Xp=class{constructor(e={}){let{canvas:t=Ox(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ca}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let x=p,g=new Set([cp,lp,op]),y=new Set([Ca,Er,Vc,Ml,rp,sp]),b=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,R=null,w=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,H=null,L=null,V=null,Z=null;this._outputColorSpace=Aa;let j=0,J=0,le=null,$=-1,he=null,Ce=new dn,Be=new dn,St=null,ce=new tn(0),Ie=0,$e=t.width,qe=t.height,Ae=1,yt=null,Hn=null,pt=new dn(0,0,$e,qe),rn=new dn(0,0,$e,qe),xn=!1,Yt=new bl,Ri=new Fd,Gn=!1,Ha=!1,kn=new Ct,xr=new W,Ci=new dn,Sa={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ga=!1;function Wa(){return le===null?Ae:1}let K=i;function qa(P,q){return t.getContext(P,q)}let Ln,Dn,ze,mi,wt,Et,U,I,Q,we,ye,Pe,Ne,de,me,De,Qe,O,ue,_e,Ee,Ge,Xe;try{let P={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),K===null){let q="webgl2";if(K=qa(q,P),K===null)throw qa(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(P){throw t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),vt("WebGLRenderer: "+P.message),P}function _t(){Ln=new zT(K),Ln.init(),Ee=new y4(K,Ln),Dn=new MT(K,Ln,e,Ee),ze=new m4(K,Ln),Dn.reversedDepthBuffer&&u&&ze.buffers.depth.setReversed(!0),L=K.createFramebuffer(),V=K.createFramebuffer(),Z=K.createFramebuffer(),mi=new FT(K),wt=new t4,Et=new g4(K,Ln,ze,wt,Dn,Ee,mi),U=new DT(D),I=new US(K),Ge=new bT(K,I),Q=new NT(K,I,mi,Ge),we=new BT(K,Q,I,Ge,mi),O=new OT(K,Dn,Et),me=new TT(wt),ye=new e4(D,U,Ln,Dn,Ge,me),Pe=new _4(D,wt),Ne=new i4,de=new c4(Ln),Qe=new _T(D,U,ze,we,d,l),De=new p4(D,we,Dn),Xe=new b4(K,mi,Dn,ze),ue=new ST(K,Ln,mi),_e=new UT(K,Ln,mi),mi.programs=ye.programs,D.capabilities=Dn,D.extensions=Ln,D.properties=wt,D.renderLists=Ne,D.shadowMap=De,D.state=ze,D.info=mi}x!==Ca&&(N=new HT(x,t.width,t.height,o,a,r));let be=new h1(D,K);this.xr=be,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=Ln.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ln.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(P){P===void 0||P===Ae||(Ae=P,this.setSize($e,qe,!1))},this.getSize=function(P){return P.set($e,qe)},this.setSize=function(P,q,ae=!0){if(be.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=P,qe=q,t.width=Math.floor(P*Ae),t.height=Math.floor(q*Ae),ae===!0&&(t.style.width=P+"px",t.style.height=q+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set($e*Ae,qe*Ae).floor()},this.setDrawingBufferSize=function(P,q,ae){$e=P,qe=q,Ae=ae,t.width=Math.floor(P*ae),t.height=Math.floor(q*ae),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,P,q)},this.setEffects=function(P){if(x===Ca){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let q=0;q<P.length;q++)if(P[q].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Ce)},this.getViewport=function(P){return P.copy(pt)},this.setViewport=function(P,q,ae,ee){P.isVector4?pt.set(P.x,P.y,P.z,P.w):pt.set(P,q,ae,ee),ze.viewport(Ce.copy(pt).multiplyScalar(Wa()).round())},this.getScissor=function(P){return P.copy(rn)},this.setScissor=function(P,q,ae,ee){P.isVector4?rn.set(P.x,P.y,P.z,P.w):rn.set(P,q,ae,ee),ze.scissor(Be.copy(rn).multiplyScalar(Wa()).round())},this.getScissorTest=function(){return xn},this.setScissorTest=function(P){ze.setScissorTest(xn=P)},this.setOpaqueSort=function(P){yt=P},this.setTransparentSort=function(P){Hn=P},this.getClearColor=function(P){return P.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ae=!0){let ee=0;if(P){let te=!1;if(le!==null){let Ue=le.texture.format;te=g.has(Ue)}if(te){let Ue=le.texture.type,et=y.has(Ue),Fe=Qe.getClearColor(),Ke=Qe.getClearAlpha(),ut=Fe.r,Mt=Fe.g,Zt=Fe.b;et?(b[0]=ut,b[1]=Mt,b[2]=Zt,b[3]=Ke,K.clearBufferuiv(K.COLOR,0,b)):(C[0]=ut,C[1]=Mt,C[2]=Zt,C[3]=Ke,K.clearBufferiv(K.COLOR,0,C))}else ee|=K.COLOR_BUFFER_BIT}q&&(ee|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&K.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),H=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),N!==null&&N.dispose(),Qe.dispose(),Ne.dispose(),de.dispose(),Et.dispose(),wt.dispose(),U.dispose(),we.dispose(),Q.dispose(),Ge.dispose(),Xe.dispose(),ye.dispose(),be.dispose(),be.removeEventListener("sessionstart",Av),be.removeEventListener("sessionend",Ev),hl.stop()};function Lt(P){P.preventDefault(),Gg("WebGLRenderer: Context Lost."),B=!0}function rt(){Gg("WebGLRenderer: Context Restored."),B=!1;let P=mi.autoReset,q=De.enabled,ae=De.autoUpdate,ee=De.needsUpdate,te=De.type;_t(),mi.autoReset=P,De.enabled=q,De.autoUpdate=ae,De.needsUpdate=ee,De.type=te}function Ye(P){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Dt(P){let q=P.target;q.removeEventListener("dispose",Dt),si(q)}function si(P){wr(P),wt.remove(P)}function wr(P){let q=wt.get(P).programs;q!==void 0&&(q.forEach(function(ae){ye.releaseProgram(ae)}),(P.isShaderMaterial||P.isNodeMaterial)&&ye.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ae,ee,te,Ue){q===null&&(q=Sa);let et=te.isMesh&&te.matrixWorld.determinantAffine()<0,Fe=B3(P,q,ae,ee,te);ze.setMaterial(ee,et);let Ke=ae.index,ut=1;if(ee.wireframe===!0){if(Ke=Q.getWireframeAttribute(ae),Ke===void 0)return;ut=2}let Mt=ae.drawRange,Zt=ae.attributes.position,at=Mt.start*ut,Bt=(Mt.start+Mt.count)*ut;Ue!==null&&(at=Math.max(at,Ue.start*ut),Bt=Math.min(Bt,(Ue.start+Ue.count)*ut)),Ke!==null?(at=Math.max(at,0),Bt=Math.min(Bt,Ke.count)):Zt!=null&&(at=Math.max(at,0),Bt=Math.min(Bt,Zt.count));let Wn=Bt-at;if(Wn<0||Wn===1/0)return;Ge.setup(te,ee,Fe,ae,Ke);let Mn,wn=ue;if(Ke!==null&&(Mn=I.get(Ke),wn=_e,wn.setIndex(Mn)),te.isMesh)ee.wireframe===!0?(ze.setLineWidth(ee.wireframeLinewidth*Wa()),wn.setMode(K.LINES)):wn.setMode(K.TRIANGLES);else if(te.isLine){let Fi=ee.linewidth;Fi===void 0&&(Fi=1),ze.setLineWidth(Fi*Wa()),te.isLineSegments?wn.setMode(K.LINES):te.isLineLoop?wn.setMode(K.LINE_LOOP):wn.setMode(K.LINE_STRIP)}else te.isPoints?wn.setMode(K.POINTS):te.isSprite&&wn.setMode(K.TRIANGLES);if(te.isBatchedMesh)if(Ln.get("WEBGL_multi_draw"))wn.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Fi=te._multiDrawStarts,tt=te._multiDrawCounts,ta=te._multiDrawCount,on=Ke?I.get(Ke).bytesPerElement:1,ul=wt.get(ee).currentProgram.getUniforms();for(let Oi=0;Oi<ta;Oi++)ul.setValue(K,"_gl_DrawID",Oi),wn.render(Fi[Oi]/on,tt[Oi])}else if(te.isInstancedMesh)wn.renderInstances(at,Wn,te.count);else if(ae.isInstancedBufferGeometry){let Fi=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,tt=Math.min(ae.instanceCount,Fi);wn.renderInstances(at,Wn,tt)}else wn.render(at,Wn)};function Tv(P,q,ae,ee){H!==null&&P.isNodeMaterial&&H.setObject(ee,P),Gn===!0&&me.setState(P,ae,!1),P.transparent===!0&&P.side===Hi&&P.forceSinglePass===!1?(P.side=ia,P.needsUpdate=!0,Jh(P,q,ee),P.side=Eo,P.needsUpdate=!0,Jh(P,q,ee),P.side=Hi):Jh(P,q,ee)}this.compile=function(P,q,ae=null){ae===null&&(ae=P),H!==null&&H.renderStart(P,q,ae),R=de.get(ae),R.init(q),T.push(R),ae.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),P!==ae&&P.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),Ha=this.localClippingEnabled,Gn=me.init(this.clippingPlanes,Ha),Gn===!0&&me.setGlobalState(this.clippingPlanes,q),H!==null&&De.render(R.state.shadowsArray,ae,q);let ee=new Set;return P.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ue=te.material;if(Ue)if(Array.isArray(Ue))for(let et=0;et<Ue.length;et++){let Fe=Ue[et];Tv(Fe,ae,q,te),ee.add(Fe)}else Tv(Ue,ae,q,te),ee.add(Ue)}),R=T.pop(),H!==null&&H.renderEnd(),ee},this.compileAsync=function(P,q,ae=null){let ee=this.compile(P,q,ae);return new Promise(te=>{function Ue(){if(ee.forEach(function(et){let Ke=wt.get(et).currentProgram;(Ke===void 0||Ke.isReady())&&ee.delete(et)}),ee.size===0){te(P);return}setTimeout(Ue,10)}Ln.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Om=null;function F3(P){Om&&Om(P)}function Av(){hl.stop()}function Ev(){hl.start()}let hl=new p2;hl.setAnimationLoop(F3),typeof self<"u"&&hl.setContext(self),this.setAnimationLoop=function(P){Om=P,be.setAnimationLoop(P),P===null?hl.stop():hl.start()},be.addEventListener("sessionstart",Av),be.addEventListener("sessionend",Ev),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(P,q);let ae=be.enabled===!0&&be.isPresenting===!0,ee=N!==null&&(le===null||ae)&&N.begin(D,le);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(q),q=be.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,q,le),R=de.get(P,T.length),R.init(q),R.state.textureUnits=Et.getTextureUnits(),T.push(R),kn.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ri.setFromArrayCamera(q):Yt.setFromProjectionMatrix(kn,Ya,q.reversedDepth),Ha=this.localClippingEnabled,Gn=me.init(this.clippingPlanes,Ha),_=Ne.get(P,w.length),_.init(),w.push(_),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let et=D.xr.getDepthSensingMesh();et!==null&&Bm(et,q,-1/0,D.sortObjects)}Bm(P,q,0,D.sortObjects),_.finish(),H!==null&&H.updateLights(R.state.lightsArray),D.sortObjects===!0&&_.sort(yt,Hn),Ga=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ga&&Qe.addToRenderList(_,P),this.info.autoReset===!0&&this.info.reset(),Gn===!0&&me.beginShadows();let te=R.state.shadowsArray;if(De.render(te,P,q),Gn===!0&&me.endShadows(),(ee&&N.hasRenderPass())===!1){let et=_.opaque,Fe=_.transmissive;if(R.setupLights(),q.isArrayCamera){let Ke=q.cameras;if(Fe.length>0)for(let ut=0,Mt=Ke.length;ut<Mt;ut++){let Zt=Ke[ut];Cv(et,Fe,P,Zt)}Ga&&Qe.render(P);for(let ut=0,Mt=Ke.length;ut<Mt;ut++){let Zt=Ke[ut];Rv(_,P,Zt,Zt.viewport)}}else Fe.length>0&&Cv(et,Fe,P,q),Ga&&Qe.render(P),Rv(_,P,q)}le!==null&&J===0&&(Et.updateMultisampleRenderTarget(le),Et.updateRenderTargetMipmap(le)),ee&&N.end(D),P.isScene===!0&&P.onAfterRender(D,P,q),Ge.resetDefaultState(),$=-1,he=null,T.pop(),T.length>0?(R=T[T.length-1],Et.setTextureUnits(R.state.textureUnits),Gn===!0&&me.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,H!==null&&H.renderEnd()};function Bm(P,q,ae,ee){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)R.pushLight(P),P.castShadow&&R.pushShadow(P);else if(P.isSprite){let et=q.isArrayCamera?Ri:Yt;if(!P.frustumCulled||P.intersectsFrustum(et)){ee&&Ci.setFromMatrixPosition(P.matrixWorld).applyMatrix4(kn);let Fe=we.update(P),Ke=P.material;Ke.visible&&_.push(P,Fe,Ke,ae,Ci.z,null,q)}}else if(P.isMesh||P.isLine||P.isPoints){let et=q.isArrayCamera?Ri:Yt;if(!P.frustumCulled||P.intersectsFrustum(et)){let Fe=we.update(P),Ke=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ci.copy(P.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ci.copy(Fe.boundingSphere.center)),Ci.applyMatrix4(P.matrixWorld).applyMatrix4(kn)),Array.isArray(Ke)){let ut=Fe.groups;for(let Mt=0,Zt=ut.length;Mt<Zt;Mt++){let at=ut[Mt],Bt=Ke[at.materialIndex];Bt&&Bt.visible&&_.push(P,Fe,Bt,ae,Ci.z,at,q)}}else Ke.visible&&_.push(P,Fe,Ke,ae,Ci.z,null,q)}}}let Ue=P.children;for(let et=0,Fe=Ue.length;et<Fe;et++)Bm(Ue[et],q,ae,ee)}function Rv(P,q,ae,ee){let{opaque:te,transmissive:Ue,transparent:et}=P;R.setupLightsView(ae),Gn===!0&&me.setGlobalState(D.clippingPlanes,ae),ee&&ze.viewport(Ce.copy(ee)),te.length>0&&$f(te,q,ae),Ue.length>0&&$f(Ue,q,ae),et.length>0&&$f(et,q,ae),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Cv(P,q,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ee.id]===void 0){let at=Ln.has("EXT_color_buffer_half_float")||Ln.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ee.id]=new Ea(1,1,{generateMipmaps:!0,type:at?Rr:Ca,minFilter:ls,samples:Math.max(4,Dn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let Ue=R.state.transmissionRenderTarget[ee.id],et=ee.viewport||Ce;Ue.setSize(et.z*D.transmissionResolutionScale,et.w*D.transmissionResolutionScale);let Fe=D.getRenderTarget(),Ke=D.getActiveCubeFace(),ut=D.getActiveMipmapLevel();D.setRenderTarget(Ue),D.getClearColor(ce),Ie=D.getClearAlpha(),Ie<1&&D.setClearColor(16777215,.5),D.clear(),Ga&&Qe.render(ae);let Mt=D.toneMapping;D.toneMapping=os;let Zt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),R.setupLightsView(ee),Gn===!0&&me.setGlobalState(D.clippingPlanes,ee),$f(P,ae,ee),Et.updateMultisampleRenderTarget(Ue),Et.updateRenderTargetMipmap(Ue),Ln.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Bt=0,Wn=q.length;Bt<Wn;Bt++){let Mn=q[Bt],{object:wn,geometry:Fi,material:tt,group:ta}=Mn;if(tt.side===Hi&&wn.layers.test(ee.layers)){let on=tt.side;tt.side=ia,tt.needsUpdate=!0,Iv(wn,ae,ee,Fi,tt,ta),tt.side=on,tt.needsUpdate=!0,at=!0}}at===!0&&(Et.updateMultisampleRenderTarget(Ue),Et.updateRenderTargetMipmap(Ue))}D.setRenderTarget(Fe,Ke,ut),D.setClearColor(ce,Ie),Zt!==void 0&&(ee.viewport=Zt),D.toneMapping=Mt}function $f(P,q,ae){let ee=q.isScene===!0?q.overrideMaterial:null;for(let te=0,Ue=P.length;te<Ue;te++){let et=P[te],{object:Fe,geometry:Ke,group:ut}=et,Mt=et.material;Mt.allowOverride===!0&&ee!==null&&(Mt=ee),Fe.layers.test(ae.layers)&&Iv(Fe,q,ae,Ke,Mt,ut)}}function Iv(P,q,ae,ee,te,Ue){H!==null&&te.isNodeMaterial&&H.setObject(P,te),P.onBeforeRender(D,q,ae,ee,te,Ue),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),te.onBeforeRender(D,q,ae,ee,P,Ue),te.transparent===!0&&te.side===Hi&&te.forceSinglePass===!1?(te.side=ia,te.needsUpdate=!0,D.renderBufferDirect(ae,q,ee,te,P,Ue),te.side=Eo,te.needsUpdate=!0,D.renderBufferDirect(ae,q,ee,te,P,Ue),te.side=Hi):D.renderBufferDirect(ae,q,ee,te,P,Ue),P.onAfterRender(D,q,ae,ee,te,Ue)}function Pv(P){let q=0;for(let ae of P)ae.texture!==null&&q++;return q}function Jh(P,q,ae){q.isScene!==!0&&(q=Sa);let ee=wt.get(P),te=R.state.lights,Ue=R.state.shadowsArray,et=te.state.version,Fe=ye.getParameters(P,te.state,Ue,q,ae,R.state.lightProbeGridArray),Ke=ye.getProgramCacheKey(Fe),ut=ee.programs;ee.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?q.environment:null,ee.fog=q.fog;let Mt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ee.envMap=U.get(P.envMap||ee.environment,Mt),ee.envMapRotation=ee.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,ut===void 0&&(P.addEventListener("dispose",Dt),ut=new Map,ee.programs=ut,ee.programVariants=new Map);let Zt=ut.get(Ke);if(Zt!==void 0){if(ee.currentProgram===Zt&&ee.lightsStateVersion===et)return Lv(P,Fe),Zt}else Fe.uniforms=ye.getUniforms(P),H!==null&&P.isNodeMaterial&&H.build(P,ae,Fe),P.onBeforeCompile(Fe,D),Zt=ye.acquireProgram(Fe,Ke),ut.set(Ke,Zt),ee.uniforms=Fe.uniforms;let at=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(at.clippingPlanes=me.uniform),Lv(P,Fe),ee.needsLights=H3(P),ee.lightsStateVersion=et,ee.needsLights&&(at.ambientLightColor.value=te.state.ambient,at.sunLights.value=te.state.sun,at.sunLightShadows.value=te.state.sunShadow,at.directionalLights.value=te.state.directional,at.directionalLightShadows.value=te.state.directionalShadow,at.spotLights.value=te.state.spot,at.spotLightShadows.value=te.state.spotShadow,at.rectAreaLights.value=te.state.rectArea,at.ltc_1.value=te.state.rectAreaLTC1,at.ltc_2.value=te.state.rectAreaLTC2,at.pointLights.value=te.state.point,at.pointLightShadows.value=te.state.pointShadow,at.hemisphereLights.value=te.state.hemi,at.sunShadowMatrix.value=te.state.sunShadowMatrix,at.sunShadowCascade.value=te.state.sunShadowCascade,at.directionalShadowMatrix.value=te.state.directionalShadowMatrix,at.spotLightMatrix.value=te.state.spotLightMatrix,at.spotLightMap.value=te.state.spotLightMap,at.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=Pv(R.state.lightProbeGridArray),ee.currentProgram=Zt,ee.uniformsList=null,Zt}function O3(P,q,ae,ee,te){let Ue=wt.get(P),et=Ue.currentProgram.id+","+ee+","+te,Fe=Ue.programVariants.get(et);return Fe===void 0?(Fe=Jh(P,q,ae),Ue.programVariants.set(et,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ee,Ue.toneMapping=te),Fe}function kv(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=Hc.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Lv(P,q){let ae=wt.get(P);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function B3(P,q,ae,ee,te){q.isScene!==!0&&(q=Sa),Et.resetTextureUnits();let Ue=q.fog,et=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?q.environment:null,Fe=le===null?D.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Vt.workingColorSpace,Ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ut=U.get(ee.envMap||et,Ke),Mt=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Zt=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),at=!!ae.morphAttributes.position,Bt=!!ae.morphAttributes.normal,Wn=!!ae.morphAttributes.color,Mn=os;ee.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Mn=D.toneMapping);let wn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Fi=wn!==void 0?wn.length:0,tt=wt.get(ee),ta=R.state.lights;if(Gn===!0&&(Ha===!0||P!==he)){let Rn=P===he&&ee.id===$;me.setState(ee,P,Rn)}let on=!1,ul=!1;ee.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==ta.state.version||te.isBatchedMesh&&tt.batching===!1||!te.isBatchedMesh&&tt.batching===!0||te.isBatchedMesh&&tt.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&tt.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&tt.instancing===!1||!te.isInstancedMesh&&tt.instancing===!0||te.isSkinnedMesh&&tt.skinning===!1||!te.isSkinnedMesh&&tt.skinning===!0||te.isInstancedMesh&&tt.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&tt.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&tt.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&tt.instancingMorph===!1&&te.morphTexture!==null||tt.envMap!==ut||ee.fog===!0&&tt.fog!==Ue||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==me.numPlanes||tt.numIntersection!==me.numIntersection)||tt.vertexAlphas!==Mt||tt.vertexTangents!==Zt||tt.morphTargets!==at||tt.morphNormals!==Bt||tt.morphColors!==Wn||tt.morphTargetsCount!==Fi||tt.numLightProbeGrids!==Pv(R.state.lightProbeGridArray)?on=!0:(tt.outputColorSpace!==Fe||tt.toneMapping!==Mn)&&(ul=!0):(on=!0,tt.__version=ee.version);let Oi=tt.currentProgram;(on===!0||ul===!0)&&(Oi=ul===!0?O3(ee,q,te,Fe,Mn):Jh(ee,q,te),H&&ee.isNodeMaterial&&H.onUpdateProgram(ee,Oi,tt));let jf=!1,go=!1,fl=!1,en=Oi.getUniforms(),Mi=tt.uniforms;if(ze.useProgram(Oi.program)&&(jf=!0,go=!0,fl=!0),ee.id!==$&&($=ee.id,go=!0),jf||he!==P){ze.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),en.setValue(K,"projectionMatrix",P.projectionMatrix),en.setValue(K,"viewMatrix",P.matrixWorldInverse);let gi=en.map.cameraPosition;gi!==void 0&&gi.setValue(K,xr.setFromMatrixPosition(P.matrixWorld)),Dn.logarithmicDepthBuffer&&en.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&en.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),he!==P&&(he=P,go=!0,fl=!0)}if(tt.needsLights&&(ta.state.sunShadowMap.length>0&&en.setValue(K,"sunShadowMap",ta.state.sunShadowMap,Et),ta.state.directionalShadowMap.length>0&&en.setValue(K,"directionalShadowMap",ta.state.directionalShadowMap,Et),ta.state.spotShadowMap.length>0&&en.setValue(K,"spotShadowMap",ta.state.spotShadowMap,Et),ta.state.pointShadowMap.length>0&&en.setValue(K,"pointShadowMap",ta.state.pointShadowMap,Et)),te.isSkinnedMesh){en.setOptional(K,te,"bindMatrix"),en.setOptional(K,te,"bindMatrixInverse");let Rn=te.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),en.setValue(K,"boneTexture",Rn.boneTexture,Et))}te.isBatchedMesh&&(en.setOptional(K,te,"batchingTexture"),en.setValue(K,"batchingTexture",te._matricesTexture,Et),en.setOptional(K,te,"batchingIdTexture"),en.setValue(K,"batchingIdTexture",te._indirectTexture,Et),en.setOptional(K,te,"batchingColorTexture"),te._colorsTexture!==null&&en.setValue(K,"batchingColorTexture",te._colorsTexture,Et));let _r=ae.morphAttributes;if((_r.position!==void 0||_r.normal!==void 0||_r.color!==void 0)&&O.update(te,ae,Oi),(go||tt.receiveShadow!==te.receiveShadow)&&(tt.receiveShadow=te.receiveShadow,en.setValue(K,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&q.environment!==null&&(Mi.envMapIntensity.value=q.environmentIntensity),Mi.dfgLUT!==void 0&&(Mi.dfgLUT.value=M4()),go){if(en.setValue(K,"toneMappingExposure",D.toneMappingExposure),tt.needsLights&&V3(Mi,fl),Ue&&ee.fog===!0&&Pe.refreshFogUniforms(Mi,Ue),Pe.refreshMaterialUniforms(Mi,ee,Ae,qe,R.state.transmissionRenderTarget[P.id]),tt.needsLights&&tt.numLightProbeGrids>0){let Rn=A,gi=0;for(let Jr of R.state.lightProbeGridArray)Jr.texture!==null&&(Rn.textures[gi]=Jr.texture,Rn.min[gi]=Jr.boundingBox.min,Rn.max[gi]=Jr.boundingBox.max,Rn.resolution[gi]=Jr.resolution,Rn.intensity[gi]=Jr.intensity,gi++);for(let Jr in Rn)Rn[Jr].length=gi;Mi.probesSH.value=Rn.textures,Mi.probesMin.value=Rn.min,Mi.probesMax.value=Rn.max,Mi.probesResolution.value=Rn.resolution,Mi.probesIntensity.value=Rn.intensity}Hc.upload(K,kv(tt),Mi,Et)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Hc.upload(K,kv(tt),Mi,Et),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&en.setValue(K,"center",te.center),en.setValue(K,"modelViewMatrix",te.modelViewMatrix),en.setValue(K,"normalMatrix",te.normalMatrix),en.setValue(K,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Rn=ee.uniformsGroups;for(let gi=0,Jr=Rn.length;gi<Jr;gi++){let zv=Rn[gi];Xe.update(zv,Oi),Xe.bind(zv,Oi)}}return Oi}function V3(P,q){P.ambientLightColor.needsUpdate=q,P.sunLights.needsUpdate=q,P.sunLightShadows.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function H3(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(P,q,ae){let ee=wt.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),wt.get(P.texture).__webglTexture=q,wt.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){let ae=wt.get(P);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ae=0){le=P,j=q,J=ae;let ee=null,te=!1,Ue=!1;if(P){let Fe=wt.get(P);if(Fe.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(K.FRAMEBUFFER,Fe.__webglFramebuffer),Ce.copy(P.viewport),Be.copy(P.scissor),St=P.scissorTest,ze.viewport(Ce),ze.scissor(Be),ze.setScissorTest(St),$=-1;return}else if(Fe.__webglFramebuffer===void 0)Et.setupRenderTarget(P);else if(Fe.__hasExternalTextures)Et.rebindTextures(P,wt.get(P.texture).__webglTexture,wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Mt=P.depthTexture;if(Fe.__boundDepthTexture!==Mt){if(Mt!==null&&wt.has(Mt)&&(P.width!==Mt.image.width||P.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(P)}}let Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ue=!0);let ut=wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ut[q])?ee=ut[q][ae]:ee=ut[q],te=!0):P.samples>0&&Et.useMultisampledRTT(P)===!1?ee=wt.get(P).__webglMultisampledFramebuffer:Array.isArray(ut)?ee=ut[ae]:ee=ut,Ce.copy(P.viewport),Be.copy(P.scissor),St=P.scissorTest}else Ce.copy(pt).multiplyScalar(Ae).round(),Be.copy(rn).multiplyScalar(Ae).round(),St=xn;if(ae!==0&&(ee=L),ze.bindFramebuffer(K.FRAMEBUFFER,ee)&&ze.drawBuffers(P,ee),ze.viewport(Ce),ze.scissor(Be),ze.setScissorTest(St),te){let Fe=wt.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,ae)}else if(Ue){let Fe=q;for(let Ke=0;Ke<P.textures.length;Ke++){let ut=wt.get(P.textures[Ke]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ke,ut.__webglTexture,ae,Fe)}}else if(P!==null&&ae!==0){let Fe=wt.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Fe.__webglTexture,ae)}$=-1};function Dv(P){let q=wt.get(P);return(q.__readFormat!==P.format||q.__readType!==P.type)&&(q.__readFormat=P.format,q.__readType=P.type,q.__formatReadable=Dn.textureFormatReadable(P.format),q.__typeReadable=Dn.textureTypeReadable(P.type)),q}this.readRenderTargetPixels=function(P,q,ae,ee,te,Ue,et,Fe=0){if(!(P&&P.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke){let ut=ze.getBoundFramebuffer(K.READ_FRAMEBUFFER);ze.bindFramebuffer(K.READ_FRAMEBUFFER,Ke);try{let Mt=P.textures[Fe],Zt=Mt.format,at=Mt.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Fe);let Bt=Dv(Mt);if(Bt.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-ee&&ae>=0&&ae<=P.height-te&&K.readPixels(q,ae,ee,te,Ee.convert(Zt),Ee.convert(at),Ue)}finally{ze.bindFramebuffer(K.READ_FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(P,q,ae,ee,te,Ue,et,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke)if(q>=0&&q<=P.width-ee&&ae>=0&&ae<=P.height-te){let ut=ze.getBoundFramebuffer(K.READ_FRAMEBUFFER);ze.bindFramebuffer(K.READ_FRAMEBUFFER,Ke);let Mt=P.textures[Fe],Zt=Mt.format,at=Mt.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Fe);let Bt=Dv(Mt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Wn),K.bufferData(K.PIXEL_PACK_BUFFER,Ue.byteLength,K.STREAM_READ),K.readPixels(q,ae,ee,te,Ee.convert(Zt),Ee.convert(at),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),ze.bindFramebuffer(K.READ_FRAMEBUFFER,ut);let Mn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Vx(K,Mn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Wn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ue),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Wn),K.deleteSync(Mn),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,ae=0){let ee=Math.pow(2,-ae),te=Math.floor(P.image.width*ee),Ue=Math.floor(P.image.height*ee),et=q!==null?q.x:0,Fe=q!==null?q.y:0;Et.setTexture2D(P,0),ze.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,ae,0,0,et,Fe,te,Ue),ze.unbindTexture()},this.copyTextureToTexture=function(P,q,ae=null,ee=null,te=0,Ue=0){let et,Fe,Ke,ut,Mt,Zt,at,Bt,Wn,Mn=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(ae!==null)et=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,Ke=ae.isBox3?ae.max.z-ae.min.z:1,ut=ae.min.x,Mt=ae.min.y,Zt=ae.isBox3?ae.min.z:0;else{let en=Math.pow(2,-te);et=Math.floor(P.width*en),Fe=Math.floor(P.height*en),P.isDataArrayTexture?Ke=Mn.depth:P.isData3DTexture?Ke=Math.floor(Mn.depth*en):Ke=1,ut=0,Mt=0,Zt=0}ee!==null?(at=ee.x,Bt=ee.y,Wn=ee.z):(at=0,Bt=0,Wn=0);let wn=Ee.convert(q.format),Fi=Ee.convert(q.type),tt;q.isData3DTexture?(Et.setTexture3D(q,0),tt=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Et.setTexture2DArray(q,0),tt=K.TEXTURE_2D_ARRAY):(Et.setTexture2D(q,0),tt=K.TEXTURE_2D),ze.activeTexture(K.TEXTURE0),ze.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),ze.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ze.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);let ta=ze.getParameter(K.UNPACK_ROW_LENGTH),on=ze.getParameter(K.UNPACK_IMAGE_HEIGHT),ul=ze.getParameter(K.UNPACK_SKIP_PIXELS),Oi=ze.getParameter(K.UNPACK_SKIP_ROWS),jf=ze.getParameter(K.UNPACK_SKIP_IMAGES);ze.pixelStorei(K.UNPACK_ROW_LENGTH,Mn.width),ze.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Mn.height),ze.pixelStorei(K.UNPACK_SKIP_PIXELS,ut),ze.pixelStorei(K.UNPACK_SKIP_ROWS,Mt),ze.pixelStorei(K.UNPACK_SKIP_IMAGES,Zt);let go=P.isDataArrayTexture||P.isData3DTexture,fl=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let en=wt.get(P),Mi=wt.get(q),_r=wt.get(en.__renderTarget),Rn=wt.get(Mi.__renderTarget);ze.bindFramebuffer(K.READ_FRAMEBUFFER,_r.__webglFramebuffer),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let gi=0;gi<Ke;gi++)go&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,te,Zt+gi),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,wt.get(q).__webglTexture,Ue,Wn+gi)),K.blitFramebuffer(ut,Mt,ut+et,Mt+Fe,at,Bt,at+et,Bt+Fe,K.DEPTH_BUFFER_BIT,K.NEAREST);ze.bindFramebuffer(K.READ_FRAMEBUFFER,null),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(te!==0||P.isRenderTargetTexture||wt.has(P)){let en=wt.get(P),Mi=wt.get(q);ze.bindFramebuffer(K.READ_FRAMEBUFFER,V),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,Z);for(let _r=0;_r<Ke;_r++)go?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,en.__webglTexture,te,Zt+_r):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,en.__webglTexture,te),fl?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Mi.__webglTexture,Ue,Wn+_r):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Mi.__webglTexture,Ue),te!==0?K.blitFramebuffer(ut,Mt,ut+et,Mt+Fe,at,Bt,at+et,Bt+Fe,K.COLOR_BUFFER_BIT,K.NEAREST):fl?K.copyTexSubImage3D(tt,Ue,at,Bt,Wn+_r,ut,Mt,et,Fe):K.copyTexSubImage2D(tt,Ue,at,Bt,ut,Mt,et,Fe);ze.bindFramebuffer(K.READ_FRAMEBUFFER,null),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else fl?P.isDataTexture||P.isData3DTexture?K.texSubImage3D(tt,Ue,at,Bt,Wn,et,Fe,Ke,wn,Fi,Mn.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(tt,Ue,at,Bt,Wn,Mn.width,Mn.height,Ke,wn,Mn.data):K.texSubImage3D(tt,Ue,at,Bt,Wn,et,Fe,Ke,wn,Fi,Mn):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ue,at,Bt,et,Fe,wn,Fi,Mn.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ue,at,Bt,Mn.width,Mn.height,wn,Mn.data):K.texSubImage2D(K.TEXTURE_2D,Ue,at,Bt,et,Fe,wn,Fi,Mn);ze.pixelStorei(K.UNPACK_ROW_LENGTH,ta),ze.pixelStorei(K.UNPACK_IMAGE_HEIGHT,on),ze.pixelStorei(K.UNPACK_SKIP_PIXELS,ul),ze.pixelStorei(K.UNPACK_SKIP_ROWS,Oi),ze.pixelStorei(K.UNPACK_SKIP_IMAGES,jf),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&K.generateMipmap(tt),ze.unbindTexture()},this.initRenderTarget=function(P){wt.get(P).__webglFramebuffer===void 0&&Et.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Et.setTextureCube(P,0):P.isData3DTexture?Et.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Et.setTexture2DArray(P,0):Et.setTexture2D(P,0),ze.unbindTexture()},this.resetState=function(){j=0,J=0,le=null,ze.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var Pa=Uint8Array,qc=Uint16Array,T4=Int32Array,T2=new Pa([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),A2=new Pa([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),A4=new Pa([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),E2=function(n,e){for(var t=new qc(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var a=new T4(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)a[r]=r-t[i]<<5|i;return{b:t,r:a}},R2=E2(T2,2),C2=R2.b,E4=R2.r;C2[28]=258,E4[258]=28;var I2=E2(A2,0),R4=I2.b,NL=I2.r,d1=new qc(32768);for(ln=0;ln<32768;++ln)Ws=(ln&43690)>>1|(ln&21845)<<1,Ws=(Ws&52428)>>2|(Ws&13107)<<2,Ws=(Ws&61680)>>4|(Ws&3855)<<4,d1[ln]=((Ws&65280)>>8|(Ws&255)<<8)>>1;var Ws,ln,Iu=(function(n,e,t){for(var i=n.length,a=0,r=new qc(e);a<i;++a)n[a]&&++r[n[a]-1];var s=new qc(e);for(a=1;a<e;++a)s[a]=s[a-1]+r[a-1]<<1;var o;if(t){o=new qc(1<<e);var l=15-e;for(a=0;a<i;++a)if(n[a])for(var c=a<<4|n[a],h=e-n[a],f=s[n[a]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[d1[f]>>l]=c}else for(o=new qc(i),a=0;a<i;++a)n[a]&&(o[a]=d1[s[n[a]-1]++]>>15-n[a]);return o}),Pu=new Pa(288);for(ln=0;ln<144;++ln)Pu[ln]=8;var ln;for(ln=144;ln<256;++ln)Pu[ln]=9;var ln;for(ln=256;ln<280;++ln)Pu[ln]=7;var ln;for(ln=280;ln<288;++ln)Pu[ln]=8;var ln,P2=new Pa(32);for(ln=0;ln<32;++ln)P2[ln]=5;var ln;var C4=Iu(Pu,9,1);var I4=Iu(P2,5,1),u1=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Cr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},f1=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},P4=function(n){return(n+7)/8|0},k4=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Pa(n.subarray(e,t))};var L4=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ir=function(n,e,t){var i=new Error(e||L4[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ir),!t)throw i;return i},D4=function(n,e,t,i){var a=n.length,r=i?i.length:0;if(!a||e.f&&!e.l)return t||new Pa(0);var s=!t,o=s||e.i!=2,l=e.i;s&&(t=new Pa(a*3));var c=function(pt){var rn=t.length;if(pt>rn){var xn=new Pa(Math.max(rn*2,pt));xn.set(t),t=xn}},h=e.f||0,f=e.p||0,u=e.b||0,p=e.l,d=e.d,x=e.m,g=e.n,y=a*8;do{if(!p){h=Cr(n,f,1);var b=Cr(n,f+1,3);if(f+=3,b)if(b==1)p=C4,d=I4,x=9,g=5;else if(b==2){var R=Cr(n,f,31)+257,w=Cr(n,f+10,15)+4,T=R+Cr(n,f+5,31)+1;f+=14;for(var N=new Pa(T),D=new Pa(19),B=0;B<w;++B)D[A4[B]]=Cr(n,f+B*3,7);f+=w*3;for(var H=u1(D),L=(1<<H)-1,V=Iu(D,H,1),B=0;B<T;){var Z=V[Cr(n,f,L)];f+=Z&15;var C=Z>>4;if(C<16)N[B++]=C;else{var j=0,J=0;for(C==16?(J=3+Cr(n,f,3),f+=2,j=N[B-1]):C==17?(J=3+Cr(n,f,7),f+=3):C==18&&(J=11+Cr(n,f,127),f+=7);J--;)N[B++]=j}}var le=N.subarray(0,R),$=N.subarray(R);x=u1(le),g=u1($),p=Iu(le,x,1),d=Iu($,g,1)}else Ir(1);else{var C=P4(f)+4,A=n[C-4]|n[C-3]<<8,_=C+A;if(_>a){l&&Ir(0);break}o&&c(u+A),t.set(n.subarray(C,_),u),e.b=u+=A,e.p=f=_*8,e.f=h;continue}if(f>y){l&&Ir(0);break}}o&&c(u+131072);for(var he=(1<<x)-1,Ce=(1<<g)-1,Be=f;;Be=f){var j=p[f1(n,f)&he],St=j>>4;if(f+=j&15,f>y){l&&Ir(0);break}if(j||Ir(2),St<256)t[u++]=St;else if(St==256){Be=f,p=null;break}else{var ce=St-254;if(St>264){var B=St-257,Ie=T2[B];ce=Cr(n,f,(1<<Ie)-1)+C2[B],f+=Ie}var $e=d[f1(n,f)&Ce],qe=$e>>4;$e||Ir(3),f+=$e&15;var $=R4[qe];if(qe>3){var Ie=A2[qe];$+=f1(n,f)&(1<<Ie)-1,f+=Ie}if(f>y){l&&Ir(0);break}o&&c(u+131072);var Ae=u+ce;if(u<$){var yt=r-$,Hn=Math.min($,Ae);for(yt+u<0&&Ir(3);u<Hn;++u)t[u]=i[yt+u]}for(;u<Ae;++u)t[u]=t[u-$]}}e.l=p,e.p=Be,e.b=u,e.f=h,p&&(h=1,e.m=x,e.d=d,e.n=g)}while(!h);return u!=t.length&&s?k4(t,0,u):t.subarray(0,u)};var z4=new Pa(0);var N4=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Ir(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},U4=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Kp(n,e){var t=N4(n);return t+8>n.length&&Ir(6,"invalid gzip data"),D4(n.subarray(t,-8),{i:2},e&&e.out||new Pa(U4(n)),e&&e.dictionary)}var F4=typeof TextDecoder<"u"&&new TextDecoder,O4=0;try{F4.decode(z4,{stream:!0}),O4=1}catch{}var B4="?v=4dc09ab243";async function $a(n,e=4){for(let t=1;;t++){let i=new AbortController,a,r=()=>{clearTimeout(a),a=setTimeout(()=>i.abort(),2e4)};try{r();let s=await fetch(n+B4,{signal:i.signal});if(!s.ok)throw Error(n+" "+s.status);if(!s.body?.getReader){let c=await s.blob();return clearTimeout(a),c}let o=[],l=s.body.getReader();for(;;){let{done:c,value:h}=await l.read();if(c)break;r(),o.push(h)}return clearTimeout(a),new Blob(o,{type:s.headers.get("content-type")||""})}catch(s){if(clearTimeout(a),t>=e)throw s;await new Promise(o=>setTimeout(o,500*t))}}}function ku(n,e=()=>location.reload()){let t=document.querySelector("#load");t.classList.remove("gone"),t.innerHTML=`<p>${n}</p>`,t.style.pointerEvents="auto",t.onclick=e}Vt.enabled=!1;var qs=document.querySelector("canvas"),Qn=(()=>{try{return new Xp({canvas:qs,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw ku("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Qn.outputColorSpace=xl;var We=new su,ne=new na(66,.5,.012,60);ne.rotation.order="YXZ";We.add(ne);var zn=(n=0,e=0,t=0)=>new W(n,e,t),Te={lamp:{value:zn()},corr:{value:zn()},moon:{value:zn()},tube:{value:zn()},spill:{value:zn()},amb:{value:zn()},lampAt:{value:zn(1.162,1.07,.292)},torchAt:{value:zn()},torchTo:{value:zn(0,0,-1)},torch:{value:0},medicAt:{value:zn()},medicTo:{value:zn(0,0,-1)},medic:{value:0},sunk:{value:0},gash:{value:new dn(0,-9,0,0)},wade:{value:new dn(0,-99,0,0)},time:{value:0},eye:{value:zn()},feet:{value:new W(-3,-3,0)},gap:{value:0},sil:{value:new W(9,0,.1)},glow:{value:zn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:zn(1,1,0)},res:{value:new W(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Jp=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own,sunk;uniform vec4 gash,wade;
`,$p=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.27,.93,length(q*vec2(.92,1.)));
  if(sunk>.001){float z=1./gl_FragCoord.w,m=exp(-z*z*3.4);c=mix(c,mix(vec3(.034,.021,.009)*(.25+1.5*smoothstep(-.3,.6,q.y+.05*sin(q.x*9.+time*2.3))),c*vec3(1.,.74,.42),m),sunk);}
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.016-.009*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,jp=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,V4=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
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
N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;
#ifndef HEAD_
{float bare=0.;for(int k=0;k<4;k++){int j=i[k];j=j>20?j-16:j;bare+=w[k]*(j>5&&j<16||j==3||j==4?1.:0.);}EY=vec4(bare,0.,0.,0.);}
#endif
gl_Position=projectionMatrix*viewMatrix*q;}`,L2=`
// each corner is worked out from whole numbers, so the squares on both sides agree on it
float corner(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float roadNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec4 t=vec4(corner(i),corner(i+vec2(1.,0.)),corner(i+vec2(0.,1.)),corner(i+1.));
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
}`,D2=Jp+`uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;
#ifdef TINT
uniform vec3 tint;uniform float pale;
#endif
in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;`+$p+L2+`
#ifdef REAL
uniform sampler2D tNor,tGrain;
// back and forth, so a picture whose edges don't meet has no seams
vec2 fold(vec2 p){return abs(fract(p*.5)*2.-1.);}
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
#ifdef HUT
float gh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
float gz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1.,0.)),f.x),mix(gh(i+vec2(0.,1.)),gh(i+1.),f.x),f.y);}
#endif
#ifdef FOLK
in vec4 EY;in vec2 AO;in vec3 R;
uniform sampler2D tNor;uniform vec3 tone;uniform vec2 aim;uniform float soaked,bump,lidded,dead,shine;uniform vec3 shorn,tan_;
float hash2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
#define BOOT .302
#define FOOTX .092
#define FRONT .018
#define CAPZ .160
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
float skin=0.,ball=0.,spark=0.,oral=0.,nape=0.;
#ifdef FOLK
  vec3 tn=texture(tNor,T).rgb;vec3 tc=texture(tCol,T).rgb,alb;float rough,det,kind;
  {vec3 q0=cross(dFdy(P),n),q1=cross(n,dFdx(P));vec2 s0=dFdx(T),s1=dFdy(T);vec3 tg=q0*s0.x+q1*s1.x,bt=q0*s0.y+q1*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float k=dm==0.?0.:inversesqrt(dm);vec2 m=(tn.xy*2.-1.)*bump;
   if(EY.z<.5)n=normalize(tg*(m.x*k)-bt*(m.y*k)+n*sqrt(max(.1,1.-dot(m,m))));}
#ifdef HEAD_
  float browed=0.,lips=step(abs(R.x),.042)*step(R.y,1.650)*step(.018,R.z),gum=step(.03,EY.w)*lips,crop=step(.24,EY.w)*(1.-lips);ball=step(.5,EY.z);skin=1.-ball-gum;alb=tc*tc;{float hair=max(crop,1.-smoothstep(.10,.42,dot(tc*tc,vec3(.4,.4,.2))/dot(tone*tone,vec3(.4,.4,.2))));alb=mix(alb,min(alb,shorn),crop);alb*=mix(vec3(1.),tan_,skin*(1.-hair));browed=hair;oral=gum;alb*=mix(vec3(1.),vec3(.30,.23,.20),gum);rough=mix(mix(.60,.44,soaked),.86,hair*(1.-ball)*(1.-gum));n=normalize(mix(n,normalize(N)*(gl_FrontFacing||crop>.5?1.:-1.),crop>.5?1.:max(.35,hair*.8)*(1.-ball)));}det=.10;kind=0.;
  {float hs=scalp(R)+(nz(R.xy*260.+R.z*190.)-.5)*.006+(nz(R.xy*900.+R.z*640.)-.5)*.006,hm=smoothstep(-.012,.012,hs)*(1.-gum)*(1.-ball)*step(1.55,R.y);
#ifdef SHELL
   vec3 hc=R*880.+vec3(nz(R.xy*90.),nz(R.yz*90.),nz(R.zx*90.))*2.4;vec3 hi=floor(hc);float fine=smoothstep(.30,1.5,length(fwidth(R))*880.);float len=mix(.30+.70*hash2(hi.xy+hi.z*17.3),.55+.30*nz(R.xy*300.+R.z*210.),fine*.85)*smoothstep(-.001,.046,hs);if(ball+gum>.5||len<shell)discard;alb=shorn*(.24+.58*shell)*(.8+.4*mix(hash2(hi.zy+hi.x*3.7),.5,fine));rough=.78;det=0.;skin=0.;n=normalize(normalize(N)+(fract(vec3(hash2(hi.xy),hash2(hi.yz),hash2(hi.zx)))-.5)*mix(.8,.22,fine));
#else
   vec3 bare=max(alb,tone*tone*tan_*.80);alb=mix(mix(alb,bare,max(step(.001,R.y-mix(1.62,1.40,step(R.z,.02)))*crop,smoothstep(.040,.052,abs(R.x))*smoothstep(1.655,1.675,R.y)*smoothstep(.070,.084,R.z)*smoothstep(.135,.115,R.z))),mix(shorn*.55,tone*tone*tan_*.22,.34),hm*.90);
   nape=smoothstep(.030,.010,R.z)*smoothstep(1.645,1.625,R.y)*(1.-hm);alb=mix(alb,max(alb,bare),nape);   // the picture of his face has nothing for the back of his neck
rough=mix(rough,.85,hm);skin*=1.-hm*.9;
   // pores, and the grease on a forehead and a nose in the wet
   float po=nz(R.xy*900.+R.z*700.),pq=nz(R.zy*520.+R.x*430.);alb*=1.+(po-.5)*.16*skin;rough=mix(rough,mix(.46,.22,soaked)+.24*pq,skin*.85*(1.-browed));n=normalize(n+(vec3(po,pq,nz(R.xz*760.))-.5)*.085*skin);
   alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,mix(1.,.86,skin));
#endif
  }
  if(ball>.5){alb=eyeball(EY.xy*1.5,spark);rough=.25;det=0.;}
#else
  // the map has cloth, skin and boot on one scale, so a seam between two of them reads as skin: only arms and neck may be bare
  skin=smoothstep(.2,.4,tn.b)*smoothstep(.8,.6,tn.b)*smoothstep(.45,.65,EY.x);float hem=R.y-BOOT-.006*sin(atan(R.z-.01,abs(R.x)-.10)*5.)*step(R.y,.45),boot=max(smoothstep(.75,.95,tn.b)*step(R.y,BOOT+.03),smoothstep(.0015,-.0015,hem));alb=mix(tc*tc,tc*tc*4.*tone*tone*tan_,skin);kind=1.-skin-boot;kind=kind>.5?1.:0.;det=mix(1.,.10,max(skin,boot));rough=mix(mix(.92,.50,soaked),mix(.58,.36,soaked),max(skin,boot));
  {float low=smoothstep(.0015,-.0015,hem);alb=mix(alb,vec3(.0125,.012,.0115)*(.75+.6*nz(R.xy*70.)),low*step(.5,1.-skin));alb*=1.-.62*exp(-max(0.,hem)*70.)*(1.-low);
   if(low>.5){float bx=abs(abs(R.x)-FOOTX),up=smoothstep(.085,.10,R.y)*smoothstep(.292,.285,R.y),front=step(FRONT,R.z),lace=up*front*step(bx,.021),row=fract(R.y*58.+(abs(R.x)-FOOTX)*9.*sign(fract(R.y*29.)-.5));
    alb*=1.-.55*up*front*smoothstep(.030,.022,bx);alb=mix(alb,vec3(.040,.037,.031),lace*smoothstep(.34,.26,abs(row-.5))*step(.16,abs(row-.5)*0.+.2));
    float cap=abs(R.z-CAPZ-.018*cos(bx*40.));alb*=1.-.5*smoothstep(.0035,.0015,cap)*step(R.y,.09)*(1.-lace);
    alb=mix(alb,vec3(.0045),smoothstep(.030,.026,R.y));alb=mix(alb,vec3(.030,.027,.021),smoothstep(.0035,.0015,abs(R.y-.031)));
    float clay=smoothstep(.42,.72,nz(R.zy*31.+R.x*9.)*.6+nz(R.xz*83.)*.4+.34-R.y*2.6);alb=mix(alb,vec3(.060,.034,.019)*(.6+.7*nz(R.zx*160.)),clay*.72);rough=mix(rough,.80,clay*.6);}}   // trousers bloused over the boots, with their own shadow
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
  if(kind>2.5&&kind<3.5)h=mix(h,texture(tGrain,uvd*1.1).r,.55);else if(kind>3.5)h=kind<4.5?texture(tGrain,fold(O.xz*.95)).g:texture(tGrain,fold(O.xz*1.35)).b;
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
#ifdef FOLK
  near*=1.-smoothstep(1.2,3.2,length(fwidth(uvd))*5632.);   // threads finer than a pixel turn into rings of dots
#endif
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
      float gravel=texture(tGrain,fold(P.xz*mat2(.91,.42,-.42,.91)*3.7)).g;
      alb*=mix(.65,1.42,gravel)*(1.-.32*rut);
      pud=max(pud,rut*smoothstep(.36,.55,lo+.11*(gravel-.5)));
    }
    vec2 rp=ripple(P.xz,7.)+ripple(P.xz+4.3,11.)*.7;alb*=mix(1.,.30,pud)*mix(1.,.62,smoothstep(.42,.62,lo)*step(3.5,kind));rough=mix(rough,.10,pud);bn=normalize(mix(bn,normalize(vec3(rp.x*.16,1.,rp.y*.16)),pud));}
#endif
#ifdef REAL
  // the drain in flood: brown water going past fast, with whatever it has picked up
  if(P.y<-1.34&&N0.y>.8){vec2 w=vec2(P.x*3.4+.35*sin(P.z*2.1+time),P.z*2.5-time*2.6);float e=.04,a0=vn(w)+.5*vn(w*2.7+vec2(0.,-time*1.9))+.25*vn(w*6.1),a1=vn(w+vec2(e,0.))+.5*vn((w+vec2(e,0.))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(e,0.))*6.1),a2=vn(w+vec2(0.,e))+.5*vn((w+vec2(0.,e))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(0.,e))*6.1);
    bn=normalize(vec3((a0-a1)*7.,1.,(a0-a2)*6.));float foam=smoothstep(1.16,1.42,a0+.18*vn(w*17.));if(wade.w>.01){vec2 q=P.xz-wade.xy;float c_=cos(wade.z),s_=sin(wade.z);vec2 r_=vec2(q.x*c_-q.y*s_,q.x*s_+q.y*c_);float d_=length(r_*vec2(1.,1.75))-.235+.05*(vn(P.xz*14.-vec2(0.,time*3.))-.5),tail=smoothstep(.12,.34,q.y)*smoothstep(1.2,.3,q.y)*smoothstep(.30,.10,abs(q.x))*.6;foam=max(foam,wade.w*max(smoothstep(.07,.0,abs(d_-.02))*smoothstep(.25,.62,vn(P.xz*17.-vec2(0.,time*2.4))+.25*step(0.,q.y)),tail*smoothstep(.35,.75,vn(vec2(P.x*22.,P.z*5.-time*5.)))));}alb=mix(vec3(.021,.016,.011),vec3(.23,.21,.17),foam);rough=mix(.07,.8,foam);pud=1.-foam;det=0.;}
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
#ifdef HUT
#if !defined(VCOL) && !defined(HEAD_)
  if(gash.w>.001){vec3 gd=P-gash.xyz;float gl=length(gd.xz*vec2(1.15,.85)),gn=.5*gz(P.xz*7.)+.3*gz(P.xz*19.+3.)+.2*gz(P.xz*61.);
#ifdef FOLK
    float bled=smoothstep(.27,.10,length(gd*vec3(1.,1.1,1.))+(gn-.5)*.17);alb=mix(alb,vec3(.050,.0045,.0035),bled*.94*(1.-skin)*(1.-.55*boot));rough=mix(rough,.40,bled*(1.-boot));
#else
    float bled=step(P.y,.075)*smoothstep(gash.w,gash.w-.035,gl+(gn-.5)*.22);alb=mix(alb,vec3(.036,.0030,.0024),bled*.95);rough=mix(rough,.10,bled);bn=normalize(mix(bn,vec3(0.,1.,0.),bled));
#endif
  }
#endif
#endif
  // things that have moved, hands and paper are lit from where the lamps really are
  vec3 toL=lampAt-P;float ld=dot(toL,toL);toL*=inversesqrt(ld);float cone=mix(smoothstep(-.15,.45,toL.y),1.,bare);
  float lv=max(0.,dot(bn,toL)*.8+.2)*cone*1.05/(ld+mix(.035,.11,bare));
  float up=.5+.5*n.y;
  l1=mix(l1,vec3(lv*.30,probe.x*(.6+.4*max(0.,-n.z)),probe.y*(.55+.45*n.z)),live);l2=mix(l2,vec3(probe.z*(.5+.6*up),probe.x*.7*max(0.,-n.z),.75),live);
  #ifdef FOLK
  l1.r=l1.r/(1.+.75*l1.r);   // a match in front of a face lights it, and doesn't bleach it
  #endif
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
  float cave=max(mix(tn.b,1.,ball),.72*nape);l1*=cave;l2*=cave;ao*=cave;front*=cave;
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
  {vec3 near=spot*lam(dot(bn,L),skin)/(d2*.55+.35);
#ifdef FOLK
  near=near/(1.+1.9*near);irr+=vec3(1.,.93,.80)*near;   // a torch in the face is bright, but it stays a face
#else
  irr+=vec3(1.,.86,.62)*near;
#endif
  }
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
  float wetEdge=max(0.,dot(bn,rimDir))*contour*sky*smoothstep(.0,.20,dot(n,V));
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
#ifdef FOLK
  float face_=smoothstep(.0,.16,dot(n,V));fr=mix(.035,fr,face_);   // cloth turned right away from you has no shine left to give
#else
  const float face_=1.;
#endif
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
#ifdef FOLK
  k=min(k,.12);
#endif
  col+=lamp*min(l1.r,mix(2.,.55,live))*pow(max(0.,dot(bn,H)),pw)*k*mix(.5,1.,fr);
#endif
  H=normalize(V+L);{float hot=pow(max(0.,dot(bn,H)),pw)*k*.5/(d2*.6+.35);
#ifdef FOLK
  hot=hot/(1.+9.*hot);
#endif
  col+=vec3(1.,.86,.62)*spot*hot;}
#ifdef OUT
  // rain blows in over the parapet: wet cement holds the tubes upside down
  if(P.y<.02&&n.y>.5){vec3 Q=reflect(-V,normalize(n+(bn-n)*.55));float w=smoothstep(-.75,-1.75,P.z+.55*(dt.r-.5)+.35*(texture(tDet,P.xz*.23).r-.5)),f=(.05+.95*pow(1.-max(0.,dot(n,V)),4.))*w;
    float t=2.75/max(.02,Q.y),s=.05+.03*t;vec2 q=(P+Q*t).xz;
    col=mix(col,col*.55,w);col+=f*4.*smoothstep(.09+s,0.,abs(q.y+1.72))*(corr*(tube1(q.x+2.,t)+tube1(q.x-.62,t))+vec3(.80,1.,.76)*(away.x*tube1(q.x+6.9,t)+away.y*tube1(q.x+12.,t)));}
#elif !defined(HUT)
  // soft reflections of the lit windows and the door in polished surfaces
  vec3 R=reflect(-V,normalize(n+(bn-n)*.28));float rf=(.05+.75*pow(1.-max(0.,dot(n,V)),4.))*gl*gl*2.*(.25+.75*ao)*(1.-oral)*face_;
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
  col=mix(col,min(col*.22,vec3(.0050,.0026,.0022)),oral);   // no light gets into a mouth
#if defined(FOLK) && defined(HUT)
  if(wade.w>.01&&P.y<-1.1){float d_=P.y+1.385-.022*nz(P.xz*26.+vec2(0.,-time*3.));col=mix(col,vec3(.040,.030,.020)*(.05+.30*torch*smoothstep(.80,.97,dot(normalize(P-torchAt),torchTo)))/max(gain,.02),(1.-smoothstep(.004,.022,d_))*wade.w);}
#endif
  o=vec4(grade(col*gain),1.);}`,H4=Jp+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+$p+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,G4=Jp+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+$p+L2+`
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
      float crown=length(vec2(trunk,(el-height)*mix(.55,1.05,h(cell+5.))))-.14-.19*h(cell+14.)-leaf;
      float lob=(h(cell+3.)-.5)*.62,lobe=length(vec2(tree-cell-.28-.44*seed-lob,(el-height-.10+.34*(h(cell+7.)-.35))*.9))-.09-.10*h(cell+9.)-leaf;crown=min(crown,lobe);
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
  o=vec4(grade(c),1.);}`,Du=n=>{let e={};for(let t in Te)e[t]=Te[t];return Object.assign(e,n)},ei=(n,e=1,t=e,i=e,a=0)=>(n.uniforms.tint||(n.defines.TINT=1,n.uniforms.tint={value:new W},n.uniforms.pale={value:0},n.needsUpdate=!0),n.uniforms.tint.value.set(e,t,i),n.uniforms.pale.value=a,n);function pn({atlas:n,tex:e,live:t=0,floor:i,fig:a,vcol:r,pic:s,morph:o,out:l=n==="C",hut:c="DEGQ".includes(n||"-"),gain:h=1,probe:f=[.1,.1,.3]}){let u={};["A","B","C"].includes(n)&&(u.ROOM=1),i&&(u.FLOOR=1),a&&(u.FIG=1),r&&(u.VCOL=1),s&&(u.PIC=1),o&&(u.MORPH=1),l&&(u.OUT=1),c&&(u.HUT=1),n==="Q"&&(u.HFIG=1),(n==="D"||n==="E")&&(u.REAL=1),n==="G"&&(u.BLADE=1);let p=Lu[n]||{};return new rs({glslVersion:Gs,vertexShader:jp,fragmentShader:D2,defines:u,side:Hi,uniforms:Du({tCol:{value:e||p.col||null},tNor:{value:p.nor||null},tGrain:{value:p.grain||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:h},pic:{value:0},blend:{value:0},probe:{value:zn(...f)}})})}function z2({tex:n,nor:e,head:t,hut:i,bones:a,tone:r,look:s,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new rs({glslVersion:Gs,vertexShader:V4,fragmentShader:D2,defines:l,side:Hi,uniforms:Du({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:zn(.1,.1,.42)},bones:{value:a},tone:{value:r},look:{value:s},aim:{value:new zt},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},dead:{value:0},shine:{value:0},shorn:{value:r.x>.55?zn(.105,.074,.055):zn(.026,.02,.016)},tan_:{value:r.x>.55?zn(1,1,1):zn(.74,.7,.68)}})})}function N2(n,e){let t=n.clone();return t.uniforms={...n.uniforms,shell:{value:e}},t.defines={...n.defines,SHELL:1},t}var U2=n=>p1(n),W4=()=>new rs({glslVersion:Gs,vertexShader:jp,fragmentShader:H4,side:Hi,uniforms:Du({})}),zu=n=>new rs({glslVersion:Gs,vertexShader:jp,fragmentShader:G4,side:Hi,uniforms:Du({side:{value:n}})}),_n=(n,e={},t={})=>new rs({glslVersion:Gs,vertexShader:jp,fragmentShader:Jp+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+$p+n,side:Hi,uniforms:Du(e),...t}),Lu={};function Al(n,e){return $a(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,a)=>{let r=new Image;r.onload=()=>i(r),r.onerror=a,r.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Pi(t);return i.flipY=!1,i.colorSpace=Ja,i.anisotropy=4,i.needsUpdate=!0,i})}function F2(n){let e=new bo(n);return e.colorSpace=Ja,e.anisotropy=8,e.minFilter=ls,e}function q4(){let e=new Uint8Array(1048576),t=(()=>{let h=7;return()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296})(),i=h=>{let f=Float32Array.from({length:h*h},t);return(u,p,d=h)=>{u*=h,p*=d;let x=Math.floor(u),g=Math.floor(p),y=u-x,b=p-g;y=y*y*(3-2*y),b=b*b*(3-2*b);let C=(A,_)=>f[(A%h+h)%h+(_%d+d)%d*h];return(C(x,g)*(1-y)+C(x+1,g)*y)*(1-b)+(C(x,g+1)*(1-y)+C(x+1,g+1)*y)*b}},a=i(8),r=i(31),s=i(97),o=i(211),l=i(256);for(let h=0,f=0;h<512;h++)for(let u=0;u<512;u++,f+=4){let p=u/512,d=h/512,x=r(p,d)*.16+s(p,d)*.4+o(p,d)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(x-.5)*1.5+(a(p,d)-.5)*.1));let g=Math.sin(u*Math.PI/2+(h>>1)%2*1.57)*.22+Math.sin(h*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+g+(s(p,d)-.5)*.5+(r(p,d)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(p,d)-.5)*.5+(l(p,d,16)-.5)*.4+(s(p,d)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(p,d,8)-.5)*.9+(o(p,d,13)-.5)*.5))}let c=new Nc(e,512,512,Ia);return c.wrapS=c.wrapT=vl,c.minFilter=ls,c.magFilter=Ii,c.generateMipmaps=!0,c.needsUpdate=!0,c}var re={},Xs={};function qn(n,e,t,i,a){let r=new jn;return r.setAttribute("position",new Gt(n,3)),r.setAttribute("normal",e instanceof Int8Array?new Gt(e,4,!0):new Gt(e,3)),r.setAttribute("uv",t instanceof Uint16Array?new Gt(t,2,!0):new Gt(t,2)),i&&r.setAttribute("prop",new Gt(i,4,!0)),r.setIndex(new Gt(a,1)),r}var p1=n=>n[0]===31&&n[1]===139?Kp(n):n;function X4(n){let{position:e,normal:t,uv:i,prop:a}=n.attributes,r=[],s=[],o=[],l=[],c=[],h=new Map,f=(u,p)=>{let d=Math.min(u,p)*e.count+Math.max(u,p);if(h.has(d))return h.get(d);let x=zn().fromBufferAttribute(e,u),g=zn().fromBufferAttribute(e,p),y=zn().fromBufferAttribute(t,u),b=zn().fromBufferAttribute(t,p),C=x.clone().lerp(g,.5);if(x.distanceTo(g)<.055&&y.dot(b)>.35){let _=x.sub(g);C.addScaledVector(y,.25*y.dot(_)).addScaledVector(b,-.25*b.dot(_))}let A=r.length/3;r.push(...C.toArray()),s.push(...y.add(b).normalize().toArray());for(let _=0;_<2;_++)o.push((i.array[2*u+_]+i.array[2*p+_])*.5);return l.push(...a.array.subarray(u*4,u*4+4)),h.set(d,A),A};for(let u=0;u<n.index.count;u+=3){let[p,d,x]=n.index.array.subarray(u,u+3),g=f(p,p),y=f(d,d),b=f(x,x),C=f(p,d),A=f(d,x),_=f(x,p);c.push(g,C,_,C,y,A,A,b,_,C,A,_)}return qn(new Float32Array(r),new Float32Array(s),new Uint16Array(o),new Uint8Array(l),new Uint16Array(c))}function O2(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),r=4+i;for(let s of a.meshes){let o=new Uint16Array(t,r+s.pos,s.nv*4),l=new Float32Array(s.nv*3);for(let f=0;f<s.nv;f++)for(let u=0;u<3;u++)l[f*3+u]=s.min[u]+o[f*4+u]/65535*s.ext[u];let c=qn(l,new Int8Array(t,r+s.nor,s.nv*4),new Uint16Array(t,r+s.uv,s.nv*2),new Uint8Array(t,r+s.prop,s.nv*4),s.big?new Uint32Array(t,r+s.idx,s.ni):new Uint16Array(t,r+s.idx,s.ni));if(s.name==="receiver"&&(c=X4(c)),["staticA","staticB","ravicover","ravishape","ravioff"].includes(s.name)){let f=c.attributes.prop;for(let u=0;u<s.nv;u++){if(f.getX(u)!==1||f.getY(u)!==1||Math.abs(f.getZ(u)-1/3)>.01)continue;let p=l[u*3],d=l[u*3+2];if(s.name.startsWith("static")&&(Math.abs(p)<1||d<1.7))continue;let x=Math.sin(14*p+1.6*Math.sin(d*7))+.48*Math.sin(22*d+3*p);l[u*3+1]+=.014*x}}let h=new Ve(c,e(s));h.name=s.name,h.position.set(...s.pivot),h.matrixAutoUpdate=!0,We.add(h),re[s.name]=h}return a}async function B2(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([$a(n+"hut.bin.gz").then(a=>a.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp","norD.webp","colE.webp","lightE1.jpg","lightE2.jpg","norE.webp","grain.jpg"].map(a=>Al(n+a,e))]);return i[9].wrapS=i[9].wrapT=vl,i[0].anisotropy=i[5].anisotropy=8,Lu.D={col:i[0],l1:i[1],l2:i[2],nor:i[4],grain:i[9]},Lu.E={col:i[5],l1:i[6],l2:i[7],nor:i[8],grain:i[9]},Lu.Q={col:i[3]},O2(p1(new Uint8Array(t)),a=>pn({atlas:a.atlas,live:a.atlas==="Q"?1:0})).meshes.map(a=>a.name)}var k2={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function V2(n){let e=0,t=11,i=()=>n(++e/t),a="assets/";Te.tDet.value=q4();let r=$a(a+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),p1(new Uint8Array(l)))),s=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(s.map(async([l,c,h])=>{let f=await Al(a+h,i);(Lu[l]||={})[c]=f}));let o=O2(await r,l=>l.name in k2?_n(`void main(){o=vec4(grade(${k2[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?_n("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):W4():pn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Xs[l]=o.pics[l]}function qt(n,e,t=1,i=1){let a=(t+1)*(i+1),r=new Float32Array(a*3),s=new Float32Array(a*3),o=new Float32Array(a*2),l=new Uint8Array(a*4).fill(255),c=[];for(let h=0,f=0;h<=i;h++)for(let u=0;u<=t;u++,f++)r.set([(u/t-.5)*n,(.5-h/i)*e,0],f*3),s.set([0,0,1],f*3),o.set([u/t,1-h/i],f*2),h<i&&u<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return qn(r,s,o,l,new Uint16Array(c))}function H2(n,e){let t=e.rot,i=new Ct().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var It={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Xc(){let n=innerWidth,e=innerHeight;Qn.setPixelRatio(It.scale),Qn.setSize(n,e,!1),ne.aspect=n/e,ne.userData.wide=n>e,Te.res.value.set(Qn.domElement.width,Qn.domElement.height,1),ne.updateProjectionMatrix()}function G2(n){if(n>.2||It.lock)return;It.ms+=(n*1e3-It.ms)*.06,It.fps=1e3/It.ms;let e=It.half?36:21.5,t=Math.abs(It.ms-33.3)<1.6;if(It.ms>e){if(It.good=0,++It.bad<46)return;if(It.bad=0,t&&It.step?.at30){It.scale=It.step.scale,It.half=!0,It.step=null,Xc();return}It.scale>.95?(It.step={scale:It.scale,at30:t},It.scale=Math.max(.9,It.scale*.84),Xc()):It.half||(It.half=!0,It.ms=33)}else It.bad=0,!It.half&&It.ms<17.4&&It.scale<It.max&&++It.good>600&&(It.good=0,It.scale=Math.min(It.max,It.scale*1.1),Xc())}function W2(){Object.assign(It,{half:!1,bad:0,good:0,ms:16,step:null})}var Yc=/[?&]test/.test(location.search)?[]:null,q2=new Set;function Io(n,e={}){Yc&&Yc.length<4e3&&Yc.push({s:Math.round(performance.now())/1e3,what:n,...e})}function Nu(n){Yc&&!q2.has(n)&&(q2.add(n),Io("first "+n))}var Po=["present","wrong","nobody","both","seven"],Zc=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",e0=3,Kc={slip:"Ravi\u2019s slip to go home. He hid his shoulder for it.",name:"Somebody scratched a name into the third door.",face:"Everybody else was dry, but Ravi\u2019s face was still wet.",shoulder:"Ravi hurt his right shoulder. In the bunk, he was rubbing the left one.",tart:"Ravi let me have the last pineapple tart. He never does.",match:"Both matches were long.",plank:"You looked back at the drain, and nobody climbed out.",track:"At the track, you saw somebody standing behind you, but not his face."},Y4=["tin","third","ask","match","down","wire","let","late","first"],m1=(n,e)=>Array.isArray(n)?[...new Set(n.filter(t=>e.includes(t)))]:[],Qp=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i;function Y2(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e=n.resume,t={...Uu(),edition:n.edition,nights:Math.floor(Qp(n.nights,0,9999,0)),found:m1(n.found,Po),clues:m1(n.clues,Object.keys(Kc)),ways:m1(n.ways,Y4),met:!!n.met,read:Array.isArray(n.read)?[...new Set(n.read.filter(i=>typeof i=="string"&&/^[0-9a-z]{1,4}$/.test(i)))].slice(0,700):[]};for(let i of["roll","call"])n.seen?.[i]===!0&&(t.seen[i]=!0);return e&&["bunk","phone","range","dawn"].includes(e.at)&&(t.resume={at:e.at,tin:!!e.tin,asked:!!e.asked,forcedDown:!!e.forcedDown,knows:!!e.knows,...e.slow?{slow:!0}:{},...e.drain?{drain:!0}:{},...e.again?{again:e.again}:{},...e.lost?{lost:!0}:{},...e.at==="phone"&&e.truth?{truth:!0,caught:!!e.caught,looked:!!e.looked,faint:!!e.faint}:{},how:["match","asked","none"].includes(e.how)?e.how:"none",...e.looked?{looked:!0}:{},...e.honest?{honest:!0}:{},late:e.at==="phone"?["down","let"].includes(e.late)?e.late:!1:!!e.late,...["down","let"].includes(e.first)?{first:e.first}:{}}),"captions"in n&&(t.captions=Math.round(Qp(n.captions,0,2,2))),"bright"in n&&(t.bright=Qp(n.bright,.75,1.5,1)),"sound"in n&&(t.sound=Qp(n.sound,0,1,1)),"sway"in n&&(t.sway=n.sway?1:0),"assist"in n&&(t.assist=n.assist?1:0),Array.isArray(n.rhythm)&&n.rhythm.length===2&&n.rhythm.every(Number.isFinite)&&(t.rhythm=n.rhythm),t}var Z2=()=>{try{return Y2(JSON.parse(localStorage.getItem(Zc)))}catch{return{}}},K2=()=>{try{return localStorage.setItem(Zc+"-try","1"),localStorage.removeItem(Zc+"-try"),!0}catch{return!1}},Uu=()=>({nights:0,found:[],resume:null,met:!1,clues:[],ways:[],seen:{},read:[]}),ka=new URLSearchParams(location.search),Fu=ka.has("range")||ka.has("bunk")||ka.has("roll")||ka.has("road")||ka.has("ride")||ka.has("sunday"),Pr=Fu,t0=Z2();Pr&&Object.assign(t0,Uu(),{rhythm:null,read:t0.read||[]});var Z4=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},Y=Object.assign({captions:2,bright:1,sound:1,sway:Z4()?0:1,assist:0},Uu(),t0,t0.edition===e0?null:Uu(),{edition:e0});ka.has("bunk")?Y.resume={at:"phone",tin:!0}:ka.has("road")?Y.resume={at:"range",tin:!0}:ka.has("ride")?Y.resume={at:"ride"}:ka.has("sunday")?Y.resume={at:"sunday"}:ka.has("roll")&&(Y.atRoll=!0);var X2=JSON.stringify(Y);function g1(n){if(n)Pr=!0,Object.assign(Y,Uu(),{read:Y.read||[],atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:n==="ride"?{at:"ride"}:null});else{Pr=Fu;let e=Fu?JSON.parse(X2):Z2();for(let t of Object.keys(Y))delete Y[t];Object.assign(Y,JSON.parse(X2),e.edition===e0?e:{})}}function n0(){Pr&&!Fu&&g1(null),Y.resume=null,delete Y.atRoll,ti()}var ti=()=>{if(Y.resume)for(let n of["looked","honest"])m[n]&&(Y.resume[n]=!0);try{Pr||localStorage.setItem(Zc,JSON.stringify(Y))}catch{}};function J2(n){if(!Pr||Fu)return Y.found.length;try{let e=Y2(JSON.parse(localStorage.getItem(Zc)));return e.edition!==e0?Y.found.length:(Po.includes(n)&&!e.found.includes(n)&&e.found.push(n),e.nights++,localStorage.setItem(Zc,JSON.stringify(e)),e.found.length)}catch{return Y.found.length}}var m={},ja=n=>{m.noticed?.add(n),Y.clues.includes(n)||(Y.clues.push(n),ti())},Qa=n=>{Y.ways.includes(n)||(Y.ways.push(n),ti())},i0=()=>Y.nights>0;function a0(){for(let n in m)delete m[n];Object.assign(m,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,noticed:new Set,breaths:[],rub:0,seed:ka.has("seed")?+ka.get("seed")||0:Math.floor(Math.random()*900)+100,loud:0,listen:0,stage:0})}function El(n,e){let t=Math.imul(m.seed+1,2654435761)>>>0;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,e[(t>>>0)%e.length]}a0();var{sin:fs,cos:KL,PI:kr,abs:y1,min:v1,max:Jc,exp:ds,hypot:x1,atan2:$2,asin:j2,sqrt:JL}=Math,Ut=(n,e=0,t=1)=>Jc(e,v1(t,n)),lt=n=>(n=Ut(n),n*n*(3-2*n)),er=(n,e,t)=>n+(e-n)*t,ft={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[9,.7,.9],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},pillow:{p:[2.4,1.8,2.47],at:[2.2,1.63,1.9],look:[.35,.22,.25]},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},w1=n=>$2(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),_1=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return j2(e[1]/x1(...e))},v={at:"cover",p:new W(...ft.cover.p),yaw:w1(ft.cover),pitch:_1(ft.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new W,lock:0,stepped:0,looked:-9,trip:0,quick:1},Q2=(n,e)=>{let t=(n-e)%(2*kr);return e+(t>kr?t-2*kr:t<-kr?t+2*kr:t)};function dt(n,e){if(v.at===n&&v.t>=1)return v.ox*=.999,Promise.resolve(!0);v.glance=null;let t=ft[n],i=v.p.clone(),a=new W(...t.p),r=x1(i.x-a.x,i.z-a.z),s=v.yaw+v.ox,o=Q2(w1(t),s);if(v.from={a:i,b:a,yaw:s,pitch:v.pitch+v.oy,y1:o,p1:_1(t),mid:null,d:r,fov:v.fov,f1:t.fov||0},t.hut)t.mid&&(v.from.mid=new W(...t.mid));else if(i.z<-.3!=a.z<-.3)v.from.mid=new W(.15,1.52,-.2);else if(r>1.15&&i.z>-.3){let l=i.clone().lerp(a,.5);l.x=er(l.x,.1,Jc(i.z,a.z)>1.9?.9:.25),l.y=Jc(i.y,a.y,1.5),v.from.mid=l}return v.trip++,v.dur=e||Ut(.55+r*.62,.6,t.out?3.6:3),Y.sway||(v.dur=Jc(v.dur,1.1)),v.t=0,v.at=n,v.ox=v.oy=v.vx=v.vy=0,v.stepped=0,v.onArrive?.(!1),new Promise(l=>v.onArrive=l)}function b1(n,e){if(v.lock)return;let t=1.62/Math.max(480,innerHeight);v.ox+=n*t*v.quick,v.oy+=e*t*.8,v.vx=Ut(n*t,-.039,.039),v.looked=v.phase,v.glance?.on&&(v.glance=null)}function Me(n,e,t,i=1,a=!1){let[r,s,o]=ft[v.at].look,l=r<5,c=Q2($2(-(n-v.p.x),-(t-v.p.z)),v.yaw+v.ox)-v.yaw,h=j2(Ut((e-v.p.y)/x1(n-v.p.x,e-v.p.y,t-v.p.z),-1,1))-v.pitch;l&&(c=Ut(c,-r*.8,r*.8),h=Ut(h,-o*.8,s*.8)),v.glance={yaw:c,pitch:h,k:Y.sway?i:v1(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:a?0:i>=1.4?.4:1.6}}var S1=()=>r0()*(ne.aspect>1?.8:1),r0=()=>ne.aspect>1?60:Ut(66+(.46-ne.aspect)*60,60,74);function M1(n){let e=ft[v.at];if(v.phase+=n,v.t<1){let _=v.from;v.t=v1(1,v.t+n/v.dur);let R=lt(v.t);if(_.mid){let T=1-R;v.p.set(0,0,0).addScaledVector(_.a,T*T).addScaledVector(_.mid,2*T*R).addScaledVector(_.b,R*R)}else v.p.lerpVectors(_.a,_.b,R);let w=lt(v.t*(_.mid?1.05:1.25));if(v.yaw=er(_.yaw,_.y1,w),v.pitch=er(_.pitch,_.p1,lt(v.t*1.1-.1))-(_.d>1?.1*fs(kr*v.t):0),v.fov=R===1?_.f1:_.fov||_.f1?er(_.fov||r0(),_.f1||r0(),R):0,_.d>.8){let T=Jc(1,Math.round(_.d/.68)),N=v.t*T;v.bob=fs(kr*(N%1))*.026*fs(kr*Ut(v.t*1.15)),Math.floor(N)>v.stepped&&(v.stepped=Math.floor(N),v.onStep?.())}if(v.t===1){let T=v.onArrive;v.onArrive=null,v.bob=0,T?.(!0)}}if(v.glance&&!v.glance.on&&(!v.grab&&v.phase-v.looked>=v.glance.quiet?v.glance.on=!0:(v.glance.patience-=n)<0&&(v.glance=null)),v.glance?.on&&(v.glance.t-=n)<0&&(v.glance=null),v.glance?.on&&(!v.grab||v.lock)){let _=v.glance,R=1-ds(-n*2.6*_.k);v.ox+=(_.yaw-v.ox)*R,v.oy+=(_.pitch-v.oy)*R,y1(_.yaw-v.ox)<.03&&(v.glance=null)}v.vx*=ds(-n*12);let[t,i,a]=e.look,r=1-ds(-n*9),s=v.t<1?v.from.p1:v.pitch,o=t<5?-a:-a-s,l=t<5?i:i-s;if(t<5&&y1(v.ox)>t&&(v.ox=er(v.ox,Math.sign(v.ox)*t,r)),v.oy>l&&(v.oy=er(v.oy,l,r)),v.oy<o&&(v.oy=er(v.oy,o,r)),t<5){let _=ds(-n*(v.grab?0:.9));v.ox*=_,v.oy*=_}let c=Y.sway?1:0,h=v.at==="upper"?0:v.breath*c,f=v.phase,u=fs(f*1.45)*h,p=(fs(f*.61+1)*.6+fs(f*.37)*.4)*c;v.shake*=ds(-n*4.2),v.jolt*=ds(-n*7),v.roll+=(v.rollTo-v.roll)*(1-ds(-n*3));let d=v.shake*c,x=v.yaw+v.ox+.0065*p+d*.02*fs(f*47),g=v.pitch+v.oy+.0042*u+d*.024*fs(f*53)-v.jolt*.03*c;ne.position.copy(v.p).add(v.extra),ne.position.y+=.0042*u-v.bob*c+d*.006*fs(f*61),ne.position.x+=.004*p+fs(kr*v.stepped)*v.bob*c,ne.rotation.set(g,x,v.roll*c+.004*p-v.vx*.22*c,"YXZ");let y=(v.fov||r0())*(ne.aspect>1?.8:1),b=v.at==="draw"&&!v.drawn?lt((v.t-.23)/.69):0;v.drawZoom=er(v.drawZoom||0,b,1-ds(-n*8)),y=er(y,Ut(360/kr*Math.atan(innerHeight*335e-6),15,46),v.drawZoom),v.scanZoom=(v.scanZoom||0)+((v.at==="field"||v.at==="choice"?1:0)-(v.scanZoom||0))*(1-ds(-n*5));let C=360/kr*Math.atan(.405/ne.aspect);y+=Jc(0,C-y)*v.scanZoom,y1(ne.fov-y)>.01&&(ne.fov=y,ne.updateProjectionMatrix());let A=ne.aspect>1&&document.documentElement.classList.contains("sayBeside")?.15:0;v.over=(v.over||0)+(A-(v.over||0))*(1-ds(-n*6)),v.over>.002?(ne.setViewOffset(innerWidth,innerHeight,innerWidth*v.over,0,innerWidth,innerHeight),v.moved=!0):v.moved&&(ne.clearViewOffset(),v.moved=!1),ne.updateMatrixWorld(),Te.eye.value.copy(ne.position)}function Xt(n){let e=ft[n];v.trip++,v.looked=-9,v.at=n,v.t=1,v.p.set(...e.p),v.yaw=w1(e),v.pitch=_1(e),v.ox=v.oy=v.vx=v.vy=v.bob=0,v.drawn=!1,v.drawZoom=v.scanZoom=0,v.grab=!1,v.fov=e.fov||0,v.roll=v.rollTo=0,v.glance=null,v.onArrive=null,v.extra.set(0,0,0)}var it={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new W(0,.4,1),q:new Wt,tips:{},tap:0},Wi,La,ko;async function ew(){let n=new Uint8Array(await(await $a("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Kp(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);ko=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=ko.n,a,r=4+t;a=new Uint16Array(e,r+Math.ceil(ko.poses.length*i*6/4)*4+i*4,ko.tri*3),Wi={},La={},ko.poses.forEach((l,c)=>{let h=new Int16Array(e,r+c*i*6,i*3),f=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)f[p]=h[p]/32767*ko.scale;for(let p=0;p<a.length;p+=3){let d=a[p]*3,x=a[p+1]*3,g=a[p+2]*3,y=f[x]-f[d],b=f[x+1]-f[d+1],C=f[x+2]-f[d+2],A=f[g]-f[d],_=f[g+1]-f[d+1],R=f[g+2]-f[d+2],w=b*R-C*_,T=C*A-y*R,N=y*_-b*A;for(let D of[d,x,g])u[D]+=w,u[D+1]+=T,u[D+2]+=N}for(let p=0;p<i*3;p+=3){let d=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=d,u[p+1]/=d,u[p+2]/=d}Wi[l]=f,La[l]=u});let s=new Uint8Array(e,r+Math.ceil(ko.poses.length*i*6/4)*4,i*4);[s,a]=K4(s,a),i=s.length/4;let o=qn(Wi.relax.slice(),La.relax.slice(),new Float32Array(i*2),s,a);it.mesh=new Ve(o,pn({vcol:!0,live:1,probe:[.12,.08,.3]})),it.mesh.material.defines.HAND=1,it.mesh.frustumCulled=!1,it.mesh.visible=!1,it.tips=ko.tips,We.add(it.mesh)}function K4(n,e){let t=n.length/4,i=Wi.relax,a=new Map,r=new Int32Array(t),s=new Map,o=[];for(let y=0;y<t;y++){let b=[0,1,2].map(C=>Math.round(i[y*3+C]*2e4)).join();a.has(b)||a.set(b,y),r[y]=a.get(b)}for(let y=0;y<e.length;y+=3)for(let b=0;b<3;b++){let C=e[y+b],A=e[y+(b+1)%3],_=r[C]<r[A]?r[C]+"_"+r[A]:r[A]+"_"+r[C];s.has(_)?s.set(_,null):s.set(_,[C,A])}let l=[...s.values()].filter(Boolean),c=Math.max(...l.map(([y])=>i[y*3+2]));l=l.filter(([y,b])=>i[y*3+2]>c-.065&&i[b*3+2]>c-.065);let h=[...new Set(l.flat())],f=new Map(h.map((y,b)=>[y,b])),u=it.ring=h.length,p=[[.1,1.12],[.62,1.7]],d=t+u*p.length,x=[...e];l.forEach(([y,b])=>{let C=[y,b],A=_=>_;p.forEach((_,R)=>{let w=D=>t+R*u+f.get(D),T=R?t+(R-1)*u+f.get(y):y,N=R?t+(R-1)*u+f.get(b):b;x.push(N,T,w(y),N,w(y),w(b))})});for(let y in Wi){let b=new Float32Array(d*3),C=new Float32Array(d*3),A=[0,0,0];b.set(Wi[y]),C.set(La[y]);for(let _ of h)for(let R=0;R<3;R++)A[R]+=Wi[y][_*3+R]/u;p.forEach(([_,R],w)=>h.forEach((T,N)=>{let D=(t+w*u+N)*3;for(let B=0;B<3;B++)b[D+B]=A[B]+(Wi[y][T*3+B]-A[B])*(B<2?R:0)+(B===2?_:0),C[D+B]=La[y][T*3+B]})),Wi[y]=b,La[y]=C}let g=new Uint8Array(d*4);return g.set(n),p.forEach((y,b)=>h.forEach((C,A)=>g.set(n.subarray(C*4,C*4+4),(t+b*u+A)*4))),[g,new Uint16Array(x)]}var ms=new W,Fn=new W,fn=new W,$c=new Ct,tr=new W,Rl=new W,s0=new Wt,Ou=new W;function Tn(n,e,t="i"){it.mesh&&(it.pose!==e&&(J4(),it.pose=e,it.blend=0),it.target=n,it.tip=t,!it.on&&it.k<.02&&(it.k=0,it.fresh=!0),it.on=!0)}it.gripPose=()=>({p:Wi.grip,n:La.grip});it.poses=()=>({P:Wi,N:La});var bn=()=>{it.on=!1},o0,A1;function J4(){let n=it.mesh.geometry;o0=n.attributes.position.array.slice(),A1=n.attributes.normal.array.slice()}function tw(n){let e=it;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&o0){e.blend=Math.min(1,e.blend+n*6.5);let s=e.mesh.geometry,o=s.attributes.position.array,l=s.attributes.normal.array,c=Wi[e.pose],h=La[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=o0[u]+(c[u]-o0[u])*f,l[u]=A1[u]+(h[u]-A1[u])*f;s.attributes.position.needsUpdate=s.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();tr.copy(t.at),Ou.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ne.matrixWorld),t.arm?fn.copy(t.arm):fn.copy(Ou).sub(tr),fn.normalize(),Fn.copy(t.up||ne.up),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ms.crossVectors(Fn,fn),$c.makeBasis(ms,Fn,fn),s0.setFromRotationMatrix($c);let i=e.tips[e.pose][e.tip];Rl.set(i[0],i[1],i[2]).applyQuaternion(s0),tr.sub(Rl);let a=1-e.k;tr.addScaledVector(fn,a*.34+e.tap*.035),tr.y-=a*.16,e.fresh&&(e.pos.copy(tr),e.q.copy(s0),e.fresh=!1);let r=1-Math.exp(-n*26);e.pos.lerp(tr,r),e.q.slerp(s0,r),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var ps;function Dr(n){if(!n){ps&&(ps.visible=!1);return}if(!ps){let e=it.mesh.geometry.clone();e.attributes.position.array.set(Wi.point),e.attributes.normal.array.set(La.point),ps=new Ve(e,it.mesh.material),ps.frustumCulled=!1,We.add(ps)}ps.visible=!0,fn.set(-1,.27,.43).normalize(),Fn.set(0,1,.22),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ms.crossVectors(Fn,fn),ps.quaternion.setFromRotationMatrix($c.makeBasis(ms,Fn,fn)),ps.position.copy(n).sub(Rl.fromArray(it.tips.point.i).applyQuaternion(ps.quaternion))}var aa;function E1(n,e="pinch",t="i",i=0){if(!n||!it.mesh){aa&&(aa.visible=!1);return}if(!aa){let r=it.mesh.geometry.clone(),s=r.index.array;for(let o=0;o<s.length;o+=3){let l=s[o];s[o]=s[o+1],s[o+1]=l}aa=new Ve(r,it.mesh.material),aa.frustumCulled=!1,We.add(aa)}if(aa.layers.mask=it.mesh.layers.mask,aa.pose!==e){aa.pose=e;let r=aa.geometry.attributes.position,s=aa.geometry.attributes.normal;r.array.set(Wi[e]),s.array.set(La[e]);for(let o=0;o<r.array.length;o+=3)r.array[o]*=-1,s.array[o]*=-1;r.needsUpdate=s.needsUpdate=!0}aa.visible=!0,Ou.set(-.3,-.46,-.02).applyMatrix4(ne.matrixWorld),fn.copy(Ou).sub(n).normalize(),Fn.set(-Math.sin(i),Math.cos(i),.25).transformDirection(ne.matrixWorld),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ms.crossVectors(Fn,fn),aa.quaternion.setFromRotationMatrix($c.makeBasis(ms,Fn,fn));let a=it.tips[e][t];aa.position.copy(n).sub(Rl.set(-a[0],a[1],a[2]).applyQuaternion(aa.quaternion))}var T1=[],Lr=null;function jc(n,e=0,t=0,i=null){if(!n){Lr&&(Lr.visible=!1);return}if(!Lr){let l=it.mesh.geometry.clone(),c=pn({vcol:!0,live:1,gain:1,probe:[1,.55,.9]});l.attributes.position.array.set(Wi.grip),l.attributes.normal.array.set(La.grip),c.defines.HUT=c.defines.HFIG=1,ei(c,.5,.66,.62,.42),Lr=new Ve(l,c),Lr.frustumCulled=!1,Lr.layers.set(1),We.add(Lr)}let a=i||it.mesh,r=.0014*Math.sin(t*37);Lr.visible=i?!0:a.visible,a.updateMatrixWorld(),tr.set(-.002,.006,.03-.075*e+r).applyMatrix4(a.matrixWorld);let s=Ou.set(0,0,1).transformDirection(a.matrixWorld),o=Rl.set(0,1,0).transformDirection(a.matrixWorld).clone();fn.copy(n).sub(tr),fn.addScaledVector(s,-.8*fn.dot(s)).normalize(),Fn.copy(o).addScaledVector(fn,-o.dot(fn)).normalize(),ms.crossVectors(Fn,fn),Lr.quaternion.setFromRotationMatrix($c.makeBasis(ms,Fn,fn)),Lr.position.copy(tr).sub(Rl.set(-.004,-.04,-.062).applyQuaternion(Lr.quaternion))}function Xn(n,e=0,t=0){for(let o of T1)o&&(o.visible=!1);if(!n)return;let i=ne.layers.isEnabled(1)?1:0,a=T1[i];if(!a){let o=it.mesh.geometry.clone(),l=pn({vcol:!0,live:1,gain:i?.42:1.7,probe:[.55,.4,.55]});o.attributes.position.array.set(Wi.grip),o.attributes.normal.array.set(La.grip);let c=o.attributes.prop.array;for(let h=0;h<c.length;h+=4)if(c[h+1]>72){let f=Math.min(1,(c[h+1]-72)/20)*.8;c[h]+=(88-c[h])*f,c[h+1]+=(54-c[h+1])*f,c[h+2]+=(40-c[h+2])*f}i&&(l.defines.HUT=l.defines.HFIG=1,l.uniforms.probe.value.set(1,.55,.9)),ei(l,...i?[.62,.74,.8,.6]:[.8,.74,.72,.35]),a=T1[i]=new Ve(o,l),a.frustumCulled=!1,a.layers.set(i),We.add(a)}a.visible=!0;let r=1-n,s=.0016*Math.sin(t*31)+.0012*Math.sin(t*47);fn.set(-1,-.3-.25*e,.05+.5*r).normalize().transformDirection(ne.matrixWorld),Fn.set(.1,.42,-1).normalize().transformDirection(ne.matrixWorld),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ms.crossVectors(Fn,fn),a.quaternion.setFromRotationMatrix($c.makeBasis(ms,Fn,fn)),tr.set(.03-.24*r-.075*e+s,-.047-.1*r-.03*e+s,-.135-.02*e).applyMatrix4(ne.matrixWorld),a.position.copy(tr).sub(Rl.fromArray(it.tips.grip.m).applyQuaternion(a.quaternion))}var $4={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},iw=[],aw=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{iw[e]=await createImageBitmap(await $a(`assets/${n}.jpg`))})),rw=()=>Promise.all(Object.entries($4).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),nw=11,Pt=()=>(nw=Math.imul(nw,1664525)+1013904223>>>0)/4294967296,C1="#1b2450",j4="#3a3836",l0="#8c2420";function Nr(n,e,t="#cfc6ab",i=1){let a=document.createElement("canvas");a.width=n,a.height=e;let r=a.getContext("2d");r.fillStyle=t,r.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Pt()*n,c=Pt()*e,h=(.05+Pt()*.3)*n,f=r.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,`rgba(${Pt()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),r.fillStyle=f,r.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)r.fillStyle=`rgba(80,55,30,${Pt()*.22})`,r.beginPath(),r.arc(Pt()*n,Pt()*e,Pt()*n*.0022,0,7),r.fill();let s=r.createLinearGradient(0,0,0,e);return s.addColorStop(0,"rgba(60,40,20,.28)"),s.addColorStop(.05,"rgba(60,40,20,0)"),s.addColorStop(.95,"rgba(60,40,20,0)"),s.addColorStop(1,"rgba(60,40,20,.2)"),r.fillStyle=s,r.fillRect(0,0,n,e),[a,r]}function bt(n,e,t,i,a,r="lee",s=C1,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(r==="form"?0:(Pt()-.5)*.012)),n.fillStyle=s,n.font=`${a}px b${r},"Courier New",monospace`,r==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Pt()*.18,n.fillText(c,l,(Pt()-.5)*a*.07),l+=n.measureText(c+" ").width}n.restore()}var nr=(n,e,t,i,a,r=2,s="rgba(40,50,60,.55)")=>{n.strokeStyle=s,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,a),n.stroke()};function sw(n,e,t,i,a=C1,r=4){n.strokeStyle=a,n.lineWidth=3,n.beginPath();for(let s=0;s<=i;s+=9)n[s?"lineTo":"moveTo"](e+s,t+Math.sin(s*.7)*9*(Pt()+.3)+(s/9%r-r/2)*2);n.stroke()}function Qc(n,e,t,i=1,a=C1,r=1,s=0){n.save(),n.translate(e,t),n.rotate(s),n.scale(r,r),n.strokeStyle=a,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function ow(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let a=n.createRadialGradient(0,0,8,0,0,50);a.addColorStop(0,"rgba(74,58,40,.50)"),a.addColorStop(.72,"rgba(74,58,40,.38)"),a.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=a,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let r=1;r<6;r++)n.beginPath(),n.ellipse(0,7,r*6.2,r*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var pa=768,Bu=1040,I1=[pa,Bu],Q4=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LIM T. K.","ONG J. W.","RAVI S/O CHANDRAN","TAN W. M.","WEE C. H."],Ys=n=>330+n*62;function lw(n,e,t=!0){let[i,a]=Nr(pa,Bu);if(t)for(let r of[pa*.3,pa*.7])a.fillStyle="#191410",a.beginPath(),a.arc(r,34,15,0,7),a.fill();return bt(a,n,56,122,40,"form","#22262c"),bt(a,e,56,164,25,"form","#3b3f45"),nr(a,50,182,pa-50,182,4),[i,a]}function cw(n=[],e=!1){let[t,i]=lw("ROLL CALL","BUNK 44    A COY    PULAU TEKONG");return bt(i,"DATE",56,232,24,"form","#3b3f45"),bt(i,e?"31 Aug 96":"30 Aug 96",134,232,36),bt(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||bt(i,"Sun 1 Sep: home!",316,280,32,"lee",j4),bt(i,e?"0600 h":"2230 h",582,232,36),bt(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),bt(i,"PRESENT",596,282,23,"form","#3b3f45"),Q4.forEach((a,r)=>{nr(i,50,Ys(r)+18,pa-50,Ys(r)+18,1.5,"rgba(40,50,60,.35)"),bt(i,r+1+"",66,Ys(r),29,"form","#22262c"),bt(i,"REC "+a,126,Ys(r),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Ys(r)-32,40,40)}),nr(i,50,840,pa-50,840,4),bt(i,"TOTAL",56,898,28,"form","#22262c"),bt(i,"PRESENT",300,898,28,"form","#22262c"),bt(i,"ABSENT",540,898,28,"form","#22262c"),bt(i,"8",176,902,50),bt(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),nr(i,250,984,pa-60,984,1.5),bt(i,"Tan W. M.",270,974,42),n.forEach((a,r)=>a&&Qc(i,650,Ys(r)-12)),t}function Il(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=lw(n,e);for(let a=0;a<12;a++)nr(i,50,250+a*62,pa-50,250+a*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function hw(){let[n,e]=Nr(pa,Bu,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Pt()*pa,Pt()*Bu,1+Pt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),bt(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),bt(e,"A COY",160,700,27,"form","#3b3f45"),bt(e,"P. TEKONG",430,700,27,"form","#3b3f45"),bt(e,"From  Jul 96",160,768,40),bt(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",pa/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",pa/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Pt()*.7})`,e.beginPath(),e.ellipse(Pt()*pa,Pt()*Bu*.5,Pt()*9,Pt()*3,Pt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var zr=(n,e,t,i,a=1)=>{let[r,s]=Nr(n,e,t,a);return i(s,n,e),r},qi={p_orders:n=>zr(512,708,"#d2ccb8",(e,t)=>{bt(e,"STANDING ORDERS",60,70,43,"form","#20242a"),bt(e,"BUNK 44",176,112,34,"form","#20242a"),nr(e,34,134,t-34,134,4);let i=190;for(let a of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])bt(e,a,36,i,31,"form","#262a30"),i+=60;nr(e,86,i-46,400,i-46,4,l0)}),p_card:()=>zr(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=l0,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",nr(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>bt(n,t,40,250+i*66,42,"form","#22262c")),bt(n,"Tonight: Tan + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:(n=["30","FRIDAY","\u4E03\u6708\u5341\u4E03","AUGUST 1996"])=>zr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n[3],t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n[0],t/2,350),e.font="44px bform",e.fillText(n[1],t/2,430),e.fillStyle=l0,e.font="38px serif",e.fillText(n[2],t/2,510),e.textAlign="left"}),p_nameRavi:()=>h0("REC RAVI"),p_nameLee:()=>h0("REC TAN W M"),p_bunk1:()=>h0("TAN"),p_bunk2:()=>h0("RAVI"),p_torch:()=>zr(384,82,"#b9ae8c",n=>bt(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>zr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>c0(44),p_out42:()=>c0(42),p_out43:()=>c0(43),p_out44:()=>c0(44),p_str42:()=>R1(42,"7","1"),p_str43:()=>R1(43,"8","-"),p_str44:()=>R1(44,"8","-"),p_note:()=>zr(512,512,"#cfc7ac",(n,e)=>{bt(n,"BOOK-OUT PASS",40,66,46,"form","#22262c"),bt(n,"A COY  BUNK 44",40,104,25,"form","#3b3f45"),nr(n,30,122,e-30,122,4);for(let[t,i,a]of[["NAME","Ravi S/O C.",176],["FROM","Sat 31 Aug",246],["TO","Sun 1 Sep",316],["STATUS","Fit",386]])bt(n,t,40,a,29,"form","#3b3f45"),bt(n,i,158,a,44,"ravi","#1c2a5c"),nr(n,150,a+12,e-40,a+12,1.5);bt(n,"VALID ONLY IF FIT",40,456,30,"form",l0);for(let[t,i,a,r]of[[0,214,e,208],[262,0,256,512]])nr(n,t,i,a,r,5,"rgba(70,55,35,.30)"),nr(n,t,i+3,a,r+3,2,"rgba(255,250,230,.35)")},.8),p_birthday:n=>zr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),bt(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),bt(e,"Amma",128,396,64,"ravi","#5b1f2c"),bt(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?bt(e,"Tan",236,488,46,"lee","#1b2450"):bt(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>zr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},c0=n=>zr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),R1=(n,e,t)=>zr(360,460,"#171c19",(i,a)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,a/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([r,s],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(r,34,l),i.fillRect(34,l+26,a-68,2),bt(i,s,262,l+8,78,"lee","#e9e6da")}),t==="1"&&bt(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let r=0;r<26;r++)i.save(),i.translate(Pt()*a,100+Pt()*340),i.rotate(-.4+Pt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),h0=n=>zr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function uw(){let[n,e]=Nr(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,189,0,7),e.fill(),n}var Cl=n=>(62+n*29.5)*Math.PI/180;function fw(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let a=Cl(i);e.beginPath(),e.arc(Math.cos(a)*172,-Math.sin(a)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let a=Cl(i),r=Math.cos(a)*172,s=-Math.sin(a)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(r,s,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(r,s,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var gs=n=>F2(n);function P1(n){let[e,t]=Nr(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[r,s]of[[70,380],[520,420]])t.strokeRect(58,r,314,s),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,r+6,302,s-12),t.strokeStyle="rgba(10,14,10,.55)";for(let r=0;r<240;r++)t.fillStyle=Pt()<.5?`rgba(12,16,12,${Pt()*.35})`:`rgba(170,150,110,${Pt()*.22})`,t.fillRect(Pt()*430,Pt()*1015,1+Pt()*3,2+Pt()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let a=t.createRadialGradient(367,512,1,372,519,17);if(a.addColorStop(0,"#8d8366"),a.addColorStop(.5,"#544c38"),a.addColorStop(1,"#17140e"),t.fillStyle=a,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,h=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[u,p,d]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=p,t.lineWidth=u,t.beginPath(),t.ellipse(c+d,h+d,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let r=t.createLinearGradient(338,0,388,0);r.addColorStop(0,"#5c4d28"),r.addColorStop(.3,"#7a6737"),r.addColorStop(1,"#2f2714"),t.fillStyle=r,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let s=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of s.entries()){for(let[h,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=h,t.lineJoin="bevel",t.beginPath(),c.forEach(([u,p],d)=>t[d?"lineTo":"moveTo"](o+u+(h>5?2:0),610+p+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function k1(){let[n,e]=Nr(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function dw(){let[n,e]=Nr(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),bt(e,"RAVI",26,66,66,"ravi","#15151a"),bt(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(Pt()*1024,Pt()<.5?Pt()*24:336+Pt()*24,3+Pt()*12,2+Pt()*5);return n}function L1(n){let[e,t]=Nr(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function pw(){let[n,e]=Nr(256,256,"#cfc7b0",.8);for(let a=0;a<70;a++)e.fillStyle=`rgba(150,100,40,${.3+Pt()*.5})`,e.beginPath(),e.arc(Pt()*256,Pt()*256,1+Pt()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let a=0;a<=40;a++){let r=a/40*6.283,s=44+3*Math.sin(r*10);e[a?"lineTo":"moveTo"](t+Math.cos(r)*s,i+Math.sin(r)*s)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let a of[-10,8])e.beginPath(),e.moveTo(t+a-12,i-24),e.lineTo(t+a+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+a+10),e.lineTo(t+24,i+a-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function mw(){let[n,e]=Nr(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function gw(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function yw(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Pt()*.3})`,e.fillRect(0,t,64,1);return n}function vw(n){let[e,t]=Nr(360,522,"#e4dfd0",.4),i=iw[n?1:0];i&&t.drawImage(i,18,18,324,400);let a=t.createLinearGradient(0,18,324,418);return a.addColorStop(.35,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.07)"),a.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),bt(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var F1={};Nv(F1,{V:()=>G,W:()=>S,across:()=>Zu,book:()=>st,build:()=>z1,closeBook:()=>aE,day:()=>nh,dialAt:()=>Ju,dialPoint:()=>U1,fig:()=>ie,flip:()=>Nl,hitBox:()=>Ti,holdPencil:()=>Ul,nearest:()=>Ku,onPlane:()=>Fl,pagePoint:()=>ws,pages:()=>Lo,pic:()=>Yn,rayAt:()=>Da,screen:()=>Js,skew:()=>cE,track:()=>ih,update:()=>N1});var{sin:Sn,cos:sa,PI:Yi,abs:Yu,min:Zs,max:ir,exp:Nn,atan2:eE,hypot:y0}=Math,G=(n,e,t)=>new W(n,e,t),S={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},Yn={},Hu={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},st={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function ki(n,e,t,i=1,a=!1){let r=Xs[n],s=new Ve(qt(r.w,r.h),pn({tex:gs(e),pic:!0,live:i,probe:t,out:a}));return H2(s,r),n==="p_dial"&&s.translateZ(.0032),We.add(s),Yn[n]=s,s}var tE={fri:["30","FRIDAY","\u4E03\u6708\u5341\u4E03","AUGUST 1996"],sat:["31","SATURDAY","\u4E03\u6708\u5341\u516B","AUGUST 1996"],mon:["2","MONDAY","\u4E03\u6708\u4E8C\u5341","SEPTEMBER 1996"]},xw="fri";function nh(n){let e=Yn.p_calendar?.material.uniforms.tCol.value;!e||n===xw||(xw=n,e.image=qi.p_calendar(tE[n]),e.needsUpdate=!0)}var v0=class{constructor(e,t,i){let a=i?2:22;this.n=a,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=gs(e),this.mesh=new Ve(qt(st.w*(i?1.04:1),st.h*(i?1.03:1),1,a),pn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(st.x,st.y+.013-t*.0012,st.z-st.h/2),this.mesh.frustumCulled=!1,We.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=st.h*(this.stiff?1.03:1),i=0,a=0,r=this.n,s=t/r,o=st.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=r;c++){let h=c/r,f=this.stiff?this.f*Yi*.985:Yi*.985*lt(Ut(this.f*1.7-.7*(1-h)))+l*h*h*3;for(let u=0;u<2;u++)e.position.setXYZ(c*2+u,u?o:-o,i+this.f*(this.i*.0024),a),e.normal.setXYZ(c*2+u,0,sa(f),-Sn(f));i+=Sn(f)*s,a+=sa(f)*s}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&st.top===this.i?1:0;t!==(this.l||0)&&(this.l=Yu(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Nn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Nn(-e*30)):Yu(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Nn(-e*7.5)),this.bend())}},ws=(n,e,t=.002)=>G(st.x+(n-.5)*st.w,st.y+.013+t,st.z-st.h/2+e*st.h),Xu,Ks,Mw,Tw,Ll,vs,Gu,g0,Dl;function nE(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,a=(r,s,o,l,c=0)=>{e.beginPath(),e.ellipse(r,s,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let r of[0,1]){let s=64+r*128,o=r?-1:1;a(s+3*o,76,31,50,.06*o),e.fillRect(s-21,104,42,44),a(s,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let r of[0,1])for(let s=38;s<222;s+=15)(s<126||s>164)&&e.fillRect(r*128+26,s,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",a(322,96,25,40,.1),a(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([r,s,o])=>a(r,s,o,o*1.2));for(let r=0;r<60;r++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let r=0;r<500;r++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,a(i()*512,i()*256,1+i()*3,1+i()*3);return n}function ih(n){let e=[],t=[],i=[],a=[];n.forEach(([r,s,o,l,c=.3],h)=>{let f=r===3?.2:.125,u=sa(l),p=Sn(l);for(let[d,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let g=d*f,y=x*c;e.push(s-g*u+y*p,.003+h*2e-5,o+g*p+y*u),t.push(0,1,0),i.push((r+.5+d*.98)/4,.5+x)}a.push(h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3)}),Dl.geometry.dispose(),Dl.geometry=qn(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(a)),Dl.visible=n.length>0}function iE(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(a,r,s,o)=>{let l=e.createRadialGradient(a,r,0,a,r,s);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new Ve(qt(.78,1.05),new _l({map:new bo(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Yi/2,i.visible=!1,We.add(i),i}function z1(){let n=new Ve(qt(34,14),zu(1));n.position.set(0,3,13),n.rotation.y=Yi,We.add(n);let e=new Ve(qt(150,40),zu(-1));e.position.set(0,3,-7),We.add(e),ki("p_orders",qi.p_orders(),[.35,.08,.4]),ki("p_card",qi.p_card(),[.25,.05,.4]),ki("p_calendar",qi.p_calendar(),[.3,.1,.4]),ki("p_44",qi.p_44(),[.05,.15,.4]),ki("p_nameRavi",qi.p_nameRavi(),[.12,.2,.4]),ki("p_nameLee",qi.p_nameLee(),[.12,.2,.4]),ki("p_bunk1",qi.p_bunk1(),[.05,.25,.4]),ki("p_bunk2",qi.p_bunk2(),[.05,.25,.4]),ki("p_torch",qi.p_torch(),[.2,.05,.4]),ki("p_cig",qi.p_cig(),[.02,.1,.2]),ki("p_clock",uw(),[.6,.2,.5]),ki("p_note",qi.p_note(),[.1,.1,.2]),ki("p_birthday",qi.p_birthday(),[.02,.08,.15]),ki("p_photo",vw(),[.1,.1,.2]),Xs.p_bag&&(ki("p_bag",qi.p_bag(),[.05,.15,.5]),re.kitbag.attach(Yn.p_bag),Yn.p_bag.rotateZ(Yi),S.bagY=re.kitbag.position.y);let t=(u,p,d)=>{let x=qt(u,p);x.translate(0,p*.42,0);let g=new Ve(x,_n("void main(){o=vec4(grade(vec3(.004)),1.);}"));return g.position.set(.2,2.79,.0445+d),We.add(g),g};Mw=t(.01,.058,0),Tw=t(.007,.086,6e-4);let i=(u,p,d,x)=>{re[p].attach(u),u.position.set(d,x,-.0112),u.rotation.set(0,Yi,0)};i(Yn.p_note,"lockRavi",-.155,.47),i(Yn.p_photo,"lockRavi",-.125,.28),re.lockRavi.attach(Yn.p_nameRavi),re.lockLee.attach(Yn.p_nameLee),Yn.p_nameRavi.position.set(-.138,.63,.0092),Yn.p_nameLee.position.set(-.138,.63,.0092),re.door.attach(re.bolt),re.door.attach(re.handle),re.door.attach(Yn.p_44),re.torch.attach(Yn.p_torch),S.boltX=re.bolt.position.x;let a=ki("p_dial",mw(),[.2,.04,.4]);Xu=new Ve(qt(.114,.114),pn({tex:gs(fw()),pic:!0,live:1,probe:[.2,.04,.4]})),Xu.position.z=.0022,a.add(Xu),Gu=new Ve(qt(.03,.006),pn({tex:gs(gw()),pic:!0,live:1})),Gu.position.set(sa(-.24)*.048,Sn(-.24)*.048,.0034),Gu.rotation.z=-.24,a.add(Gu),Xu.visible=Gu.visible=!1,Ks=new Ve(oE(),_n("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Ks.frustumCulled=!1,We.add(Ks);let r=new Ve(rE(st.w*1.04,.012,st.h*1.03),pn({tex:gs(yw()),pic:!0,live:1,probe:[.1,.02,.5]}));r.position.set(st.x,st.y+2e-4,st.z),We.add(r),st.board=r,Ll=new Ht;let s=new Ve(sE(),pn({vcol:!0,live:1}));Ll.add(s),Ll.visible=!1,We.add(Ll);let o=it.mesh.geometry.clone(),l=it.gripPose(),c=o.attributes.position.array,h=o.attributes.normal.array;for(let u=0;u<c.length;u+=3)c[u]=-l.p[u],c[u+1]=l.p[u+1],c[u+2]=l.p[u+2],h[u]=-l.n[u],h[u+1]=l.n[u+1],h[u+2]=l.n[u+2];let f=o.index.array;for(let u=0;u<f.length;u+=3){let p=f[u];f[u]=f[u+1],f[u+1]=p}vs=new Ve(o,pn({vcol:!0,live:1,probe:[.11,.07,.24]})),vs.material.defines.HAND=1,vs.frustumCulled=!1,vs.visible=!1,We.add(vs),S.leftHand=vs;for(let u of[42,43,44])for(let p of["p_out","p_str"]){let d=ki(p+u,qi[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&re.door.attach(d)}Dl=new Ve(qt(.01,.01),new _l({map:new bo(nE()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Dl.frustumCulled=!1,Dl.visible=!1,We.add(Dl),re.strayboot.visible=!1,S.home={recv:{p:re.receiver.position.clone(),q:re.receiver.quaternion.clone()},torch:{p:re.torch.position.clone(),q:re.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])re[u].visible=!1;Yn.p_birthday.visible=!1,g0=iE()}function Lo(n){for(let e of st.sheets)We.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();st.top=0,st.sheets=[new v0(hw(),0,!0),...n.map((e,t)=>new v0(e,t+1))],st.top=0}function Nl(n){let e=st,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function aE(){for(let n of st.sheets)n.to=0;st.top=0}function rE(n,e,t){let i=qt(1,1),a=[],r=[],s=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,h,f,u],p)=>{for(let[d,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])a.push(c[0]+h[0]*d+f[0]*x,c[1]+h[1]*d+f[1]*x,c[2]+h[2]*d+f[2]*x),r.push(...u),s.push(d+.5,x+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),qn(new Float32Array(a),new Float32Array(r),new Float32Array(s),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(o))}function sE(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],a=[],r=8;return n.forEach(([s,o,l],c)=>{for(let h=0;h<r;h++){let f=h/r*2*Yi;if(e.push(s*sa(f),o,s*Sn(f)),t.push(sa(f),0,Sn(f)),i.push(...l.map(u=>(u/255)**2*255),255),c){let u=(c-1)*r+h,p=(c-1)*r+(h+1)%r;a.push(u,u+r,p,p,u+r,p+r)}}}),qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(a))}var kl=300,ra=5;function oE(){let n=[];for(let e=0;e<kl-1;e++)for(let t=0;t<ra;t++){let i=e*ra+t,a=e*ra+(t+1)%ra;n.push(i,i+ra,a,a,i+ra,a+ra)}return qn(new Float32Array(kl*ra*3),new Float32Array(kl*ra*3),new Float32Array(kl*ra*2),new Uint8Array(kl*ra*4),new Uint16Array(n))}var u0=G(),f0=G(),Wu=G(),d0=G(),ww=G(),qu=G(),p0=G(),m0=G(),D1=G(),Pl=G();function lE(){u0.set(1.625+.235*lt(S.recv),.778,.19+.05*S.recv),f0.set(-.098,-.03,0).applyQuaternion(re.receiver.quaternion).add(re.receiver.position);let n=u0.distanceTo(f0);Wu.addVectors(u0,f0).multiplyScalar(.5),Wu.y-=ir(.02,.42-n*.5),Wu.z-=.02,Wu.x-=.16-.26*S.recv;let e=Ks.geometry.attributes.position,t=Ks.geometry.attributes.normal,i=(s,o)=>o.set(0,0,0).addScaledVector(u0,(1-s)*(1-s)).addScaledVector(Wu,2*s*(1-s)).addScaledVector(f0,s*s),a=.0068,r=40;for(let s=0;s<kl;s++){let o=s/(kl-1);i(o,d0),i(Zs(1,o+.01),ww),p0.subVectors(ww,i(ir(0,o-.01),qu)).normalize(),m0.set(0,0,1).cross(p0).normalize(),D1.crossVectors(p0,m0);let l=o*r*2*Yi,c=a*lt(o*14)*lt((1-o)*14);d0.y=ir(d0.y,.7725),qu.copy(d0).addScaledVector(m0,sa(l)*c).addScaledVector(D1,Sn(l)*c);for(let h=0;h<ra;h++){let f=h/ra*2*Yi;Pl.set(0,0,0).addScaledVector(m0,sa(l)*sa(f)).addScaledVector(D1,Sn(l)*sa(f)).addScaledVector(p0,Sn(f)),e.setXYZ(s*ra+h,qu.x+Pl.x*.0021,qu.y+Pl.y*.0021,qu.z+Pl.z*.0021),t.setXYZ(s*ra+h,Pl.x,Pl.y,Pl.z)}}e.needsUpdate=t.needsUpdate=!0}var eh=new Wt,Ur=G(),Aw=new Ct,xs=G(),zl=G(),th=G(),_w=(n,e,t,i)=>(xs.copy(e).normalize(),zl.copy(t).addScaledVector(xs,-t.dot(xs)).normalize(),th.crossVectors(xs,zl),n.setFromRotationMatrix(Aw.makeBasis(xs,zl,th))),ie={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},Xi=0,cE=n=>{Xi+=n},ys={hold:0,k:0,tube:1};function hE(n){let e=S.flash||0;S.flash=e*Nn(-n*7),ys.hold=ir(e,ys.hold*Nn(-n*1.9));let t=Zs(ys.hold,1.4)*.34;return ys.k+=(t-ys.k)*(1-Nn(-n*(t>ys.k?5:2))),ys.tube+=((S.tubeF??1)-ys.tube)*(1-Nn(-n*3)),Te.flash.value=Y.sway?e:ys.k}function N1(n,e){Xi+=n,Te.time.value=Xi;for(let T in S.L)S.L[T]+=(S.T[T]-S.L[T])*(1-Nn(-n*(T==="spill"?9:5)));let t=S.L,i=1-.05*(Sn(Xi*31)>.93?1:0)-.02*Sn(Xi*7.3),a=S.flicker>0?Y.sway?Sn(Xi*43)+Sn(Xi*71)>.1?1:.12:.6:1;S.flicker=ir(0,S.flicker-n),Te.lamp.value.set(...Hu.lamp).multiplyScalar(t.lamp*(1+.012*Sn(Xi*13))*a),Te.corr.value.set(...Hu.corr).lerp(Ur.set(1,.8,.58),S.dawn).multiplyScalar(t.corr*i*(S.corrF??1)*(S.dip>0?.03:1)),S.dip=ir(0,(S.dip||0)-n);let r=hE(n);Te.moon.value.set(...Hu.moon).lerp(Ur.set(1,.93,.82),S.dawn).multiplyScalar(t.moon+r*(S.hut?.25:5)),Te.tube.value.set(...Hu.tube).multiplyScalar(t.tube*(Y.sway?S.tubeF??1:ys.tube)),Te.spill.value.set(...Hu.spill).multiplyScalar(t.spill*i),Te.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Te.moon.value,.012),Te.dawn.value=S.dawn,Te.away.value.set(ir(0,t.corr)*i*(S.midF??1)*(S.dip>0?.03:1),ir(0,t.corr)*i*(S.farF??1)*(S.dip>0?.03:1),lt(Yu(S.door)/1.2)),Te.gap.value=t.corr*.95*i*(1-lt(S.door*3));let s=-Sn(ne.rotation.y)*sa(ne.rotation.x),o=-sa(ne.rotation.y)*sa(ne.rotation.x),l=1.35-ne.position.x,c=.25-ne.position.z,h=y0(l,c),f=lt(((s*l+o*c)/h-.35)/.5)*lt((3.2-h)/2)*Zs(1,t.lamp);f=ir(f,lt(-ne.rotation.x*1.4-.5)*(h<1?1:0),Zs(1,t.tube),Zs(1,t.spill*1.4)*(v.at==="open"?.85:.7),S.torch&&S.torchOn?.55:0),ne.position.z<-.1&&(f=.3+.55*Zs(1,ne.position.x>-3.6?S.corrF??1:ne.position.x>-9?S.midF??1:S.farF??1));let u=S.hut?S.hut*S.expo:S.expo*er(4.1,1,f)*(!S.torch&&["lockRavi","lockLee","low"].includes(v.at)?1.7:1);Te.expo.value+=(u-Te.expo.value)*(1-Nn(-n*(u<Te.expo.value?4:1.3))),S.door+=(S.doorTo-S.door)*(1-Nn(-n*3.4)),S.rattle*=Nn(-n*7),re.door.material?.uniforms&&(re.door.material.uniforms.gain.value=er(1,.26,lt(Yu(S.door)/1.2))),re.door.rotation.y=S.door+S.rattle*.012*Sn(Xi*58),re.bolt.position.x=S.boltX+S.bolt*.083+S.rattle*.002*Sn(Xi*77),re.bolt.rotation.x=-S.boltTurn||0,re.handle.rotation.z=-S.handle*.62-S.rattle*.03*Sn(Xi*49);for(let T of["lockRavi","lockLee"])S[T]+=(S[T+"To"]-S[T])*(1-Nn(-n*5)),re[T].rotation.y=S[T];S.fanV+=(S.fan-S.fanV)*(1-Nn(-n*.7)),S.fanA=(S.fanA||0)+n*4.4*S.fanV,re.fan0.rotation.y=S.fanA,re.fan1.rotation.y=-S.fanA*.93+1;let p=S.home.recv,d=re.receiver;S.recv+=((S.held?1:0)-S.recv)*(1-Nn(-n*7));let x=lt(S.recv),g=ne.aspect>1;S.outK=(S.outK||0)+((S.held&&S.out?1:0)-(S.outK||0))*(1-Nn(-n*5));let y=lt(S.outK),b=v.at==="dial"?.022:0;if(Ur.set(((g?.13:.081)+b)*(1-y)+.035*y,(-.061-b)*(1-y)-.135*y,-.128*(1-y)-.4*y).applyMatrix4(ne.matrixWorld),_w(eh,xs.set(-.2,-.62,-.74).transformDirection(ne.matrixWorld).clone(),zl.set(.85,-.42,.1).transformDirection(ne.matrixWorld).clone()),d.position.lerpVectors(p.p,Ur,x),d.position.y+=Sn(x*Yi)*.05,d.quaternion.slerpQuaternions(p.q,eh,x),S.ring&&!S.held&&(d.position.y+=Yu(Sn(Xi*95))*.0016*S.ring,d.rotation.z+=Sn(Xi*88)*.006*S.ring),d.material.uniforms.live.value=x,d.material.uniforms.probe.value.set(.15,.08,.3),S.lent&&!S.held&&(x=lt(S.lent),d.position.lerpVectors(p.p,S.lentAt.p,x),d.position.y+=Sn(x*Yi)*.05,d.quaternion.slerpQuaternions(p.q,_w(eh,S.lentAt.m,S.lentAt.o),x),d.material.uniforms.live.value=x),S.held){let T=Ur.set(0,0,-1).transformDirection(ne.matrixWorld);Ks.visible=(1.72-ne.position.x)*T.x+(.87-ne.position.y)*T.y+(.26-ne.position.z)*T.z>.62*y0(1.72-ne.position.x,.87-ne.position.y,.26-ne.position.z)}else Ks.visible=!0;(x>.002||S.ring||!Ks.done)&&(lE(),Ks.done=x<=.002&&!S.ring),Yn.p_dial.material.uniforms.live.value=1,Xu.rotation.z=-S.dial;for(let T of st.sheets)T.step(n);Tw.rotation.z=-S.minutes/60*2*Yi,Mw.rotation.z=-S.minutes/720*2*Yi;let C=re.torch,A=S.home.torch;S.torchK=(S.torchK||0)+((S.torch?1:0)-(S.torchK||0))*(1-Nn(-n*6));let _=lt(S.torchK);S.low=(S.low||0)+((["desk","book","dial","gap"].includes(v.at)||S.stow?1:0)-(S.low||0))*(1-Nn(-n*5)),Ur.set((g?-.21:-.098)-.06*S.low,-.158-.17*S.low+.01*Sn(Xi*1.4),-.335).applyMatrix4(ne.matrixWorld);let R=zl.set(.02,.1,-1).transformDirection(ne.matrixWorld).clone();if(S.pointK=(S.pointK||0)+((S.point?1:0)-(S.pointK||0))*(1-Nn(-n*3)),S.point&&(S.pointAt||=S.point.clone()).lerp(S.point,1-Nn(-n*5)),S.pointK>.002&&S.pointAt){let T=S.pointAt.clone().sub(Ur).normalize();R.lerp(T,S.pointK*lt((R.dot(T)-.55)/.3)).normalize()}if(S.aim||=R.clone(),S.aim.lerp(R,1-Nn(-n*9)).normalize(),th.copy(S.aim),xs.set(0,1,0).cross(th).normalize(),zl.crossVectors(th,xs),eh.setFromRotationMatrix(Aw.makeBasis(xs,zl,th)),_>.001){let T=S.torchFix||=fE();eh.multiply(T),C.position.lerpVectors(A.p,Ur,_),C.quaternion.slerpQuaternions(A.q,eh,_)}if(C.material.uniforms.live.value=_,C.material.uniforms.probe.value.set(.04,.03,.12),Te.torch.value+=((S.torch&&S.torchOn?1.25*(1-.75*S.low):0)*(S.torchF??1)-Te.torch.value)*(1-Nn(-n*22)),S.torchSelf&&!S.torch)Te.torch.value+=(.9*(S.torchF??1)-Te.torch.value)*(1-Nn(-n*30)),Te.torchAt.value.set(1.93,.83,.6),Te.torchTo.value.set(-.02,-.015,1).normalize();else if(S.beam){let T=S.beam;T.now=(T.now||0)+(T.k-(T.now||0))*(1-Nn(-n*16)),Te.torch.value=T.now*(.95+.05*Sn(Xi*23)),(T.cur||=T.to.clone()).lerp(T.to,1-Nn(-n*(T.speed||5))),Te.torchAt.value.copy(T.at),Te.torchTo.value.copy(T.cur).sub(T.at).normalize()}else{Te.torchTo.value.copy(S.aim);let T=S.pointK>.002?S.pointK*Math.max(S.near||0,lt((.62-S.pointAt.distanceTo(ne.position))/.16)):0;Te.torchAt.value.copy(Ur.set(-.1-.05*T,-.09+.16*T,-.34+.36*T).applyMatrix4(ne.matrixWorld)),T>.01&&(Te.torch.value*=1-.5*T,Te.torchTo.value.copy(S.pointAt).sub(Te.torchAt.value).normalize())}vs.visible=_>.5,vs.visible&&(vs.position.set((g?-.245:-.128)-.06*S.low,-.222-.17*S.low+.01*Sn(Xi*1.4),-.215).applyMatrix4(ne.matrixWorld),vs.quaternion.copy(ne.quaternion).multiply(uE));let w=ie.it.on?ie.it:ie.ravi.on?ie.ravi:null;!w&&S.sgt?.on&&(w=S.sgt),g0.visible=!!w&&w.z>-2,w&&(g0.position.set(w.x+(w===S.sgt?.25*Sn(w.yaw):0),.006,w.z+(w===S.sgt?.25*sa(w.yaw):S.foot??.27)),g0.rotation.z=w===S.sgt?w.yaw:0);for(let T in ie){let N=ie[T],D=re["fig_"+T];D.visible=N.on,N.on&&(D.position.set(N.x,N.y||0,N.z),D.rotation.set(N.rx||0,N.yaw,N.rz||0),D.material.uniforms.probe.value.set(N.lit??1.1,.06,N.warm||0),D.material.uniforms.gain.value=N.gain??(T==="it"?.07:.5))}}var uE=new Wt().setFromAxisAngle(G(1,0,0),.38).multiply(new Wt().setFromAxisAngle(G(0,0,1),.95)).multiply(new Wt().setFromAxisAngle(G(0,1,0),-.22));function fE(){return new Wt().setFromAxisAngle(G(0,1,0),34*Yi/180).multiply(new Wt().setFromAxisAngle(G(1,0,0),Yi/2)).invert()}function Ul(n,e,t=!0){Ll.visible=t,n&&(Ll.position.copy(n),Ll.quaternion.setFromUnitVectors(Ur.set(0,1,0),xs.copy(e).normalize()))}var bw=new gu,Sw=new zt,p8=G();function Da(n,e){return Sw.set(n/innerWidth*2-1,1-e/innerHeight*2),bw.setFromCamera(Sw,ne),bw.ray}function Fl(n,e,t){let i="xyz"[e],a=(t-n.origin[i])/n.direction[i];return a>0?n.at(a,G()):null}function Ti(n,[e,t,i,a,r,s]){let o=0,l=99;for(let[c,h,f,u]of[[n.origin.x,n.direction.x,e,a],[n.origin.y,n.direction.y,t,r],[n.origin.z,n.direction.z,i,s]]){let p=1/(h||1e-9),d=(f-u/2-c)*p,x=(f+u/2-c)*p;if(d>x&&([d,x]=[x,d]),o=ir(o,d),l=Zs(l,x),o>l)return null}return o}function Js(n){let e=n.clone().project(ne);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Zu=(n,e)=>e*innerHeight/(2*Math.tan(ne.fov*Yi/360)*ir(.05,n.distanceTo(ne.position)));function Ku(n,e,t){let i=t.map(Js),a=1/0;for(let r=0;r<i.length;r++){let s=i[r],o=i[r+1]||s,l=o.x-s.x,c=o.y-s.y,h=l*l+c*c,f=h?ir(0,Zs(1,((n-s.x)*l+(e-s.y)*c)/h)):0;s.front&&o.front&&(a=Zs(a,y0(n-s.x-l*f,e-s.y-c*f)))}return a}function Ju(n,e,t=Da(n,e)){let i=Yn.p_dial,a=G(0,0,1).applyQuaternion(i.quaternion),r=Ur.copy(i.position).sub(t.origin).dot(a)/t.direction.dot(a),s=t.at(r,G()),o=s.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:eE(o.y,o.x),r:y0(o.x,o.y),p:s}}var U1=(n,e)=>{let t=Cl(n)-e;return G(sa(t)*.0383,Sn(t)*.0383,.004).applyQuaternion(Yn.p_dial.quaternion).add(Yn.p_dial.position)};var ah=[],X={now:0},E=n=>new Promise(e=>ah.push({at:X.now+n,ok:e})),Oe=(n,e=1/0)=>new Promise(t=>ah.push({test:n,at:X.now+e,ok:t}));function Ew(n){X.now+=n;let e=ah;ah=[];for(let t of e)t.test?.()?t.ok(!0):X.now>=t.at?t.ok(!1):ah.push(t)}var Rw=()=>{ah=[]};var O1={h_light:[0,.1,2.118],y_phone:[0,2.378,1.832],h_phone:[0,4.371,5.167],y_gun:[0,9.698,2.314],h_stupid:[0,12.172,1.555],h_thanks:[0,13.886,.997],h_sunday:[0,15.043,4.71],h_door:[0,19.913,2.275],y_dont:[0,22.348,.999],h_last:[0,23.507,7.133],y_then:[0,30.8,1.262],h_found:[0,32.222,7.683],h_face:[0,40.065,8.007],y_third:[0,48.233,1.803],h_third:[0,50.196,3.918],y_shut:[0,54.274,1.548],y_people:[0,55.981,2.233],h_where:[0,58.374,1.944],y_plank:[0,60.478,4.29],h_twenty:[0,64.928,5.302],y_first:[0,70.391,2.113],h_first:[0,72.664,1.2],y_you:[0,74.023,.677],h_draw:[0,74.861,4.679],h_lucky:[0,79.7,2.538],s_run:[0,82.398,2.586],h_lee1:[0,85.144,.612],h_lee2:[0,85.915,.812],s_count:[0,86.887,1.434],s_here:[0,88.481,2.113],y_cantsee:[0,90.754,1.82],s_behind:[0,92.734,1.696],y_here:[0,94.59,1.413],s_eight:[0,96.163,1.673],s_tan:[0,97.997,.619],s_lim:[0,98.776,.624],s_wee:[0,99.559,.503],s_hafiz:[0,100.223,.735],s_kumar:[0,101.118,.752],s_goh:[0,102.03,.622],s_lee:[0,102.812,.62],s_ravi:[0,103.592,.641],r_tan:[0,104.393,.869],r_lim:[0,105.422,.96],r_wee:[0,106.542,.777],r_hafiz:[0,107.479,.755],r_kumar:[0,108.394,1.077],r_goh:[0,109.631,1.403],present:[0,111.194,1.291],r_ravi:[0,112.645,1.048],s_correct:[0,113.854,.95],s_watch:[0,114.963,3.724],y_heard:[0,118.848,4.188],i_relax:[0,123.195,1.324],y_scold:[0,124.679,1.245],i_thanks:[0,126.084,2.919],i_looking:[0,129.163,1.322],i_keep:[0,130.645,1.706],y_tart:[0,132.512,2.128],i_tart:[0,134.8,2.439],y_shoulder:[0,137.399,1.712],i_pain:[0,139.271,1.776],i_eyes:[0,141.207,.966],i_fell:[0,142.333,1.905],i_touch:[0,144.398,1.155],i_take:[0,145.713,2.111],i_every:[0,147.984,4.165],y_whowas:[0,152.309,1.058],i_wrong:[0,153.527,.902],i_wrong2:[0,154.589,2.376],y_bunk:[0,157.124,1.353],p_lee:[0,158.638,3.663],p_leg:[0,162.461,4.961],i_who:[0,167.582,.861],y_hes:[0,168.603,1.445],i_dont:[0,170.207,1.305],y_why:[0,171.673,.668],i_forgot:[0,172.501,3.956],p_who:[0,176.617,1.179],p_voice:[0,177.956,1.891],p_notme:[0,180.008,2.283],i_good:[0,182.451,2.581],q_sun:[0,185.191,1.723],p_sun:[0,187.075,2.641],i_sun:[0,189.875,2.71],q_gun:[0,192.745,2.19],p_gun:[0,195.095,2.075],i_gun:[0,197.329,2.182],q_plank:[0,199.672,1.727],p_plank:[0,201.558,4.014],i_plank:[0,205.732,3.618],q_sho:[0,209.511,1.707],p_sho:[0,211.378,.901],i_sho:[0,212.439,1.023],y_sho:[0,213.622,1.776],i_sho2:[0,215.558,2.76],q_tart:[0,218.478,2.779],p_tart:[0,221.417,2.386],i_tart2:[0,223.963,1.1],y_tart2:[0,225.223,1.594],i_tart3:[0,226.977,2.042],q_match:[0,229.179,1.647],i_match:[0,230.986,2.669],p_match:[0,233.815,1.113],p_long:[0,235.088,1.616],y_cannot:[0,236.864,2.503],p_both:[0,239.528,4.032],y_both:[0,243.72,2.076],y_named:[0,245.956,1.27],i_counted:[0,247.385,3.467],i_how:[0,251.012,1.515],y_how:[0,252.686,2.924],i_please:[0,255.771,3.806],p_nomore:[0,259.737,4.019],p_listen:[0,263.916,1.285],i_listen:[0,265.361,1.347],p_down:[0,266.868,.918],i_down:[0,267.946,1.016],p_still:[0,269.122,1.748],p_say:[0,271.03,1.725],i_sleep:[0,272.915,1.828],p_weak:[0,274.902,2.225],p_weak2:[0,277.287,3.919],p_weak3:[0,281.366,3.23],q_track:[0,284.757,1.928],p_track:[0,286.845,2.228],i_track:[0,289.232,1.927],y_lie3:[0,291.32,2.762],p_let1:[0,294.242,4.808],p_let2:[0,299.21,4.221],y_wake:[0,303.592,6.478],t_who:[0,310.229,1.846],t_that:[0,312.236,2.052],p_tell:[0,314.448,2.99],y_said:[0,317.598,6.218],y_coming:[0,323.976,2.564],p_lee3:[0,326.7,.74],p_story:[0,327.6,2.128],p_rahim:[0,329.889,1.014],p_never:[0,331.062,2.724],y_ravi:[0,333.947,1.178],s_medic:[0,335.285,2.078],s_who:[0,337.523,1.346],i_nobody:[0,339.03,2.76],s_first2:[0,341.95,6.184],s_first:[0,348.293,5.198],s_phone:[0,353.652,2.322],s_isit:[0,356.133,1.695],p_sgt:[0,357.988,3.221],i_sgt:[0,361.369,1.272],b_dont:[0,362.801,1.785],s_both:[0,364.746,1.962],y_said2:[0,366.867,3.69],y_lie2:[0,370.717,2.422],s_again:[0,373.299,4.335],y_nothere:[0,377.794,3.413],a_came:[0,381.366,2.851],a_out:[0,384.378,3.487],a_nobody:[0,388.025,1.725],s_rahim:[0,389.91,.919],s_know:[0,390.99,2.82],s_wait:[0,393.97,1.655],s_stay:[0,395.785,3.955],m_eat:[0,399.9,2.361],y_wash:[0,402.421,2.214],m_wah:[0,404.795,1.851],y_promise:[0,406.806,1.515],m_quiet:[0,408.481,3.397],m_nice:[0,412.038,1.467],i_cooking:[0,413.665,2.423],s_opened:[0,416.248,5.643],s_died:[0,422.051,2.804],s_counted:[0,425.015,3.422],s_go:[0,428.598,3.37],z_talk:[0,432.127,1.729],z_stay:[0,434.016,1.723],z_late:[0,435.9,1.672],s_back:[0,437.732,2.457],y_call:[0,440.349,.714],r_slow:[0,441.223,1.463],y_sorry:[0,442.846,4.101],r_later:[0,447.107,1.804],s_there:[0,449.071,2.051],y_sunday:[0,451.282,1.936],y_broke:[0,453.378,1.52],r_carry:[0,455.059,5.8],d_hold:[0,461.019,1.972],d_lift:[0,463.151,2.361],r_plates:[0,465.672,2.839],s_together:[0,468.671,2.559],y_hosp:[0,471.391,1.872],s_seven:[0,473.423,3.726],s_rec:[0,477.309,1.342],s_rec2:[0,478.811,1.544],a_here:[0,480.516,1.681],s_nine:[0,482.357,5.996],s_bed:[0,488.513,5.062],s_batch:[0,493.735,3.937],s_sorry:[0,497.832,1.914],a_home:[0,499.907,1.756],s_can:[0,501.822,1.731],s_shout:[0,503.714,4.408],y_sorry2:[0,508.282,3.28],r_stupid:[0,511.722,1.075],r_wait:[0,512.957,1.907],a_cold:[0,386.559,1.306],jeep:[0,515.024,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6],wet0:[2,.1,.62],wet1:[2,.88,.62],wet2:[2,1.66,.62],wet3:[2,2.44,.62],my0:[2,3.22,.4],my1:[2,3.78,.4],my2:[2,4.34,.4],my3:[2,4.9,.4],inhale:[2,5.46,1.649],lid_off:[2,7.269,.62],lid_on:[2,8.049,.8],handle:[2,9.009,1.1],third:[2,10.269,3.4],sag:[2,13.829,1.4],water:[2,15.389,10.94],drip0:[2,26.489,.304],drip1:[2,26.953,.304],drip2:[2,27.418,.304],drip3:[2,27.882,.304]};var He,Fr,ju,w0,_0,rh,b0,$s,Vl,sh,B1,oa={},Qu={},x0=new Set,mn={ready:!1,vol:1,muffle:0,inside:0},V1={},dE=["voice","fx","lift"],Cw=["voice","fx","lift","rain","air","night","fan","dread","zinc","rooms"],pE={rain(){Do("rain",.19,{at:[0,2,9]}),Do("rain",.11,{via:b0,at:[0,1.5,-2.4],rate:.93})},night(){Do("night",.1,{at:[0,1.5,10]})},zinc(){Do("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Do("air",.1,{})},fan(){Do("fan",.07,{at:[0,2.7,2.6]})},lift(){let[,n,e]=O1.water,t=oa.lift,i=t.sampleRate,a=e*i|0,r=He.createBuffer(1,a,i);r.copyToChannel(t.getChannelData(0).subarray(n*i|0,(n*i|0)+a),0),oa.water=r,Do("water",.3,{at:[4.2,-.2,-2.4]},"water")},rooms(){W1(H1,!0)},dread(){Do("dread",0,{},"dread")}},mE={bunk:[.1,1.25],hut:[1.45,.42]},H1="bunk",Iw;function W1(n,e){if(H1===n&&!e||(H1=n,!He||!oa.rooms))return;let t=oa.rooms,i=t.sampleRate,[a,r]=mE[n],s=r*i|0,o=He.createBuffer(2,s,i);for(let l=0;l<2;l++)o.copyToChannel(t.getChannelData(gE(l,t.numberOfChannels-1)).subarray(a*i|0,(a*i|0)+s),l);rh.buffer=o,Iw.gain.value=n==="hut"?.5:.55}var{min:gE}=Math,Pw=n=>Promise.all(Cw.map(e=>$a(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{V1[e]=t,n?.(),kw(e)}).catch(()=>{e!=="rooms"&&(mn.missing=!0)})));async function kw(n){let e=V1[n];!He||!e||(V1[n]=null,await new Promise(t=>{He.decodeAudioData(e,a=>{oa[n]=a,t()},t)?.catch?.(t)}),oa[n]?pE[n]?.():n!=="rooms"&&(mn.missing=!0))}var Lw=()=>!!(He&&oa.voice&&oa.fx&&(He.state==="running"||He.asked)),q1=()=>!He||!!(oa.voice&&oa.fx)||mn.missing;async function S0(){if(He){He.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}He=new(window.AudioContext||window.webkitAudioContext),mn.ctx=He,He.resume();let n=He.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Fr=He.createGain(),Fr.gain.value=0,Fr.gain.linearRampToValueAtTime(1,He.currentTime+1.2),Fr.connect(n);let e=He.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(He.destination),mn.out=n,ju=He.createGain(),ju.connect(Fr),w0=He.createGain(),w0.connect(ju),_0=He.createGain(),rh=He.createConvolver(),rh.buffer=yE(1.25,3.1,3600);let t=He.createGain();t.gain.value=.55,Iw=t,rh.connect(t),t.connect(Fr),$s=He.createBiquadFilter(),$s.type="lowpass",$s.frequency.value=900,$s.Q.value=.3,Vl=He.createGain(),Vl.gain.value=.8,b0=$s,$s.connect(Vl),Vl.connect(ju),_0.connect($s);let i=He.createGain();i.gain.value=.5,Vl.connect(i),i.connect(rh),sh=He.createBiquadFilter(),sh.type="highpass",sh.frequency.value=240;let a=He.createBiquadFilter();a.type="lowpass",a.frequency.value=4e3;let r=He.createBiquadFilter();r.type="peaking",r.frequency.value=1500,r.gain.value=2;let s=He.createWaveShaper();s.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*1.45)*.94),B1=He.createGain();let o=He.createStereoPanner?He.createStereoPanner():He.createGain();o.pan&&(o.pan.value=.54),sh.connect(a),a.connect(r),r.connect(s),s.connect(B1),B1.connect(o),o.connect(Fr);let l=!1;He.onstatechange=()=>{He.state==="running"?l=!0:l&&!He.asked&&mn.lost?.()},Cw.forEach(kw),mn.ready=!0}function yE(n,e,t){let i=He.sampleRate*n|0,a=He.createBuffer(2,i,He.sampleRate);for(let r=0;r<2;r++){let s=a.getChannelData(r),o=0;for(let l=0;l<i;l++){let c=l/i,h=Math.exp(-2*Math.PI*(t*(1-.75*c))/He.sampleRate);o=o*h+(Math.random()*2-1)*(1-h),s[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])s[l*(1+r*.13)*He.sampleRate|0]+=.22}return a}function Dw(n,e=1.1,t=1.15){let i=He.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,X1(i,n),i}var X1=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function vE(n,e){let t=He.currentTime+n;for(let i of[w0.gain,_0.gain])i.cancelScheduledValues(t),i.setTargetAtTime(.28,t,.07),i.setTargetAtTime(1,t+e,.45)}var xE={step:[["wet0","wet1","wet2","wet3"],.6,"step0"],drip:[["drip0","drip1","drip2","drip3"],.8,"drip"],mine:[["my0","my1","my2","my3"],.5,"sandal",.3],inhale:[["inhale"],.8,"gasp"],lid_off:[["lid_off"],.6,"tap"],lid_on:[["lid_on"],.6,"tap"],handle:[["handle"],.9,"rattle"],third:[["third"],1,"doorold"],sag:[["sag"],1.2,"bed2"]},wE=0;function z(n,e={}){let t=xE[n==="step0"||n==="step1"?"step":n];t&&(oa.lift?(n=t[0][wE++%t[0].length],e={...e,g:(e.g??1)*t[1]}):(n=t[2],e={...e,g:(e.g??1)*(t[3]||1)}));let i=O1[n],a=i&&oa[dE[i[0]]],r=i?i[2]/(e.rate||1):0,s={len:r,stop(){},move(){},gain(){}};if(!He||!a||mn.hush)return s;let o=!i[0]&&n!=="jeep",l=He.createBufferSource(),c=He.createGain(),h=c,f,u=He.currentTime+(e.delay||0)+.003;if(l.buffer=a,l.playbackRate.value=e.rate||1,c.gain.value=e.g??1,l.connect(c),e.lp){let d=He.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,c.connect(d),h=d}else if(o&&e.via!=="phone"){let d=He.createBiquadFilter();d.type="peaking",d.frequency.value=2400,d.Q.value=.7,d.gain.value=3.5,c.connect(d),h=d}if(e.at&&(f=Dw(e.at,e.ref,e.roll),h.connect(f),h=f),e.via==="phone")h.connect(sh);else if(e.via==="out")h.connect(b0);else{h.connect(ju);let d=(e.wet??(e.via==="head"?0:.5))*(o?.6:1);if(d){let x=He.createGain();x.gain.value=d,(e.at?f:h).connect(x),x.connect(rh)}}i[0]||(o&&Nu("voice"),e.faint||vE(e.delay||0,r)),l.start(u,i[1],i[2]+.03);let p={len:r,stop(d=.08){try{c.gain.setTargetAtTime(0,He.currentTime,d/3),l.stop(He.currentTime+d)}catch{}},move(d){f&&X1(f,d)},gain(d,x=.1){c.gain.setTargetAtTime(d,He.currentTime,x)}};if(o&&(mn.said=p),(o||e.face)&&l.buffer.copyFromChannel){let d=new Float32Array(960),x=l.buffer;p.energy=()=>{let g=He.currentTime-u;if(g<0||g>=r||!x0.has(p))return 0;let y=Math.floor((i[1]+g)*x.sampleRate);if(y+d.length>x.length)return 0;x.copyFromChannel(d,0,y);let b=0,C=0;for(let A=0;A<d.length;A+=4)b+=d[A]**2;for(let A=1;A<d.length;A++)d[A]*d[A-1]<0&&C++;return p.hiss=Math.min(1,Math.max(0,C/d.length*5-.5)),Math.min(1,Math.sqrt(b/(d.length/4))*7)}}return x0.add(p),l.onended=()=>{x0.delete(p),l.disconnect(),c.disconnect(),f?.disconnect()},p}function Do(n,e,t,i){if(!oa[n])return;let a=He.createBufferSource(),r=He.createGain(),s=r;if(a.buffer=oa[n],a.loop=!0,a.playbackRate.value=t.rate||1,r.gain.value=e,a.connect(r),t.at){let l=Dw(t.at,3,.8);r.connect(l),s=l}s.connect(t.via===b0?_0:w0),a.start(0,Math.random()*oa[n].duration);let o=i||n+(t.via?"Out":"");G1[o]!=null&&(r.gain.value=e*G1[o]),Qu[o]={v:r,g:e,s:a,panner:t.at?s:null}}var G1={zinc:0,water:0},xe=(n,e,t=.8)=>{G1[n]=e;let i=Qu[n];i&&i.v.gain.setTargetAtTime(e*i.g,He.currentTime,t)},ct=(n,e=1.6)=>{let t=Qu.dread;t&&t.v.gain.setTargetAtTime(n,He.currentTime,e)};function ke(n=0,e=.25,t=0){if(!He)return;let i=He.currentTime;for(let a of["rain","rainOut","night","air","fan"]){let r=Qu[a];r&&(r.v.gain.cancelScheduledValues(i),r.v.gain.setTargetAtTime(r.g*n,i,e),t&&r.v.gain.setTargetAtTime(r.g,i+t,1.2))}}var $u;function ni(n){if(!He)return;if($u){let c=$u;$u=null,c.g.gain.setTargetAtTime(0,He.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=He.createGain(),t=He.createOscillator();t.frequency.value=425;let i=He.currentTime,a=He.createGain();if(a.gain.value=n==="open"?0:.055,t.connect(a),a.connect(e),e.gain.value=1,e.connect(sh),n==="ring"){a.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[h,f]of[[0,.4],[.6,1]])a.gain.setValueAtTime(.055,i+.5+c*3+h),a.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)a.gain.setValueAtTime(.055,i+c*1.5),a.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),$u={g:e,o:t};let r=He.createBufferSource(),s=He.sampleRate*2,o=He.createBuffer(1,s,He.sampleRate),l=o.getChannelData(0);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));r.buffer=o,r.loop=!0,r.connect(e),r.start(),$u.n=r}var Ol=new W,Bl=new W;function zw(n){if(!He)return;let e=He.listener,t=ne.position;Ol.set(0,0,-1).applyQuaternion(ne.quaternion),Bl.set(0,1,0).applyQuaternion(ne.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Ol.x,e.forwardY.value=Ol.y,e.forwardZ.value=Ol.z,e.upX.value=Bl.x,e.upY.value=Bl.y,e.upZ.value=Bl.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Ol.x,Ol.y,Ol.z,Bl.x,Bl.y,Bl.z));let i=Qu.zinc,a=t.x>55;i?.panner&&i.riding!==a&&(X1(i.panner,a?[60,2.1,-.4]:[0,2.6,-.3]),i.riding=a);let r=850+1700*mn.muffle+9e3*mn.inside,s=1-Math.exp(-n*8);$s.frequency.value+=(r-$s.frequency.value)*s,Vl.gain.value+=(.8+.55*mn.muffle+.3*mn.inside-Vl.gain.value)*s}var oh=n=>{He&&(He.asked=n,n?He.suspend():He.resume())},Nw=()=>{for(let n of x0)n.stop(.05);ni(null)},M0=n=>{mn.vol=n,Fr&&Fr.gain.setTargetAtTime(mn.hush?0:n,He.currentTime,.1)},T0=n=>{mn.hush=n,n&&(mn.said?.stop(.05),mn.said=null),Fr&&Fr.gain.setTargetAtTime(n?0:mn.vol??1,He.currentTime,n?.03:.12)};var Zn=n=>document.querySelector(n),Zi=Zn("#cap"),Na=Zn("#hint"),ef=Zn("#card"),No=Zn("#mark"),ch=Zn("#form"),A0=0,E0=0,R0=null,Fw=()=>Lw()&&Y.sound?Y.captions:2,_E=n=>{let e=n.indexOf(", ");return e>0?[n.slice(0,e),n.slice(e+2)]:/^(On|In|Next|Behind|Below) /.test(n)?["",n]:[n,""]};function Je(n,e="",t=2.6,i=1){if(SE(n),Fw()<i)return;if(Zi.style.transition="",Zi.innerHTML="",e){let[r,s]=_E(e),o=document.createElement("b");for(let[l,c]of[[r,"who"],[s,"where"]])if(l){let h=document.createElement("i");h.className=c,h.textContent=l,o.append(h)}Zi.append(o)}let a=document.createElement("span");a.textContent=n,a.className=i===2?"snd":e?"":"vo",Zi.append(a),Zi.className="on",A0=X.now+t}async function se(n,e=4,t=!1){Je(n,"",e-.25,0),t?await Bw(e):await E(e)}var Ow=-9;addEventListener("pointerup",()=>{Ow=X.now},!0);var Bw=n=>{let e=X.now;return i0()?Oe(()=>Ow>e+.35,n):E(n)},js={on:!1},Gl=Zn("#skip"),bE=n=>{let e=5381;for(let t of n)e=(Math.imul(e,33)^t.charCodeAt(0))>>>0;return(e%1679616).toString(36)},Vw=new Set(Y.read),Hw=0;function SE(n){let e=bE(n),t=Vw.has(e);!t&&!Y.read.includes(e)&&Y.read.push(e),t&&!Wl&&!ii?(Gl.hidden=!1,Hw=X.now):hh()}function hh(){Gl.hidden=!0,js.on&&(js.on=!1,Gl.classList.remove("on"),T0(!1))}Gl.onclick=()=>{if(js.on){js.on=!1,Gl.classList.remove("on"),T0(!1);return}js.on=!0,Gl.classList.add("on"),T0(!0),R0?.(8)};var ME=()=>{Vw=new Set(Y.read),hh()},TE=()=>{A0=0,Zi.className=""},Gw=Zn("#white"),K1=n=>{Gw.style.opacity=n*(Y.sway?.97:.7)},Ww=n=>{v.quick=/^(Turn around|Drag to look b|Somebody is breathing)/.test(n)?2.5:1};function Li(n,e=6){hh(),ii=null,Ww(n),Hl.hidden=!0,Na.textContent=n,Na.className="on",E0=X.now+e}var Hl=Zn("#glint"),ii=null;function Jt(n,e,{first:t=.5,words:i=2.4,secs:a=1/0,act:r=null}={}){hh(),nt(),Ww(n),ii={text:n,at:e,glintAt:X.now+t,wordsAt:X.now+i,end:X.now+a,act:r}}Na.onclick=()=>{let n=ii?.act;n&&(R0?.(10),n())};var qw=()=>ii?.text||Na.className&&Na.textContent||null;function J1(){ii&&(ii.glintAt=ii.wordsAt=X.now)}var nt=()=>{E0=0,v.quick=1,Na.className="",ii=null,Hl.hidden=!0};function AE(){if(!ii)return;if(X.now>ii.end){nt();return}if(X.now>=ii.wordsAt&&!Na.className&&(Na.textContent=ii.text,Na.className=ii.act?"on act":"on",E0=1/0,Io("hint",{text:ii.text})),X.now<ii.glintAt)return;let n=typeof ii.at=="function"?ii.at():ii.at;if(!n){Hl.hidden=!0;return}let e=n.clone().project(ne),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,a=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;Hl.hidden=!a,a&&(Hl.style.left=t+"px",Hl.style.top=i+"px")}async function Ai(n,e,t=4.2){ef.innerHTML="";for(let[i,a]of[[n,"h"],[e,"s"]]){let r=document.createElement("div");r.className=a,r.textContent=i,ef.append(r)}ef.className="on",await Bw(t),ef.className="",await E(1.1)}var ma=null;function je(n,e=1.2){return ma={a:Te.shut.value,b:n,t:0,d:e},E(e)}function zo(n){let e=innerWidth>innerHeight,t=v.at==="cradle"||v.at==="dial"?"phone":v.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(v.at)||["edge","bedside"].includes(v.at)&&e?"top":"";t!==zo.place&&(zo.place=t,Na.toggleAttribute("data-phone",t==="phone"),Na.dataset.place=Zi.dataset.place=t);let i=innerHeight<510&&e&&(v.at==="book"||v.at==="orders");i!==zo.reading&&(zo.reading=i,Zi.style.top=i?"env(safe-area-inset-top, 0px)":"",Zi.style.bottom=i?"auto":"",Zi.style.left=Zi.style.right=i?"max(58px, env(safe-area-inset-right))":""),X.now>A0&&(Zi.className=""),!Gl.hidden&&X.now>Hw+(js.on?9:6)&&hh(),AE();let a=Zi.className?Zi.offsetHeight:0;if(a!==zo.tall&&(zo.tall=a,document.documentElement.style.setProperty("--cap",a+"px")),lh&&Wl&&(lh.i.style.transform=`scaleX(${Math.max(0,1-(X.now-lh.t0)/lh.secs)})`),X.now>E0&&(Na.className="",ii||(v.quick=1)),ma){ma.t=Math.min(1,ma.t+n/ma.d);let r=ma.t*ma.t*(3-2*ma.t);Te.shut.value=ma.a+(ma.b-ma.a)*r,ma.t===1&&(ma=null)}}var Xw=()=>{ME(),Wl=null,Zn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),Hl.hidden=!0,ii=null,Zi.className=Na.className=ef.className="",ma=null,Gw.style.opacity=0},za=Zn("#say"),Wl=null,lh=null,tf=document.createElement("div");tf.id="hold";tf.hidden=!0;document.body.append(tf);var C0=n=>{tf.hidden=n==null,n!=null&&tf.style.setProperty("--k",Math.min(1,n))};function Kn(n,e=0){hh(),A0-X.now<1.2&&(Zi.style.transition="none",TE()),li(null),za.innerHTML="",za.classList.toggle("long",n.length>4);for(let i of n){let a=document.createElement("button");a.type="button",a.textContent=i.t,a.className=i.act?"act":"",a.dataset.id=i.id,a.onclick=()=>{za.dataset.live&&(R0?.(10),li(i.id))},za.append(a)}if(lh=null,e){let i=document.createElement("i");za.append(i),lh={i,t0:X.now,secs:e}}za.hidden=!1,delete za.dataset.live,$1();let t=X.now;return Oe(()=>X.now-t>.35).then(()=>{za.dataset.live=1}),new Promise(i=>{Wl=i})}function li(n){let e=Wl;Wl=null,e&&Io("choice",{id:n,of:[...za.children].map(t=>t.dataset.id)}),za.hidden=!0,$1(),e?.(n)}var $1=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!za.hidden&&n),e.style.setProperty("--say",za.hidden||n?"0px":za.offsetHeight+"px")};addEventListener("resize",()=>$1());var nf=()=>!!Wl,Yw=n=>{R0=n},Uw=0,Zw=n=>{clearTimeout(Uw),No.classList.remove("rest"),Uw=setTimeout(()=>No.classList.add("rest"),n)},Yl=n=>{No.hidden=!n,n&&(Zn("#chapters").hidden=!0,Zw(9e3))};addEventListener("pointerdown",n=>{!No.hidden&&n.clientY<innerHeight*.16&&Zw(4e3)},!0);var ql={on:!1},ci={again(){},release(){},face(){}},EE=[["Captions",()=>Fw()>Y.captions?"on while there\u2019s no sound":["off","voices","voices and sounds"][Y.captions],()=>{Y.captions=(Y.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Y.bright-.75)/.25)]||"normal",()=>{Y.bright=Y.bright>=1.5?.75:Y.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Y.sound*2)],()=>{Y.sound=Y.sound>=1?0:Y.sound+.5,M0(Y.sound)}],["Movement and flashes",()=>Y.sway?"full":"gentle",()=>{Y.sway=Y.sway?0:1}],["Touch",()=>Y.assist?"easier":"normal",()=>{Y.assist=Y.assist?0:1}]];function Kw(){Zn("#task").textContent=ci.task?.()||"Listen to Ravi.",Zn("#where").hidden=!ci.where?.();let n=ch.querySelector("ul");n.innerHTML="";for(let[e,t,i]of EE){let a=document.createElement("li"),r=document.createElement("button");r.type="button",r.innerHTML=`<i>${e}</i><em>${t()}</em>`,r.onclick=()=>{i(),ti(),Kw()},a.append(r),n.append(a)}Zn("#leaveChapter").hidden=!Pr,Zn("#found").textContent=Pr?"Chapter replay":"Endings found \xB7 "+Y.found.length+" of "+Po.length}function Qs(n){ql.on!==n&&(n&&ci.release(),ql.on=n,ch.hidden=!n,oh(n),n&&Kw())}var Xl=Zn("#contents"),Z1=Zn("#chapters");function I0(n){Xl.hidden=!n,Z1.hidden=n;let e=Zn("#noticed");e.hidden=!Y.clues.length,e.querySelector("ul").innerHTML=Y.clues.map(t=>`<li>${Kc[t]}</li>`).join(""),n?Xl.querySelector("button").focus():Z1.focus()}Z1.onclick=()=>I0(!0);Zn("#closeContents").onclick=()=>I0(!1);Xl.onclick=n=>{n.target===Xl&&I0(!1)};for(let n of Xl.querySelectorAll("[data-start]"))n.onclick=()=>{Xl.hidden=!0,ci.chapter(n.dataset.start)};Zn("#leaveChapter").onclick=()=>{Qs(!1),ci.chapter(null)};No.onclick=()=>Qs(!0);ch.querySelector("#back").onclick=()=>Qs(!1);Zn("#where").onclick=()=>{Qs(!1),ci.face()};ch.querySelector("#again").onclick=()=>{Qs(!1),ci.again()};ch.addEventListener("click",n=>{n.target===ch&&Qs(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!No.hidden?Qs(!0):document.hidden?oh(!0):ql.on||oh(!1)});var Jw=()=>{!No.hidden&&!document.hidden&&Qs(!0)};addEventListener("blur",()=>ci.release());addEventListener("keydown",n=>{n.key==="Escape"&&(Xl.hidden?No.hidden||Qs(!ql.on):I0(!1))});var Y1=/[?&]fps/.test(location.search)?Zn("#fps"):null;Y1&&(Y1.hidden=!1,setInterval(()=>{Y1.textContent=`${Math.round(It.fps)} fps  ${It.ms.toFixed(1)} ms  x${It.scale.toFixed(2)}${It.half?"  steady 30":""}`},400));var wy={};Nv(wy,{FOOT:()=>cy,SLEEPERS:()=>vh,TARGETS:()=>Bo,addTargets:()=>Ho,bookPoint:()=>Jl,boxAt:()=>io,buzz:()=>ge,cancel:()=>Go,choiceAt:()=>N0,coverAt:()=>Oo,down:()=>gy,drawRoll:()=>Vo,frameRow:()=>fy,hand5:()=>p_,hangUp:()=>Ts,holeMax:()=>cf,inspect:()=>Kl,keepTargets:()=>my,lean:()=>DE,lift:()=>ar,move:()=>yy,newRoll:()=>py,on:()=>xt,pen:()=>ot,penHold:()=>F0,penRest:()=>hf,pencilAt:()=>g_,pick:()=>b_,putBack:()=>uf,putDown:()=>U0,quadHit:()=>Fo,reframe:()=>dy,resetTouch:()=>B0,rollPage:()=>Fa,stepTouch:()=>xy,touch:()=>hi,up:()=>vy,walk:()=>zi,writeTick:()=>FE});var{PI:e_,cos:af,sin:dh,exp:RE}=Math,no=(n,e,t)=>new W(n,e,t);function nn([n,e],t,i,a=6){let r=[],s=[],o=[],l=[];for(let[c,h]of[[n[1],0],[e[1],a]])for(let f=0;f<a;f++){let u=f/a*2*e_;if(r.push(af(u)*t,c,dh(u)*t),s.push(af(u),0,dh(u)),o.push(...i.map(p=>(p/255)**2*255),255),!h){let p=(f+1)%a;l.push(f,f+a,p,p,f+a,p+a)}}return new Ve(qn(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(o),new Uint16Array(l)),pn({vcol:!0,live:1}))}var ai=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function P0(){let n=nn([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=nn([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var j1=n=>(n.layers.enable(1),n.frustumCulled=!1,n),oe={on:!1,at:no(0,0,0),arm:no(0,0,-1),up:no(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1,along:null,pinch:!1,lone:null,head:no(0,0,0)},wi,iy,Zl,t_,n_,ay,Ua,ry,eo=[],rf=[];function CE(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],a=[],r=32;n.forEach(([o,l,c],h)=>{for(let f=0;f<r;f++){let u=f*2*e_/r,p=af(u),d=dh(u),x=dh(5*u+14*o)*.003+af(8*u-6*o)*.001;e.push(.009+.16*(o-.09)+p*(l+x),-.007-.06*(o-.09)+d*(l+x),o+.003*dh(3*u)),t.push(p,d,h<2?-.9:0);let g=c*(.94+x*40);if(i.push(20*g,24*g,14*g,255),h){let y=h*r+f,b=h*r+(f+1)%r;a.push(y-r,b-r,y,b-r,b,y)}}});let s=qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(a));return new Ve(s,pn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function i_(){let{P:n,N:e}=it.poses(),t=it.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),a=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Q1[0],i[o+1]*=Q1[1],i[o+2]*=Q1[2];for(let o=0;o<a.length;o+=3){let l=a[o];a[o]=a[o+1],a[o+1]=l}let r=(o,l)=>{o=o.slice();let c=0,h=0,f=0;if(l)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-ey+.006)<.006&&(c-=o[u],h+=o[u+1],f++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],l&&o[u+2]>ey){let p=o[u]-c/f,d=o[u+1]-h/f,x=Math.min(1,.02/Math.hypot(p,d));o[u+2]=ey,o[u]=c/f+p*x,o[u+1]=h/f+d*x}return o},s=o=>{o=r(o);let l=it.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};Zl=[r(n.fist,!0),r(e.fist),s(n.fist)],t_=[r(n.relax,!0),r(e.relax),s(n.relax)],n_=[r(n.pinch,!0),r(e.pinch),s(n.pinch)],ay=it.tips.pinch.i.slice(),ay[0]*=-1,t.attributes.position.array.set(Zl[0]),t.attributes.normal.array.set(Zl[1]),ry=pn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Ua=pn({vcol:!0,live:1}),ai(Ua),ei(Ua),ei(ry),wi=j1(new Ve(t,Ua)),wi.visible=!1,We.add(wi),iy=CE(),wi.add(iy);for(let o=0;o<2;o++){let l=j1(P0());j1(l.head),l.visible=!1,We.add(l),eo.push(l)}for(let o=0;o<2;o++){let l=P0();l.visible=!1,l.frustumCulled=!1,We.add(l),rf.push(l)}}var $w=-1,Q1=[.37,.335,.32],ey=.045,jw=no(),ty=no(),uh=no(),Qw=new Ct,to=no(),fh=no(0,1,0),IE=[[.04,-.026,-.047],[.04,-.012,-.05]],ny=[.018,-.033,-.062];function a_(n){let e=oe.bare||oe.whole;iy.visible=!!oe.bare,wi.visible=oe.on||oe.k>.02,oe.k+=((oe.on?1:0)-oe.k)*(1-RE(-n*5));for(let a of eo)a.visible=!1;if(oe.lone&&!wi.visible){let a=eo[0];if(a.visible=!0,a.material=a.head.material=Ua,ei(Ua,.62,.62,.62),a.position.copy(oe.lone.at),a.quaternion.setFromUnitVectors(fh,oe.lone.along),oe.lone.beside){let r=eo[1];r.visible=!0,r.material=r.head.material=Ua,r.position.copy(oe.lone.at).add(oe.lone.beside),r.quaternion.copy(a.quaternion)}}if(!wi.visible)return;wi.material=Te.bare.value?Ua:ry,Ua.uniforms.gain.value=oe.pinch?.82:1,oe.cold?ei(Ua,.62,.66,.74,.75):oe.dim?ei(Ua,.46,.5,.66):oe.pinch?ei(Ua,.74,.7,.68):ei(Ua);for(let a of eo)a.material=a.head.material=wi.material;oe.hold?.();let t=oe.pinch?n_:t_,i=oe.open+(e?2:0)+(oe.pinch?4:0);if(i!==$w){$w=i;let a=e?2:0,r=wi.geometry.attributes.position,s=wi.geometry.attributes.normal,o=oe.open*oe.open*(3-2*oe.open);for(let l=0;l<r.array.length;l++)r.array[l]=Zl[a][l]+(t[a][l]-Zl[a][l])*o,s.array[l]=Zl[1][l]+(t[1][l]-Zl[1][l])*o;r.needsUpdate=s.needsUpdate=!0}uh.copy(oe.arm).normalize(),ty.copy(oe.up).addScaledVector(uh,-oe.up.dot(uh)).normalize(),jw.crossVectors(ty,uh),Qw.makeBasis(jw,ty,uh),wi.quaternion.setFromRotationMatrix(Qw),wi.position.copy(oe.at).addScaledVector(uh,oe.hold?0:(1-oe.k)*.3),wi.updateMatrixWorld(),eo.forEach((a,r)=>{if(!oe.show[r])return;if(a.visible=!0,oe.open>.5){if(a.position.copy(to.set(ny[0],ny[1]-.002,ny[2]+(r?-.0125:.001))).applyMatrix4(wi.matrixWorld),oe.pinch){a.position.copy(to.set(...ay)).applyMatrix4(wi.matrixWorld),a.quaternion.setFromUnitVectors(fh,oe.along),a.position.addScaledVector(oe.along,-.004),oe.head.copy(a.position).addScaledVector(oe.along,.0455);return}a.quaternion.setFromUnitVectors(fh,to.set(-.9,0,-.42).normalize().transformDirection(wi.matrixWorld));return}let s=to.set(1,(oe.hold?.48:.1)*(r?1:-1),-.12).normalize().transformDirection(wi.matrixWorld).clone();a.quaternion.setFromUnitVectors(fh,s),a.position.copy(to.set(...IE[r])).applyMatrix4(wi.matrixWorld).addScaledVector(s,-.03+.016+(oe.hold&&!r?.009:0)+.034*oe.pull[r])})}var r_=n=>eo[n].position.clone(),s_=n=>to.set(0,1,0).applyQuaternion(eo[n].quaternion).clone(),_s=n=>eo[n].head.localToWorld(to.set(0,.042,0)).clone(),ph=[1.585,.7735,.545],o_=(n,e,t,i,a)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(fh,to.set(dh(a),0,af(a)))};function ga(n){for(let e of rf)e.visible=!1;n==="desk"&&o_(rf[0],...ph,2.2)}function l_(n,e){let t=rf[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(fh,to.copy(e).normalize())}function k0(n,e,t,i,a=0){for(let r=0;r<2;r++){let s=rf[r];s.visible=r<n,r<n&&o_(s,-.022+(n>1?r?.02:-.018:0),.0016,e+(t-e)*i,1.35+(r?.3:-.16)*(n>1?1:.3)+a*i)}}var{abs:cn,min:Br,max:Vr,exp:gh,hypot:$l,PI:yh,floor:X8}=Math,xt={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},ge=n=>{try{navigator.vibrate?.(n)}catch{}},hy=G(0,1,0),uy={sx:.2,sy:-.42,sz:-.3},Ji=0;function hi(n,e,t,i=.55,a=hy){Tn(()=>({at:n,up:a}),e,t),Ji=X.now+i}var la=(n=.12)=>{Ji=X.now+n};async function zi(n){m.hunt&&n==="d42"&&v.at!=="d43"&&(n="d43");let e=ft[v.at].out,t=ft[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(v.at)&&!await zi("d44")||n!=="open"&&!await zi("open"))||t&&!e&&!["door","open"].includes(v.at)&&!await zi("open"))return!1;S.held&&!["desk","dial"].includes(n)&&Ts(),m.lifted&&uf(),v.at!==n&&((ft[n].stand||ft[v.at].stand)&&z("cloth",{g:.25}),bn(),xt.look(n));let i=await dt(n);return i&&e&&n==="open"&&v.at==="open"&&m.phase==="night"&&xt.returned(),i&&n==="book"&&v.at==="book"&&m.phase==="night"&&xt.page(st.top),i}var PE=n=>!n.at||n.at.includes(v.at)&&v.t>.8;function ar(){S.held||(S.held=!0,S.liftedAt=X.now,S.hangAsk=0,S.ring=0,z("pick",{at:[1.72,.9,.25],g:.8}),ge(12),Tn(()=>({at:G(.012,.012,.022).applyQuaternion(re.receiver.quaternion).add(re.receiver.position),up:G(1,.3,.55).transformDirection(ne.matrixWorld)}),"grip","m"),Ji=1/0,xt.lift())}function Ts(){S.held&&(S.held=!1,ni(null),z("clack",{at:[1.72,.85,.25],g:.7}),la(.4),xt.hang())}function U0(){return!S.held||X.now-S.liftedAt<2.4?!1:m.talking&&!(X.now<S.hangAsk)?(S.hangAsk=X.now+3.2,Li("Tap once more to hang up",3),!1):(nt(),Ts(),!0)}var Ss=null,cf=n=>Cl(n)+.24;function kE(n,e){return Ss={i:n,turn:0,full:!1,back:!1,last:0},Ji=1/0,Tn(()=>({at:U1(n,S.dial),up:G(0,1,.3),...uy}),"point","i"),{move(t,i){let{a,r}=Ju(t,i);if(r<.014){e=null;return}if(e!==null){let s=Math.atan2(Math.sin(e-a),Math.cos(e-a));d_(Ut(Ss.turn+s,0,cf(n)))}e=a},up(t){if(t.cancelled)Ss.full=!1;else if(!t.moved){Ss.auto=!0;return}Ss.back=!0,la(.2)}}}function d_(n){let e=Ss;e.turn=n,S.dial=n,cn(n-e.last)>.13&&(e.last=n,z("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>cf(e.i)-.07&&(e.full=!0,z("tap",{at:[1.71,.85,.33],g:.9}),ge(10))}function LE(n){let e=Ss;if(e&&(e.auto&&(d_(Br(cf(e.i),e.turn+n*7)),e.full&&e.turn>=cf(e.i)-.001&&(e.auto=!1,e.back=!0,la(.1))),e.back&&(e.turn=Vr(0,e.turn-n*5.6),S.dial=e.turn,cn(e.turn-e.last)>.24&&(e.last=e.turn,z("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Ss=null,e.full&&xt.digit(t)}}var Or=I1[0],Ms=I1[1],io=n=>({x:650,y:Ys(n)-12}),Jl=n=>{let e=Fl(n,1,st.y+.015);return e&&{u:(e.x-st.x)/st.w+.5,v:(e.z-st.z)/st.h+.5,p:e}},Fa={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},p_=()=>Y.stroke||{tilt:0,hold:.3},sf=628,of=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function fy(){let n=innerWidth>innerHeight,e=Math.tan(S1()*yh/360),t=st.w/Or,i,a,r,s;if(n)i=.54,s=0,a=Br(Vr(innerWidth*.32,150+of("l")),innerWidth-748*i-of("r")),r=innerHeight-24-of("b"),document.documentElement.style.setProperty("--margin",a+"px");else{let p=62+of("t"),d=innerHeight-88-of("b");i=Br(innerWidth/668,(d-p)/850),s=384,a=innerWidth/2,r=d-.35*Vr(0,d-p-860*i)}let o=1.351,l=G(0,-Math.sin(o),-Math.cos(o)),c=G(0,Math.cos(o),-Math.sin(o)),h=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(G(1,0,0),(a/innerWidth*2-1)*e*ne.aspect).addScaledVector(c,(1-2*r/innerHeight)*e),u=ws(s/Or,898/Ms).addScaledVector(f,-h);ft.decide={p:u.toArray(),at:u.clone().add(l).toArray(),look:[.05,.06,.05]}}var DE=(n=1.2)=>(fy(),dt("decide",n));function dy(){v.at==="decide"&&(fy(),v.p.set(...ft.decide.p),v.ox=v.oy=0,v.from&&v.from.b.copy(v.p))}function N0(n,e,t=0){let i=Jl(Da(n,e));if(!i)return"";let a=(c,h)=>Js(ws(c/Or,h/Ms)),r=(c,h,f)=>$l(c.x-h.x,c.y-h.y)/f,s=r(a(600,sf),a(700,sf),100),o=r(a(650,sf-50),a(650,sf+50),100),l=i.u*Or;return cn(i.v*Ms-sf)*o>Br(24,62*o*.72)+t?"":l>650-Vr(34,23/s)-t/s&&l<Or+6?"box":l>44&&l<482+t/s?"name":""}var Uo={on:""};function sy(n){if(Uo.on!==n)if(Uo.on=n,Vo(),n){let e=n==="box"?[654,624]:[470,634];F0(),ot.tu=e[0]/Or,ot.tv=e[1]/Ms,ot.tup=.004}else hf()}var m_=()=>m.deciding&&!m.verdict||m.paradeChoice&&!m.morningAnswer;function zE(n){let e=N0(n.x0,n.y0),t=!!e;return t&&(sy(e),ge(8),z("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,a){t&&N0(i,a,9)!==e&&(t=!1,sy(""))},up(i){if(sy(""),!(!t||i?.cancelled||!m_())){if(m.paradeChoice)m.morningAnswer=e==="name"?"ask":"tick";else{m.verdict=e==="name"?"missing":"present";let a=io(5),r=Js(ws(a.x/Or,a.y/Ms));Y.stroke={tilt:+Ut((i.x-r.x)/60,-.3,.3).toFixed(3),hold:+Ut(X.now-n.t0,.12,1.1).toFixed(2)}}ge(18)}}}}var NE=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function py(n,e=!1){let t=Fa;return t.base=cw([],e),t.total=n.every(i=>i),t.page=NE(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],Vo(),t.page}function Vo(n=-1,e=1){let t=Fa,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(m.deciding||m.paradeChoice)&&(i.save(),i.fillStyle=Uo.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),Uo.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),Uo.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=Uo.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=Uo.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),m.secondMark&&Qc(i,578,io(5).y,m.secondMark,"#342b26"),m.phase==="roll"&&m.verdict==="missing"&&bt(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((r,s)=>{if(r||s===n){let o=io(s);Qc(i,o.x,o.y,s===n?e:1,void 0,1,s===5&&m.phase!=="last"?p_().tilt:0)}}),t.thumb&&ow(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let r=io(5);Qc(i,r.x,r.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let s=0;s<16;s++)i.save(),i.translate(r.x+s*37%60-30,r.y+s*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let s=0;s<9;s++)i.save(),i.translate(r.x+s*29%70-35,r.y+s*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Qc(i,r.x,r.y)}t.total&&(bt(i,"8",440,904,54,"lee","#1b2450"),t.seven||bt(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&sw(i,432,886,44,"#3a3836",5),bt(i,"7",486,904,54,"lee","#3a3836"),bt(i,"1",658,904,50,"lee","#3a3836"));for(let[r,s,o]of t.drops||[]){let l=i.createRadialGradient(r,s,1,r,s,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(r,s,o*1.5,o*1.35,.3,0,7),i.fill()}let a=st.sheets.find(r=>r.canvas===t.page);a&&(a.tex.needsUpdate=!0)}var z0=G(.8,.46,.6).normalize();function g_(n,e,t=.002,i=!1){let a=ws(n,e,t);return i?Ul(a.clone().addScaledVector(z0,.1695),z0.clone().negate()):Ul(a,z0),a}var ot={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function F0(n=!0){ot.on=n,n?(ot.lay=!1,Tn(()=>({at:ot.p.clone().addScaledVector(z0,ot.rub?.07:.06),up:G(-.45,1,.25),...uy}),"pinch","i"),Ji=1/0):la(0)}function hf(){ot.on=!1,ot.lay=!0,la(0)}var lf=null;function UE(){let n=m.phase==="night"&&!m.busy&&!m.corrected&&v.at==="book"&&v.t>=1&&st.top===1&&st.sheets[1]?.f<.05&&(m.reveal||m.read?.has("faizal"))&&!Ki?.h&&!Di;if(n&&!ot.on){let e=io(5);ot.offer=ot.rub=!0,ot.tu=e.x/Or+.02,ot.tv=e.y/Ms+.03,ot.tup=.012,F0()}else!n&&ot.offer&&(ot.offer=!1,Ki?.h?m.rubbing||(ot.on=ot.rub=!1,ot.lay=!0):(ot.rub=!1,hf()))}function FE(n){lf={i:n,k:0},z("tick",{at:[1.46,.78,.45],g:.8})}function OE(n){Di?.alone&&(v.at==="book"&&st.top===1?v_(n):O0()),UE();let e=1-gh(-n*13);if(ot.u+=(ot.tu-ot.u)*e,ot.v+=(ot.tv-ot.v)*e,ot.up+=(ot.tup-ot.up)*e,lf){let t=lf;t.k=Br(1,t.k+n*2.6);let i=io(t.i),a=Br(1,t.k*2.6),r=Vr(0,(t.k-.38)/.62),s=i.x-20+15*a+(r?33*r:0),o=i.y-2+20*a-46*r;ot.u=ot.tu=s/Or,ot.v=ot.tv=o/Ms,ot.up=6e-4,ot.tup=6e-4,Vo(t.i,t.k),t.k===1&&(Fa.ticks[t.i]=1,Vo(),lf=null,ot.tup=.018)}if(ot.on)ot.p=g_(ot.u,ot.v,ot.up,ot.rub);else if(ot.lay){let t=st.sheets[st.top];t&&t.canvas===Fa.page&&t.f<.05?Ul(ws(v.at==="decide"?.915:.93,.86,.005),G(-.04,.012,-1)):Ul(ws(1.1,.86,-.012),G(.06,.01,-1))}else Ul(null,hy,!1)}var Di=null;function BE(n){let e=n.x0,t=n.y0,i=X.now,a=0,r=null,s=io(5),o={u:s.x/Or,v:s.y/Ms};return ot.offer=!1,Di={at:{...o},home:o,begun:!1,sound:0,alone:!1},m.rubbing=ot.rub=!0,F0(),ot.tup=.001,ot.tu=o.u,ot.tv=o.v,{step(l){!r&&(Di?.begun||X.now-i>.4)&&v_(l)},move(l,c){if(r)return r.move(l,c);if(!Di)return;let h=Jl(Da(l,c)),f=$l(l-e,c-t);if(e=l,t=c,a+=f,!h)return;let u=cn(h.u-o.u)>.15||cn(h.v-o.v)>.075;if(u&&!Di.begun)return Di=null,m.rubbing=ot.rub=!1,hf(),r=x_(n),r.move(l,c);Di.at.u=Ut(h.u,o.u-.05,o.u+.05),Di.at.v=Ut(h.v,o.v-.03,o.v+.03),!u&&(Di.begun||a+(m.scrubs||0)>(cn(l-n.x0)>cn(c-n.y0)?12:42))&&y_(Br(f,40)/700)},up(l){if(r)return r.up(l);Di&&(Di.begun||(m.scrubs=(m.scrubs||0)+a,z("tap",{at:[1.46,.78,.47],g:.3}),xt.dab()),m.rub>.5&&!m.corrected&&!l?.cancelled?Di.alone=!0:O0())}}}function O0(){Di=null,m.rubbing=ot.rub=!1,m.corrected||hf()}function y_(n){if(m.corrected||m.busy||m.phase!=="night")return;let e=Di;e.begun||(e.begun=!0,xt.pull("rub")),m.rub=Br(m.rubMax??1,m.rub+n),Fa.ticks[5]=0,Fa.smudge=Vr(.1,m.rub),Vo(),X.now>e.sound&&(e.sound=X.now+.17,z("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),m.rub>=1&&(m.corrected=!0,O0(),xt.rubbed())}function v_(n){let e=Di;if(!e)return;if(m.busy||m.phase!=="night"){O0();return}let t=X.now*15;ot.tu=e.at.u+.03*Math.sin(t),ot.tv=e.at.v+.012*Math.sin(t+.5),y_(n*(e.alone?.36:.27))}function x_(n){let e=st,t=e.sheets.length-1,i=0,a=null,r=!1,s=n.y0,o=Jl(Da(n.x0,n.y0));return{step(){r||i||!o||e.top<2||m.phase!=="night"||v.at!=="book"||v.t<1||X.now-n.t0<.3||(r=!0,ge(8),nt(),c_(o.v),dt("reading",.45))},move(l,c){if(r){ft.reading.v=Ut(ft.reading.v-(c-s)/innerHeight*.8,.16,.86),s=c,c_(ft.reading.v),v.at==="reading"&&v.t>=1?v.p.set(...ft.reading.p):v.from&&v.from.b.set(...ft.reading.p);return}let h=(n.y0-c)/(innerHeight*.34);if(!i&&cn(h)>.03){if(i=h>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}a=i>0?e.sheets[e.top]:e.sheets[e.top-1],a.held=!0,z("page",{at:[1.4,.78,.45],g:.55,rate:.95}),Tn(()=>({at:ws(.8,Ut(.97-a.f*1.5,-.3,.97),.012+.1*Math.sin(yh*Ut(a.f))),up:G(-.2,1,.2),...uy}),"pinch","i"),Ji=1/0}a&&(a.to=i>0?Ut(h):Ut(1+h))},up(l){if(r){dt("book",.45);return}if(a){a.held=!1;let c=i>0?a.to:1-a.to;!l.cancelled&&c>.22?(Nl(i),xt.page(e.top)):a.to=i>0?0:1,la(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=Jl(Da(l.x,l.y));c&&c.v>.55&&e.top<t?(Nl(1),z("page",{at:[1.4,.78,.45],g:.55}),xt.page(e.top)):c&&c.v<.2&&e.top>1&&(Nl(-1),z("page",{at:[1.4,.78,.45],g:.55}),xt.page(e.top))}}}}function c_(n){let e=Math.tan(S1()*yh/360),t=st.w*(ne.aspect>1?1.06:.86),i=Vr(.13,t/(2*e*ne.aspect)),a=ws(ne.aspect>1?.5:.46,n);ft.reading.v=n,ft.reading.p=[a.x,a.y+i,a.z+.012],ft.reading.at=a.toArray()}var Rt=null,ly=new W,h_=new Wt;function Kl(n){let e=Yn[n];if(Rt)return;Rt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},We.attach(e),Rt.p1=e.position.clone(),Rt.q1=e.quaternion.clone(),m.lifted=n,z("page",{g:.35,rate:1.25});let t=Xs[n].w,i=Xs[n].h,a=Math.tan(ne.fov*yh/360);Rt.d=Vr(t/(2*a*ne.aspect*.74),i/(2*a*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),Tn(()=>({at:G(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:G(.5,.45,.7).transformDirection(ne.matrixWorld)}),"pinch","t"),Ji=1/0,xt.find(n)}function uf(){!Rt||!Rt.to||(Rt.to=0,la(.05),z("page",{g:.25,rate:1.1}))}function VE(n){if(!Rt)return;Rt.k+=(Rt.to-Rt.k)*(1-gh(-n*8));let e=lt(Rt.k),t=Rt.m;ly.set(0,.012+.002*Math.sin(X.now*1.3),-Rt.d).applyMatrix4(ne.matrixWorld),h_.copy(ne.quaternion),Rt.to||(Rt.parent.updateWorldMatrix(!0,!1),Rt.p1.copy(Rt.p0).applyMatrix4(Rt.parent.matrixWorld),Rt.parent.getWorldQuaternion(Rt.q1),Rt.q1.multiply(Rt.q0)),t.position.lerpVectors(Rt.p1,ly,e),t.quaternion.slerpQuaternions(Rt.q1,h_,e),!Rt.to&&Rt.k<.02&&(Rt.parent.add(t),t.position.copy(Rt.p0),t.quaternion.copy(Rt.q0),t.material.uniforms.probe.value.copy(Rt.pr),Rt=null,m.lifted=null)}var HE=(n,e)=>{let t=Fl(Da(n,e),2,.006);return t?G(Ut(t.x,-.4,.42),Ut(t.y,.5,1.95),.004):G(0,1.3,.004)};function GE(n){let e=HE(n.x0,n.y0),t=X.now,i=!1,a=!1;return Tn(()=>({at:e,up:hy,sx:.22,sy:-.34}),"fist","k"),Ji=1/0,{step(){if(!i&&!a&&X.now-t>.34){i=!0,m.pressing=!0,ft.press.p[0]=Ut(e.x+.14,-.26,.3),ft.press.at[0]=Ut(e.x-.12,-.45,.3);let r=G(Ut(e.x,-.36,.3),Ut(e.y,1.12,1.42),.032);Tn(()=>({at:r,up:G(0,.25,1),arm:G(.42,-.75,.55)}),"palm","p"),z("cloth",{g:.3}),dt("press",.7),xt.press(!0)}},move(r,s,o,l){if(i)b1(o*.5,l*.5);else if($l(r-n.x0,s-n.y0)>22&&X.now-t<.3)return a=!0,bn(),"look"},up(r){a=!0,i?(m.pressing=!1,xt.press(!1),la(.05),v.at==="press"&&(m.choiceReady&&!m.opened&&!m.corrected?dt("choice",1.35):dt("door",.6))):v.at==="door"&&!r.cancelled&&(it.tap=1,z("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),S.rattle=Vr(S.rattle,.12),ge(14),la(.5),xt.knock(X.now))}}}var WE=()=>G(-.385+S.bolt*.083,1.15,.058),mh={at:[-.38,1.15,.05]};function qE(n){let e=Fl(Da(n.x0,n.y0),2,.05)?.x??0,t=S.bolt,i=S.bolt,a=S.bolt,r=0,s=S.bolt,o=X.now;m.bolting=!0,Tn(()=>({at:WE(),up:G(.1,1,.25)}),"pinch","i"),Ji=1/0,z("bolt_move",{...mh,g:.35,rate:1.2});let l=h=>{let f=S.bolt;S.bolt=h,cn(h-a)>.16&&(a=h,z("bolt_move",{...mh,g:.7,rate:.92+Math.random()*.16}),ge(8)),(h===0&&f>0||h===1&&f<1)&&(z("bolt_clack",{...mh,g:1}),ge(22))},c=!1;return{step(h){if(c||!m.siege||!S.bolt||i>.97||X.now-o<.15)return;let f=Vr(0,S.bolt-.42*h);t-=S.bolt-f,l(f),s=f},move(h){cn(h-n.x0)>6&&(c=!0);let f=Fl(Da(h,n.y0),2,.05);if(!f||!c)return;let u=t+(f.x-e)/.083*.82;!m.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=Ut(u,0,m.allowBolt?1:Vr(.46,i)),r*(u-s)>0?s=u:cn(u-s)>.07&&(r=Math.sign(u-s),s=u),l(u)},up(h){if(m.bolting=!1,la(.15),!c&&!h?.cancelled&&m.checkDoor&&!m.doorKnows&&!m.reveal&&X.now-o<.34){z("knock_me",{...mh,g:1}),ge(14),S.rattle=.12,xt.knock(X.now);return}!m.allowBolt&&c&&S.bolt>i&&!h?.cancelled&&(z("rattle",{...mh,g:.6}),xt.locked("bolt"));let f=S.bolt,u=!m.allowBolt||h?.cancelled?f>.95&&m.allowBolt?1:0:f>.97?1:f<.1||r<=0?0:f>.4?1:0;u!==f&&(z("bolt_clack",{...mh,g:.9}),ge(18)),S.bolt=u,u||(S.creep=0),u===1&&i<.97&&xt.unbolt()}}}function XE(n){let e=0,t=!1,i=()=>{t||(t=!0,la(.25),ge(10),xt.push())},a=()=>{k0(1,.3,.16,e)};return a(),Tn(()=>({at:G(-.022,.012,.335-.14*e),up:G(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),Ji=1/0,z("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||a()},move(r,s){t||(e=Ut((n.y0-s)/(innerHeight*.16)),e>=1&&i())},up(r){!t&&!r?.cancelled&&i()}}}function YE(){let n=X.now,e=S.bolt>.9&&m.allowBolt,t=!1,i=0;Tn(()=>({at:G(-.33,.995-.03*S.handle,.05),up:G(0,.5,1)}),"grip","m"),Ji=1/0;let a=()=>{t||(t=!0,xt.open())};return{step(){t||(S.handle=Br(1,S.handle+.2),e?X.now-n>.3&&a():X.now>i&&(i=X.now+1.1,S.rattle=.7,z("rattle",{at:[-.35,1,.04],g:.7}),ge([10,40,10]),xt.locked()))},move(){},up(r){la(.3),e&&!r.cancelled&&a()}}}var bs=null,cy=.98;function Oo(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=cy+(t-cy)*n.scale.x,n.scale.y=1+.1*Math.sin(e*yh),n===re.ravicover&&ZE(n.visible,e)}function ZE(n,e){let t=re.kitbag;t.position.y=S.bagY-(n?.1*(1-lt(Ut(e*1.3))):0),n&&(t.visible=e>.08)}function KE(n){bs=null;let e=re.ravishape.visible?re.ravishape:re.ravicover,t=0,i=!1;Tn(()=>({at:G(2.38-1.2*t,.9-.12*t,2.42),up:G(0,1,0)}),"grip","m"),Ji=1/0;let a=0,r=Br(170,innerHeight*.24);function s(){i=!0,la(.1),Oo(e,0),xt.pull(e===re.ravishape?"shape":"cover")}return{move(o,l){i||(t=Ut($l(o-n.x0,l-n.y0)/r),cn(t-a)>.3&&(a=t,z("blanket",{at:[1.7,.8,2.5],g:.6})),Oo(e,lt(t)*.9),t>=1&&s())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return s();o?.cancelled||(xt.tug?.(),t<.3&&(t=.45,z("blanket",{at:[1.7,.8,2.5],g:.55}),Oo(e,lt(t)*.9),ge(9))),la(.1),bs={o:e,k:lt(t)*.9}}}}}var Jn=(...n)=>e=>Ti(e,n),oy=new Wt,L0=new W,D0=new W,Fo=(n,e=.012)=>t=>{let i=Yn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(oy).invert(),L0.copy(t.origin).sub(ly.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(oy),D0.copy(t.direction).applyQuaternion(oy);let a=-L0.z/D0.z;if(!(a>0))return null;let r=L0.x+D0.x*a,s=L0.y+D0.y*a;return cn(r)>=Xs[n].w/2+e||cn(s)>=Xs[n].h/2+e?null:n.startsWith("p_str")?a-.05:.01+a*.001},vh=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],a)=>({n:i,i:a,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),JE=()=>m.phase==="night",Ft=()=>JE()&&!m.busy,w_=()=>Ft()&&S.door<.15,u_=()=>w_()||m.morning===1&&S.door<.15,__=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function $E(n,e,t){let i=n>=4,a="padlock"+n;if(ft[a]||(ft[a]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await zi(a)||!Ft())return;hi(G(e,.99,t),"pinch","i",.54),z("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),ge(14),xt.find("padlock"+n);let r=m.triedLocks||=new Set;if(r.add(n),r.size!==2||m.lockEcho||(m.lockEcho=!0,await E(1.3),!Ft()||v.at!==a||m.ringing||m.siege))return;let[s,o]=__[[...r][0]];z("rattle",{at:[s,1,o],g:1.4,ref:3,rate:.87}),Je("(The first padlock rattles again.)","",2.5,2)}async function jE(){if(!(!await zi("drawer")||!Ft())&&(hi(G(1.72,.655,.69),"grip","m",.6),z("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),ge([15,65,18]),xt.find("drawer"),v.shake=.12,Je("(The drawer sticks.)","",1.6,2),await E(.82),!(!Ft()||v.at!=="drawer"||m.ringing||m.siege)&&!m.drawerEcho)){m.drawerEcho=!0;for(let n=0;n<2;n++)z("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await E(.4);Je("(Two knocks from inside the drawer.)","",2.8,2)}}function QE(n){if(m.watch!=="drop")return null;let e=!1;return{move(){},step(){if(m.watch!=="drop"||n.moved||m.reported)return;let t=X.now-n.t0;t>.32&&!e&&(e=!0,ge(9),Li("Keep holding to report Ravi missing",1/0)),t>=.85&&(m.reported=!0,ge(24))},up(){m.watch!=="drop"||m.reported||(n.cancelled||n.moved||X.now-n.t0>.32?xt.retryCall():Ts())}}}var eR=()=>[.125,.055,-.05].map(n=>oe.at.clone().addScaledVector(oe.arm,-n)),tR=(n,e)=>{let t=eR();return Ku(n,e,t)<Ut(Zu(t[1],.062),38,88)};function nR(){Ji=1/0,Tn(()=>({at:oe.at.clone().addScaledVector(oe.arm,-.1).addScaledVector(oe.up,.01),up:G(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var Bo=[{id:"drawer",when:Ft,hit:Jn(1.72,.65,.675,.43,.13,.055),tap:jE},...__.map(([n,e],t)=>({id:"padlock"+t,when:Ft,hit:Jn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>$E(t,n,e)})),{id:"checkHand",exact:!0,when:()=>m.checkHand,hit:(n,e,t)=>Y.assist||tR(e,t)?.001:null,grab:()=>(m.openingHand=!0,nR(),ge(9),{move(){},up(n){Y.assist&&!n.cancelled||(m.openingHand=!1,la(.2))}})},{id:"offHand",when:()=>m.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>m.answerNow,hit:()=>0,tap:()=>{m.triedAnswer=!0,m.answerNow=!1,ge(12)}},{id:"watchPhone",when:()=>m.watch==="lift"||m.watch==="drop",hit:Jn(1.72,.87,.26,.36,.28,.34),grab:QE,tap:()=>{m.watch==="lift"&&ar()}},{id:"tapping",when:()=>m.tapping&&S.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&m.tapping&&m.taps.length<3&&S.held&&X.now-n.t0>=.8&&(e=!0,ge(18),Ts())},up(t){e||t.cancelled||t.moved||!m.tapping||!S.held||m.taps.length>=3||(it.tap=.8,z("tap",{via:"phone",g:1.6,rate:.8}),ge(12),xt.tapped(X.now),Li(["","Two more taps","One more tap","Listen"][m.taps.length],1/0))}}}},{id:"match",when:()=>Ft()&&m.phase==="night"&&m.match==="desk"&&(m.tested||["desk","book","dial"].includes(v.at)),hit:n=>Ti(n,[ph[0],ph[1],ph[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(v.at)&&!await zi("desk")||m.opened||m.reveal||m.match!=="desk"||(hi(G(...ph),"pinch","i",.5,G(.3,1,.2)),xt.take())}},{id:"push",when:()=>Ft()&&m.match==="pocket",at:["gap"],hit:()=>.001,grab:XE},{id:"title",when:()=>m.phase==="title",hit:()=>0,tap:()=>xt.title()},{id:"putback",when:()=>Rt&&Rt.to,hit:()=>0,tap:uf},{id:"decision",exact:!0,when:m_,at:["decide"],hit:(n,e,t)=>N0(e,t)?.001:null,grab:zE},{id:"tick",when:()=>m.phase==="roll"||m.phase==="last"&&v.at==="book",at:["book"],hit:n=>{let e=Jl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Ms+12-Ys(0))/62);return t<0||t>7||e.v<.26?null:(Bo.row=t,.01)},tap:()=>xt.tick(Bo.row)},{id:"rub",when:()=>m.phase==="night"&&Ft()&&!m.corrected&&st.sheets[st.top]?.canvas===Fa.page&&st.sheets[st.top].f<.05,at:["book"],hit:n=>{let e=Jl(n),t=io(5);return e&&cn(e.u-t.x/Or)<.12&&cn(e.v-t.y/Ms)<.052?.01:null},grab:BE},{id:"page",when:()=>Ft()&&m.phase!=="last",at:["book"],hit:Jn(1.4,.78,.475,.26,.04,.36),grab:x_},{id:"book",when:()=>Ft()&&v.at!=="book",hit:n=>v.at==="choice"?Ti(n,[1.39,.78,.48,.62,.36,.52]):Ti(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Ft()||m.watch==="dial")&&!Ss&&!(m.ringing&&!S.held),at:["dial"],hit:n=>{let{r:e}=Ju(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Ju(n.x0,n.y0),t=-1,i=.3;for(let a=0;a<10;a++){let r=cn(e.a-Cl(a));r=Br(r,cn(r-2*yh)),r<i&&(i=r,t=a)}return t<0||e.r>.064?null:(S.held||ar(),kE(t,e.a))}},{id:"phone",when:Ft,hit:Jn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(S.held){U0();return}if(ge(8),v.at==="dial"||m.ringing&&v.at==="desk")ar();else{let n=m.ringing;await zi(n?"desk":"dial")&&(n||m.ringing)&&ar()}}},{id:"torch",when:()=>Ft()&&!S.torch,hit:Jn(1.94,.77,.48,.17,.12,.22),tap:async()=>{v.at!=="desk"&&v.at!=="dial"&&!await zi("desk")||(S.torch=!0,S.torchOn=!0,z("torch",{g:.7}),z("cloth",{g:.3}),ge(12),xt.find("torch"))}},{id:"leaf",when:()=>Ft()&&S.doorTo>.5&&S.door>.7,at:["open","door"],hit:Jn(.43,1.03,.45,.12,2.02,.92),tap:()=>{hi(G(.4,1,.8),"palm","p",.5),xt.shut()}},{id:"follow",at:["hall"],when:()=>Ft()&&m.hunt?.state==="lure",hit:n=>Ti(n,[m.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Ft()&&S.door>.7,at:["open","door"],hit:Jn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Ft()&&S.door>.7&&ft[v.at].out,hit:Jn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Ft,at:["d"+n],hit:Fo("p_str"+n,.02),tap:()=>{let e=Yn["p_str"+n].position;hi(G(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),z("tap",{at:[e.x,e.y,e.z],g:.4}),xt.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Ft()&&ft[v.at].out,hit:Jn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(v.at!=="d"+n){zi("d"+n);return}let e=ft[v.at].at[0]+.5;hi(G(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)z("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});xt.other(n)}})),{id:"bolt",when:u_,at:["door"],hit:n=>{let e=Ti(n,[-.385+S.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:qE},{id:"handle",when:u_,at:["door"],hit:n=>{let e=Ti(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:YE},{id:"switch",when:Ft,at:["door","lockRavi","orders"],hit:Jn(-.66,1.32,.02,.13,.17,.06),tap:()=>{hi(G(-.65,1.32,.035),"point","i",.5),z("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),xt.switch()}},{id:"gap",when:w_,at:["door"],hit:Jn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Ft,at:["door"],hit:n=>S.door<.1?Ti(n,[0,1.15,0,.92,1.8,.03]):null,grab:GE},{id:"knockout",when:()=>m.shutOut,hit:n=>Ti(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=G(Ut(Da(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);hi(e,"fist","k",.5),z("knock_me",{at:[e.x,1.3,-.1],g:1}),S.rattle=.12,ge(14),xt.knock(X.now)}},{id:"door",when:()=>Ft()&&v.at!=="door"&&!ft[v.at].out&&S.door<.7,hit:Jn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Ft()&&!["door","open"].includes(v.at)&&!ft[v.at].out&&S.door>.7,hit:Jn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Ft()&&!S.held,at:["desk","dial"],hit:Fo("p_card",.012),tap:()=>Kl("p_card")},{id:"lever",when:Ft,at:["desk","dial"],hit:Jn(1.575,1.66,.02,.12,.26,.08),tap:()=>{z("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),ge(8),xt.lever()}},{id:"orders",when:Ft,hit:Jn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_photo"].map(n=>({id:n,when:()=>Ft()&&cn(S.lockRavi)>1,at:["lockRavi"],hit:Fo(n,.026),tap:()=>Kl(n)})),{id:"p_birthday",when:()=>Ft()&&cn(S.lockRavi)>1,at:["lockRavi"],hit:Fo("p_birthday",.03),tap:()=>Kl("p_birthday")},{id:"p_cig",when:()=>Ft()&&cn(S.lockLee)>1,at:["lockLee"],hit:Fo("p_cig",.03),tap:()=>Kl("p_cig")},{id:"boots",when:()=>Ft()&&cn(S.lockLee)>1,at:["lockLee","low"],hit:Jn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{v.at!=="low"&&!await zi("low")||(hi(G(-1.52,.2,.46),"point","i",.9),z("drip",{at:[-1.5,.2,.4],g:.8}),xt.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Ft,hit:Jn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(v.at!==n){let t=!["lockRavi","lockLee","low"].includes(v.at);if(!await zi(n))return;if(cn(S[n+"To"])>1||t&&m.found.size<1){n==="lockRavi"&&cn(S.lockRaviTo)>1&&Me(-.76,1.27,.5,.9);return}}cn(S[n+"To"])<1?iR(n,e):n==="lockRavi"&&(z("page",{g:.25}),Me(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Ft()&&!m.bare,at:["bed"],hit:Jn(1.95,.68,2.55,1.95,.6,1),grab:KE},{id:"bedRavi",when:Ft,hit:Jn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...vh.map(n=>({id:"sleep",when:Ft,hit:Jn(...n.box),tap:async()=>{$l(ne.position.x-n.at[0],ne.position.z-n.at[2])>2.9?await zi(n.at[2]>4?"aisle":"bed")&&Me(...n.at):xt.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Ft,hit:Jn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Ho=n=>Bo.unshift(...n),my=n=>{let e=new Set(n);for(let t=Bo.length;t--;)e.has(Bo[t].id)||Bo.splice(t,1)};function iR(n,e){let t=cn(S[n+"To"])<1;S[n+"To"]=t?2.6*(S.lockSign||1):0,hi(G(e+.22,1.15,.56),"pinch","i",.5),z(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),xt.noise?.([e,1.2,.5]),ge(12),t&&(xt.find(n),n==="lockRavi"&&Me(-.76,1.27,.5,.9))}var aR=["door","lockRavi","third","him","aisle","window","desk"];function rR(n,e){let t=Fl(Da(n,e),1,0);if(t&&ft[v.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||cn(t.x)>2.9)return null;let i=null,a=9;for(let r of aR){let s=$l(ft[r].p[0]-t.x,ft[r].p[2]-t.z);s<a&&(a=s,i=r)}return i}var sR=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function b_(n,e){let t=null,i=1/0;for(let[a,r,s]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Da(n+a,e+r);for(let l of Bo){if(l.exact&&(a||r)||m.phase==="night"&&ft[v.at].out&&!sR.has(l.id)||l.when&&!l.when()||l.at&&!PE(l))continue;let c=l.hit(o,n+a,e+r);c==null||c!==c||c+s<i&&(i=c+s,t=l)}if(t&&!a&&!r)break}return t}function f_(n){S.held&&!U0()||zi(n)}var Ki=null;function gy(n,e,t,i){if(xt.any(),Ki){if(!i)return;Go(Ki.id)}let a={id:n,x:e,y:t,x0:e,y0:t,t0:X.now,moved:!1,h:null,target:null,trip:v.trip};if(Ki=a,S.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(v.at)){a.target={tap(){S.torchOn=!S.torchOn,z("torch",{g:.6,rate:S.torchOn?1:.92}),ge(8)}};return}a.target=b_(e,t),Io("tap",{scene:m.phase,at:[+(e/innerWidth).toFixed(2),+(t/innerHeight).toFixed(2)],hit:a.target?.id||null,meant:qw()}),a.target?.grab&&(a.h=a.target.grab(a),a.h?.down?.(e,t))}function yy(n,e,t){let i=Ki;if(!i||i.id!==n)return;let a=e-i.x,r=t-i.y;i.x=e,i.y=t,$l(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,a,r)==="look"&&(i.h=null,i.target=null):i.moved&&m.phase!=="title"&&(v.grab=!0,b1(a,r))}function vy(n){let e=Ki;if(!e||e.id!==n)return;if(Ki=null,v.grab=!1,!e.moved&&!e.h&&!m.opened&&["d42","d43"].includes(v.at)&&(m.hunt?.calls||m.hunt?.state==="retreat"||X.now<m.backBy)&&!e.target?.id?.startsWith("count")){zi("open");return}if(e.h){e.h.up(e);return}if(e.trip!==v.trip)return;if(e.moved){let i=ft[v.at].up;i&&v.t>=1&&Ft()&&cn(e.x-e.x0)>innerWidth*.3&&cn(e.x-e.x0)>cn(e.y-e.y0)*1.3&&f_(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==v.at&&zi(t.go);else if(Ft()){let i=rR(e.x,e.y),a=ft[v.at].up;a?f_(a):S.held?U0():i&&i!==v.at&&zi(i)}}}var Go=n=>{if(Ki&&(n==null||n===Ki.id)){let e=Ki;Ki=null,v.grab=!1,e.cancelled=!0,e.h?.up(e)}};function xy(n){Ki?.h&&Ki.trip!==v.trip&&Go(),Ki?.h?.step?.(n),LE(n),OE(n),VE(n),S.handle>.01&&(S.handle*=gh(-n*5)),bs&&(bs.k*=gh(-n*7),Oo(bs.o,bs.k),bs.k<.01&&(Oo(bs.o,0),bs=null)),S.boltTurn=(S.boltTurn||0)+((m.bolting?.5:0)-(S.boltTurn||0))*(1-gh(-n*12)),mn.muffle+=((m.pressing?1:v.at==="gap"?.7:v.at==="door"?.25:0)-mn.muffle)*(1-gh(-n*6)),mn.inside=lt(cn(S.door)/1.2),X.now>Ji&&(bn(),Ji=1/0)}function B0(){Ki=null,Uo.on="",Ss=null,lf=null,bs=null,Ji=0,ga(""),ot.on=ot.lay=ot.rub=ot.offer=!1,Di=null,S.dial=0,Rt&&(Rt.m.material.uniforms.probe.value.copy(Rt.pr),Rt.parent.add(Rt.m),Rt.m.position.copy(Rt.p0),Rt.m.quaternion.copy(Rt.q0),Rt=null),m.lifted=null,bn(),S.held=!1}var $n=(...n)=>new W(...n),V0={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},H0={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function Sy([n,e,t,i]){let a=$n(...t).normalize(),r=$n(...i).cross(a).normalize(),s=a.clone().cross(r);return{origin:$n(...n),pivot:$n(...e),axes:new At().set(a.x,r.x,s.x,a.y,r.y,s.y,a.z,r.z,s.z)}}var ca=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function oR(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),a=new Map,r=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);a.has(c)||a.set(c,l),i[l]=a.get(c)}for(let l=0;l<t.length;l+=3){let c=r(t[l]);i[r(t[l+1])]=c,i[r(t[l+2])]=c}let s=new Map;for(let l=0;l<e.count;l++){let c=r(l);s.has(c)||s.set(c,{count:0,at:$n()});let h=s.get(c);h.count++,h.at.add($n().fromBufferAttribute(e,l))}for(let l of s.values())l.at.divideScalar(l.count);let o=[...s.values()].sort((l,c)=>c.count-l.count);return{at:l=>s.get(r(l)),cloth:o[0],head:o[1]}}var S_={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},_y=$n(0,1,0);function lR(n,e){let[t,i,a]=S_[e],r=$n(...t),s=i*Math.PI/180,o=d=>d.clone().sub(r).applyAxisAngle(_y,-s);if(e==="slump")return o;let l=[],c=[],h=[],f=[];for(let d of[-1,1]){let x=l.length/3;for(let g=0;g<=6;g++)for(let y=0;y<=6;y++){let b=g/6,C=y/6,A=d*(.01+.049*b+C*(.052-.018*b)),_=.032*b-.062*C*(1-b)-.018*C*b,R=a-.076*b*b+.011*Math.sin(C*Math.PI)-.014*C*b+.002,w=$n(A,_,R).applyAxisAngle(_y,s).add(r);if(l.push(...w.toArray()),c.push(C,b),f.push(A,_,R,4),g&&y){let T=x+g*7+y;h.push(T-8,T-7,T,T-8,T,T-1)}}}let u=new jn;u.setAttribute("position",new Gt(new Float32Array(l),3)),u.setAttribute("uv",new Gt(new Float32Array(c),2)),u.setAttribute("prop",new Gt(new Float32Array(l.length/3*4),4)),u.setAttribute("anatomy",new Gt(new Float32Array(f),4)),u.setIndex(h),u.computeVertexNormals();let p=new Ve(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var cR=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:$n(...n),x:$n(...e),y:$n(...t),z:$n(...e).cross($n(...t)).normalize()}));function hR(n,e,t){let{c:i,x:a,y:r,z:s}=cR[e],o=n.clone().sub(i),l=o.dot(r),c=ca(-.006,.075,o.dot(a)),h=t*c*(e?1:.16+.84*ca(.012,.043,l));n.addScaledVector(s,-.034*h).addScaledVector(a,-.021*h).addScaledVector(r,-.26*l*c);let f=(1-ca(-.061,-.034,l))*(1-ca(-.01,.013,o.dot(a)));n.addScaledVector(r,.023*f*t).addScaledVector(a,.012*f*t)}var by=new WeakMap;function My(n,e,t,i){let{geometry:a,material:r}=n,s=a.attributes.position;if(by.has(a))throw Error("Use makeRecruit for a second character");by.set(a,{pose:e,positions:s.array.slice()});let{origin:o,axes:l}=Sy(H0[e]),c=l.clone().transpose(),h=lR(n,e),f=oR(a),u=new Float32Array(s.count*4),p=$n(),d=$n(),x=$n();for(let g=0;g<s.count;g++){p.fromBufferAttribute(s,g),d.copy(p).sub(o).applyMatrix3(c);let{x:y,y:b,z:C}=d,A=Math.abs(y),_=f.at(g),R=0;if(_===f.head){R=1;let w=ca(.04,.096,-b),T=ca(-.068,.008,C),N=1-ca(.009,.023,A),D=w*(1-ca(.012,.048,A)),B=(t.jaw-1)*w+(t.cheek-1)*(1-ca(.015,.062,Math.abs(b+.033)));x.set(y*B,-t.chin*D,t.chin*D+(t.nose-1)*Math.max(0,C-.018)*N*(1-ca(.03,.05,Math.abs(b+.032)))+t.brow*(1-ca(.006,.021,Math.abs(b-.02)))),p.addScaledVector(x.applyMatrix3(l),T*ca(-.142,-.112,b))}else if(_===f.cloth){R=2,d.copy(h(p));let w=(1-ca(.12,.22,Math.abs(d.y+.09)))*(1-ca(.16,.25,Math.abs(d.x)))*(1-ca(.13,.21,d.z)),T=.0028*Math.sin(162*d.y+19*d.x+1.5*Math.sin(44*d.x));x.set(d.x*(t.build-1),0,T),p.addScaledVector(x.applyAxisAngle(_y,S_[e][1]*Math.PI/180),w)}else e==="sit"&&_.count>550&&_.at.z>.32?(R=5,hR(p,_.at.y<.3?1:0,t.fingerCurl)):_.count>500&&_.count<1300&&e!=="slump"?R=5:_.count<100&&Math.abs(b)<.042&&A<.068&&C>-.02&&(R=3,x.copy(_.at).sub(o).applyMatrix3(c).y>.014&&p.addScaledVector(x.set(0,0,-.022).applyMatrix3(l),1));s.setXYZ(g,p.x,p.y,p.z),u.set([d.x,d.y,d.z,R],4*g)}s.needsUpdate=!0,a.computeBoundingSphere(),a.setAttribute("anatomy",new Gt(u,4)),r.defines.RECRUIT=1,Object.assign(r.uniforms,{portrait:{value:i},eyeMap:{value:$n(...t.eyes)},mouthMap:{value:$n(...t.mouth)},complexion:{value:$n(...t.skin)},crop:{value:$n(...t.hair)},hairline:{value:t.hairline},fabric:{value:$n(...t.shirt)}}),r.needsUpdate=!0}function M_(n,e={},t=n.material.uniforms.portrait?.value){let i=by.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let a=n.geometry.clone();a.attributes.position.array.set(i.positions),a.setDrawRange(0,a.index.count);let r=n.material,s=new r.constructor({glslVersion:r.glslVersion,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{...r.defines},side:r.side,uniforms:{...r.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])s.uniforms[l]&&(s.uniforms[l]={value:new Float32Array(s.uniforms[l].value.length)});s.uniforms.probe={value:r.uniforms.probe.value.clone()},s.uniforms.gain={value:r.uniforms.gain.value};let o=new Ve(a,s);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),My(o,i.pose,{...V0,...e},t),o}var ao=(n=0,e=0,t=0)=>new W(n,e,t),G0=()=>new Wt;function T_(n){let e=n.map(L=>L[0]),t=Object.fromEntries(e.map((L,V)=>[L,V])),i=n.map(L=>L[1]),a=n.map(L=>ao(L[2],L[3],L[4])),r=e.map(G0),s=a.map(L=>L.clone()),o=new Float32Array(e.length*16),l=ao(),c=ao(),h=ao(),f=ao(),u=G0(),p=G0(),d=new Ct,x=new Za,g=(L,V)=>a[t[L]].distanceTo(a[t[V]]),y={},b={L:!1,R:!1};for(let L of"LR"){let V=a[t["hand"+L]],Z=a[t["idxa"+L]],j=a[t["fina"+L]],J=Z.clone().add(j).multiplyScalar(.5).sub(V).normalize(),le=Z.clone().sub(j);le.addScaledVector(J,-le.dot(J)).normalize();let $=ao().crossVectors(J,le),he=a[t["thub"+L]].clone().sub(V);$.dot(he)<0&&$.negate();let Ce=ao().crossVectors(J,$).normalize();y[L]={curl:Ce,x:Ce,f:J,n:$,inv:new Ct().makeBasis(Ce,J,$).transpose()}}let C=L=>{let V=t[L],Z=i[V];return Z<0?s[V]:s[V].copy(a[V]).sub(a[Z]).applyQuaternion(r[Z]).add(s[Z])},A=(L,V)=>(r[t[L]].copy(V),C(L)),_=L=>A(L,r[i[t[L]]]),R=(L,V,Z,j)=>{h.copy(Z).applyQuaternion(V),p.setFromUnitVectors(h,j),L.multiplyQuaternions(p,V)};function w(L,V,Z,j,J,le){l.copy(j).sub(L);let $=l.length(),he=(V+Z)*.998;$>he&&($=he),$<.05&&($=.05),l.normalize();let Ce=(V*V-Z*Z+$*$)/(2*$),Be=Math.sqrt(Math.max(0,V*V-Ce*Ce));return c.copy(J).addScaledVector(l,-J.dot(l)).normalize(),le.copy(L).addScaledVector(l,Ce).addScaledVector(c,Be),f.copy(L).addScaledVector(l,$)}let T={};for(let L of"LR")for(let[V,Z]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])T[V+L]=a[t[Z+L]].clone().sub(a[t[V+L]]).normalize();let N=ao(),D=ao(),B=[g("thighL","shinL"),g("shinL","footL")],H=[g("armL","foreL"),g("foreL","handL")];return{I:t,W:r,P:s,rest:a,out:o,away:b,place:C,set:A,follow:_,legs:B,arms:H,turn:(L=0,V=0,Z=0,j="YXZ")=>G0().setFromEuler(x.set(L,V,Z,j)),leg(L,V,Z,j){let J=C("thigh"+L);D.copy(w(J,B[0],B[1],V,j,N)),u.copy(r[t.hips]).slerp(Z,.5),R(r[t["thigh"+L]],u,T["thigh"+L],l.copy(N).sub(J).normalize()),C("shin"+L),R(r[t["shin"+L]],u,T["shin"+L],l.copy(D).sub(s[t["shin"+L]]).normalize()),A("foot"+L,Z),_("toe"+L)},arm(L,V,Z){let j=C("arm"+L);D.copy(w(j,H[0],H[1],V,Z,N)),u.copy(r[t["clav"+L]]),R(r[t["arm"+L]],u,T["arm"+L],l.copy(N).sub(j).normalize()),C("fore"+L),R(r[t["fore"+L]],r[t["arm"+L]],T["fore"+L],l.copy(D).sub(s[t["fore"+L]]).normalize()),r[t["twist"+L]].copy(r[t["fore"+L]]),C("twist"+L),r[t["hand"+L]].copy(r[t["fore"+L]]),C("hand"+L)},axes:L=>y[L],palm(L,V,Z){let j=l.copy(V).normalize(),J=c.copy(Z).addScaledVector(j,-Z.dot(j)).normalize();d.makeBasis(h.crossVectors(j,J),j,J).multiply(y[L].inv),r[t["hand"+L]].setFromRotationMatrix(d);let le=r[t["fore"+L]],$=h.copy(T["fore"+L]).applyQuaternion(le);u.copy(r[t["hand"+L]]).multiply(p.copy(le).invert());let he=u.x*$.x+u.y*$.y+u.z*$.z;p.set($.x*he,$.y*he,$.z*he,u.w).normalize(),r[t["twist"+L]].copy(u.identity().slerp(p,.55)).multiply(le),C("hand"+L)},fingers(L,V,Z,j=V,J=.2){let le=y[L].curl,$=(he,Ce,Be)=>{u.setFromAxisAngle(le,Be),r[t[he+L]].multiplyQuaternions(r[t[Ce+L]],u),C(he+L)};$("idxa","hand",j),$("idxb","idxa",j===V?Z:j*.7),$("fina","hand",V),$("finb","fina",Z),$("thua","hand",J*.5),$("thub","thua",J)},commit(){for(let L=0;L<e.length;L++){let V=a[L];d.makeRotationFromQuaternion(r[L]);let Z=d.elements;l.copy(V).applyQuaternion(r[L]),Z[12]=s[L].x-l.x,Z[13]=s[L].y-l.y,Z[14]=s[L].z-l.z,o.set(Z,L*16)}for(let L of"LR")if(b[L]){for(let V of e)if(V.endsWith(L)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(V)){let Z=t[V],j=V==="fore"+L||V==="twist"+L,J=a[t["fore"+L]],le=a[t["hand"+L]],$=l.copy(le).sub(J).normalize(),he=j?.25:0,Ce=d.fromArray(o,(j?Z:t["hand"+L])*16).elements,Be=Ce.slice(),St=j?J:le,ce=[0,1,2].map(qe=>{let Ae=[0,0,0];Ae[qe]=he;let yt=[$.x,$.y,$.z][qe]*(j?1-he:0);return[Ae[0]+$.x*yt,Ae[1]+$.y*yt,Ae[2]+$.z*yt]});for(let qe=0;qe<3;qe++)for(let Ae=0;Ae<3;Ae++)o[Z*16+qe*4+Ae]=Be[Ae]*ce[qe][0]+Be[4+Ae]*ce[qe][1]+Be[8+Ae]*ce[qe][2];let Ie=[St.x,St.y,St.z],$e=[0,1,2].map(qe=>Ie[qe]-(ce[0][qe]*Ie[0]+ce[1][qe]*Ie[1]+ce[2][qe]*Ie[2]));for(let qe=0;qe<3;qe++)o[Z*16+12+qe]=Be[qe]*$e[0]+Be[4+qe]*$e[1]+Be[8+qe]*$e[2]+Be[12+qe]}}return o}}}var{max:A_,min:uR,exp:fR,random:Ty,sin:dR}=Math,Ay=(n,e,t)=>A_(e,uR(t,n)),ya=()=>({open:0,wide:0,live:0,beat:0,hand:0,n:0,fast:0,slow:0,was:0,shape:0,size:1,rest:0,t:0});function Hr(n,e,t,i=0){let a=c=>t?1-fR(-t*c):1,r=e?.energy?.()||0,s=e?.hiss||0;n.t+=t,n.rest=r>.06?0:n.rest+t,r>.16&&n.was<=.16&&(n.shape=Ty()*1.3-.6,n.size=.75+.45*Ty()),n.was=r;let o=Ay(r*n.size*(1-.75*s),0,1);return n.open+=(o-n.open)*a(o>n.open?34:17),n.wide+=((r>.05?Ay(n.shape+.9*s,-.7,.9):0)-n.wide)*a(13),n.fast+=(r-n.fast)*a(14),n.slow+=(r-n.slow)*a(1.8),Ay((n.fast-n.slow-.05)*4,0,1)>.35&&n.t>(n.next||0)&&(n.next=n.t+.42+.5*Ty(),n.n++,n.hit=1),n.hit=A_(0,(n.hit||0)-t*3.2),n.beat+=((n.hit>0?dR(n.hit*Math.PI):0)-n.beat)*a(15),n.live+=((n.rest<.55&&e?1:0)-n.live)*a(n.rest<.55?4:2.2),n.hand+=((1-i)*n.live*(n.n?1:0)-n.hand)*a(2.6),n.live<.02&&(n.n=0),n}var{sin:gn,cos:Cy,max:ha,min:X0,abs:Y0,exp:va,PI:ua,atan2:Z0,hypot:ky,random:jl}=Math,pe=(n=0,e=0,t=0)=>new W(n,e,t),pR=pe(),mR=pe(),gR={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},ht={get belt(){return Wr},ok:!1,ready:null,ravi:null,boy:null,sgt:null,men:[]},Wo=()=>ht.ready||=(async()=>{let n=()=>{},[e,t,i,a,r,s,o]=await Promise.all([$a("assets/folk.bin.gz").then(A=>A.arrayBuffer()),...["ravi_h","boy_h","sgt_h","folk_hn","folk_b","folk_bn"].map(A=>Al(`assets/${A}.webp`,n))]),l=U2(new Uint8Array(e)),c=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength),h=new DataView(c).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,h))),u={};for(let A in f.arrays){let _=f.arrays[A];_.length===3&&typeof _[0]=="string"&&(u[A]=new gR[_[0]](c,4+h+_[1],_[2]))}let p=A=>{let _=u[A],R=f.arrays[A+"_lo"],w=f.arrays[A+"_hi"],T=new Float32Array(_.length);for(let N=0;N<_.length;N++)T[N]=R[N%3]+_[N]/65535*(w[N%3]-R[N%3]);return new Gt(T,3)},d=(A,_,R,w)=>{let T=new jn;return T.setAttribute("position",p(A)),T.setAttribute("normal",new Gt(u[_],4,!0)),T.setAttribute("uv",new Gt(u[R],2,!0)),T.setAttribute("ao",new Gt(u[w+"_ao"],2,!0)),T.setAttribute("skinIndex",new Gt(u[w+"_si"],4)),T.setAttribute("skinWeight",new Gt(u[w+"_sw"],4)),T.setIndex(new Gt(u[w+"_i"],1)),T},x=A=>{let _=d(A+"_p",A+"_n","h_uv","h");_.setAttribute("eyes",new Gt(u.h_eye,4,!0));for(let R of["blink","open","brows","smile"])_.setAttribute(R,new Gt(u[A+"_"+R],4,!0));return _};ht.ravi=W0(f,x("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:r,body:s,bn:o},{tone:pe(.47,.325,.235),size:1}),ht.boy=W0(f,x("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:r,body:s,bn:o},{tone:pe(.655,.52,.425),size:.945});let g=u.b_uv3=u.b_uv.slice();for(let A=0;A<g.length;A+=2)g[A]>.84*65535&&g[A]<.955*65535&&g[A+1]>.545*65535&&g[A+1]<.7*65535&&(g[A]+=.063*65535,g[A+1]+=.158*65535);ht.sgt=W0(f,x("sgt"),d("b_p","b_n","b_uv3","b"),{head:a,hn:r,body:s,bn:o},{tone:pe(.545,.4,.29),size:1.035,more:d("c_p","c_n","c_uv","c")});let y=u.b_uv4=u.b_uv.slice();for(let A=0;A<y.length;A+=2)y[A]>.84*65535&&y[A]<.955*65535&&y[A+1]>.545*65535&&y[A+1]<.7*65535&&(y[A]=.874*65535,y[A+1]=.575*65535);let b=d("b_p","b_n","b_uv4","b"),C={ravi:ht.ravi.meshes.head.geometry,boy:ht.boy.meshes.head.geometry};ht.men=[["boy",[.62,.47,.35],1],["ravi",[.4,.27,.19],.97],["boy",[.6,.45,.34],.955],["ravi",[.47,.32,.23],1.02],["ravi",[.55,.38,.27],.96],["boy",[.58,.43,.32],1.025]].map(([A,_,R])=>W0(f,C[A],b,{head:A==="boy"?i:t,hn:r,body:s,bn:o},{tone:pe(..._),size:R,fur:3})),ht.men.forEach((A,_)=>A.each(R=>{R.shorn.value=pe(.026,.021,.018),[0,2,5].includes(_)&&(R.tan_.value=pe(.8,.62,.47))})),ht.men.forEach((A,_)=>{if([0,2,5].includes(_))for(let R of A.mats.body)R.uniforms.tan_.value=pe(.92,.86,.78)}),ht.boy.root.traverse(A=>{A.renderOrder=3});for(let A of[t,i,a,r,s,o])Qn.initTexture(A);for(let A of[!0,!1])ht.ravi.place(A),ht.boy.place(A),ht.sgt.place(A),Qn.compile(We,ne);return ht.ok=!0})().catch(n=>(console.warn("folk",n),ht.ready=null,!1));function W0(n,e,t,i,{tone:a,size:r,more:s,fur:o=s?5:9}){let l=T_(n.bones),c=new Ht,h=pe(),f={},u={};for(let[_,R,w,T]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn],...s?[["more",s,i.body,i.bn]]:[]]){f[_]=[!1,!0].map(D=>z2({tex:w,nor:T,head:_==="head",hut:D,bones:l.out,tone:a,look:h}));let N=u[_]=new Ve(R,f[_][0]);N.frustumCulled=!1,c.add(N)}let p=e.attributes.position,d=e.index.array,x=[],g=_=>p.getY(_)>1.6&&(p.getY(_)>1.7||p.getZ(_)<.105)&&(!s||p.getY(_)<1.75);for(let _=0;_<d.length;_+=3)(g(d[_])||g(d[_+1])||g(d[_+2]))&&x.push(d[_],d[_+1],d[_+2]);let y=new jn;for(let _ in e.attributes)y.setAttribute(_,e.attributes[_]);y.setIndex(x);let b=Array.from({length:o},(_,R)=>{let w=(R+1)/10,T=new Ve(y,null);return T.frustumCulled=!1,T.mats=f.head.map(N=>N2(N,w)),T.material=T.mats[0],c.add(T),T}),C=new Ve(new du(1,12,8),_n("void main(){o=vec4(.008,.004,.004,1.);}"));C.scale.set(.03,.021,.03),C.frustumCulled=!1,c.add(C),c.scale.setScalar(r),c.visible=!1,We.add(c);let A={root:c,b:l,look:h,size:r,meshes:u,mats:f,aim:f.head[0].uniforms.aim.value,hut:!1,each(_){for(let R in f)for(let w of f[R])_(w.uniforms)},place(_){A.hut=_;for(let R in f)u[R].material=f[R][+_],u[R].layers.set(_?1:0);for(let R of b)R.material=R.mats[+_],R.layers.set(_?1:0);C.layers.set(_?1:0),c.layers.set(_?1:0)},pose(_){_(l),l.commit();let R=l.W[l.I.head];C.quaternion.copy(R),C.position.set(0,.006,.066).applyQuaternion(R).add(l.P[l.I.head])}};return f.head[1].uniforms.aim.value=A.aim,A}var _h=(n,e=0)=>Math.tanh(2.8*gn(n*(.19+.03*gn(e*5))+e*2.4));function rr(n={}){return e=>{let{P:t,rest:i,I:a,turn:r,set:s,follow:o}=e,l=n.bow||0,c=n.lean||0,h=n.sway||0,f=n.go||0,u=(n.w||0)*(1-f),p=n.slouch||0,d=n.br||0,x=(n.feet||0)*(1-f),g=n.phase||0,y=f*.13*gn(g);t[a.hips].copy(i[a.hips]).add(pe(h*.012+.036*u,-.012-.012*Y0(u)-.02*l-f*(.022+.016*Y0(gn(g))),-.02*l)),s("hips",r(.02,.1*u-y,h*.012+.06*u)),s("spine",r(.05+.1*l+c*.4+.05*p,.04*u,-h*.012-.01*u)),s("chest",r(.02+.22*l+c+.13*p-.012*d,(n.turn||0)*.12-.04*u+y,-h*.03-.045*u)),s("neck",r(.1+.42*l+c+.26*p+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4-.01*u)),s("head",r(.02+.85*l+c+.04*p+(n.nod||0),n.turn||0,(n.tilt||0)+.035*u)),o("eyeL"),o("eyeR");for(let[b,C]of[["L",1],["R",-1]]){e.W[a["clav"+b]].copy(e.W[a.chest]).multiply(r(0,-C*(.05+.24*p),C*(.022*d-.03-.1*p))),e.place("clav"+b);let A=e.place("arm"+b).clone(),_=n.droop||0,R=n["arm"+b],w=R?Oa(n["hold"+b]??1):0,T=g+(C<0?ua:0),N=f*gn(T),D=f*ha(0,Cy(T)),B=C*(n.feet||.4),H=A.clone().add(pe(C*(.046+.01*f),-.487+.045*f*ha(0,-N)+.012*B+.006*d,.072+.03*p+.022*B+.05*l-.17*N)),L=pe(C*.2,-.1,-1),V=pe(-C*.1,-1,.2+.1*l+.1*p-.5*ha(0,-N)),Z=pe(-C*.95,0,-.34+.2*p),j=[.44+_+.06*B,.62,.3+.08*B,.36];if(w>.002){let J=e.W[a.chest],le=t[a.hips],$=R==="behind"?{at:pe(-C*.015,le.y+.1+(C<0?.03:0),le.z-.165),pole:pe(C*1,.1,-.75),f:pe(-C,-.3,.05),n:pe(0,.1,-1),c:[.5,.6,.4,.3],by:pe(C*.17,0,-.05)}:{at:pe(-C*.108,.165-C*.026,.17).applyQuaternion(J).add(t[a.chest]),pole:pe(C*.8,-1,.1),f:pe(-C,.06-C*.1,-.62),n:pe(-C*.5,.05,-1),c:[.62,.7,.45,.3],by:pe(C*.03,0,.13)};H.lerp($.at,w).addScaledVector($.by,4*w*(1-w)),L.lerp($.pole,w),V.normalize().lerp($.f.normalize(),w),Z.normalize().lerp($.n.normalize(),w);for(let he=0;he<4;he++)j[he]+=($.c[he]-j[he])*w}e.arm(b,H,L),e.palm(b,V,Z),e.fingers(b,...j),e.leg(b,pe(C*(.108-.022*f)+0,i[a.footL].y+.085*D,C*.015*(1-f)+.055*C*x+.25*N-.03*f),r(.55*D-.28*ha(0,N)+.5*f*ha(0,-gn(T))*(1-ha(0,Cy(T))),C*(.17+.1*ha(0,C*x))*(1-.7*f),0),pe(C*(.12+.25*ha(0,-C*u)),0,1))}}}var Ly=n=>(n%=2*ua,n>ua?n-2*ua:n<-ua?n+2*ua:n),_i=(n,e,t)=>ha(e,X0(t,n)),Oa=n=>(n=_i(n,0,1),n*n*(3-2*n)),Iy=new Wt,Ql=pe(),df=pe(),C_=pe();function yR(n,e,t,i){if(i<.002)return;let a=e==="L"?1:-1,r=n.P[n.I["arm"+e]],s=n.P[n.I["hand"+e]].clone().sub(r),o=Ql.copy(t).normalize(),l=Oa(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),h=s.clone().normalize().lerp(o,l).normalize().multiplyScalar(s.length()*(1-l)+c*l).add(r);n.arm(e,h,pe(a*.5,-1,-.25));let f=h.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,df.copy(f).addScaledVector(o,l*.8).normalize().clone(),pe(-a*(1-l)-a*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function ff(n,e,t,i,a,r){if(t<.01)return;let{P:s,I:o,W:l}=n,c=e==="L"?1:-1,h=e==="L"?"R":"L",f=Oa(t),u=l[o.chest],p=gn(i*5.2)*.014,d=pe(c*.055,.075+p,.085+.5*p).applyQuaternion(u).add(s[o["arm"+h]]);d.lerp(s[o["hand"+e]],1-f),d.addScaledVector(pe(0,0,1).applyQuaternion(u),.16*f*(1-f)),n.arm(e,d,pe(c*.6,-1,.35*f-.3)),n.palm(e,a.clone().normalize().lerp(pe(-c*.86,.12,-.42).applyQuaternion(u),f),r.clone().normalize().lerp(pe(-c*.3,-.62,-.72).applyQuaternion(u),f)),n.fingers(e,.28+.32*f+p*6,.42+.1*f,.2+.35*f,.2)}function vR(n,e){if(e<.01)return;let{P:t,I:i}=n,a=n.W[i.head],r=Oa(e),s=pe(-.155,-.045,.085).applyQuaternion(a).add(t[i.head]);s.lerp(t[i.handR],1-r),n.arm("R",s,pe(-.9,-.7,.1)),n.palm("R",pe(.16,.86,-.3).applyQuaternion(a),pe(.93,-.1,-.3).applyQuaternion(a)),n.fingers("R",.25+.65*r,.4+.6*r,.2+.6*r,.4);let o=pe(.22,-.66,.7).applyQuaternion(a).normalize(),l=pe(-.96,-.08,.26).applyQuaternion(a);l.addScaledVector(o,-l.dot(o)).normalize(),S.lentAt={p:pe(-.118,.018,.058).applyQuaternion(a).add(t[i.head]),m:o,o:l}}function xh(n={}){return e=>{let{P:t,rest:i,I:a,turn:r,set:s,follow:o}=e,l=n.h??.1,c=n.slump||0,h=n.foot??.52;t[a.hips].set(0,l,0),s("hips",r(-.2-.1*c,0,0));let f=n.fold||0;s("spine",r(.12+.25*c+.3*f,0,0)),s("chest",r(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),s("neck",r(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),s("head",r(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[u,p]of[["L",1],["R",-1]]){let d=(n.spread||[.2,.24])[p<0?1:0],x=h+(p<0?.06:0),g=i[a.footL].y+(n.floor||0);n.hurt&&p<0?e.leg(u,pe(-.21,g-.015,.875),r(-1,-.42,0),pe(-.45,1,.1)):e.leg(u,pe(p*d,g,x),r(0,p*.3,0),pe(p*(n.knee||[.42,.42])[p<0?1:0],1,.5));let y=t[a["shin"+u]].clone();e.W[a["clav"+u]].copy(e.W[a.chest]),e.place("clav"+u),e.place("arm"+u);let b={at:y.clone().add(pe(-p*.06,.06,.16)),f:pe(-p*.35,-.45,.8),n:pe(-p*.2,-.8,-.4),curl:.5},C=n["arm"+u],A=(typeof C=="function"?C(b,e):C)||b;e.arm(u,A.at,A.pole||pe(p*.9,-.35,-.3)),e.palm(u,A.f,A.n),e.fingers(u,A.curl??.4,(A.curl??.4)+.15,A.idx??(A.curl??.4)*.8,A.thumb??.25)}}}function Dy(n,e,t,i={},a=1){let r=C_.copy(e),s=r.x-n.root.position.x,o=r.z-n.root.position.z,l=Ly(Z0(s,o)-n.root.rotation.y),c=Z0(n.root.position.y+t-r.y,ky(s,o));return i.turn=(i.turn||0)+(_i(l,-1.05,1.05)-(i.turn||0))*a,i.nod=(i.nod||0)+(_i(c,-.45,.5)-(i.nod||0))*a,i.ex=_i(l-i.turn,-.5,.5),i.ey=_i(c-i.nod,-.3,.3),i}function E_(n,e){return t=>{let i=n>0;return t.at.add(pe(.015*n,i?.065:.098,i?-.245:-.255)),t.pole=pe(n*.43,-.56,-.85),t.f=pe(i?-.37:.55,-.13,1),t.n=pe(-n*.27,-1,-.13),t.curl=(i?.6:.69)+.085*e,t.idx=i?.49:.54,t.thumb=i?.31:.23,t}}var xR=[["idxa","idxb"],["fina","finb"],["thua","thub"]];function wR({I:n,P:e,out:t}){for(let i of"LR")for(let a of xR){let r=e[n[a[0]+i]],s=a[0]==="thua"?.93:.84;for(let o of a){let l=16*n[o+i];for(let c=0;c<15;c++)t[l+c]*=s;t[l+12]+=(1-s)*r.x,t[l+13]+=(1-s)*r.y,t[l+14]+=(1-s)*r.z}}}var mt={cant:0,cantTo:0,stoop:0,stoopK:0,loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function I_(n,e,t,i,a){if(!ht.ok||!mt.on){ht.ok&&(ht.ravi.root.visible=ht.boy.root.visible=!1);return}mt.t+=n;let r=mt.t;S.foot=0,mt.cant+=(mt.cantTo-mt.cant)*(1-va(-n*1.6)),mt.stoopK+=(mt.stoop-mt.stoopK)*(1-va(-n*1.2)),mt.ravi.ear=(mt.ravi.ear||0)+((i.ear?1:0)-(mt.ravi.ear||0))*(1-va(-n*5)),mt.ravi.rub=(mt.ravi.rub||0)+((i.rub?1:0)-(mt.ravi.rub||0))*(1-va(-n*4)),S.stay&&Hr(i.say||=ya(),i.voice,n,1);for(let[s,o]of[["ravi",ht.ravi],["it",ht.boy]]){if(s==="ravi"){if(zy(!1),Wr&&(Wr.visible=!1),M.on&&M.pose){t.fig_ravi.visible=!1,MR(n,t);continue}o.b.away.L=!1}let l=e[s],c=t["fig_"+s],h=mt[s],f=s==="ravi"&&!ne.layers.test(q0);if(o.each(N=>{N.dead.value=f?i.dead??i.mood.dead:s==="it"&&l.x>55?.16:l.dead||0,N.bump.value=s==="it"?1-.85*X0(1,2*ha(0,(l.dead||0)-.5)):1,N.shine.value=f?i.shine??i.mood.shine:l.x<55&&l.shine||0}),c.visible=!1,s==="ravi"&&!ne.layers.test(q0)){if(o.meshes.body.visible=!mt.nobody,i.state==="sit"){bR(n,i,!0);continue}if(i.state==="lie"){IR(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){h.turn=h.nod=h.go=0,h.x=h.z=void 0;continue}let u=ne.layers.test(q0);(o.hut!==u||!o.set)&&(o.place(u),o.set=!0);let p=n?ky(l.x-(h.x??l.x),l.z-(h.z??l.z)):0,d=p<.25&&n?X0(1,p/n/.45):0;h.x=l.x,h.z=l.z,h.go=(h.go||0)+(d-(h.go||0))*(1-va(-n*7)),h.phase=(h.phase||0)+p*6.2,o.root.position.set(l.x,h.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let x=i.state==="stand",g=x&&i.follow||l.sees,y=x&&i.stare&&s==="ravi"?.2:0,b=g?Dy(o,ne.position,1.6*o.size,h,n?1-va(-n*(l.sees?1.4:i.stare?6:2.4)):1):Object.assign(h,{turn:0,nod:0,ex:0,ey:0}),C=s==="it"?Hr(h.say||=ya(),a.voice||(i.boy?i.voice:null),n,1):i.say||ya();h.grin=(h.grin||0)+((x&&i.smile||0)-(h.grin||0))*(n?1-va(-n*1.1):1),h.hug=(h.hug||0)+((s==="it"?a.hug:0)-(h.hug||0))*(n?1-va(-n*1.3):1),h.loom=(h.loom||0)+((y?mt.loom:0)-(h.loom||0))*(n?1-va(-n*2.2):1);let A=s==="it"?a.bow:h.loom+(x?mt.stoopK:0),_=gn(r*1.5),R=s==="it"&&l.x>55;if(R){let N=Oa((l.yaw-.9)/.7),D=Oa(N*6)-Oa(N*1.25),B=gn(r*2.1)*.012+gn(r*3.7)*.006;o.root.position.y=.11,o.root.rotation.set(0,.29,0),b.ex=.04+.23*D+.11*N,b.ey=.17*(1-N)+.012*_,o.pose(xh({h:.696,floor:.14,foot:.39,spread:[.16,.18],turn:.54+.54*N,tilt:-.048+B,nod:.046-.122*N+.012*_,slump:.3+.022*_+B,armL:E_(1,N),armR:E_(-1,N)})),wR(o.b)}else o.pose(N=>{rr({bow:A,turn:b.turn,nod:b.nod+y+.008*_+.05*C.beat,tilt:s==="it"?.17*(l.dead||0):.05*(l.ease||0)+(x?mt.cant:0),lean:.006*_,sway:.35*gn(r*.53),go:h.go,phase:h.phase,droop:s==="it"?-.12:0,br:_,w:s==="it"?-.35:(l.ease||.25)*_h(r,1.3),slouch:s==="it"?.55:.12,feet:s==="it"?.15:-.5,...s==="it"&&h.hug>.01&&{armL:"hug",armR:"hug",holdL:h.hug*(a.side==="L"?1-a.arm:1),holdR:h.hug*(a.side==="R"?1-a.arm:1)}})(N),s==="it"?(yR(N,a.side,a.aim,a.arm),a.grip&&N.fingers(a.side,1.3,1.25,1.15,.55)):(S.stay?ff(N,"L",h.rub,r,pe(.06,-1,.1),pe(-.9,0,-.25)):ff(N,"R",h.rub,r,pe(-.06,-1,.1),pe(.9,0,-.25)),vR(N,h.ear||0))});s==="ravi"&&(S.lent=h.ear>.02?h.ear:0,S.lent&&(o.root.updateMatrixWorld(),S.lentAt.p.applyMatrix4(o.root.matrixWorld),S.lentAt.m.transformDirection(o.root.matrixWorld),S.lentAt.o.transformDirection(o.root.matrixWorld))),r>mt.blinkAt+.18&&(mt.blinkAt=r+2.2+jl()*3.4);let w=i.stare||s==="it"?0:r>mt.blinkAt&&r<mt.blinkAt+.18?gn((r-mt.blinkAt)/.18*ua):0,T=R?.19+.48*b.ey+.025*_:ha(w,s==="it"?A*.55:0);o.look.set(T,R?.034+.018*_:ha((x||S.stay)&&s!=="it"?C.open*.9:0,s==="it"?ha(C.open*.85,.24*ha(0,(l.dead||0)-.5)*2):0),R?-.11:s==="it"?(h.ache||0)+.3*C.beat:.35*C.beat),h.ache=(h.ache||0)+((s==="it"?a.sad:0)-(h.ache||0))*(n?1-va(-n*1.4):1),o.each(N=>{N.grin.value=.4*C.wide-.55*h.ache+h.grin}),o.aim.set(b.ex,-(b.ey-y-(s==="it"?0:.8*h.loom))),o.each(N=>{N.gain.value=(l.gain??.5)*(u?wh.hut:wh.bunk)[s],N.probe.value.set(l.lit??1.1,.06,l.warm||.3),N.soaked.value=s==="it"?1:.8})}}var _R=(n,e,t)=>(n.turn=(n.turn||0)+(_i(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=_i(e-n.turn,-.4,.4),n.ey=0,n);function bR(n,e,t){let i=ht.ravi,a=mt.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-ua/2,0);let r=e.follow?Dy(i,e.mark||ne.position,1.24,a,n?1-va(-n*(e.ease||(e.stare?7:2.6))):1):_R(a,Ly((e.glance||0)+(e.face??-ua/2)+ua/2),n?1-va(-n*3):1),s=e.stare&&e.follow?.16:0,o=gn(mt.t*1.4),l=mt.t,c=a.still=(a.still||0)+((e.stare?1:0)-(a.still||0))*(1-va(-n*1.5)),h=(1-.8*c)*(gn(l*.37)+.5*gn(l*.83+1)),f=Oa(1.6*gn(l*.55)-.5),u=Oa(1.8*gn(l*.23+2)-.6),p=y=>({at:pe((y>0?.088:-.158)+.006*h,.672+.004*o,(y>0?.205:.245)-(y>0?.035*u:0)),f:pe(-y*.3-(y>0?.12*u:0),-.16,1),n:pe(-y*.12,-1,-.12),curl:y>0?.46+.1*u:.34+.24*f,idx:y>0?.28:.24+.3*f*Y0(gn(l*2.3)),thumb:y>0?.32:.3+.22*f*gn(l*2.3),pole:pe(y*.55,-.3,-1)});i.pose(y=>{xh({h:.575,foot:.4,turn:r.turn+.02*h,nod:r.nod+s-.1+.008*o+.012*h+.045*(e.say?.beat||0),tilt:.035*h-.05*c,slump:.25+.03*o+.05*h,spread:[.02,.2],knee:[.1,.46],armL:p(1),armR:p(-1)})(y),ff(y,"R",mt.ravi.rub,mt.t,p(-1).f,p(-1).n)});let d=e.lids||0,x=mt.t;x>mt.blinkAt+.18&&(mt.blinkAt=x+2.2+jl()*3.4);let g=e.stare?0:x>mt.blinkAt&&x<mt.blinkAt+.18?gn((x-mt.blinkAt)/.18*ua):0;i.look.set(ha(d,g),e.mouth*.9,0),i.aim.set(r.ex,-(r.ey-s)),i.each(y=>{y.grin.value=.4*(e.say?.wide||0),y.gain.value=wh.bunk.ravi*.4,y.probe.value.set(1,.06,.3),y.soaked.value=.8})}var wh={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},q0=new is;q0.set(1);var ro={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,look:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,twist:0,unfold:0,rub:0,face:{}},K0={at:pe(),arm:pe()},sD=new Ct,SR=pe(.435,.475,.267),Gr=null;function zy(n){Gr&&(Gr.visible=n),n||(M.tip=null)}function R_(n,e,t){if(!Gr){Gr=nn([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let a=nn([[0,.021,0],[0,.074,0]],.004,[226,222,210]),r=nn([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);Gr.add(a,r),Gr.traverse(s=>{s.layers.set(1),s.frustumCulled=!1,ai(s.material)}),We.add(Gr)}n.root.updateMatrixWorld(),Gr.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=C_.copy(t).transformDirection(n.root.matrixWorld);Gr.quaternion.setFromUnitVectors(df.set(0,1,0),i),Gr.visible=!0,(M.tip||=pe()).copy(Gr.position).addScaledVector(i,.08),M.follow?.()}var Ey=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||pe(0,-1,-.3)).clone().lerp(e.pole||pe(0,-1,-.3),t)});function Ny(n){let e=ro,t=e.was!==M.pose;e.t+=n,t&&(e.twist=e.unfold=0,e.was=M.pose,e.face={},e.out=0,e.shut=!1);let i=o=>n&&!t?1-va(-n*o):t?1:0,a=(o,l,c)=>{e[o]+=(l-e[o])*i(c)},r=Hr(e.say||=ya(),M.voice,n);e.open=r.open,a("rub",M.rub||0,4),a("brow",M.brow+.1*r.live,4.6),a("smile",M.smile,4.6),a("glance",M.glance+.02*gn(e.t*1.6),4.6),a("bow",M.nod+.017*gn(e.t*2.3),4.6),a("tilt",M.tilt*1.4+.012*gn(e.t*1.23)+(r.n%2?.05:-.03)*r.live,4.6),a("up",_i((M.arm+.62)/.46,0,1)+.06*gn(e.t*1.9)+.12*r.live,3.2),e.t>e.next&&(e.next=e.t+.55+jl()*1.8,e.dart=(jl()-.5)*.1);let s=e.wink||.17;(e.t>e.blinkAt+s||!e.blinkAt)&&(e.blinkAt=e.t+(jl()<.16?.12:1.3+4.6*jl()**1.7),e.wink=.13+.13*jl()**2),M.gaze&&e.t>e.blinkAt-.05&&e.t<e.blinkAt&&(e.blinkAt=e.t+.5),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+s?gn(((e.t-e.blinkAt)/s)**.8*ua):0,a("look",M.gaze?1:0,14),M.gaze&&(e.gaze||=pe()).copy(M.gaze)}function MR(n,e){Te.gash.value.w=0;let t=ht.ravi,i=ro,a=M.pose,r=e["ravi_"+a];if(a==="carried")return AR(n,t,e);for(let d of["lean","sit","fallen","slump"])e["ravi_"+d].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),Ny(n),t.root.visible=!0;let s=!!r.userData.turn;a==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,ua-.1,0)):(t.root.position.set(r.position.x,s?0:r.position.y,r.position.z),t.root.rotation.set(0,.814+(r.userData.turn||0),0)),M.moved&&(s||a==="slump")&&(M.moved(t.root.position),t.root.rotation.y+=M.moved.turn),Uy(t);let o=a==="slump",l=_i(i.ey,0,.42),h=(a==="lean"?.21:.045+.075*_i(i.smile,0,1))+.28*l,f=i.say||ya();t.look.set(o?1:h+(1-h)*i.blink,i.open*.95,i.brow*.7+.5*f.beat),t.aim.set(i.ex,-i.ey);let u=pR.copy(t.root.position).setY(1).sub(ne.position).normalize(),p=Math.min(1.4,M.beam||0)*_i((u.dot(ne.getWorldDirection(mR))-.55)/.4,0,1)*(M.own||s?0:1);t.each(d=>{d.grin.value=o?0:_i(i.smile,0,1)*.75+.45*f.wide,d.gain.value=1.25/(1+.85*p),d.soaked.value=o||s?1:.35,d.dead.value=M.cold?.46:0,d.probe.value.set(.5,.3,.3)})}function TR(n,e,t){let i=e.x-n.root.position.x,a=e.z-n.root.position.z,r=ky(i,a);return[_i(Ly(Z0(i,a)-n.root.rotation.y)-t.turn,-.42,.42),_i(Z0(n.root.position.y+.8-e.y,r)-t.nod*.6,-.3,.42)]}function Uy(n){let e=ro,t=M.pose,i=.01*gn(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(RR()),Py(n),Ry(n);let a=n.root,r=a.position.y===0,s=Dy(n,ne.position,.8,e.face,.08),o=1-X0(1,Y0(e.glance)*2.2);if(e.turn=_i(s.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=s.nod*o*.7,e.ex=_i(s.ex*o+e.dart+_i(e.glance*.25,-.12,.12),-.5,.5),e.ey=_i(s.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,e.look>.01){let g=TR(n,e.gaze,e);e.ex+=(g[0]-e.ex)*e.look,e.ey+=(g[1]-e.ey)*e.look}if(t==="lean"){e.ex=0,e.ey=.42;let g=_=>pe(0,.008,.105).applyQuaternion(_.W[_.I.head]).add(_.P[_.I.head]),y=_=>(R,w)=>{let T=g(w),N=pe(0,-.18,1).applyQuaternion(w.W[w.I.head]);return{at:T.clone().addScaledVector(N,.055).add(pe(_*.085,-.125,-.02)),f:pe(-_*.42,.78,.42),n:pe(-_*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:pe(_,-.8,-.1)}};n.pose(xh({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.05,.24],knee:[.14,.5],turn:.1,nod:-.18,armL:y(1),armR:y(-1)}));let b=n.b,C=g(b),A=b.W[b.I.head];return R_(n,C.addScaledVector(pe(0,-.2,1).applyQuaternion(A).normalize(),-.012),pe(.1,-.16,1).applyQuaternion(A).normalize()),Ry(n)}let l=e.say||ya(),c=_i(e.up+.16*l.beat,0,1.12),h={at:pe(-.13,.115+.2,.4),f:pe(.25,-.25,1),n:pe(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:pe(-.9,-.5,-.3)},f={at:pe(-.175,.115+.4,.34),f:pe(.36,.8,.28),n:pe(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:pe(-.75,-.9,-.1)},u=r?(g,y)=>k_(y,.06,.07):Ey(h,f,Oa(c)),p=SR,d={at:pe(.205,.385+.055*l.beat,.425),f:pe(-.22-.2*l.beat,.34,1),n:pe(-.55,.78,-.3),curl:.42-.16*l.beat,idx:.2,thumb:.05,pole:pe(.9,-.9,-.3)},x=g=>{let y=!r&&l.hand>.01?Ey(g,d,Oa(l.hand)):g;if(e.out<.002)return y;let b=M.offerAt?n.root.worldToLocal(Ql.copy(M.offerAt)).clone():n.root.worldToLocal(pe(p.x,p.y,p.z).applyQuaternion(Iy.setFromAxisAngle(Ql.set(0,1,0),a.rotation.y-.814)).add(df.set(a.position.x,r?-.04:a.position.y,a.position.z)));return Ey(y,{at:b,f:pe(-.12,.35,1),n:pe(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:pe(.7,-1,-.2)},Oa(e.out))};if(n.root.updateMatrixWorld(),n.pose(g=>{xh({hurt:r,h:r?.095:.115,foot:r?.44:.5,floor:r?0:-.402,slump:(r?.55:.3)+i,fold:r?0:.16,spread:r?[.17,.25]:[.05,.24],knee:r?null:[.14,.5],turn:e.turn,nod:e.nod+e.bow+.085*l.beat-(r?.32:.22),tilt:e.tilt,armL:x,armR:u})(g),e.rub>.01&&ff(g,"L",e.rub,e.t,pe(-.35,-.45,.8),pe(-.2,-.8,-.4))}),r&&Py(n),!r&&!M.nosmoke){let g=n.b,y=g.P[g.I.idxbR].clone().lerp(g.P[g.I.finbR],.5),b=y.clone().sub(g.P[g.I.handR]).normalize(),C=pe(.62,-.1,-.72).applyQuaternion(Iy.identity()),A=pe().crossVectors(g.P[g.I.idxaR].clone().sub(g.P[g.I.finaR]).normalize(),b).normalize();A.dot(Ql.set(0,.2,1))<0&&A.negate(),R_(n,y.addScaledVector(b,.012).addScaledVector(A,-.022),A.addScaledVector(b,.25).normalize())}else zy(!1);Ry(n)}function AR(n,e,t){let i=ro,a=M.litter;for(let r of["lean","sit","fallen","slump"])t["ravi_"+r].visible=!1;(!e.hut||!e.set)&&(e.place(!0),e.set=!0),Ny(n),e.b.away.L=!1,zy(!1),e.pose(r=>{rr({nod:.12+.02*gn(i.t*1.1),turn:.22,droop:.2})(r);let s=r.P[r.I.chest];r.arm("R",s.clone().add(pe(-.02,-.1,.17)),pe(-1,-.4,.2)),r.palm("R",pe(.9,.1,.25),pe(.1,-.1,-1)),r.fingers("R",.35,.5,.3,.2)}),e.root.visible=!0,e.root.rotation.set(-ua/2,0,a.yaw,"YXZ"),e.root.quaternion.setFromAxisAngle(Ql.set(0,1,0),a.yaw).multiply(Iy.setFromAxisAngle(df.set(1,0,0),-ua/2)),e.root.position.set(a.x-gn(a.yaw)*-.86,a.y+.135,a.z-Cy(a.yaw)*-.86),Py(e),e.look.set(.3+.7*i.blink,0,.3),e.aim.set(.1,-.05),e.each(r=>{r.grin.value=.15,r.gain.value=1.25,r.soaked.value=1,r.probe.value.set(.5,.3,.3)})}function P_(n={}){return e=>{let{P:t,rest:i,I:a,turn:r,set:s,follow:o}=e,l=gn((n.t||0)*2.3),c=n.work||pe(0,.34,.5);t[a.hips].set(0,.5+.006*l,-.06),s("hips",r(.22,0,0)),s("spine",r(.42,0,0)),s("chest",r(.7,0,.03*l)),s("neck",r(.74+(n.nod||0)*.4,(n.turn||0)*.5,0)),s("head",r(.86+(n.nod||0),n.turn||0,0)),o("eyeL"),o("eyeR"),e.leg("R",pe(-.13,i[a.footL].y+.03,-.36),r(1.05,-.1,0),pe(-.1,-.5,1)),e.leg("L",pe(.17,i[a.footL].y,.34),r(0,.2,0),pe(.2,.6,1));for(let[h,f]of[["L",1],["R",-1]])e.W[a["clav"+h]].copy(e.W[a.chest]),e.place("clav"+h),e.place("arm"+h),e.arm(h,c.clone().add(pe(f*.085,.05+f*.016*l,f*.02*l)),pe(f*.9,-.3,-.3)),e.palm(h,pe(-f*.45,-.55,.7),pe(-f*.5,-.8,-.2)),e.fingers(h,.55+.1*f*l,.6,.45,.3)}}var ER=n=>n.P[n.I.thighR].clone().lerp(n.P[n.I.shinR],.66),k_=(n,e=0,t=0)=>{let i=n.P[n.I.shinR].clone().sub(n.P[n.I.thighR]).normalize();return{at:ER(n).addScaledVector(i,-.115-t).add(pe(-.015+t*.3,.125+e,0)),f:i.clone().add(pe(.1,-.42,0)),n:pe(.1,-1,-.15),curl:.62,idx:.55,thumb:.5,pole:pe(-1,.1,-.5)}},Wr=null;function Py(n){if(!Wr){Wr=new Ht;let o=nn([[0,-.024,0],[0,.024,0]],.108,[104,88,58],20),l=nn([[0,-.017,0],[0,.017,0]],.015,[168,158,120],8);l.position.set(0,0,.11);let c=nn([[0,0,0],[0,-.12,0]],.01,[104,88,58],6);c.position.set(.03,.01,.112),c.rotation.set(-.35,0,.5),Wr.add(o,l,c),Wr.traverse(h=>{h.layers.set(1),h.frustumCulled=!1,h.material&&(ai(h.material),h.material.uniforms.gain.value=1.15)}),We.add(Wr)}n.root.updateMatrixWorld();let e=n.b,t=e.P[e.I.thighR].clone().applyMatrix4(n.root.matrixWorld),i=e.P[e.I.shinR].clone().applyMatrix4(n.root.matrixWorld),a=i.sub(t),r=e.P[e.I.footR].clone().applyMatrix4(n.root.matrixWorld),s=t.clone().addScaledVector(a,1).lerp(r,.12);Te.gash.value.set(s.x,s.y,s.z,M.cold?.46:.01),Wr.position.copy(t).addScaledVector(a,.66).add(Ql.set(0,-.006,0)),Wr.quaternion.setFromUnitVectors(df.set(0,1,0),a.normalize()),Wr.visible=!0}function Ry(n){let e=n.b;n.root.updateMatrixWorld(),K0.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),K0.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function L_(n,e){ro.twist=n,ro.unfold=e,ht.ravi.root.visible&&M.pose&&Uy(ht.ravi);let t=ht.ravi.b,i=ht.ravi.root.matrixWorld,a=t.W[t.I.handL],r=t.P[t.I.handL],s=f=>f.clone().applyMatrix4(i),o=t.axes("L"),l=o.f.clone().applyQuaternion(a),c=o.n.clone().applyQuaternion(a),h=o.x.clone().applyQuaternion(a);return{at:s(r),palm:s(r.clone().addScaledVector(l,.078).addScaledVector(c,.021)),along:h.clone().addScaledVector(l,.55).normalize().transformDirection(i),up:c.clone().transformDirection(i),arm:K0.arm.clone()}}function D_(n,e){let t=ro;return t.was!==M.pose&&Ny(0),t.out=n,t.shut=e,ht.ravi.root.visible&&M.pose&&Uy(ht.ravi),K0}function RR(){return n=>{let{P:e,rest:t,I:i,turn:a,set:r,follow:s}=n;e[i.hips].set(0,.095,0),r("hips",a(-.3,0,.03)),r("spine",a(.02,0,.05)),r("chest",a(.2,.04,.11)),r("neck",a(.3,.14,.24)),r("head",a(.34,.3,.42)),s("eyeL"),s("eyeR"),n.leg("R",pe(-.19,t[i.footL].y-.015,.885),a(-1.05,-.42,0),pe(-.5,1,.1)),n.leg("L",pe(.15,t[i.footL].y-.01,.5),a(-.55,.95,.1),pe(1,.3,.35));let o=Oa(ro.twist),l=ro.unfold,c=pe(-.3,-.16+.1*o,1).normalize(),h=pe(-.25,-.95,.1).applyAxisAngle(c,2.72*o),f=1.42-1.2*l,u=k_(n),p={R:[u.at,u.f,u.n,u.curl,u.idx,u.thumb,u.pole],L:[pe(.2-.045*o,.155-.04*o,.205-.005*o),c,h,f,1.36-1.22*l,.95-.85*l,pe(1,-.35-.5*o,-.3)]};for(let[d,x]of[["L",1],["R",-1]]){let g=p[d];n.W[i["clav"+d]].copy(n.W[i.chest]),n.place("clav"+d),n.place("arm"+d),n.arm(d,g[0],g[6]||pe(x*.9,.1,-.5)),n.palm(d,g[1],g[2]),n.fingers(d,g[3],g[3]+.2,g[4],g[5])}}}var CR=rr({nod:-.05});function IR(n){let e=ht.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(a=>{CR(a),ff(a,"R",mt.ravi.rub,mt.t,pe(-.06,-1,.1),pe(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=Ql.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(a=>{a.grin.value=.4*(n.say?.wide||0),a.gain.value=wh.bunk.ravi*.42,a.probe.value.set(1,.06,.3),a.soaked.value=.8})}var{sin:In,cos:PR,exp:sr,random:Es,max:kR,min:xD,PI:Xo,abs:wD}=Math,ui=(n,e,t)=>new W(n,e,t),z_=["lean","sit","fallen","slump"],M={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ui(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ui(4.42,-1.22,-1.46),beamAim:ui(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:ui(0,0,0),moveTo:ui(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:ui(5.6,1.1,-1.5),medicAim:ui(4.3,.07,-2.25),jump:0},mf={lean:ui(),sit:ui()},An={},$0=[];async function Q0(n,e={}){if(!H0[n])throw Error("Unknown recruit pose");if(!await Mh())throw Error("Character assets unavailable");let t=re[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Al(e.texture,()=>{}):void 0;return M_(t,e,i)}var Mh=()=>M.ready||=Promise.all([B2(),Al(V0.texture,()=>{}).catch(()=>null),Wo()]).then(([n,e])=>($0=n,LR(e),M.ok=!0,!0)).catch(n=>(console.warn("hut",n),M.ready=null,!1));function As(n,e){return n.layers.set(1),n.frustumCulled=!1,We.add(n),An[e]=n,n}var bh=(n,e)=>_n(n,e,{transparent:!0,depthWrite:!1,blending:ss});function LR(n){for(let o of $0)re[o].layers.set(1),re[o].visible=!0;it.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-Xo/2],[-24,0,Xo/2],[0,26,Xo]]){let h=new Ve(qt(120,100),zu(-2));h.position.set(o,6,l),h.rotation.y=c,As(h,"sky"+c)}let e=`uniform float dense,fine,drip;float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}   // no sine, and the rows come round again: after a few minutes the numbers got so big that the rain went out
void main(){float a=0.,s=P.x+P.z;for(int i=0;i<2;i++){float g=float(i),x=(s+P.y*(.035+.03*g))*fine*(1.+.37*g)+g*3.7,c=floor(x),q=h(c+g*71.),v=6.5+3.*q,y=P.y*(.85+.5*q)+time*v+q*19.,r=mod(floor(y),61.),f=fract(y),w=max(fwidth(x),.001);
a+=step(dense,h(c*1.7+r*13.+g*5.))*smoothstep(.5,.0,abs(fract(x)-.5)/max(.42,min(w,1.)))*smoothstep(0.,.12,f)*smoothstep(.9,.35,f)*(.25+.5*q)*min(1.,.8/w);}
vec3 c=(moon*.15+vec3(1.,.82,.56)*tube.g*.030+vec3(1.,.58,.25)*spill.g*.05+lamp*.004+vec3(.6,.7,1.)*flash*.09)*a;
if(drip>.5){float x=P.x/.076,k=floor(x),t=fract(time*(1.1+.7*h(k))+h(k+5.)),y0=2.70-4.9*t*t*.9,b=smoothstep(.055,.02,abs(fract(x)-.5)*max(1.,.02/max(fwidth(x),.001)))*smoothstep(.012+.13*t,.0,abs(P.y-y0))*step(.25,h(k*3.3+mod(floor(time*(1.1+.7*h(k))+h(k+5.)),61.)));c+=b*(moon*.5+vec3(1.,.82,.56)*tube.g*.16+lamp*.05+vec3(.6,.7,1.)*flash*.3);}
o=vec4(c*expo*.55,1.);}`;for(let[o,l,c,h,f]of[[-1.92,.93,5,62,1],[-3.4,.9,16,44,0],[-6.2,.86,26,30,0]]){let u=new Ve(qt(c,7),bh(e,{dense:{value:l},fine:{value:h},drip:{value:f}}));u.position.set(0,2.6,o),As(u,"rain"+o)}let t=new Ve(qt(9,7),bh(e,{dense:{value:.9},fine:{value:40},drip:{value:0}}));t.rotation.y=Xo/2,t.position.set(7.5,2.4,-2),As(t,"rainside");let i=P0();ai(i.material),ai(i.head.material),As(i,"stick"),i.head.layers.set(1),As(new Ve(qt(.13,.17),bh("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),As(new Ve(qt(.05,.05),bh("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let a=new Ve(HR(.053,.015,.036),pn({tex:gs(VR()),pic:!0,live:1,probe:[.1,.1,.3]}));a.material.defines.HUT=1,As(a,"box");let r=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,h]of r){let f=new Ve(qt(2.6*h,2.6*h),bh("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),As(f,"camp"+o).face=!0}As(NR(),"beads").visible=!1;let s=new Ve(qt(.07,.07),bh("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));s.position.set(-.35,.578,.52),s.rotation.x=-Xo/2,As(s,"lens");for(let o of["lean","sit"]){let l=re["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}re.extra.userData.far=re.extra.position.clone(),re.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(H0)){let c=re[o==="door"?"fig_ravi":"ravi_"+o];if(n&&My(c,o,V0,n),o==="slump"||o==="door")continue;let h=c.material;h.defines.RAVI=h.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:u,axes:p}=Sy(l);Object.assign(h.uniforms,{eyeMid:{value:f},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(re).filter(o=>o.material===re.ravi_slump.material).length>1&&(re.ravi_slump.material=re.ravi_slump.material.clone()),re.ravi_slump.material.defines.SOAKED=1,re.ravi_slump.material.needsUpdate=!0,FR(re.ravi_sit.geometry,U_(re.ravi_sit.geometry,[.432,.15,.44])),U_(re.ravi_slump.geometry,[-.346,-.048,-.21]),mf.lean.set(...O_.lean),mf.sit.set(...O_.sit),M.follow=()=>{An.ember.position.copy(M.tip),An.ember.visible=M.ember>.02}}var DR=.07,N_=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var zR=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(N_[0],-1)+e(N_[1],1))/2},Sh=64,j0=[],gf=[[0,1,0],[0,-1,0]],pf=8;for(let n=0;n<pf;n++)gf.push([Math.cos(n*Xo*2/pf),0,Math.sin(n*Xo*2/pf)]);function NR(){let n=gf.length,e=new Float32Array(Sh*n*3),t=new Float32Array(Sh*n*3),i=new Uint8Array(Sh*n*4),a=[];for(let s=0;s<Sh;s++){let o=3.72+1.12*((s+Es()*.8)/Sh),l=s%2?1:-1,c=.0032+Es()*.0042,h=s%3?[112,126,136]:[84,72,55];j0.push({x:o,z:zR(o)+l*(.03+Es()*Es()*.1),r:c,long:.85+Es()*.5,v:.45+Es()*.75,y:0,dy:0}),gf.forEach((f,u)=>{t.set(u>1?[f[0]*.8,.6,f[2]*.8]:f,(s*n+u)*3),i.set([...h.map(p=>p*(u?.58:1)),255],(s*n+u)*4)});for(let f=0;f<pf;f++){let u=s*n+2+f,p=s*n+2+(f+1)%pf;a.push(u,s*n,p,p,s*n+1,u)}}let r=new Ve(qn(e,t,new Float32Array(Sh*n*2),i,new Uint16Array(a)),pn({vcol:!0,live:1}));return ai(r.material),V_(r),r}function V_(n){let e=n.geometry.attributes.position,t=gf.length;j0.forEach((i,a)=>gf.forEach((r,s)=>e.setXYZ(a*t+s,i.x+r[0]*i.r*i.long,DR+i.r*.5+i.y+r[1]*i.r*(i.y>.004?1.5:.6),i.z+r[2]*i.r))),e.needsUpdate=!0}function UR(n){let e=An.beads;if(!e?.visible)return;if(M.jump){for(let i of j0){let a=Math.abs(i.x-4.36);i.dy=kR(i.dy,i.v*M.jump*sr(-a*1.7))}M.jump=0}let t=!1;for(let i of j0)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&V_(e)}var H_={sit:!0,lean:!0,fallen:!0};function U_(n,e){let t=n.attributes.position.array,i=n.index.array,a=t.length/3,r=new Int32Array(a),s=new Map,o=[];for(let p=0;p<a;p++){let d=[0,1,2].map(x=>Math.round(t[p*3+x]*2e3)).join();s.has(d)||(s.set(d,o.length),o.push(o.length)),r[p]=s.get(d)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let d=l(r[i[p]]);o[l(r[i[p+1]])]=d,o[l(r[i[p+2]])]=d}let c=1,h=0;for(let p=0;p<a;p++){let d=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);d<c&&(c=d,h=l(r[p]))}let f=[],u=[];for(let p=0;p<i.length;p+=3)(l(r[i[p]])===h?u:f).push(i[p],i[p+1],i[p+2]);return i.set([...f,...u]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:a,id:r,par:o,rest:f}}function FR(n,{p:e,n:t,id:i,par:a,rest:r}){let s=[],o=new Map,l=new Float32Array(a.length).fill(9);for(let d=0;d<t;d++)s[i[d]]=ui(e[d*3],e[d*3+1],e[d*3+2]);let c=new Map;for(let d=0;d<r.length;d+=3)for(let x=0;x<3;x++){let g=i[r[d+x]],y=i[r[d+(x+1)%3]],b=Math.min(g,y)*65536+Math.max(g,y);c.set(b,(c.get(b)||0)+1),o.has(g)||o.set(g,[]),o.has(y)||o.set(y,[]),o.get(g).push(y),o.get(y).push(g)}let h=[],f=ui(.43,.24,.305);for(let[d,x]of c)if(x===1)for(let g of[d%65536,d/65536|0])s[g].distanceTo(f)<.075&&l[g]&&(l[g]=0,h.push(g));for(;h.length;){let d=h.shift();for(let x of o.get(d)){let g=l[d]+s[d].distanceTo(s[x]);g<l[x]-1e-6&&g<.34&&(l[x]=g,h.push(x))}}let u=n.attributes.prop,p=u.array;for(let d=0;d<t;d++)p[d*4+3]=255*lt((.3-l[i[d]])/.14);u.needsUpdate=!0,n.cuffs=l.filter(d=>!d).length}var OR=ui(.35,.32,.07),Fy=ui(.314,-.275,.909),G_=ui(.32,.585,.74).normalize(),J0=Fy.clone().cross(G_).normalize(),F_=Math.acos(Fy.clone().normalize().dot(G_)),BR=(n,e)=>{let t=re["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},yf=(n,e)=>mt.on&&ht.ok?L_(n,e):null;function Zo(n,e){if(mt.on&&ht.ok){oe.whole=!0;let r=D_(n,e);return{at:r.at.clone(),arm:r.arm.clone()}}oe.whole=!1;let t=re.ravi_sit,i=t.material.uniforms.offer.value;i[0]=J0.x,i[1]=J0.y,i[2]=J0.z,i[3]=F_*n,BR("sit",e);let a=Fy.clone().normalize().applyAxisAngle(J0,F_*n);return t.updateMatrixWorld(),{at:OR.clone().addScaledVector(a,.262).applyMatrix4(t.matrixWorld),arm:a.negate().transformDirection(t.matrixWorld)}}var O_={lean:[.31,.895,.23],sit:[.3,.99,.31]};function VR(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function HR(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],a=[],r=[],s=[],o=[];return i.forEach(([l,c,h,f,u,p,d,x,g],y)=>{let b=ui(f,u,p).cross(ui(d,x,g)).normalize(),C=y===2||y===3;for(let[A,_]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])a.push(l+f*A+d*_,c+u*A+x*_,h+p*A+g*_),r.push(b.x,b.y,b.z),s.push(C?A+.5:.5+A*.02,C?_+.5:.06);o.push(y*4,y*4+1,y*4+2,y*4,y*4+2,y*4+3)}),qn(new Float32Array(a),new Float32Array(r),new Float32Array(s),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(o))}function Ko(n){M.on=n,n||E1(),W1(n?"hut":"bunk"),n||xe("water",0,.3),S.hut=n?M.expo:0,ne.layers.set(n?1:0),ne.far=60,Te.bare.value=n?1:0,Te.lampAt.value.set(1.162,1.07,.292),it.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(ie.it.on=ie.ravi.on=!1,Te.gap.value=0)}function On(n){if(M.pose=n,M.voice=M.gaze=null,M.glance=M.nod=M.tilt=M.brow=M.smile=M.clasp=0,M.arm=-.12,M.rub=0,M.blinkAt=yn+1.35,M.shiftAt=yn+.6,M.eyeX=M.eyeY=0,M.curl=M.curlTo=M.lift=M.liftTo=0,M.seek=!1,M.move.set(0,0,0),M.moveTo.set(0,0,0),H_[n]){let e=re["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&Zo(0)}}function GR(n){let e=re["ravi_"+M.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,a=e.gesture.value,r=e.focus.value,s=M.pose==="fallen",o=M.pose==="sit",l=yn-M.blinkAt;i[0]=lt(l/.065)*(1-lt((l-.075)/.115)),l>.19&&(M.blinkAt=yn+(s?1.2:2.4)+Es()*2.6),yn>=M.shiftAt&&(M.shiftAt=yn+.55+Es()*1.8,M.eyeX=(Es()-.5)*.003,M.eyeY=(Es()-.7)*.002);let c=1-sr(-n*4.6),h=1-sr(-n*21),f=M.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-sr(-n*(f>i[1]?32:16))),i[2]+=(M.brow+.32*f-i[2])*c,i[3]+=(M.smile-i[3])*c,r[0]+=(M.eyeX+Ut(M.glance-t[0],-.4,.4)*.007-r[0])*h,r[1]+=(M.eyeY-.008*M.nod-r[1])*h,t[0]+=(M.glance+.02*In(yn*1.6)-t[0])*c,t[1]+=(M.nod+.017*In(yn*2.3)+.044*i[1]-t[1])*c,a[0]+=(M.arm+.035*In(yn*1.9)-a[0])*(1-sr(-n*3.2)),a[1]+=((M.clasp?.05:.52+.27*In(yn*4.3))-a[1])*c,a[2]+=(M.tilt+(s?.013:.009)*In(yn*1.23)-a[2])*c,s){let u=e.offer.value,p=1-sr(-n*(M.curlTo>M.curl?15:7));M.curl+=(M.curlTo-M.curl)*p,M.move.lerp(M.moveTo,1-sr(-n*7)),u[0]=M.curl,u[1]=M.move.x+(M.seek?.022*In(yn*3.1):0),u[2]=M.move.y+(M.seek?.02+.016*In(yn*4.7+1):0),u[3]=M.move.z+(M.seek?.052*In(yn*2.3):0),M.lift+=(M.liftTo-M.lift)*(1-sr(-n*5))}if(o){let u=PR(a[0]),p=In(a[0]);mf.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),mf.sit.applyQuaternion(re.ravi_sit.quaternion).add(re.ravi_sit.position)}}var WR=ui(0,1,0),W_=ui(),B_=ui(),qR=new Wt,yn=0,Yo=(n,e,t)=>W_.set(n,e,t).applyMatrix4(ne.matrixWorld).clone(),qo=null;function XR(n,e){if(!qo){if(!n)return;qo=new Ht;let t=nn([[0,0,0],[0,-.4,0]],.0045,[34,33,31],6),i=new Ve(re.hutphone.geometry,re.hutphone.material);i.position.set(0,-.49,0),i.rotation.set(Xo,.6,0),t.traverse(a=>{a.material&&ai(a.material)}),qo.add(t,i),qo.traverse(a=>{a.layers.set(1),a.frustumCulled=!1}),qo.position.set(.838,1.42,1.545),We.add(qo)}qo.visible=!!n,qo.rotation.set(.018*In(e*1.7),.5*In(e*.43),.03*In(e*1.9+.6))}function q_(n){if(!M.on)return;yn+=n;for(let i of z_){let a=re["ravi_"+i];if(a.visible=M.pose===i,a.visible&&a.userData.q){let r=.006*In(yn*1.3)+.003*In(yn*.53);a.rotation.set(r,a.userData.turn||0,.5*r),a.position.y=a.userData.y+.002*In(yn*1.3)}if(i==="fallen"&&a.visible){let r=.01*In(yn*2.1)+.006*In(yn*5.3);a.rotation.set(r,.5*r,r),a.position.y=(a.userData.y0??=a.position.y)+M.lift}}H_[M.pose]&&GR(n),M.mid?re.extra.position.set(...M.mid):M.near?re.extra.position.set(-.35,-.46,-3.3):re.extra.position.copy(re.extra.userData.far),re.extra.visible=M.extra,re.hutphone.visible=M.handset,re.morningphone.visible=!1,XR(!M.handset,yn),re.huttorch.visible=M.torch,An.lens.visible=M.torch;for(let i in An)i.startsWith("rain")&&(An[i].visible=M.rain>.02);for(let i in An)An[i].face&&(An[i].quaternion.copy(ne.quaternion),An[i].visible=!M.morning&&An[i].position.distanceTo(ne.position)>9);M.flame+=(M.flameTo-M.flame)*(1-sr(-n*(M.flameTo>M.flame?16:9)));let e=M.flame*(.9+.07*In(yn*19)+.05*In(yn*31+1)+.03*In(yn*47));S.L.lamp=S.T.lamp=0,Te.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Te.lampAt.value.copy(M.at).add(W_.set(.002*In(yn*23),.022,.002*In(yn*17))),An.stick.visible=M.stick>0,An.stick.visible&&(An.stick.position.copy(M.base||=ui(1,1,.5)),An.stick.quaternion.setFromUnitVectors(WR,B_.copy(M.at).sub(M.base).normalize())),An.flame.visible=M.flame>.02,An.flame.position.copy(M.at).y+=.021,An.flame.quaternion.copy(ne.quaternion),An.box.visible=M.box,E1(M.box?Yo(-.086,-.15-.2*(1-lt(M.boxK??1)),-.437):null,"pinch","i",.5),M.box&&(An.box.position.copy(Yo(-.068,-.145-.2*(1-lt(M.boxK??1)),-.44)),An.box.quaternion.copy(ne.quaternion).multiply(qR.setFromAxisAngle(B_.set(1,.25,.1).normalize(),.75)));let t=mt.on&&ht.ok?M.tip:mf[M.pose];M.ember+=(M.emberTo-M.ember)*(1-sr(-n*2.4)),An.ember.visible=!!t&&M.ember>.02,t&&(An.ember.position.copy(t),An.ember.quaternion.copy(ne.quaternion),An.ember.material.uniforms.k.value=M.ember*(.8+.2*In(yn*9))),M.beam+=(M.beamTo-M.beam)*(1-sr(-n*6)),Te.torch.value=(M.pose==="fallen"?.52:1)*M.beam*(.94+.06*In(yn*27)),Te.own.value=M.own?1:0,M.own||(Te.torchAt.value.copy(M.beamAt),Te.torchTo.value.copy(M.beamAim).sub(M.beamAt).normalize()),M.medic+=(M.medicOn-M.medic)*(1-sr(-n*4)),Te.medic.value=M.medic*(.96+.04*In(yn*21)),Te.medicAt.value.copy(M.medicAt),Te.medicTo.value.copy(M.medicAim).sub(M.medicAt).normalize(),UR(n);for(let i of z_)re["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Te.amb.value.multiplyScalar(1.4),S.hut=M.expo,Te.gap.value=0}var vf=()=>{let n=ne.layers.mask,e={};ne.layers.set(1);for(let t of $0)e[t]=re[t].visible,re[t].visible=!0;Qn.compile(We,ne),Qn.render(We,ne);for(let t of $0)re[t].visible=e[t];ne.layers.mask=n};var{sin:X_,cos:Y_,PI:Jo,exp:Z_,abs:ED,min:YR,max:RD}=Math,Se={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},em=(n,e)=>pn({tex:gs(n),pic:!0,live:1,probe:e});function K_(n,e,t,i){let a=new Ht,r=.86,s=2.03,o=n*2.985,l=[.05,.16,.3],c=new Ve(qt(r+.16,s+.09),em(i,l));c.position.set(o,(s+.09)/2,e),c.rotation.y=-n*Jo/2,We.add(c);let h=new Ve(qt(r,s),em(t,l));return h.position.set(-r/2,s/2,0),a.add(h),a.position.set(o-n*.012,0,e-n*r/2*-1),a.rotation.y=-n*Jo/2,We.add(a),a.leaf=h,a.jamb=c,a.base=a.rotation.y,a}var ZR=`float hr(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function J_(n,e,t,i,a){let s=[],o=[],l=[],c=[];for(let u=0;u<=28;u++){let p=u/28*2*Jo;for(let d of[0,e])s.push(X_(p)*n,d,Y_(p)*n),o.push(X_(p),0,Y_(p)),l.push(u/28,d/e);if(u){let d=u*2;c.push(d-2,d,d-1,d-1,d,d+1)}}let h=u=>new Float32Array(u),f=new Ve(qn(h(s),h(o),h(l),new Uint8Array(s.length/3*4).fill(255),new Uint16Array(c)),em(t,i));if(a){let u=new Ve(qt(n*2,n*2),em(a,i));u.rotation.x=-Jo/2,u.position.y=e*.84,f.add(u),f.top=u}return f}function $_(){Se.third=K_(-1,1.36,P1(!0),k1()),K_(1,1.46,P1(!1),k1());let n=new Ve(qt(.86,2.03),_n(ZR));n.position.set(-2.976,1.015,1.36),n.rotation.y=Jo/2,n.visible=!1,We.add(n),Se.out=n;let e=Se.hole=new Ve(qt(.86,2.03),_n("void main(){o=vec4(0.);gl_FragDepth=.99999;}",null,{colorWrite:!1,depthFunc:Rc}));e.position.copy(n.position),e.rotation.copy(n.rotation),e.renderOrder=2,e.visible=!1,We.add(e),Se.sun=new Ve(qt(2.3,1.5),_n("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:ss})),Se.sun.rotation.x=-Jo/2,Se.sun.position.set(-1.8,.012,1.36),Se.sun.renderOrder=2,Se.sun.visible=!1,We.add(Se.sun);let t=Se.tin=J_(.068,.15,dw(),[.1,.1,.35],pw());t.position.set(-.93,1.553,.42),t.rotation.y=-.95,We.add(t);let i=Se.lidMesh=J_(.07,.014,L1(),[.12,.1,.35],L1(!0));t.add(i),i.position.y=.148,Se.boots=new Ht;for(let[s,o]of[[0,.12],[.15,-.05]]){let l=new Ve(re.strayboot.geometry,pn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));l.position.set(s,0,0),l.rotation.y=1.45+o,Se.boots.add(l)}Se.boots.position.set(1.18,0,1.8),We.add(Se.boots),Se.boots.visible=!1,Se.stain=new Ve(qt(1.55,.66),_n(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),Se.stain.rotation.x=-Jo/2,Se.stain.position.set(2.02,.578,2.52),Se.stain.renderOrder=2,Se.stain.visible=!1,We.add(Se.stain);let a=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];Se.wire=new Ht;for(let s=1;s<a.length;s++){let o=G(...a[s-1]),l=G(...a[s]),c=l.clone().sub(o),h=nn([[0,0,0],[0,c.length(),0]],.0052,[70,66,60]);h.position.copy(o),h.quaternion.setFromUnitVectors(G(0,1,0),c.normalize()),Se.wire.add(h)}We.add(Se.wire);let r=[[1.79,.785,.15],[1.66,.782,.2],[1.55,.782,.33],[1.57,.782,.43],[1.63,.783,.47]];Se.torn=new Ht;for(let s=1;s<r.length;s++){let o=G(...r[s-1]),l=G(...r[s]),c=l.clone().sub(o),h=nn([[0,0,0],[0,c.length()+.003,0]],s===r.length-1?.0028:.0055,s===r.length-1?[214,138,84]:[84,78,70]);h.position.copy(o),h.quaternion.setFromUnitVectors(G(0,1,0),c.normalize()),Se.torn.add(h)}Se.torn.visible=!1,We.add(Se.torn),Se.shade=new Ve(qt(1.7,2.05),_n("uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}",{k:{value:0}},{transparent:!0,depthWrite:!1})),Se.shade.position.set(-2.955,1.03,1.3),Se.shade.rotation.y=Jo/2,Se.shade.visible=!1,We.add(Se.shade),Se.drop=new Ve(qt(.006,.02),_n("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:ss})),Se.drop.visible=!1,We.add(Se.drop)}function Oy(){Object.assign(Se,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),Se.third.rotation.y=Se.third.base,Se.third.k=0,Se.out.visible=!1,Se.wire.visible=!0,Se.torn.visible=!1,Se.drop.visible=!1,Se.shade.on=!1,Se.boots.visible=!1,Se.tin.visible=!0,Se.stain.visible=!1}var j_=(n,e,t)=>{Se.falling={at:n.clone(),v:0,y:e,done:t}};function Q_(n,e){if(!Se.third)return;let t=Se.third;t.k=(t.k||0)+(Se.thirdTo-(t.k||0))*(1-Z_(-n*2.2)),t.rotation.y=t.base+t.k*1.75,Se.out.visible=t.k>.01,Se.hole.visible=t.k>.5&&!!Se.passing;let i=Te.dawn.value>.95?t.k:0;Se.sun.visible=i>.02,Se.sun.material.uniforms.k.value=i,Se.lid+=(Se.lidTo-Se.lid)*(1-Z_(-n*7)),Se.lidMesh.position.set(.1*Se.lid,.143+.1*Se.lid,.1*Se.lid),Se.lidMesh.rotation.z=-.9*Se.lid,Se.lidMesh.visible=Se.lid<.8;let a=YR(1,Te.flash.value*(Y.sway?2.2:3.6));Se.shade.visible=!!Se.shade.on&&a>.02,Se.shade.material.uniforms.k.value=a*.76;let r=Se.falling;r&&(r.v+=9.8*n,r.at.y-=r.v*n,Se.drop.visible=!0,Se.drop.position.copy(r.at),Se.drop.quaternion.copy(e.quaternion),r.at.y<=r.y&&(Se.falling=null,Se.drop.visible=!1,r.done?.()))}var{atan2:ec,hypot:im,max:rm,min:sm,abs:om,exp:$o,sin:xf,PI:so,random:KR}=Math,eb=(n,e,t)=>rm(e,sm(t,n)),nm=n=>(n%=2*so,n>so?n-2*so:n<-so?n+2*so:n),k={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:G(0,0,0)},oo,jo,Th=k.mood={dead:0,shine:0},am=()=>mt.on&&ht.ok,wf=G(.21935,.70285,.2398),Vy=ec(.727,.687);async function tb(){let n=await Q0("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,We.add(n),n}async function tc(){if(k.ok)return!0;await Wo(),oo=await tb(),jo=await tb();let n=jo.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let a=0;a<t.length;a+=3){let r=(e.getY(t[a])+e.getY(t[a+1])+e.getY(t[a+2]))/3,s=im(e.getX(t[a])-.17,e.getY(t[a])-.7,e.getZ(t[a])-.19);r>.585&&s<.25&&i.push(t[a],t[a+1],t[a+2])}return n.setIndex(JR(e,i)),jo.children.forEach(a=>{a.visible=!1}),k.ok=!0}function JR(n,e){let t=new Map,i=[],a=h=>{let f=[n.getX(h),n.getY(h),n.getZ(h)].map(u=>Math.round(u*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},r=h=>{for(;i[h]!==h;)h=i[h]=i[i[h]];return h},s=e.map(a);for(let h=0;h<s.length;h+=3)i[r(s[h])]=r(s[h+1]),i[r(s[h+1])]=r(s[h+2]);let o=0,l=9;for(let h=0;h<e.length;h++){let f=im(n.getX(e[h])-wf.x,n.getY(e[h])-wf.y,n.getZ(e[h])-wf.z);f<l&&(l=f,o=r(s[h]))}let c=[];for(let h=0;h<e.length;h+=3)r(s[h])===o&&c.push(e[h],e[h+1],e[h+2]);return c}var $R=new Ct,jR=new Ct,QR=new Ct,eC=G(2.6,.775,2.49);function tC(n){let e=G(.684,.092,-.724).normalize(),t=G(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),a=G(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),r=G(1,.2,0),s=r.cross(a).normalize(),o=a.clone().cross(s).normalize();k.pillow={m:QR.makeBasis(s,o,a),at:eC},jo.quaternion.setFromRotationMatrix(jR.makeBasis(s,o,a).multiply($R.makeBasis(e,t,i).invert())),jo.position.set(2.6,.775,2.49).sub(wf.clone().applyQuaternion(jo.quaternion))}function nC(n){if(n.userData.smooth)return;n.userData.smooth=!0;let e=n.geometry.attributes.position,t=Se.stain.position.y+.012,i=a=>sm(1,rm(0,(.455-om(a-2.55))/.03));for(let a=0;a<e.count;a++){let r=n.position.y+n.scale.y*e.getY(a),s=i(n.position.z+e.getZ(a));s>0&&r<t&&r>t-.14&&e.setY(a,e.getY(a)+s*(t-r)/n.scale.y)}e.needsUpdate=!0}function iC(){let n=k.state,e=re.ravishape;re.ravicover.visible=re.kitbag.visible=!1,e.visible=n==="lie",re.ravioff.visible=n!=="lie",Se.stain.visible=n!=="lie",n==="lie"&&(Oo(e,.235),e.scale.y=.8,e.position.y=.51,nC(e))}function Ot(n,e={}){Object.assign(k,{state:n,mark:null,ease:0,air:null,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,ear:0,smile:0,gain:.5,bright:0,dead:null,shine:null},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),k.lids=1-k.eyes,k.turn=k.turned,k.ok&&(iC(),n==="sit"&&(oo.rotation.y=k.yaw=ec(ne.position.x-k.x,ne.position.z-k.z)-Vy,k.face=k.yaw+Vy),n==="stand"&&e.yaw==null&&(k.yaw=Hy())),Se.boots.visible=n==="lie",k.unseen=0,lm(0)}var FD=G(0,0,0),$i={k:0,was:-1};function aC(n){let e=re.ravishape,t=e.geometry,i=t.attributes.position;if(!$i.i){$i.i=[],e.updateMatrixWorld();let h=G(0,0,0);for(let f=0;f<i.count;f++){h.fromBufferAttribute(i,f).applyMatrix4(e.matrixWorld);let u=(h.x-2.18)/.26,p=(h.z-2.52)/.24,d=$o(-(u*u+p*p))*sm(1,rm(0,(h.y-.56)/.1));d>.03&&$i.i.push([f,i.getX(f),i.getY(f),i.getZ(f),d])}}let a=k.air==null?null:k.time-k.air,r=5.3,s=a==null?0:a%r/r,o=a==null?$i.hold??.35:s<.38?.5-.5*Math.cos(s/.38*so):.5+.5*Math.cos((s-.38)/.62*so);if($i.k+=(o-$i.k)*(1-$o(-n*(a==null?7:9))),a!=null&&($i.hold=$i.k),om($i.k-$i.was)<.002)return;$i.was=$i.k;let l=t.attributes.normal,c=.034*$i.k;for(let[h,f,u,p,d]of $i.i)i.setXYZ(h,f,u+c*d,p);i.needsUpdate=!0,e.rotation.z=.0016*($i.k-.5)}var Hy=()=>ec(ne.position.x-k.x,ne.position.z-k.z);k.breathK=()=>$i.k;var Pn=()=>k.state==="stand"?G(k.x+xf(k.yaw)*.1,k.boy?1.5:am()?1.56:1.45,k.z+Math.cos(k.yaw)*.1):k.state==="sit"&&am()?G(k.x-.1,1.235,k.z):k.state==="sit"?(oo.updateMatrixWorld(),wf.clone().applyMatrix4(oo.matrixWorld)):G(2.6,.82,2.49),By=new W,tm=new W;function kt(n=1.12){if(k.state==="gone")return!1;By.set(0,0,-1).applyQuaternion(ne.quaternion);let e=Pn();tm.copy(e).sub(ne.position);let t=tm.length(),i=Math.atan(.42/t),a=Math.atan(Math.tan(ne.fov*so/360)*ne.aspect);return om(nm(ec(tm.x,tm.z)-ec(By.x,By.z)))<a*n+i}function lm(n){if(!k.ok||S.stay)return;let e=k.state;k.unseen=kt()?0:k.unseen+n,k.time=(k.time||0)+n,oo.visible=e==="sit"&&!am(),jo.visible=e==="lie"&&!am(),ie.ravi.on=e==="stand"&&!k.boy,ie.it.on=e==="stand"&&k.boy,!k.stare&&k.eyes&&k.time>(k.blinkAt||0)&&(k.blinkAt=k.time+2.4+KR()*3.5);let t=k.stare?9:k.time-(k.blinkAt||0)+.2,i=t>0&&t<.2?xf(t/.2*so):0;if(e==="lie"&&aC(n),k.lids+=(1-k.eyes-k.lids)*(1-$o(-n*9)),k.mouth=Hr(k.say||=ya(),k.voice,n,1).open,e==="sit"||e==="lie"){let a=(e==="sit"?oo:jo).material.uniforms,r=a.expression.value;if(r[0]=k.lidsNow=rm(k.lids,i),r[1]=k.mouth,r[2]=.12*k.mouth,r[3]=0,e==="sit"){oo.position.set(k.x,.565,k.z);let s=k.follow?nm(Hy()-Vy-oo.rotation.y):0;om(s)>.75&&(oo.rotation.y+=(s-Math.sign(s)*.75)*(1-$o(-n*1.2)));let o=Pn(),l=ec(ne.position.y-o.y,im(ne.position.x-o.x,ne.position.z-o.z)),c=a.gaze.value,h=n?1-$o(-n*(k.stare?7:2.6)):1;c[0]+=(eb(k.follow?s:k.glance||0,-.8,.8)-c[0])*h,c[1]+=(eb(k.follow?-l*.8:.22,-.4,.4)+.05*k.mouth-c[1])*h,a.gesture.value[0]=-.62+.02*xf(k.time*1.3),a.gesture.value[2]=.02*xf(k.time*.9)}else k.turn+=(k.turned-k.turn)*(1-$o(-n*2)),tC(k.turn)}if(e==="stand"){if(Se.passing=!!k.to&&k.x<-1.6,k.to){let r=k.to[0]-k.x,s=k.to[1]-k.z,o=im(r,s),l=sm(o,n*(k.speed||.55));o>.01?(k.x+=r/o*l,k.z+=s/o*l,k.stride=(k.stride||0)+l,k.yaw+=nm(ec(r,s)-k.yaw)*(1-$o(-n*6)),k.stride>.42&&(k.stride=0,k.onStep?.())):(k.to=null,k.arrived?.())}else k.follow&&(k.yaw+=nm(Hy()-k.yaw)*(1-$o(-n*(k.stare?5:1.6))));let a=k.boy?ie.it:ie.ravi;Object.assign(a,{x:k.x,z:k.z,yaw:k.yaw,y:k.y||0,lit:1,warm:0,rx:(k.stoop||0)*Math.cos(k.yaw),rz:-(k.stoop||0)*xf(k.yaw),gain:k.boy?k.bright||.24:k.gain||.5}),k.boy&&Object.assign(a,{dead:k.dead??0,shine:k.shine??Th.shine})}}function Qo(){Object.assign(k,{state:"gone",mark:null,ease:0,to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),k.ok&&lm(0)}var nc=(n,e,t=.55)=>new Promise(i=>{k.speed=t,k.to=[n,e],k.arrived=()=>{k.arrived=null,i()}});var Ba;function cm(){Ba?.canvas.remove(),Ba=null}function nb(){cm();let n=document.createElement("canvas");n.style.pointerEvents="none",n.setAttribute("aria-hidden","true");let e=n.getContext("2d");if(!e)return;let t=Ba={canvas:n,c:e,start:1/0,cut:1/0,hits:[]};fetch("assets/sunday.webp?v=4dc09ab243").then(i=>i.blob()).then(async i=>{if(Ba!==t)return;let a=new Image,r=URL.createObjectURL(i);try{if(a.src=r,await a.decode(),Ba!==t)return;t.img=a,document.querySelector("#white").before(n)}finally{URL.revokeObjectURL(r)}}).catch(()=>{})}function ib(){Ba&&(Ba.start=X.now)}function ab(){Ba&&(Ba.cut=X.now)}function rb(){Ba?.hits.push(X.now)}function sb(){if(!Ba?.img||X.now<Ba.start)return;let{canvas:n,c:e,img:t,start:i,cut:a,hits:r}=Ba,s=n.clientWidth,o=n.clientHeight;if(!s||!o)return;let l=Math.min(devicePixelRatio,1.75,1600/Math.max(s,o));n.width!==Math.round(s*l)&&(n.width=Math.round(s*l)),n.height!==Math.round(o*l)&&(n.height=Math.round(o*l));let c=X.now-i,h=X.now>=a,f=Math.max(s,o),u=(s-f)/2,p=h?Math.max(o-f,.52*o-.7*f):(o-f)*.46;e.setTransform(l,0,0,l,0,0),e.fillStyle="#000",e.fillRect(0,0,s,o),e.globalAlpha=Math.min(1,c*1.6);let d=t.width;if(e.drawImage(t,1,h?d+1:1,d-2,d-2,u,p,f,f),e.globalAlpha=1,e.save(),e.translate(u,p),e.scale(f/1e3,f/1e3),h){let g=X.now-(r[r.length-1]??a),b=1-((r.length?1.05-r.length*.1:.44)-g)/.32;r.length<5&&b>=0&&b<1&&(e.fillStyle="rgba(246,229,191,.85)",e.beginPath(),e.ellipse(550,152+551*b*b,2.1,3+13*b,0,0,Math.PI*2),e.fill());for(let C of r)for(let A=0;A<3;A++){let _=(X.now-C-A*.095)/.82;if(_<0||_>1)continue;let R=4+112*Math.sqrt(_);for(let w of[0,1])e.beginPath(),e.ellipse(550,703+w*2,R,.24*R,0,0,Math.PI*2),e.strokeStyle=w?"#ffe6b8":"#160c04",e.globalAlpha=(1-_)*.76,e.lineWidth=1.7,e.stroke()}}else for(let g=0;g<5;g++){let y=(c*.26+g*.2)%1;for(let b=0;b<9;b++){let C=y+b*.018;if(C>1)break;let A=412+39*g+18*Math.sin(C*6+c+g),_=465-210*C,R=e.createRadialGradient(A,_,0,A,_,18+C*36);R.addColorStop(0,"rgba(255,235,198,"+.034*Math.sin(C*Math.PI)+")"),R.addColorStop(1,"rgba(255,235,198,0)"),e.fillStyle=R,e.fillRect(A-55,_-55,110,110)}}e.restore();let x=e.createLinearGradient(0,o*.66,0,o);x.addColorStop(0,"transparent"),x.addColorStop(1,"rgba(0,0,0,.92)"),e.fillStyle=x,e.fillRect(0,0,s,o)}var lr=(n,e,t)=>new W(n,e,t),rC=n=>Math.max(0,Math.min(1,n)),Rh=n=>(n=rC(n),n*n*(3-2*n)),{hypot:WD}=Math,fe={bow:0,arm:0,aim:lr(1,0,0),bowTo:0,armTo:0,voice:null,hug:0,sad:0,side:"L"},nl=lr(.178,1.325,.005),ic=lr(.205,1.03,.015),um=lr(.185,.84,.235),ob=lr(0,1.425,.025),or=null,hm=[-1,-1,9];function hb(){let n=re.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,a=e.length/3,r=new Int32Array(a),s=new Map,o=[],l=x=>{for(;o[x]!==x;)x=o[x]=o[o[x]];return x};for(let x=0;x<a;x++){let g=[0,1,2].map(y=>Math.round(e[x*3+y]*1e4)).join();s.has(g)||(s.set(g,o.length),o.push(o.length)),r[x]=s.get(g)}let c=1.195;for(let x=0;x<i.length;x+=3){let g=[i[x],i[x+1],i[x+2]];g.some(y=>e[y*3+1]>c)||(o[l(r[g[0]])]=l(r[g[1]]),o[l(r[g[1]])]=l(r[g[2]]))}let h=new Set;for(let x=0;x<a;x++)(e[x*3]>.1&&e[x*3+2]>.24&&e[x*3+1]>.7&&e[x*3+1]<.95||e[x*3]>.206&&e[x*3+1]<1.1)&&h.add(l(r[x]));for(let x of[...h])for(let g=0;g<a;g++)if(l(r[g])===x&&e[g*3]<0){h.delete(x);break}let f=new Float32Array(a),u=new Float32Array(a),p=new Float32Array(a),d=0;for(let x=0;x<a;x++){let g=e[x*3],y=e[x*3+1],b=e[x*3+2];if(y<=c+.001){if(h.has(l(r[x]))){f[x]=1,d++;let C=(g-ic.x)*(um.x-nl.x)+(y-ic.y)*(um.y-nl.y)+(b-ic.z)*(um.z-nl.z);u[x]=Rh(C/.33/.16+.5)}}else y<1.42&&g>.08&&(f[x]=Rh((g-.112)/.055)*Rh((1.415-y)/.11));p[x]=Rh((y-1.395)/.075)*Rh((.135-Math.abs(g))/.03)}or={p:e.slice(),n:t.slice(),a:f,f:u,b:p,c:a,count:d,stride:n.attributes.normal.itemSize}}var Ah=new Wt,_f=new Wt,sC=new Wt,lb=new Wt,el=lr(),tl=lr(),Eh=lr(),cb=lr();function fm(n){or||hb();let e=fe.aim.x+fe.aim.y*3+fe.aim.z*7;if(!n&&Math.abs(fe.bow-hm[0])<.001&&Math.abs(fe.arm-hm[1])<.001&&(Math.abs(e-hm[2])<.001||fe.arm<.001))return;hm=[fe.bow,fe.arm,e];let t=re.fig_it.geometry,i=t.attributes.position,a=t.attributes.normal,r=i.array,s=a.array,{a:o,f:l,b:c,c:h,stride:f}=or,u=fe.aim.clone().normalize(),p=Rh(fe.arm);Ah.setFromUnitVectors(ic.clone().sub(nl).normalize(),u),Ah.slerpQuaternions(lb,Ah.clone(),p),_f.setFromUnitVectors(um.clone().sub(ic).normalize(),u),_f.slerpQuaternions(lb,_f.clone(),p),cb.copy(ic).sub(nl).applyQuaternion(Ah).add(nl),sC.setFromAxisAngle(lr(1,0,0),.78*fe.bow);for(let d=0;d<h;d++){let x=d*3,g=d*f;if(!o[d]&&!c[d])continue;if(el.set(or.p[x],or.p[x+1],or.p[x+2]),tl.set(or.n[g],or.n[g+1],or.n[g+2]),o[d]){let b=el.clone(),C=tl.clone();Eh.copy(b).sub(nl).applyQuaternion(Ah).add(nl);let A=C.clone().applyQuaternion(Ah);l[d]&&(Eh.lerp(b.clone().sub(ic).applyQuaternion(_f).add(cb),l[d]),A.lerp(C.clone().applyQuaternion(_f),l[d])),el.lerp(Eh,o[d]),tl.lerp(A,o[d])}c[d]&&(Eh.copy(el).sub(ob).applyAxisAngle(lr(1,0,0),.78*fe.bow*c[d]).add(ob),Eh.z+=.012*fe.bow*c[d],el.copy(Eh),tl.applyAxisAngle(lr(1,0,0),.78*fe.bow*c[d])),r[x]=el.x,r[x+1]=el.y,r[x+2]=el.z;let y=127/(tl.length()||1);s[g]=tl.x*y,s[g+1]=tl.y*y,s[g+2]=tl.z*y}i.needsUpdate=a.needsUpdate=!0}function ub(n){fe.bow+=(fe.bowTo-fe.bow)*(1-Math.exp(-n*1.6)),fe.arm+=Math.max(-n*.6,Math.min(n*.34,fe.armTo-fe.arm)),re.fig_it.visible&&fm()}function qr(){fe.bow=fe.bowTo=fe.arm=fe.armTo=fe.hug=fe.sad=0,fe.side="L",fe.voice=null,or&&fm(!0)}var fb=()=>(or||hb(),or.count);var db={h_light:"Eh, Tan. Got light or not?",y_phone:"Eh, this phone still works?",h_phone:"Can lah. It rings in our bunk, for whoever\u2019s on phone duty. Tonight that\u2019s you and me.",y_gun:"Your SAW damn heavy, you know.",h_stupid:"Who ask you to carry? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday you come to my house, okay? My mum\u2019s cooking. But you wash the plates.",h_door:"Eh, you know why our bunk has three doors?",y_dont:"Don\u2019t start.",h_last:"Nine years ago got one recruit, Rahim. Went missing on this same march. But when they counted, somebody shouted, he\u2019s here!",y_then:"Then what happened?",h_found:"So nobody went to look for him. Next morning they found him dead, in that drain we crossed. Until now, nobody knows who shouted.",h_face:"At night you can still hear him calling for help. But don\u2019t go out there alone. You won\u2019t come back. He will. With your face, and your voice.",y_third:"So what\u2019s the third door for?",h_third:"For him lah. If he follows us back, he needs a way out.",y_shut:"Can shut up or not?",y_people:"Eh! Somebody\u2019s behind you!",h_where:"Where? You need glasses lah.",y_plank:"The planks over the drain nearly broke just now. Take the road lah.",h_twenty:"The road is twenty minutes. Sergeant\u2019s counting us in five. One by one, should be okay lah.",y_first:"Then you go first, before it breaks.",h_first:"No, you go first.",y_you:"You lah.",h_draw:"Okay, okay, we draw lots. I break one match. Long one goes first.",h_lucky:"Wah, lucky you. Mine is the short one.",s_run:"Lightning! Everybody, fall in! Faster!",h_lee1:"Tan!",h_lee2:"TAN!",s_count:"Five. Six. Seven.",s_here:"Tan! Your buddy here or not?",y_cantsee:"I can\u2019t see him, Sergeant!",s_behind:"Then who\u2019s that behind you?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Ong.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Tan.",s_ravi:"Ravi.",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Tan, Ravi. Phone duty tonight. If it rings, you answer.",y_heard:"I heard you shouting just now. Sorry. I should have waited for you.",i_relax:"Relax lah.",y_scold:"You not angry?",i_thanks:"Why should I be angry? I\u2019m here, right?",i_looking:"What are you looking for?",i_keep:"Why do you keep looking at me?",y_tart:"Last pineapple tart. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Your shoulder still pain?",i_pain:"Yeah. Still pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in the drain, that\u2019s why.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I\u2019ll get it.",i_every:"Bunk 44. No, nobody\u2019s missing. Everybody\u2019s here.",y_whowas:"Who was that?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Go to sleep.",y_bunk:"Bunk 44.",p_lee:"Tan? Tan! It\u2019s Ravi! I\u2019m still at the hut! Get the medic, quick!",p_leg:"The planks broke. My leg was stuck. I just got out. So much blood, Tan.",i_who:"Who\u2019s that?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"It\u2019s Rahim lah. You go out there, the one who comes back won\u2019t be you.",p_who:"Who\u2019s that talking?",p_voice:"Tan. That\u2019s my voice.",p_notme:"Tan, that\u2019s not me! I\u2019m at the hut!",i_good:"See? He sounds exactly like me.",q_sun:"What are we doing on Sunday?",p_sun:"You\u2019re coming to my house! My mum\u2019s cooking!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried your SAW today?",p_gun:"You lah! Because of my shoulder!",i_gun:"You did. You carried it for me.",q_plank:"What happened at the drain?",p_plank:"The planks broke, I fell in. I shouted for you! Two times!",i_plank:"I fell in, and I climbed out. You didn\u2019t even wait for me.",q_sho:"Which shoulder did you hurt?",p_sho:"The right one!",i_sho:"The left one.",y_sho:"I thought it was the right one?",i_sho2:"Both lah. Today carry so many things.",q_tart:"If there\u2019s one pineapple tart left, who gets it?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You can have it.",y_tart2:"You always fight me for it.",i_tart3:"Today my stomach pain, that\u2019s all.",q_match:"Where\u2019s the match you kept?",i_match:"The short one? I dropped it in the drain.",p_match:"In my pocket.",p_long:"Mine also long, bro.",y_cannot:"Cannot be. I got the long one.",p_both:"Both long lah. I never broke any. I wanted you to go first.",y_both:"He says both matches were long.",y_named:"You\u2019re not Ravi.",i_counted:"Sergeant counted me tonight. Nobody counted him.",i_how:"How does he know that?",y_how:"Because he\u2019s Ravi. So who are you?",i_please:"Please don\u2019t tell Sergeant. I don\u2019t want to go outside again.",p_nomore:"Tan, stop asking. Please. I cannot tahan already.",p_listen:"Tan, listen to me.",i_listen:"Tan, listen to me.",p_down:"Don\u2019t hang up.",i_down:"Hang up.",p_still:"Tan? You still there?",p_say:"Tan! Say something!",i_sleep:"Good. Go to sleep.",p_weak:"Tan. I think I fainted.",p_weak2:"You don\u2019t believe me, never mind. Just don\u2019t hang up, can?",p_weak3:"Never mind already. Just don\u2019t hang up, can?",q_track:"At the track, did you see me look back?",p_track:"What track? I never reached the track!",i_track:"Yeah. I waved at you.",y_lie3:"He\u2019s here, Sergeant. That\u2019s Ravi.",p_let1:"Tan? It\u2019s Ravi. I\u2019m at the range hut. I\u2019m bleeding, bro.",p_let2:"Just now who answered? That wasn\u2019t me. Please don\u2019t hang up.",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Ravi\u2019s bleeding at the range hut!",t_who:"Ravi? But Ravi\u2019s right there.",t_that:"Eh! Who\u2019s that? Where\u2019s Ravi?",p_tell:"Tan. How come nobody came to look for me?",y_said:"Because of me. I told Sergeant you were with us. I heard you shout. I didn\u2019t go back.",y_coming:"Hold on, okay? They\u2019re coming.",p_lee3:"Tan.",p_story:"You told Sergeant I was back, right?",p_rahim:"You heard me?",p_never:"Never mind. Just come. Faster.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, get the Land Rover! Now!",s_who:"Who\u2019s at the range hut?",i_nobody:"Nobody, Sergeant. Tan had a nightmare.",s_first2:"Tan. At the track, you couldn\u2019t see him. Then you said he was here. Did you see his face or not?",s_first:"Tan, you\u2019re his buddy. At the track, did you see his face? Or you anyhow say?",s_phone:"Hold out the phone. Let me hear him.",s_isit:"Ravi? Is that you?",p_sgt:"Sergeant! I\u2019m at the range hut! Please come!",i_sgt:"I\u2019m here, Sergeant.",b_dont:"Don\u2019t listen to him, Sergeant!",s_both:"Both of them sound like Ravi.",y_said2:"I never saw his face, Sergeant. I anyhow say.",y_lie2:"Yes, Sergeant. I saw him.",s_again:"Tan. Last time I\u2019m asking. This is Ravi or not?",y_nothere:"This one\u2019s not Ravi. Ravi\u2019s at the range hut.",a_came:"You said Ravi was here. So I came.",a_out:"Please don\u2019t make me go outside again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to come back for you.",s_wait:"Rahim! Wait, wait!",s_stay:"Hafiz, stay on the phone and keep Ravi awake! Tan, follow me!",m_eat:"Tan, eat some more. So skinny.",y_wash:"Auntie, later I\u2019ll wash the plates.",m_wah:"Wah, since when so hardworking?",y_promise:"I promised Ravi.",m_quiet:"This boy, ah. So quiet since he came home yesterday.",m_nice:"Boy, nice or not?",i_cooking:"Of course. My mum\u2019s cooking.",s_opened:"They opened the range this morning. They found Ravi in the hut. He was still holding the phone.",s_died:"The doctor says he died early Saturday morning.",s_counted:"But I counted him on Friday night. I saw his face.",s_go:"Tan, you know where he is! Run! We\u2019re right behind you!",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi, answer me! They\u2019re coming!",z_late:"Ravi? Ravi, can you hear me?",s_back:"Rahim. I came back for you.",y_call:"Ravi!",r_slow:"You all damn slow.",y_sorry:"Sorry, bro. I heard you shouting. I should have gone back.",r_later:"I\u2019ll scold you later.",s_there:"Tan! Your buddy there or not?",y_sunday:"Sunday still on or not?",y_broke:"You said you broke one.",r_carry:"You carried my SAW the whole day. If I say you go first, you sure say no.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_together:"Come. This time, we go back together.",y_hosp:"He\u2019s in hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, my sergeant asked me, your buddy here or not? I said yes. I never checked.",s_bed:"Then I saw your bed was empty. I was scared. I didn\u2019t tell anybody.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"I\u2019m sorry, Rahim.",a_home:"Can I go home now?",s_can:"Can. Go home.",s_shout:"Rahim. I was the one who said you were here. I\u2019m sorry.",y_sorry2:"Sorry, bro. I should have gone back for you.",r_stupid:"Stupid.",r_wait:"I waited for you, you know."};var Le={hand:null,on:!1,x:.1,y:1.45,z:-.7,k:0},bi,pb=new W;function mb(n){if(bi||(bi=new Ve(qt(3.4,3.4),_n("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.046,.0,d)*1.7+exp(-d*d*60.)*.55+exp(-d*d*7.)*.08*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ss})),bi.frustumCulled=!1,bi.visible=!1,bi.layers.enable(1),We.add(bi)),Le.k+=((Le.on?1:0)-Le.k)*(1-Math.exp(-n*9)),bi.visible=Le.k>.01,!bi.visible)return;Le.hand?bi.position.copy(Le.hand):bi.position.set(Le.x,Le.y,Le.z),bi.quaternion.copy(ne.quaternion),bi.scale.setScalar(Math.min(1,bi.position.distanceTo(ne.position)/1.7)),Le.hand&&bi.position.addScaledVector(pb.copy(ne.position).sub(bi.position).normalize(),.08);let e=Le.hand&&Le.dir?Le.dir.dot(pb.copy(ne.position).sub(bi.position).normalize()):1;bi.material.uniforms.k.value=Le.k*(.22+.78*Math.max(0,e)**1.5)*(.93+.07*Math.sin(X.now*23))}var gb=()=>{Le.on=!1,Le.hand=null,Le.k=0,bi&&(bi.visible=!1)};var{sin:il,cos:vb,max:qy,min:pm,abs:oC,exp:lC,PI:ac,atan2:Sf,hypot:Gy,random:cC}=Math,hn=(n=0,e=0,t=0)=>new W(n,e,t),dm=n=>Sf(il(n),vb(n)),bf=(n,e,t)=>qy(e,pm(t,n)),xb=new is;xb.set(1);var ve={on:!1,x:0,z:0,y:0,yaw:0,aim:hn(),face:null,book:!1,torch:!0,voice:null,path:[],pace:1.35,lit:1,bow:0,hurt:0,t:0,go:0,phase:0,turn:0,nod:0,mouth:0,blinkAt:0,up:1,onStep:null};function fa(n,e,t={}){Wo(),Object.assign(ve,{on:!0,x:n,z:e,y:0,face:null,book:!1,torch:!0,path:[],pace:1.35,lit:1,bow:0,hurt:0,go:0,up:1,chase:!1,wet:!1,low:!1,carry:0},t),t.yaw==null&&(ve.yaw=Sf(ve.aim.x-n,ve.aim.z-e)),ve.turn=ve.nod=0}function fi(){ve.on=!1,ve.voice=null,ve.path=[],ht.sgt&&(ht.sgt.root.visible=!1);for(let n in Rs)Rs[n].root.visible=!1}var di=(...n)=>{ve.path=n.map(e=>hn(e[0],0,e[1]))};var Rs={};function hC(n){let e=n?"hut":"bunk";if(Rs[e])return Rs[e];let t=new Ht,i=new Ht,a=new Ht,r=[74,80,56],s=(o,l,c=0,h=0,f=0,u=0,p=0)=>(l.position.set(c,h,f),l.rotation.set(u,0,p),o.add(l),l);s(i,nn([[0,-.085,0],[0,.055,0]],.0165,r,10)),s(i,nn([[0,.038,0],[0,.062,0]],.0195,r,10)),s(i,nn([[0,0,0],[0,.04,0]],.0205,r,12),0,.046,-.004,ac/2),s(i,nn([[0,0,0],[0,.003,0]],.0185,[255,244,214],12),0,.046,.034,ac/2);for(let[o,l,c,h,f]of[[.15,.215,.004,[40,52,44],.008],[.15,.215,.004,[40,52,44],-.008],[.144,.207,.012,[214,206,186],0]]){let u=nn([[0,-l/2,0],[0,l/2,0]],Math.SQRT1_2,h,4),p=new Ht;u.rotation.y=ac/4,p.scale.set(o,1,c),p.position.z=f,p.add(u),a.add(p)}return t.add(i,a),t.traverse(o=>{o.frustumCulled=!1,o.layers.set(n?1:0),o.material&&(n?ai(o.material):o.material.uniforms.probe.value.set(.5,.3,.4))}),We.add(t),Rs[e]={root:t,torch:i,book:a}}S.sgt=ve;var az=hn(0,1,0),uC=hn(),yb=hn(),Ch=hn(),Wy=new Wt;function wb(n){let e=ve,t=ht.sgt;if(!t)return;if(!e.on){t.root.visible=!1;for(let D in Rs)Rs[D].root.visible=!1;Le.hand=null;return}e.t+=n;let i=ne.layers.test(xb),a=D=>n?1-lC(-n*D):1;(t.hut!==i||!t.set)&&(t.place(i),t.set=!0),e.chase&&Gy(Le.x-e.x,Le.z-e.z)>(e.go>.1?.06:.3)&&(e.path=[Ch.set(Le.x,0,Le.z).clone()]);let r=0,s=null,o=e.path[0];if(o&&n){let D=o.x-e.x,B=o.z-e.z,H=Gy(D,B),L=pm(H,e.pace*n*pm(1,.35+H*2.4));H<.03?e.path.shift():(e.x+=D/H*L,e.z+=B/H*L,r=L,s=Sf(D,B))}let l=n?pm(1,r/n/.8):0;e.go+=(l-e.go)*a(8);let c=Math.floor(e.phase/ac);e.phase+=r*5,e.onStep&&r&&Math.floor(e.phase/ac)!==c&&e.onStep(e.x,e.z);let h=e.face||e.aim,f=Sf(h.x-e.x,h.z-e.z),u=s!=null&&e.go>.3?s+bf(dm(f-s),-.5,.5):oC(dm(f-e.yaw))>.45||e.go>.2?f:e.yaw;e.yaw+=dm(u-e.yaw)*a(e.go>.2?7:3.4);let p=e.y+1.7,d=dm(f-e.yaw),x=Sf(p-h.y,Gy(h.x-e.x,h.z-e.z));e.turn+=(bf(d,-1,1)-e.turn)*a(5),e.nod+=(bf(x,-.4,.55)-e.nod)*a(5);let g=Hr(e.say||=ya(),e.voice,n);e.mouth=g.open,e.ache=(e.ache||0)+((e.hurt||0)-(e.ache||0))*a(1.6),e.up+=((e.torch?1:0)-e.up)*a(5),e.bend=(e.bend||0)+(e.bow-(e.bend||0))*a(2.2),t.root.visible=!0,t.root.position.set(e.x,e.y,e.z),t.root.rotation.set(0,e.yaw,0);let y=il(e.t*1.45),b=vb(e.yaw),C=il(e.yaw),A=uC.copy(e.aim).sub(yb.set(e.x,e.y+1.4,e.z)).normalize(),_=hn(A.x*b-A.z*C,A.y,A.x*C+A.z*b),R=null,w=null;t.pose(D=>{if(e.ease=(e.ease||0)+((!o&&!e.carry&&!e.wet?1:0)-(e.ease||0))*a(1.8),rr({bow:e.bend,turn:e.turn,nod:e.nod*.9+.008*y+.085*g.beat,tilt:.03*il(e.t*.9)*g.live+.05*e.ache,lean:.005*y,sway:.28*il(e.t*.47),go:e.go,phase:e.phase,br:y,w:.75*_h(e.t,.4),feet:.45,slouch:-.1,armL:e.book?null:"behind",holdL:e.ease*(1-g.hand),armR:"behind",holdR:e.ease*(1-e.up)})(D),e.up>.01){let H=e.up*e.up*(3-2*e.up),L=D.P[D.I.handR].clone(),V=hn(-.215,1.255+.006*y,.3).addScaledVector(hn(_.x,0,_.z),.05);V.y+=.02*il(e.phase*2)*e.go,e.lowK=(e.lowK||0)+((e.low?1:0)-(e.lowK||0))*a(4),V.lerp(Ch.set(-.26,1.06,.16),e.lowK);let Z=L.lerp(V,H);D.arm("R",Z,hn(-.55,-1,-.25));let j=hn(_.x*.25+.3,.05,.85).normalize(),J=hn(1,-.05,-.35).normalize();D.palm("R",hn(-.06,-1,.1).lerp(j,H),hn(.9,0,-.25).lerp(J,H)),D.fingers("R",.28+.95*H,.42+.75*H,.2+.8*H,.22+.25*H),R=D.P[D.I.handR].clone().addScaledVector(j,.085).addScaledVector(J,.035)}if(e.carry)for(let[H,L]of[["L",1],["R",-1]])D.arm(H,hn(L*.285,.8+.012*il(e.phase*2)*e.go,e.carry*.12),hn(L*.8,-.3,-.6)),D.palm(H,hn(-L*.1,-.5,e.carry),hn(-L,-.1,0)),D.fingers(H,1.2,1.3,1.1,.7);let B=e.book||e.carry?0:g.hand*g.hand*(3-2*g.hand)*(1-.55*e.ache);if(B>.01){let H=D.P[D.I.handL].clone(),L=hn(.215,1.185-.075*g.beat-.16*e.ache,.335+.045*g.beat);L.lerp(H,1-B),D.arm("L",L,hn(.75,-1,-.25)),D.palm("L",hn(.06,-1,.1).lerp(hn(-.2,.16-.5*g.beat,1),B).normalize(),hn(-.9,0,-.25).lerp(hn(-.92,.3+.5*e.ache,-.1),B).normalize()),D.fingers("L",.44-.3*B,.62-.46*B,.3-.2*B,.36-.1*B)}if(e.book){let H=hn(.225,1.12+.004*y,.235);D.arm("L",H,hn(.6,-1,-.4)),D.palm("L",hn(-.55,.12,.8),hn(-.55,.8,-.15)),D.fingers("L",.35,.35,.3,.5),w=D.P[D.I.handL].clone().add(hn(-.05,.055,.075))}}),t.root.updateMatrixWorld();let T=hC(i);for(let D in Rs)Rs[D].root.visible=Rs[D]===T;T.torch.visible=!!R&&e.up>.5,T.book.visible=!!w,R?(R.applyMatrix4(t.root.matrixWorld),T.torch.position.copy(R),Wy.setFromUnitVectors(yb.set(0,0,1),Ch.copy(_).transformDirection(t.root.matrixWorld)),T.torch.quaternion.copy(Wy),Ch.set(0,.046,.036).multiplyScalar(1).applyQuaternion(Wy).add(R),(Le.hand||=hn()).copy(Ch),(Le.dir||=hn()).copy(_).transformDirection(t.root.matrixWorld),S.beam?.his&&S.beam.at.copy(Ch)):Le.hand=null,w&&(T.book.position.copy(w.applyMatrix4(t.root.matrixWorld)),T.book.rotation.set(-.95,e.yaw+ac-.15,.12,"YXZ")),e.t>e.blinkAt+.17&&(e.blinkAt=e.t+1.8+cC()*3.6);let N=e.t>e.blinkAt&&e.t<e.blinkAt+.17?il((e.t-e.blinkAt)/.17*ac):0;t.look.set(qy(N,.16+.4*qy(0,e.bend)),e.mouth*.95,-.55+1.35*e.ache+.45*g.beat),t.aim.set(bf(d-e.turn,-.45,.45),-bf(x-e.nod,-.3,.3)),t.each(D=>{D.grin.value=.4*g.wide-.12-.5*e.ache,D.gain.value=(i?1.25:1.5)*.3*e.lit,D.probe.value.set(1.15,.1,.42),D.soaked.value=i||e.wet?.38:.25})}var cr=[1.95,.75,2.55],ji=[1.72,.88,.24],mm=0,Xr=()=>X.now>=mm,_b=()=>{mm=0};async function Bn(n,e,t,i=.3){for(;!Xr();)await Oe(Xr);let a=z(n,t),r=a.len||1.5;return mm=X.now+r+i,Je(db[n],e,r+.7),a}var jt=async(n,e=.3)=>{let t=await Bn(n,"You",{via:"head",g:1,wet:.35},e);await E(t.len+e)},gt=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let a=await Bn(n,"Sergeant",{at:ve.on?[ve.x,ve.y+1.62,ve.z]:e,g:2.3,wet:.8,...i},t);ve.voice=a,await E(a.len+t),ve.voice===a&&(ve.voice=null)};async function Mf(n,e=.5,t={}){if(!S.held)return!1;let i=await Bn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!S.held)return i.stop(),!1;let a=await Oe(()=>!S.held,i.len+e);return a&&(i.stop(),mm=X.now),!a}async function bb(n,e,t){for(await E(Math.random()*3);;)if(t()){let i=z("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});m.breaths.push(i),await E(i.len+.3+Math.random()*1.4)}else await E(.4)}var Sb=()=>{for(let n of m.breaths)n.stop(.25);m.breaths=[]},Qt=async(n,e)=>{await E(n),e()};var Tf=new W;function hr(n,e,t,i,a,r){let s=2*Math.PI*a/4,o=Math.max(r-2*a,0),l=Math.PI/4;Tf.copy(e),Tf[i]=0,Tf.normalize();let c=.5*s/(s+o),h=1-Tf.angleTo(n)/l;return Math.sign(Tf[t])===1?h*c:o/(s+o)+c+c*(1-h)}var gm=class n extends So{constructor(e=1,t=1,i=1,a=2,r=.1){let s=a*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:a,radius:r},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,h=new W(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,x=new W,g=.5/s;for(let y=0,b=0;y<f.length;y+=3,b+=2)switch(l.fromArray(f,y),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[y+0]=h.x*Math.sign(l.x)+c.x*r,f[y+1]=h.y*Math.sign(l.y)+c.y*r,f[y+2]=h.z*Math.sign(l.z)+c.z*r,u[y+0]=c.x,u[y+1]=c.y,u[y+2]=c.z,Math.floor(y/d)){case 0:x.set(1,0,0),p[b+0]=hr(x,c,"z","y",r,i),p[b+1]=1-hr(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[b+0]=1-hr(x,c,"z","y",r,i),p[b+1]=1-hr(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[b+0]=1-hr(x,c,"x","z",r,e),p[b+1]=hr(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[b+0]=1-hr(x,c,"x","z",r,e),p[b+1]=1-hr(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[b+0]=1-hr(x,c,"x","y",r,e),p[b+1]=1-hr(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[b+0]=hr(x,c,"x","y",r,e),p[b+1]=1-hr(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Tb(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),r={},s={},o=n[0].morphTargetsRelative,l=new jn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!a.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.morphAttributes[d]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Mb(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in s){let f=s[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let x=0;x<s[h].length;++x)p.push(s[h][x][u]);let d=Mb(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Mb(n){let e,t,i,a=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?da:h.gpuType;if(a===-1&&(a=f),a!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let s=new e(r),o=new Gt(s,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let x=h.getComponent(u,d);o.setComponent(u+f,d,x)}}else s.set(h.array,l);l+=h.count*t}return a!==void 0&&(o.gpuType=a),o}var fC=new Float64Array(1),xz=new Int32Array(fC.buffer);var{sin:Cs,cos:Xy,max:dC,min:vm,abs:Az,PI:rc,SQRT1_2:pC,hypot:Ab,atan2:ym}=Math,ur=(n=0,e=0,t=0)=>new W(n,e,t),Eb=ur(),sn={mode:"",x:0,z:0,yaw:0,work:ur(0,.34,.5),lit:1,go:0,phase:0,t:0,talk:0,voice:null,was:null},mC=new Ct,al=null,Af=null,Yy=()=>ht.men[2];function gC(){let n=new Ht,e=nn([[0,-.04,0],[0,.04,0]],.0665,[226,222,210],18);n.add(e);for(let[t,i]of[[.046,0],[.046,1]]){let a=nn([[0,-t/2,0],[0,t/2,0]],.0085,[176,30,26],4);a.rotation.z=i?rc/2:0,a.position.set(0,0,.0655),n.add(a)}return n.traverse(t=>{t.layers.set(1),t.frustumCulled=!1,t.material&&(ai(t.material),t.material.uniforms.gain.value=1.1)}),We.add(n),n}function yC(){let n=new Ht,e=r=>{let s=nn([[0,-1.16,0],[0,1.16,0]],.0185,[150,118,76],10);s.rotation.x=rc/2,s.position.x=r,n.add(s)};e(-.285),e(.285);let t=new Ht,i=new Ht,a=nn([[0,-.93,0],[0,.93,0]],pC,[104,110,78],4);a.rotation.y=rc/4,t.scale.set(.56,1,.018),t.add(a),i.rotation.x=rc/2,i.add(t),n.add(i);for(let r of[-.72,.72])for(let s of[-.285,.285]){let o=nn([[0,-.1,0],[0,0,0]],.01,[60,62,64],8);o.position.set(s,0,r),n.add(o)}return n.traverse(r=>{r.layers.set(1),r.frustumCulled=!1,r.material&&ai(r.material)}),We.add(n),n}function vC(n){let e=new Ht,t=a=>{for(let r=0;r<14;r++){let s=r/14*2*rc,o=nn([[0,-.0056,0],[0,.0056,0]],.0013,[22,20,18],5);o.position.set(a+.0235*Xy(s),.0195*Cs(s),0),o.rotation.z=s,e.add(o)}};t(-.032),t(.032);let i=(a,r,s,o=0,l=0)=>{let c=new Ht,h=nn([[0,-r/2,0],[0,r/2,0]],.0013,[22,20,18],5);h.rotation.z=rc/2,c.add(h),c.position.set(a,.004,l),c.rotation.y=o,e.add(c)};i(0,.018,0);for(let a of[-1,1])i(a*.062,.11,0,rc/2,-.052);return e.traverse(a=>{a.layers.set(n?1:0),a.frustumCulled=!1,a.material&&(n?ai(a.material):a.material.uniforms.probe.value.set(.3,.2,.3))}),We.add(e),e}var Ef=new Map;function Rb(n,e){let t=n.root.uuid+e;Ef.has(t)||Ef.set(t,vC(e));let i=Ef.get(t),a=n.b,r=a.W[a.I.head],s=ur().copy(a.P[a.I.eyeL]).add(a.P[a.I.eyeR]).multiplyScalar(.5).add(Eb.set(0,-.002,.034).applyQuaternion(r));i.visible=!0,n.root.updateMatrixWorld(),i.position.copy(s).applyMatrix4(n.root.matrixWorld),i.quaternion.copy(n.root.quaternion).multiply(r),i.scale.setScalar(n.size)}var Is=[];function Zy(n){Ih(),Is=n.map(e=>({go:0,phase:0,t:e.i*2.1,yaw:0,pace:1.1,lit:1,bow:.1,...e,p:ht.men[e.i]})).filter(e=>e.p)}function Ih(){for(let n of Is)n.p.root.visible=!1;for(let n of Ef.values())n.visible=!1;Is=[]}function xC(n){for(let e of Is){let t=e.p;t.hut&&t.place(!1),e.t+=n;let i=h=>n?1-Math.exp(-n*h):1,a=0,r=null;if(e.to&&n){let h=e.to[0]-e.x,f=e.to[1]-e.z,u=Ab(h,f),p=vm(u,e.pace*n);u<.04?e.to=null:(e.x+=h/u*p,e.z+=f/u*p,a=p,r=e.back?null:ym(h,f))}e.go+=((a&&n?vm(1,a/n/.8):0)-e.go)*i(8),e.phase+=a*5.4;let s=e.face?ym(e.face.x-e.x,e.face.z-e.z):e.yaw,o=r??s;e.yaw+=ym(Cs(o-e.yaw),Xy(o-e.yaw))*i(r==null?4:7);let l=Hr(e.say||=ya(),e.voice,n);t.root.visible=!0,t.root.position.set(e.x,0,e.z),t.root.rotation.set(0,e.yaw,0);let c=ym(Cs(s-e.yaw),Xy(s-e.yaw));t.pose(h=>{if(rr({bow:e.bow,turn:dC(-1,vm(1,c)),nod:.05+.09*l.beat,tilt:.05*Cs(e.i*2.3),lean:.01*Cs(e.t*1.4),sway:.4*Cs(e.t*.6),go:e.go,phase:e.phase,br:Cs(e.t*1.4),w:_h(e.t,e.i*1.7),feet:[-.7,.6,.9,-.4,.5][e.i],slouch:[.45,.2,.3,.5,.15][e.i],...e.hug&&{armL:"hug",armR:"hug",holdL:1-e.go,holdR:1-e.go}})(h),e.hands)for(let[f,u]of[["L",1],["R",-1]])h.arm(f,ur(u*.13,1.24,.26),ur(u,-.8,-.1)),h.palm(f,ur(-u*.2,.8,.3),ur(0,.1,1)),h.fingers(f,.2,.3,.1,.3)}),t.look.set(e.wide?0:.22,e.wide?.7:l.open*.9,e.wide?.6:.5*l.beat),t.aim.set(0,0),t.each(h=>{h.grin.value=.4*l.wide,h.gain.value=.4*e.lit,h.probe.value.set(1,.1,.4),h.soaked.value=e.wet||0,h.dead.value=0,h.shine.value=0}),e.specs&&Rb(t,!1)}}function Ph(n){!n&&!Af||(Af||=yC(),Af.visible=!!n,n&&(Af.position.set(n.x,n.y,n.z),Af.rotation.set(n.pitch||0,n.yaw,0,"YXZ")))}function Rf(){sn.mode="";for(let n of Ef.values())n.visible=!1;sn.voice=null,Yy()&&(Yy().root.visible=!1),al&&(al.visible=!1),Ph(null)}function Cb(n){Is.length&&xC(n);let e=sn,t=Yy();if(!t)return;if(!e.mode){al?.visible&&Rf();return}e.t+=n,t.hut||t.place(!0);let i=p=>n?1-Math.exp(-n*p):1,a=e.was&&n?Ab(e.x-e.was[0],e.z-e.was[1]):0;e.was=[e.x,e.z],e.go+=((a&&n?vm(1,a/n/.7):0)-e.go)*i(7),e.phase+=a*5.4;let r=Hr(e.say||=ya(),e.voice,n);t.root.visible=!0,t.root.position.set(e.x,0,e.z),t.root.rotation.set(0,e.yaw,0),t.pose(p=>{if(e.mode==="kneel")return P_({t:e.t,work:e.work,nod:-.12+(e.up||0)+.05*r.beat,turn:e.turn||0})(p);if(rr({bow:.1,lean:.05*e.go,sway:.3*Cs(e.t*.6),go:e.go,phase:e.phase,br:Cs(e.t*1.6),w:_h(e.t,2),feet:.5,slouch:.2})(p),e.mode==="carry")for(let[d,x]of[["L",1],["R",-1]])p.arm(d,ur(x*.285,.8+.012*Cs(e.phase*2)*e.go,-.12),ur(x*.8,-.3,-.6)),p.palm(d,ur(-x*.1,-.6,-.5),ur(-x,-.1,0)),p.fingers(d,1.2,1.3,1.1,.7)}),t.root.updateMatrixWorld(),t.look.set(.16,r.open*.9,.5*r.beat),t.aim.set(0,0),t.each(p=>{p.grin.value=.4*r.wide,p.gain.value=.42*e.lit,p.probe.value.set(.9,.12,.36),p.soaked.value=.9}),Rb(t,!0),al||=gC(),al.visible=!0;let s=t.b.P[t.b.I.armL].clone(),o=t.b.P[t.b.I.foreL].clone(),l=o.sub(s);al.position.copy(s).addScaledVector(l,.46).applyMatrix4(t.root.matrixWorld),l.normalize().transformDirection(t.root.matrixWorld);let c=Eb.set(1,.15,.35).transformDirection(t.root.matrixWorld),h=l,f=c.addScaledVector(h,-c.dot(h)).normalize(),u=ur().crossVectors(h,f);al.matrixAutoUpdate=!0,al.quaternion.setFromRotationMatrix(mC.makeBasis(u,h,f))}var{random:Lf,hypot:oc,atan2:pr,sin:an,cos:ri,max:cc,min:Vn,abs:Lh,PI:dr}=Math,F={walk:!1,hold:!1,held:!1,step:0,on:!1},Ky=[-.35,-3.3],$t=G(.43,.4,.97),Ub=G(.47,.24,.98),Jy=["road0","road1","road2","road3","road4","road5"];Object.assign(ft,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.43,.54,1],look:[.5,.4,.4],hut:1},asks:{p:[.56,.92,.3],at:[.74,1.34,-1.7],look:[.6,.4,.4],hut:1},palm:{p:[.55,.8,.4],at:[.548,.572,.64],look:[.3,.3,.3],hut:1,fov:44},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},drain:{p:[3.36,.92,-2.5],at:[4.2,-.72,-1.86],look:[.8,.35,.5],hut:1,mid:[-.6,1.5,-4.6]},inside:{p:[.62,1.5,-.3],at:[.45,.78,1.35],look:[9,1,1],hut:1,mid:[-.2,1.5,-2.6]},sure:{p:[0,1,0],at:[0,1,1],look:[9,1,1],hut:1},lost:{p:[-1.05,1.5,-4.25],at:[.9,1.2,-3.2],look:[9,1,1],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},ridePalm:{p:[60,1.18,0],at:[60.005,1.056,-.3],look:[.17,.15,.16],hut:1,fov:45},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var Ib=[.42,1.25],Pb=[-1.4,-2.38],nv=n=>{let e=n.x-Ib[0],t=n.z-Ib[1];return n.x=Pb[0]-t,n.z=Pb[1]+e,n};nv.turn=-dr/2;var vn=(n,e,t)=>{let i=G(n,e,t);return m.late?i:nv(i)},$y={},wC={kneel:{p:[.5,1.02,-.28],at:[.62,.46,.92]},face:{p:[.4,.95,-.12],at:[.56,.55,1]}};for(let n of["within","kneel","face","asks","palm"])$y[n]={...ft[n]};function Fb(){let n=e=>e&&vn(...e).toArray();for(let e in $y){let t={...$y[e],...m.late?{}:wC[e]};Object.assign(ft[e],{p:n(t.p),at:n(t.at),mid:n(t.mid)})}M.moved=m.late?null:nv,$t.copy(vn(.43,.4,.97)),Ub.copy(vn(.47,.24,.98))}var _C=()=>M.on&&z("mud"+(F.foot=((F.foot||0)+1)%3),{at:[v.p.x,.05,v.p.z],g:.9}),co=async(n,e=.35)=>{let t=await Bn(n,"You",{via:"head",g:1},e);await E(t.len+e)},ho=(n,e=!0)=>{S.flash=n,E(.1).then(()=>{S.flash=n*.7}),E(.22).then(()=>{S.flash=cc(S.flash,n*.9)}),e&&z("thunder"+(Lf()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-Vn(1,n)*.5,ref:6})},zh=(n,e,t=.9)=>{let i=v.yaw+v.ox;return ri(i-pr(-(n-v.p.x),-(e-v.p.z)))>t},rl=null;function zf(n){let e=re.staticE.geometry,t=e.attributes.position,i=e.attributes.prop;if(!rl){rl={p:t.array.slice(),i:[]};for(let a=0;a<t.count;a++){let r=t.getX(a),s=t.getY(a),o=t.getZ(a);r>3.2&&r<5.1&&s>.012&&s<.085&&i.getZ(a)>.55&&i.getZ(a)<.65&&o>-2.56&&o<-1.94&&rl.i.push(a)}}for(let a of rl.i){let r=rl.p[a*3],s=rl.p[a*3+1],o=rl.p[a*3+2];if(!n)t.setXYZ(a,r,s,o);else if(o>-2.255)t.setXYZ(a,4.9,-.6,-2.2);else{let c=r-4.98,h=s-.05;t.setXYZ(a,4.98+c*ri(.62)-h*an(.62),.05+c*an(.62)+h*ri(.62),o+.1*c)}}t.needsUpdate=!0}var mr=n=>{S.torch=S.torchOn=n,M.own=n,M.beamTo=n?1.75:0;for(let e of[re.torch,...re.torch.children])n?e.layers.enable(1):e.layers.disable(1);S.leftHand?.layers[n?"enable":"disable"](1)},Ps=n=>{Object.assign(S.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(S.L,S.T)},kh=null;function hc(n){if(!kh){if(!n)return;kh=new Ht;let e=re.staticD.geometry,t=e.attributes.position,i=e.index.array,a=new Map,r=new Map,s=[],o=f=>{for(;a.get(f)!==f;)f=a.get(f);return f},l=f=>{let u=[t.getX(f),t.getY(f),t.getZ(f)].map(p=>p.toFixed(3)).join();return r.has(u)||r.set(u,f),r.get(u)},c=f=>t.getX(f)<-1.6&&t.getX(f)>-2.2&&t.getZ(f)<-1.5&&t.getZ(f)>-3.3&&t.getY(f)<.5;for(let f=0;f<i.length;f+=3){if(!c(i[f])||!c(i[f+1])||!c(i[f+2]))continue;let u=[l(i[f]),l(i[f+1]),l(i[f+2])];u.forEach(p=>a.has(p)||a.set(p,p)),a.set(o(u[1]),o(u[0])),a.set(o(u[2]),o(u[0])),s.push(f)}let h=new Map;for(let f of a.keys()){let u=o(f),p=h.get(u)||[0,0,0,0];p[0]+=t.getX(f),p[1]+=t.getY(f),p[2]+=t.getZ(f),p[3]++,h.set(u,p)}for(let[f,u,p,d,x,g]of[[.08,-2.13,-.27,0,.02,1.63],[.08,-2.56,.25,0,-.03,1.45],[.22,-2.33,-.01,0,0,1.8],[.08,-2.99,.05,0,.33,1.52]]){let y=[...h].filter(([,H])=>H[3]>200).sort((H,L)=>oc(H[1][1]/H[1][3]-f,H[1][2]/H[1][3]-u)-oc(L[1][1]/L[1][3]-f,L[1][2]/L[1][3]-u))[0];if(!y)continue;let b=y[1].slice(0,3).map(H=>H/y[1][3]),C=new Set([y[0]]);for(let[H,L]of h)L[3]<200&&Lh(L[1]/L[3]-b[1])<.05&&Lh(L[2]/L[3]-(b[2]-.24))<.05&&C.add(H);let A=new Map,_=[];for(let H of s)if(C.has(o(l(i[H]))))for(let L=0;L<3;L++){let V=i[H+L];A.has(V)||A.set(V,A.size),_.push(A.get(V))}let R=new jn;for(let[H,L]of Object.entries(e.attributes)){let V=new L.array.constructor(A.size*L.itemSize);for(let[Z,j]of A)for(let J=0;J<L.itemSize;J++)V[j*L.itemSize+J]=L.array[Z*L.itemSize+J];R.setAttribute(H,new Gt(V,L.itemSize,L.normalized))}let w=R.attributes.position,T=R.attributes.normal,N=ri(g),D=an(g);for(let H=0;H<w.count;H++){let L=w.getX(H)-b[0],V=w.getZ(H)-b[2];w.setXYZ(H,L*N+V*D+p,w.getY(H)+d,V*N-L*D+x);let Z=T.array,j=T.itemSize,J=Z[H*j],le=Z[H*j+2];Z[H*j]=J*N+le*D,Z[H*j+2]=le*N-J*D}R.setIndex(_);let B=new Ve(R,re.staticD.material);B.frustumCulled=!1,B.layers.set(1),kh.add(B)}We.add(kh)}kh.visible=!!n,n&&kh.position.set($t.x,0,$t.z)}var Cf=null;function Ob(n){let e=re.staticD.geometry,t=e.attributes.position;if(!Cf){if(!n)return;let a=e.index.array,r=new Set,s=o=>t.getX(o)>-.42&&t.getX(o)<.38&&t.getZ(o)>-.5&&t.getZ(o)<.27&&t.getY(o)>-.01&&t.getY(o)<.47;for(let o=0;o<a.length;o+=3){let l=[a[o],a[o+1],a[o+2]];l.every(s)&&l.some(c=>t.getY(c)>.02)&&l.forEach(c=>r.add(c))}Cf={on:!1,mine:[...r]}}if(Cf.on===!!n)return;Cf.on=!!n;let i=n?1:-1;for(let a of Cf.mine)t.setXYZ(a,t.getX(a)-1.02*i,t.getY(a),t.getZ(a)-.3*i);t.needsUpdate=!0}function Va(n,e,t,i={}){Object.assign(ie.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,dead:.8,shine:.7,...i}),re.fig_it.layers.enable(1)}async function bC(n,e){let t=ie.it.dead,i=ie.it.shine;for(let a=0;a<e&&ie.it.on;a+=.05){let r=lt(Vn(1,a/e));ie.it.dead=t+(n-t)*r,ie.it.shine=i*(1-.8*r),await E(.05)}}var ol=()=>pr(v.p.x-ie.it.x,v.p.z-ie.it.z);async function jy(n,e){let t=ie.it.yaw,i=Math.atan2(an(n-t),ri(n-t));for(let a=0;a<e;a+=.03)ie.it.yaw=t+i*lt(a/e),await E(.03);ie.it.yaw=t+i}function Bb(n){let e=n.clone().sub(G(ie.it.x,1.3,ie.it.z)).normalize(),t=ri(ie.it.yaw),i=an(ie.it.yaw);fe.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var sl=()=>[.06,0,-.1].map(n=>oe.at.clone().addScaledVector(oe.arm,-n)),lo=()=>{let n=ht.ravi;if(!n?.root.visible)return Ub;let e=t=>n.b.P[n.b.I[t]].clone().applyMatrix4(n.root.matrixWorld);return e("handL").lerp(e("finaL"),.8)},If=(n,e,t,i=80)=>Y.assist||Ku(e,t,n)<cc(i,Vn(140,Zu(n[0],.1)))?.001:null;Ho([{id:"onward",when:()=>M.on&&(F.walk||F.going),hit:n=>{let e=n.direction,t=ie.it.x-v.p.x,i=ie.it.z-v.p.z;return(e.x*t+e.z*i)/(oc(e.x,e.z)*oc(t,i)||1)>.3?.5:null},tap:()=>{F.walk?F.tapped=!0:F.early=!0}},{id:"toRavi",when:()=>M.on&&F.see,hit:()=>.5,tap:()=>{F.tapped=!0}},{id:"takeHand",exact:!0,when:()=>M.on&&F.take,hit:(n,e,t)=>If([lo()],e,t)??Db(),tap:()=>{F.tapped=!0}},{id:"listen",when:()=>M.on&&F.listen,hit:()=>.5,tap:(...n)=>{F.tapped=!0}},{id:"feel",when:()=>M.on&&F.feel,hit:()=>.5,tap:()=>{F.tapped=!0}},{id:"tear",when:()=>M.on&&!!F.tear,hit:()=>0,grab:n=>{let e=F.tear,t=!1,i=a=>{t&&a===1||F.tear!==e||X.now-e.start<.4||(a===1&&(t=!0),e.hits+=a,e.slip=Vn(1.4,e.slip+.9*a),z("cloth",{via:"head",g:.8+.3*a,rate:1.2}),ge(a===1?30:12),Y.sway&&(v.jolt=.3*a))};return{move(a,r){oc(a-n.x0,r-n.y0)>60&&i(1)},up(a){!t&&!a.moved&&i(Y.assist?.5:.34)}}}},{id:"calm",when:()=>M.on&&X.now<F.calm,hit:(n,e,t)=>F.keep&&If([lo()],e,t,130)?null:0,grab:()=>({move(){},up(){}})},{id:"keepHand",exact:!0,when:()=>M.on&&F.keep,hit:(n,e,t)=>If([lo()],e,t,130),grab:()=>(F.held=Y.assist?!F.held:!0,{move(){},up(){Y.assist||(F.held=!1)}})},{id:"holdHand",exact:!0,when:()=>M.on&&F.hold,hit:(n,e,t)=>If(sl(),e,t),grab:()=>(F.held=Y.assist?!F.held:!0,{move(){},up(){Y.assist||(F.held=!1)}})},{id:"openHand",exact:!0,when:()=>M.on&&F.open,hit:(n,e,t)=>If(sl(),e,t)??Db(),tap:()=>{F.tapped=!0}},{id:"offHand",when:()=>M.on&&(F.take||F.open||(F.hold||F.keep)&&!F.held),hit:()=>.9,tap:()=>{ge(6),J1()}}]);async function SC(){let n=0;for(;F.on&&!F.found;){let e=m.late?"z_late":n%3===1?"z_stay":"z_talk";if(!F.quiet){let t=oc(v.p.x-.45,v.p.z-1),i=t<7.5;z(e,{at:[.45,.3,.95],g:n<2?2.2:1.3,ref:1.1,roll:.75,lp:2600,wet:.2}),i&&n<2&&Je(m.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi, answer me! They\u2019re coming!":"Ravi. Ravi, talk to me.",t<6.5?"Hafiz, from the telephone":"Hafiz, from the telephone in the hut",2.6,1),i&&n++}await E((n<2?6.5:10)+Lf()*3)}}async function MC(){for(;F.on&&!F.beside&&!F.alone;){ve.aim.set(v.p.x+2.5,.7,v.p.z+.6);let n=G(v.p.x+1,0,v.p.z-.3).sub(G(-.5,0,-3)).normalize(),e=v.p.clone().add(G(-3.1,0,-.55));Le.x+=(e.x-Le.x)*.03,Le.z+=(e.z-Le.z)*.03,Le.y=1.42+.05*an(X.now*5),!F.looked&&F.step>0&&zh(Le.x,Le.z,.82)&&(F.looked=!0,se("This time I looked behind me. Sergeant was really there.",3)),await E(.03)}}async function Vb(n=0){for(let t in F)delete F[t];Object.assign(F,{step:0,on:!0}),m.phase="rescue",m.busy=!0,Te.shut.value<.9&&await je(1,.6),ke(.35,.4),xe("fan",0,.2);let e=null;if(Mh().then(t=>{e=t?"yes":"no"}),n==="jeep"?await Ai("","The Land Rover",1.2):(Fb(),GC(2),await Ai(m.late?"0035":"0005",m.late?"The Land Rover got us to the range. A tree was lying across the road, so we ran the rest. Hafiz was still calling Ravi\u2019s name.":"The Land Rover got us to the range. A tree was lying across the road, so we ran the rest. Hafiz was still talking to Ravi on the phone.",4.6)),await Oe(()=>e,14),e!=="yes"){F.on=!1,await se(m.late?"We found Ravi under the phone. We were too late.":"We found Ravi under the phone. He was still breathing.",4);return}if(M.cold=!!m.late,Ob(m.late),ei(it.mesh.material),vf(),Ko(!0),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),On("slump"),Ps(),zf(!0),qr(),S.stay=!0,n==="jeep"){F.step=n,xe("rain",1.7,.8),xe("night",.7,1),await _m(),F.on&&(F.on=!1,Qy());return}Xt(Jy[n]||Jy[0]),F.step=n,Va(...Ky,.25),fe.bow=fe.bowTo=1,n||(ie.it.on=!1),!m.late&&typeof n!="string"&&(On(""),hc(!0)),mr(!0),v.onStep=_C,xe("zinc",.12,.6),xe("water",1.2,.8),xe("rain",1.7,.8),xe("rainOut",1.2,.8),xe("night",.7,1),Object.assign(Le,{on:!0,x:v.p.x-3,y:1.45,z:v.p.z-.6}),z("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await je(0,1.4),(n===0||!n)&&fa(Le.x,Le.z,{aim:G(v.p.x+2,.9,v.p.z),wet:!0,chase:!0,pace:2.2,lit:1.15,onStep:(t,i)=>z("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[t,.05,i],g:.7})}),n||await gt("s_go",[Le.x,1.55,Le.z],.2,{g:2.4,ref:2.4}),SC(),MC(),n==="under"?(Xt("road5"),F.beside=!0,await Lb()):n==="match"?(S.point=vn(.43,.5,1.05),Xt("face"),Nh(!0),On("sit"),M.brow=-.4,M.tilt=-.1,M.arm=-.5,F.beside=F.found=!0,Le.on=!1,M.medicOn=.32,M.beamTo=.55,await Xb(),await tv(),await _m(!0)):n==="face"?(S.point=vn(.43,.5,1.05),Xt("kneel"),F.beside=F.found=!0,Le.on=!1,M.beamTo=.6):n==="outside"?(F.beside=F.found=!0,On("")):n==="dark"?await kb():(await TC(),m.late?(F.on&&await EC(),F.on&&await UC(),F.on&&await Lb()):F.on&&await kb()),n==="outside"?(await tv(),await _m()):n!=="match"&&(m.late?await WC():await OC()),F.on&&(F.on=!1,Qy())}var Qy=()=>{oe.lone=null,Te.wade.value.w=0,jc(null),Te.sunk.value=0,v.lock=!1,Mm(!1),Sm(!1),Xn(0),m.gag=null,v.extra.set(0,0,0),v.rollTo=0,M.cold=oe.cold=oe.dim=!1,hc(!1),ei(it.mesh.material),kf&&re.ravi_sit.userData.turn&&Nh(!1),M.offerAt=null,S.point=null,S.near=0,oe.along=null,oe.pinch=!1,M.offerAt=null,oe.hold=null,oe.on=!1,oe.k=0,mr(!1),Rf(),M.moved=null,zf(!1),qr(),re.fig_it.layers.disable(1),ie.it.on=!1,S.stay=!1,Le.on=!1,Le.k=0,fi(),M.medicOn=M.medic=0,M.own=!1,bn(),Tm()},Hb=()=>F.found?$t.clone():G(Ky[0],1.2,Ky[1]),Gb=()=>{fi(),Rf(),M.moved=null,F.on&&(F.on=!1,Qy()),rl&&zf(!1),kf&&re.ravi_sit?.userData.turn&&Nh(!1)};async function TC(){let n=(i=.6)=>{v.grab||Me(.15,1.25,-.2,i)},e=async(i,a,r)=>{F.walk=!0,F.going=!1,F.tapped=!!F.early,F.early=!1;let s=X.now;E(.7).then(()=>{F.walk&&!F.tapped&&Jt(i,G(.45,1.25,.2),{first:0,words:.6})}),Oe(()=>F.tapped||!F.on,6).then(o=>{!o&&F.walk&&X.now-s>5.6&&(Jt(i,G(.45,1.25,.2),{first:0,words:0}),n(.9))}),r&&r(()=>F.tapped||!F.on||!F.walk),await Oe(()=>F.tapped||!F.on,a),F.walk=!1,F.going=!0,nt()},t=async i=>{F.step++;let a=dt(Jy[F.step],i);E(.1).then(()=>n(i*.8)),await a};if(F.step<1){let i=!1;if(await e("Tap the hut to run to it",Y.sway?17:24,async a=>{if(!Y.sway)return;let r=async s=>(await Oe(a,s),a());await r(5)||(sc(.9,2.6),!await r(2.6)&&(sc(1.2,1.3),se("I couldn\u2019t move. Ravi was bleeding in there.",3),!await r(4)&&(z("inhale",{at:[v.p.x-.5,1.5,v.p.z+.3],g:1,ref:.5}),ge([20,300,20]),!await r(3.6)&&(i=!0))))}),!F.on||i&&(Df("run"),await se("By the time I ran, a whole minute had gone.",2.4),F.lost)||(v.breath=1.8,await t(1.25),!F.on))return;ie.it.on=!0,ho(1.1),ge(18),se("Somebody was standing beside the hut.",2.4),await E(.55)}if(F.step<2){if(await t(1.35),!F.on)return;F.alone=!0;let i=Le.x;(async()=>{for(let a=0;a<20;a++)Le.x=i-a*.12,await E(.03);fi(),Le.on=!1,Le.k=0})(),await E(.7),ie.it.on=!1,sc(),await E(.35),ho(1.1),ge(18),se("He wasn\u2019t there any more.",2)}if(F.step<3){if(await t(1.3),!F.on)return;if(m.late)ke(.5,1),await E(.5),sc(.9),await E(.6),await se("Sergeant said they were right behind me. I couldn\u2019t see their torches.",3),zh(-9,-5.3,.7)&&(Je("(Nobody.)","",2,2),await E(1));else if(await se("I looked back. I couldn\u2019t see their torches any more.",2.4),await AC())return}if(F.on){if(F.step<4){if(await t(1.3),!F.on)return;xe("night",.1,1),await E(.3),sc(1.2,1.2),await E(.5),sc(1.2,.9),z("inhale",{at:[v.p.x-.9,1.5,v.p.z-.2],g:.7,ref:.6,delay:.5}),ge([14,400,14]),await E(.9),m.late&&await se("Somebody was sitting on the floor, under the phone.",2.4)}await e("Tap the hut to go in",18),F.on&&(v.breath=2.2,ct(.22,1.5),await t(2),F.going=!1)}}async function AC(){let n=[4,.2,-2.3];F.quiet=!0,ke(.4,.8),await E(.5);let e=async(_,R)=>{let w=await Bn(_,"Ravi, from the drain",{at:n,g:3,ref:3.4,wet:.6},.3);await E(w.len+R)};await e("h_lee1",.5),await e("h_lee2",.6),ge([20,60,20]),z("z_talk",{at:[.45,.3,.95],g:2.6,ref:1.6,roll:.7,lp:2600,wet:.2}),Je("Ravi. Ravi, talk to me.","Hafiz, from the telephone in the hut",2.4,1),await E(2.3);let t=F.grab={},i=()=>F.grab===t;Y.sway&&(E(5).then(()=>{i()&&z("h_lee2",{at:n,g:3,ref:3.4,wet:.6})}),E(Y.assist?15:9).then(()=>{i()&&li("voice")}));let a=await Kn([{t:"Go to his voice, at the drain",id:"voice",act:!0},{t:"Go to the telephone in the hut",id:"hut",act:!0}],Y.sway?Y.assist?15:9:0);if(F.grab=null,F.quiet=!1,a==="hut")return await se("Those were the two shouts from when Ravi fell. Exactly the same.",3.4),!1;m.slow=m.drain=!0,F.quiet=!0,xe("water",2,1.4),xe("rain",1,1),await dt("drain",2.8),v.breath=2.2,zh(4.05,-2.35,.8)===!1&&Me(4.05,-.35,-2.35,.8),await E(.4),await co("y_ravi",.5),ke(.1,.6);let r=[3.98,-1.98],s=v.p.clone(),o=async(_,R,w)=>{for(let T=0;T<w&&F.on;T+=.03){let N=_+(R-_)*lt(T/w);v.extra.set((r[0]-s.x)*.34*N,-.92*N,(r[1]-s.z)*.34*N),await E(.03)}};Va(...r,0,{y:-2.98,dead:1,shine:1,gain:.17,lit:.3}),ie.it.yaw=ol(),Te.wade.value.set(r[0]+.12*an(ie.it.yaw),r[1]+.12*ri(ie.it.yaw),ie.it.yaw,0),fe.bow=fe.bowTo=.9,v.grab||Me(r[0],-1.15,r[1],1.1),o(0,1,2.6);let l=async(_,R,w,T)=>{for(let N=0;N<w;N+=.03){if(T)Te.wade.value.w=lt(N/w*1.6-.6);else{let D=lt(N/w);ie.it.gain=.17+.09*D,Te.wade.value.x=r[0]+.12*(1-D)*an(ie.it.yaw),Te.wade.value.y=r[1]+.12*(1-D)*ri(ie.it.yaw)}ie.it.y=_+(R-_)*lt(N/w),await E(.03)}};await l(-3.1,-2.92,1.8,1),await E(1.1),ge([10,40,20]),fe.bow=fe.bowTo=-1.05,z("inhale",{via:"head",g:.9}),ct(.5,.1),z("heart",{via:"head",g:.8}),await l(-2.972,-2.985,.5),z("grip",{via:"head",g:1.4}),ge([80,40,200]),v.jolt=Y.sway?1:.2,v.lock=!0;let c=v.extra.clone(),h=G(r[0]-s.x-.1,-1.92-s.y,r[1]-s.z-.1);for(let _=0;_<.42;_+=.03){let R=lt(_/.42);Xn(.35+.65*R,0,X.now),v.extra.lerpVectors(c,h,R*R),await E(.03)}Te.sunk.value=1,Te.wade.value.w=0,mr(!1),z("mud1",{via:"head",g:1.4,rate:.6}),z("drag",{via:"head",g:1,rate:.7}),xe("rain",.05,.05),xe("water",2.6,.05),ke(.05,.05),Xn(0);let f=s.clone().add(h),u=v.yaw+v.ox;v.oy=0;let p=ne.aspect>1,d=p?.47:.4,x=p?1.585:1.5,g=f.x-an(u-.13)*d,y=f.z-ri(u-.13)*d;Va(g,y,0,{y:f.y-x,dead:1,shine:0,gain:1.25,lit:1.3}),ie.it.yaw=pr(f.x-g,f.z-y),fe.bow=fe.bowTo=0,v.glance=null,v.yaw=u,v.pitch=-.04,v.ox=v.oy=0;let b=F.tear={hits:0,need:4,slip:0,start:X.now},C=Y.assist?14:11;Jt(Y.assist?"Tap again and again to get out":"Swipe up, again and again, to get out",null,{words:.9}),E(1.9).then(()=>{F.tear===b&&(fe.voice=z("a_cold",{via:"head",g:1.2,lp:900}),Je("It\u2019s so cold.","Under the water",2.2,0))});for(let _=0;_<C;_+=1.1-.04*_)E(_).then(()=>{F.tear===b&&(z("heart",{via:"head",g:.5+.04*_}),_>1&&z("drip",{via:"head",g:.5,rate:.5}))});await Oe(()=>{let _=(X.now-b.start)/C;return b.slip*=.93,v.extra.copy(h),v.extra.y+=.26*Vn(1,b.hits/b.need)+.1*b.slip-.05*_,Y.sway&&(v.rollTo=.1*an(X.now*1.7),v.extra.x+=.015*an(X.now*2.1)),ie.it.y=f.y-x+.05*an(X.now*1.3)+.25*Vn(1,b.hits/b.need),Y.sway&&(Te.shut.value=.46*_*_),b.hits>=b.need||Y.sway&&_>1||_>3||!F.on});let A=b.hits>=b.need;return F.tear=null,v.lock=!1,v.rollTo=0,nt(),Te.shut.value=1,Te.sunk.value=0,Xn(0),v.extra.set(0,0,0),ie.it.on=!1,F.on&&(z("gasp",{via:"head",g:1.2}),await je(1,.02),xe("water",2.4,.1),ke(.25,.2),ct(.1,1),await se("Those were the two shouts from when Ravi fell. Exactly the same.",3.4),await se(A?"I pulled myself out by the broken planks. I don\u2019t know how long it took.":"I don\u2019t remember getting out. I don\u2019t know how long I was in there.",3.6),F.step=5,F.going=!1,Xt("lost"),mr(!1),Ps(Dh),xe("water",1.1,1),v.breath=1.8,ke(.5,1),await je(0,1),await se("My torch was gone. He didn\u2019t want me to find Ravi.",4)),!0}function sc(n=.6,e=2.2){z("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[v.p.x-e,.05,v.p.z-.25],g:n,ref:1.6})}async function EC(){F.beside=!0,ke(.35,.8),F.quiet=!0;let n=[an(v.yaw+v.ox),ri(v.yaw+v.ox)],e=(c,h=0)=>[v.p.x-n[0]*c+n[1]*h,v.p.z-n[1]*c-n[0]*h];sc(1,.7),await E(.55),M.beamTo=.16,ke(0,.1),xe("water",.1,.2),z("grip",{at:[...e(.3)].toSpliced(1,0,1.2),g:1.1}),ge([40,30,90]),v.jolt=Y.sway?.6:.15,v.breath=2.8,Je("(Something wet has hold of your torch.)","",2.6,0);let[t,i]=e(.6,.03);Va(t,i,0,{dead:1,shine:1,gain:.22,lit:.95}),ie.it.yaw=ol();let a=RC();v.grab||(v.ox*=.2,Me(t,1.47,i,.3)),fe.bow=fe.bowTo=.05,S.stay=!0,z("inhale",{via:"head",g:1}),await E(1.7),NC(),await E(1.5);let r=F.grab={},s=()=>F.grab===r,o=Y.sway?Y.assist?14:8:0;o&&E(o).then(()=>{s()&&li("still")});let l=await Kn([{t:"Pull the torch away",id:"pull",act:!0},{t:"Don\u2019t move",id:"still",act:!0}],o);if(F.grab=null,l==="pull"){v.jolt=.7,z("cloth",{via:"head",g:1.2,rate:1.3}),M.beamTo=M.beam=1.1,ie.it.gain=.34,ct(.5,.05),z("heart",{via:"head",g:.8}),ge([60,40,140]),Y.sway&&(v.shake=.4),v.grab||Me(ie.it.x,1.46,ie.it.z,.2),await E(.7),v.lock=!0;let c=F.tear={hits:0,need:4,slip:0,start:X.now},h=Y.assist?9:11;Jt(Y.assist?"Tap again and again to get your torch back":"Swipe hard, again and again, to get your torch back",null,{words:.2}),await Oe(()=>(c.slip*=.94,M.beamTo=.08+.5*Vn(1,c.slip),Y.sway&&(v.rollTo=.05*an(X.now*5)*Vn(1,c.slip)),c.hits>=c.need||X.now-c.start>h||!F.on));let f=c.hits>=c.need;if(F.tear=null,v.lock=!1,v.rollTo=0,nt(),!F.on)return;f?(z("cloth",{via:"head",g:1.3,rate:1.5}),M.beamTo=1,ie.it.gain=.5,z("gasp",{via:"head",g:.9}),await E(.5),await se("I got it back. He didn\u2019t go away.",2.2),M.beamTo=.3):(M.beamTo=.05,z("grip",{via:"head",g:.9}),ie.it.gain=.22,await se("He only held on harder.",2.2)),ct(.12,.6)}else z("drip",{via:"head",g:.9}),await E(1.2),Je("(His hand is shaking.)","",2.6,2),F.shakes=!0,ct(.1,1),await E(2.4),F.shakes=!1;a()}var xm=new Ka;function RC(){let n=!0;return fe.side="R",fe.arm=fe.armTo=1,(async()=>{for(;n&&F.on;){let e=Te.torchAt.value,t=Te.torchTo.value,i=G(.1,.85,.55).transformDirection(ne.matrixWorld),a=t.clone().negate(),r=i.addScaledVector(a,-i.dot(a)).normalize(),s=G(0,0,0).crossVectors(r,a),o=X.now,l=(F.shakes?.004:F.tear?.003:8e-4)*an(o*(F.shakes?31:21));xm.quaternion.setFromRotationMatrix(new Ct().makeBasis(s,r,a)),xm.position.copy(e).addScaledVector(t,-.035).addScaledVector(r,.034+l).addScaledVector(s,l).addScaledVector(G(0,1,0).transformDirection(ne.matrixWorld),-.04).addScaledVector(G(1,0,0).transformDirection(ne.matrixWorld),.016),xm.updateMatrixWorld();let c=ie.it.yaw,h=[-ri(c),an(c)],f=G(ie.it.x+h[0]*.16-an(c)*.02,1.2,ie.it.z+h[1]*.16-ri(c)*.02),u=e.clone().sub(G(ie.it.x,1.32,ie.it.z));fe.aim.set(u.x*ri(c)-u.z*an(c),u.y,u.x*an(c)+u.z*ri(c)).normalize(),jc(f,F.tear?Vn(1,F.tear.slip):0,o,xm),await E(.016)}})(),()=>{n=!1,jc(null),fe.arm=fe.armTo=0,fe.side="L"}}var Dh={moon:.225,spill:.036,amb:.62},bm=.028,CC={inside:[[-.74,-2.97],[-.38,-2.26],[-.04,-1.59],[.23,-1.06]],lost:[[-.37,-1.33],[-.55,-2.11],[-.72,-2.84],[-.86,-3.42]]},Pf=null;function Sm(n){if(!Pf){if(!n)return;Pf=new Ht;let e=l=>{let c=an(l*127.1)*43758.5;return c-Math.floor(c)},t=[],i=[],a=[],r=[],s=[];for(let l=0;l<150;l++){let c=l%2?.09:-.09,h=e(l),f=Vn(1,h+.04+.1*e(l+40)),u=.005+.012*e(l+80)**2,p=c+.03*(e(l+120)-.5),d=t.length/3,x=4;for(let g=0;g<=x;g++){let y=h+(f-h)*g/x,b=u*an(dr*(g+.25)/(x+.5));for(let C of[-1,1])t.push(.46+($t.x+.25-.46)*y+.05*an(y*9)+p+C*b,.02+2e-4*l/9,.92+($t.z+.15-.92)*y),i.push(0,1,0),a.push(C,y),r.push(20-10*y,4+2*y,3+y,255);if(g<x){let C=d+g*2;s.push(C,C+1,C+2,C+1,C+3,C+2)}}}let o=new Ve(qn(new Float32Array(t),new Float32Array(i),new Float32Array(a),new Uint8Array(r),new Uint16Array(s)),pn({vcol:!0,live:1}));ai(o.material),o.material.uniforms.gain.value=.5,o.frustumCulled=!1,o.layers.set(1),Pf.add(o),We.add(Pf)}Pf.visible=!!n}var fr=null;function Mm(n){if(!fr){if(!n)return;fr=new Ht;let e=nn([[0,0,-.16],[0,0,0]],.017,[34,42,30],12),t=nn([[0,0,0],[0,0,.045]],.026,[30,36,28],14),i=new Ve(new Uc(.021,.021,.004,18).rotateX(dr/2).translate(0,0,.047),_n("void main(){o=vec4(1.,.93,.74,1.);}"));fr.add(e,t,i),fr.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,a.material&&a!==i&&ai(a.material)}),We.add(fr)}fr.visible=!!n}async function kb(){if(!m.slow){F.beside=!0,ke(.35,.8),Sm(!0),On(""),hc(!0),await dt("inside",2.3),await E(.3),await se("The phone was hanging off the hook, but Ravi wasn\u2019t there.",3),await co("y_ravi",.6),F.quiet=!0;let n=[.02,-1.02];Va(...n,0,{dead:1,shine:1,gain:.3,lit:1}),ie.it.yaw=ol(),fe.bow=fe.bowTo=.1,v.grab||Me(.34,.02,.55,1.3,!0),await E(.9),await se("Somebody had been dragged out, into the mud.",2.4),ke(.1,1),xe("water",.2,1),v.grab||Me(n[0]+.02,.1,n[1]+.1,1.25,!0),await E(1.9),ge([14,300,14]),await E(.5);let e=G(n[0]-v.p.x,0,n[1]-v.p.z).normalize(),t=[v.p.x+e.x*.5,v.p.z+e.z*.5];Va(...t,0,{dead:1,shine:1,gain:.24,lit:.95}),ie.it.yaw=ol(),M.beamTo=.05,z("grip",{via:"head",g:1.3}),z("inhale",{via:"head",g:1}),ke(0,.05),ct(.5,.05),z("heart",{via:"head",g:.8}),ge([40,30,90]),v.jolt=Y.sway?.7:.15,v.breath=2.8,v.grab||(v.ox=v.ox%(2*dr),Me(t[0],1.47,t[1],2.2,!0)),Je("(Something wet has hold of your torch.)","",2.2,0),await E(2.2),z("torch",{via:"head",g:1}),mr(!1),M.beam=0,Ps(Dh),hc(!1),On("slump"),ie.it.gain=bm,ct(.14,.6),await E(.5),z("thump",{via:"head",g:1}),z("cloth",{via:"head",g:1}),v.jolt=Y.sway?.8:.1,ge([60,30,60]),await je(1,.12),ie.it.on=!1,v.glance=null,v.ox=pr(-(1.5-v.p.x),-(.9-v.p.z))-v.yaw,v.oy=.05,await se("Rahim had hidden Ravi. If nobody found Ravi, Rahim could go home in his place.",4.6),await je(0,.5)}for(let n of[()=>IC(m.slow?"lost":"inside"),LC,DC,zC])F.on&&!F.lost&&await n();F.on&&F.lost&&await PC()}async function IC(n){let e=CC[n],t=Y.assist?1.8:1,i=null,a=0,r=-1,s=X.now+1.6,o=0,l=null,c=0,h=X.now+(Y.sway&&!Y.assist?4.6:0);h>X.now&&se("Somebody was breathing, close to the ground.",3),m.slow&&(hc(!1),On("slump")),ke(.35,1),xe("zinc",n==="inside"?.25:.1,.8),xe("rain",1,.8),F.listen=!0,F.tapped=!1,v.breath=2;let f=()=>{let p=pr(-($t.x-v.p.x),-($t.z-v.p.z))-v.yaw-v.ox;return pr(an(p),ri(p))},u={front:"Somebody is breathing, low down in front of you. Tap to crawl there",left:"Somebody is breathing, on your left. Turn to it",right:"Somebody is breathing, on your right. Turn to it",back:"Somebody is breathing, behind you. Turn round"};for(;F.on;){v.quick=2.2,await E(.04);let p=f(),d=Lh(p)<(l==="front"?.95:.5)?"front":Lh(p)>2.2?"back":p>0?"left":"right";if(d==="front"&&!v.grab&&Lh(p)>.02&&(v.ox+=p*.09),X.now>o&&(o=X.now+(c?4:2.9),z("sleep1",{at:[$t.x,.35,$t.z],g:2.6,ref:1.2,roll:.8,rate:c?.98:1.25})),d!==i&&(i=d,a=X.now),d!==l&&X.now>h&&(d==="front"||!l||X.now-a>.45&&!v.grab)&&(l=d,Jt(u[d],d==="front"?G($t.x,.45,$t.z):null,{first:.1,words:0}),d==="front"&&ge(12)),F.tapped){if(F.tapped=!1,d==="front")break;ge(6),J1()}if(X.now>s){let x=Y.sway?4:2,g=r<x;if(g&&r++,r===4){if(c=1,await kC(n),!F.on||F.lost){v.quick=1;return}r=0,l=null,F.listen=!0,s=X.now+4,v.grab||Me($t.x,.6,$t.z,.8,!0);continue}s=X.now+(r===0?4.2:3.6)*t;let[y,b]=e[Vn(r,3)];z("mud"+r%3,{at:[y,.05,b],g:1.2,ref:1.4}),Va(y,b,0,{dead:1,shine:1,gain:bm}),ie.it.yaw=ol(),fe.bow=fe.bowTo=.12,g&&!zh(y,b,.5)&&Je(["(Rahim takes a step.)","(Another step. Nearer.)","(Nearer.)","(He\u2019s next to you.)"][Vn(3,r)],"",2,0),r>1&&Y.sway&&d!=="front"&&(nt(),l=null,h=X.now+1.5),E(.35).then(()=>{F.listen&&(ie.it.gain=.46,ho(1.5+.2*r),ge(18),ct(.1+.1*r,.4),E(.55).then(()=>{F.listen&&(ie.it.gain=bm)}))})}}F.listen=!1,nt(),v.quick=1}function Df(n){return Y.sway?(m.slow=!0,m.slowBy=n||"dark",F.fails=(F.fails||0)+1,F.lost=F.fails>(m.honest?2:1)):!1}async function PC(){m.late=m.lost=!0,Ob(!0),nt(),F.listen=F.feel=F.keep=F.held=!1,F.tear=F.grab=m.gag=null,Xn(0),v.extra.set(0,0,0),v.rollTo=0,bn(),ie.it.on=!1,S.stay=!1,fi(),Mm(!1),Sm(!1),hc(!1),On("slump"),Fb(),M.cold=!0,ei(it.mesh.material),Ps(),mr(!0),M.beam=M.beamTo=0,F.found=F.beside=!0,F.quiet=!1,Le.on=!1,ke(0,.2),ct(0,.5),xe("zinc",.9,2),xe("water",.4,1),xe("rain",1,1),Xt("within"),v.breath=1.2,S.point=vn(.42,.44,1.02),M.medicAt.copy(vn(1.6,1.7,-2.4)),M.medicAim.copy(vn(.42,.3,1)),await E(1.6),await se("When I opened my eyes, they\u2019d carried Ravi in, out of the rain. My torch was back in my hand.",3.6),iv(),M.medicOn=.35,M.beamTo=.62,await je(0,1.4),ke(.8,1),await E(1.2),await dt("kneel",1.7),await Wb()}async function kC(n){F.listen=!1,nt();let e=Df(),t=[an(v.yaw+v.ox),ri(v.yaw+v.ox)],i=[v.p.x-t[0]*.46,v.p.z-t[1]*.46];Va(...i,0,{dead:1,shine:1,gain:.5}),ie.it.yaw=ol(),ho(1.8),z("grip",{via:"head",g:1.4}),z("inhale",{via:"head",g:1}),ct(.5,.05),ge([80,40,200]),v.jolt=Y.sway?1:.2,v.grab||Me(i[0],1.47,i[1],2.4,!0);for(let a=0;a<.9;a+=.03)Xn(Vn(1,a*2.4),0,X.now),await E(.03);await je(1,.35),Xn(0),ie.it.on=!1,ct(.1,1),await se(e?"I couldn\u2019t breathe.":"I couldn\u2019t breathe. I don\u2019t know how long I lay in the mud.",e?2:3.6),!e&&(await se("Ravi was still breathing, but slower.",2.6),Xt(n),await je(0,.9))}async function LC(){let n=[-.64,-2.28],e=G(-.24,.84,-2.24),t=()=>G(n[0]+.1,.98,n[1]+.34);if(ie.it.on=!1,z("cloth",{via:"head",g:.8}),ke(.3,.8),await dt("kneel",2.1),await E(.3),F.feel=!0,F.tapped=!1,Jt("Tap to feel for his hand",null,{words:.2}),await Oe(()=>F.tapped||!F.on,14),F.feel=!1,nt(),!F.on)return;let i=0,a=f=>Tn(()=>({at:e.clone().lerp(v.p,.3*i).add(G(0,.012*an(X.now*23)*(F.tear?1:0),0)),up:G(.35,1,.2),sx:.3,sy:-.44,sz:-.06}),f,"m");a("grip");let r=async()=>{for(;F.caught&&F.on;)jc(t(),Vn(1,i),X.now),await E(.016);jc(null)};await E(.5),z("grip",{via:"head",g:.5}),ge(20),ke(.15,.8),xe("rain",.5,.8),Va(...n,0,{y:-.62,dead:1,shine:1,gain:bm}),ie.it.yaw=ol(),fe.bow=fe.bowTo=.05;let s=e.clone().sub(G(n[0],.7,n[1])),o=ri(ie.it.yaw),l=an(ie.it.yaw);fe.side="R",fe.aim.set(s.x*o-s.z*l,s.y+.1,s.x*l+s.z*o).normalize(),fe.arm=fe.armTo=1,F.caught=!0,r(),await se("His hand was cold.",2.3),a("relax"),await E(.35),ie.it.gain=.55,ho(2.2);for(let f=1;f<9;f++)E(f*.62).then(()=>{(F.tear||f<4)&&(S.flash=cc(S.flash,.5+Lf()*.5))});Ps({...Dh,moon:.5}),z("inhale",{via:"head",g:1}),z("heart",{via:"head",g:.9}),ct(.5,.05),ge([80,40,200]),v.jolt=Y.sway?.8:.2,v.grab||Me(n[0],.86,n[1],2.2,!0),await E(.9),fe.voice=z("a_came",{at:[n[0],.85,n[1]],g:1.6,ref:.7}),Je("You said Ravi was here. So I came.","Rahim",3,0),v.lock=!0;let c=F.tear={hits:0,need:3,slip:0,start:X.now},h=Y.assist?9:14;if(Jt(Y.assist?"Tap again and again to get your hand back":"Swipe hard, again and again, to get your hand back",null,{words:.5}),await Oe(()=>(i=c.slip,c.slip*=.94,v.extra.set(-.1*Vn(1,(X.now-c.start)/6),0,0),c.hits>=c.need||X.now-c.start>h||!F.on)),v.lock=!1,F.on&&c.hits<c.need&&Y.sway){if(F.tear=null,nt(),Df(),Xn(1,0,X.now),z("grip",{via:"head",g:1.4}),ge([80,40,200]),await je(1,.3),F.caught=!1,Xn(0),bn(),v.extra.set(0,0,0),ie.it.on=!1,fe.arm=fe.armTo=0,fe.side="L",Ps(Dh),ct(.12,.6),xe("rain",1,.6),await se("He wouldn\u2019t let go.",2.2),F.lost)return;await se("Ravi was still breathing, but slower.",2.6),await je(0,.6);return}F.tear=null,F.calm=X.now+1.9,nt(),z("cloth",{via:"head",g:1.3,rate:1.5}),z("gasp",{via:"head",g:1}),ge(40),v.extra.set(0,0,0),i=1.5,await E(.18),F.caught=!1,bn(),ct(.12,.6),ie.it.gain=.1,Ps(Dh),await E(.12),ie.it.on=!1,fe.arm=fe.armTo=0,fe.side="L",xe("rain",1,.6),await E(.9)}async function DC(){let e=Y.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand",t=Y.sway?1:.35;Ps({...Dh,moon:.4,amb:.7}),ho(1),v.grab||Me($t.x,.5,$t.z,1.4,!0),F.keep=!0,F.held=!1,Jt(e,lo,{first:.1,words:.5});let i=0,a=!1,r=0,s=0,o=0,l=X.now,c=X.now,h=0,f=!0,u=()=>Tn(()=>({at:lo(),up:G(0,1,.3),sx:.3,sy:-.42,sz:-.06}),"grip","m"),p=()=>{let _=v.yaw+v.ox,R=[-an(_),-ri(_)],w=[ri(_),-an(_)],T=innerWidth>innerHeight?.24:.15;Va(v.p.x+R[0]*.5-w[0]*T,v.p.z+R[1]*.5-w[1]*T,0,{y:v.p.y-1.6,dead:1,shine:1,gain:.42}),ie.it.yaw=ol(),fe.bow=fe.bowTo=0,z("inhale",{via:"head",g:.9}),E(.62).then(()=>{ie.it.on=!1})};for(;i<7.2&&F.on;){await E(.03);let _=X.now,R=Vn(.1,_-l);if(l=_,f&&Y.sway&&_-c>(Y.assist?16:9)&&(f=!1,r=.3),C0(i/7.2),F.held)a||(a=!0,u(),nt(),ge(16),z("cloth",{via:"head",g:.5}),f&&(f=!1,await se("This one was warm.",1.7),l=X.now,co("y_call",.1))),i+=R,r=cc(.05*Vn(1,i),r-R*.3),i>[1.5,3.2,4.7,5.9][s]&&(s++,r=Vn(.42,r+.24),z("grip",{via:"head",g:1.2}),z("cloth",{via:"head",g:1.2}),z("heart",{via:"head",g:.9}),ge([50,30,90]),v.jolt=Y.sway?.6:.1,Y.sway&&(v.shake=.5),ct(.16+.07*s,.1),ho(1.2),v.rollTo=Y.sway?.05*(s%2?1:-.6):0,s===1?Je("(Somebody has you by the shoulder.)","",2.2,0):p()),i>3.6&&!o&&(o=1,fe.voice=z("a_nobody",{via:"head",g:1.1}),Je("Nobody came back for me.","Next to your ear",2.6,0));else{if(a&&(a=!1,bn(),ge(10),Jt(Y.assist?e:"Don\u2019t let go. Press and hold Ravi\u2019s hand",lo,{first:0,words:0})),!f&&(r+=R*.42*t,_-h>5&&(h=_,Je("(He\u2019s dragging you away.)","",2.2,0),z("drag",{via:"head",g:1})),r>.95)){if(nt(),C0(null),z("grip",{via:"head",g:1.3}),await je(1,.2),r=.1,i=cc(0,i-2),v.extra.set(0,0,0),Xn(0),F.drags=(F.drags||0)+1,F.drags%2===0&&(Df("grip"),F.lost))break;await se(F.drags===2?"I crawled back to him. He was breathing slower.":"I crawled back to him.",2),await je(0,.3),Jt(e,lo,{first:0,words:0}),l=X.now}!Y.sway&&_-c>40&&(F.held=!0)}v.extra.set(r*t,.1*r*t,-.12*r*t),f||Xn(.56+.34*Vn(1,r*2),0,X.now)}if(C0(null),nt(),v.rollTo=0,!F.on||F.lost){Xn(0),v.extra.set(0,0,0);return}F.keep=!1,u(),ge(30);let d=[-5.6,1.5,-5.2];Object.assign(Le,{on:!0,x:d[0],y:1.45,z:d[2]}),Le.k=0,fa(d[0],d[2],{aim:G(-1,.8,-2.6),wet:!0,lit:1,pace:2.1,onStep:(_,R)=>z("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[_,.05,R],g:.8})}),F.held=!0;let x=.6,g=!1,y=!1;(async()=>{for(;!y;){if(x+=((g?1:.55)-x)*.06,Xn(x,0,X.now),m.gag){x=1;break}await E(.03)}})(),await se("I had him. I wasn\u2019t going to let go.",1.9),v.grab||Me(-2.4,1.1,-3.4,1.3,!0),await gt("s_there",d,.05,{g:3,ref:3}),g=!0,z("inhale",{via:"head",g:1}),z("heart",{via:"head",g:.9});let b=F.grab={},C=Y.sway?Y.assist?14:8:0;C&&E(C).then(()=>{F.grab===b&&li("shut")});let A=await Kn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"sure",act:!0}],C);if(F.grab=null,A==="shut"){v.lock=!0;let _=m.gag={k:1,slip:0,hits:0,need:2,start:X.now,t:X.now,limit:30};z("grip",{via:"head",g:1.4}),ge([60,30,120]),Je("(His hand closes over your mouth.)","",2.4,0),Jt(Y.assist?"Tap again and again to pull it off":"Swipe hard, again and again, to pull it off",null,{words:.4}),await Oe(()=>_.hits>=_.need||X.now-_.start>(Y.assist?20:13)||!F.on);let R=_.hits>=_.need;if(m.gag=null,v.lock=!1,nt(),!R&&(Df(),F.lost)){y=!0,await je(1,.4),await se("I couldn\u2019t breathe.",2);return}z("gasp",{via:"head",g:1})}Object.assign(ft.sure,{p:ft.kneel.p,at:ft.kneel.at}),v.at="sure",y=!0;for(let _=x;_>.5;_-=.08)Xn(_,1,X.now),await E(.03);await co("y_here",.15),di([-1.98,-3.42]),await se("This time I was sure.",2.4)}async function zC(){let n=[-1.98,1.52,-3.42];v.grab||Me(ve.x,1.35,ve.z,1.2),await Oe(()=>oc(ve.x-n[0],ve.z-n[2])<.25,3),Le.x=n[0],Le.z=n[2],ve.hurt=.7,await gt("s_back",n,.3,{g:1.9}),z("cloth",{via:"head",g:.8}),Je("(The hand lets go.)","",2,2),ct(0,2),ke(.6,1.4);for(let l=.5;l>0;l-=.03)Xn(l,1,X.now),v.extra.multiplyScalar(.86),await E(.03);Xn(0),v.extra.set(0,0,0),await E(.5);let e=G(ve.x,1.6,ve.z),t=G(v.p.x-e.x,0,v.p.z-e.z).normalize();v.grab||Me(e.x,1.56,e.z,1.6,!0),Le.on=!1,z("clack",{at:n,g:.5}),M.beamAt.copy(e).addScaledVector(t,.52).setY(.88),M.beamAim.copy(e),M.beamTo=.9,ve.face=G(v.p.x,1.2,v.p.z),await se("Sergeant shone his torch on his own face. It was really him.",3),await se("He said he\u2019d been right behind me, shouting my name. I never heard him.",3.4),M.beamTo=0,bn(),ve.face=null,S.point=vn(.43,.5,1.05),M.medicAt.copy(vn(1.6,1.7,-2.4)),M.medicAim.copy(vn(.42,.3,1)),M.medicOn=.07,iv(),v.grab||Me($t.x-.1,.8,$t.z-.05,1.5,!0),await E(2.4);let i=[-2.1,-2.66],a=vn(.6,.3,.66);Va(...i,0,{dead:.6,shine:.35,gain:.62}),ie.it.yaw=pr(a.x-i[0],a.z-i[1]),fe.bow=fe.bowTo=.45,Bb(a),fe.arm=fe.armTo=.8,fe.grip=!0,fi();let r=ri(ie.it.yaw),s=an(ie.it.yaw),o=fe.aim.clone().multiplyScalar(.585).add(G(.185,1.345,.02));Mm(!0),fr.position.set(i[0]+o.x*r+o.z*s,o.y,i[1]-o.x*s+o.z*r),fr.lookAt(a),M.beamAt.copy(fr.position).setY(.88),M.beamAim.copy(a);{let l=fe.aim,c=.07;Object.assign(Le,{on:!0,x:fr.position.x+c*(l.x*r+l.z*s),y:fr.position.y+c*l.y,z:fr.position.z+c*(l.z*r-l.x*s)})}z("torch",{at:[i[0],1.1,i[1]],g:1.2}),M.beam=.3,M.beamTo=1,ge(14),await E(1.7),await se("Rahim was holding my torch for the medic.",3),sn.up=-.95,sn.turn=-.5,await se("The medic looked at him once, then carried on.",1.5),sn.up=sn.turn=0,await E(1.5),F.found=!0,F.beside=!0}var NC=(n="Next to your ear")=>{z("a_cold",{via:"head",g:1.1}),Je("It\u2019s so cold.",n,2.4,0)};async function UC(){let n=[v.p.x+1.55,1.52,v.p.z-1.15],e=[ie.it.x,ie.it.z];Object.assign(Le,{on:!0,x:n[0]+2.2,y:1.45,z:n[2]-1.4}),Le.k=0,fa(n[0]+1.9,n[2]-1.2,{aim:G(e[0],1,e[1]),wet:!0,lit:1.15,pace:1.5,onStep:(t,i)=>z("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[t,.05,i],g:.8})}),di([n[0],n[2]]),Le.x=n[0],Le.z=n[2],ve.hurt=.7,await E(.9),await gt("s_back",n,.7,{g:1.9}),ct(0,2),M.beamTo=.62,ie.it.gain=.24,ie.it.shine=.2,z("cloth",{via:"head",g:.6}),bC(.42,2.8),ve.face=G(e[0],1.4,e[1]),v.grab||Me(e[0]+.35,1.44,e[1]-.15,1.2),jy(pr(n[0]-e[0],n[2]-e[1]),1.8),(async()=>{for(let t=0;t<20;t++)ie.it.x+=.022,ie.it.z+=.012,await E(.05)})(),await E(1.6),v.grab||Me(n[0],1.55,n[2],1.2),await E(.7),await se("I checked his face first. It was really Sergeant.",2.8),ke(.6,1),On("slump"),hc(!1),ve.face=null,await jy(pr($t.x-ie.it.x,$t.z-ie.it.z)-(m.late?1.35:.35),1.4),fe.side=m.late?"R":"L",Bb($t),fe.armTo=1,z("cloth",{at:[ie.it.x,1.2,ie.it.z],g:.9}),ge([12,60,24]),v.grab||Me(...m.late?[.1,1.05,-2.6]:[ie.it.x-.1,1.22,ie.it.z+.22],.7),await E(2.9),F.quiet=!1,Jt("Shine the torch where he\u2019s pointing",null,{words:.8}),await lc(()=>zh($t.x,$t.z,.95),14),zh($t.x,$t.z,.95)||Me($t.x,.62,$t.z,1),await E(.8),nt()}async function Lb(){F.see=!0,F.tapped=!1,v.breath=1.6,m.late||(await co("y_call",.1),await se("He\u2019d crawled out when he saw our lights, then blacked out. I\u2019d walked right past him.",3.8)),Jt("Tap to go to him",G($t.x,.72,$t.z),{words:1.2}),await lc(()=>F.tapped),F.see=!1,nt(),fe.armTo=0,await E(.9),m.late&&await dt("within",1.5),ke(.8,1),xe("zinc",m.late?.9:.3,1),xe("water",.4,1),F.found=!0,S.point=vn(.42,.44,1.02),Object.assign(Le,{on:!1}),fi(),M.medicAt.copy(vn(1.6,1.7,-2.4)),M.medicAim.copy(vn(.42,.3,1)),M.medicOn=.35,M.beamTo=.62,await dt("kneel",1.7),iv(),m.late&&await se("Ravi was slumped under the phone. Rahim hadn\u2019t hidden him. He didn\u2019t need to any more.",4.2),await Wb()}var lc=(n,e=30)=>{let i=(F.asked=X.now)+8;return Oe(()=>(X.now>i&&(i=X.now+9,ho(.7)),n()||!F.on),e)},Db=()=>X.now-(F.asked||0)>3?.9:null;async function Wb(){F.take=!0,F.tapped=!1,Jt("Tap his hand to take it",lo,{words:1.6}),await lc(()=>F.tapped),F.take=!1,nt(),z("cloth",{via:"head",g:.5}),Tn(()=>({at:lo(),up:G(0,1,.3),sx:.3,sy:-.42,sz:-.06}),"grip","m"),ge(16),await E(1)}async function iv(){let n=vn(1.06,0,1),e=vn(.6,.32,.66);Object.assign(sn,{mode:"kneel",x:n.x,z:n.z,yaw:pr(e.x-n.x,e.z-n.z),lit:1.1,up:0,turn:0}),z("mud1",{at:[n.x,.1,n.z],g:1}),z("clack",{at:[n.x,.2,n.z],g:.8,rate:.8}),z("cloth",{at:[e.x,.3,e.z],g:.9,delay:.5}),m.late||Ph({x:vn(-.52,0,.35).x,y:.11,z:vn(-.52,0,.35).z,yaw:dr/2}),m.late||Je("(The medic drops down beside his leg.)","",2.6,2)}var ev=async(n,e=.5,t={})=>{let i=await Bn(n,"Ravi",{at:vn(.44,.62,1).toArray(),g:2,wet:.2,ref:1.2,face:!0,...t},e);M.voice=i,await E(i.len+e),M.voice=null},kf=null;function FC(n){let e=re.ravi_sit.geometry.attributes.position;if(!wm.cig){wm.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),a=e.getY(t),r=e.getZ(t);t>=zb[0]&&t<=zb[1]&&wm.cig.push([t,i,a,r])}}for(let[t,i,a,r]of wm.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,a,r);e.needsUpdate=!0}var wm={},zb=[7448,7475];function Nh(n){FC(n);let e=re.ravi_sit;kf||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(kf.p),e.userData.y=kf.y,e.userData.turn=0)}async function OC(){ho(1.6),await E(.05),Nh(!0),On("sit"),M.brow=-.4,M.tilt=-.1,M.arm=-.5,M.nod=.25,bn(),S.point=vn(.43,.55,1.08),dt("face",.7),M.medicAt.copy(vn(1.7,1.5,-1.2)),M.medicAim.copy(vn(.42,.55,1)),M.medicOn=.32,M.beamTo=.55,await E(1.4),M.nod=0,M.smile=.35,await ev("r_slow",.7),await co("y_sorry",.6),M.smile=.5,await ev("r_later",.8),M.smile=.1,await Xb(!0),await tv(),await _m(!0)}async function BC(){m.late||ei(it.mesh.material,1.1,.93,.78),M.offerAt=vn(.425,.575,.7),Object.assign(oe,{on:!0,k:1,open:0,bare:!1,pinch:!1,show:[!1,!1]});let n=0;oe.hold=()=>{let e=Zo(n,!0);oe.at.copy(e.at).addScaledVector(e.arm,-.018),oe.arm.copy(e.arm),oe.up.set(0,1,0)},S.point=oe.at;for(let e=1;e<=24;e++)n=lt(e/24),await E(.03)}async function VC(){let n=G(60.062,1.04,-.31),e=ie.it.on;ie.it.on=!1,Object.assign(oe,{on:!0,k:1,open:0,bare:!0,whole:!1,pinch:!1,pull:[-.9,-.9],show:[!1,!1]}),oe.arm.set(.92,-.38,-.12).normalize(),oe.up.set(.1,.75,.65),oe.along=G(-1,.06,0).normalize(),oe.at.copy(n),oe.hold=null,S.point=oe.at,M.beamTo=0,M.medicAt.set(59.95,2.05,.12),M.medicAim.copy(n).add(G(.09,-.04,-.01)),M.medicOn=.8,Xt("ridePalm"),ei(it.mesh.material,3.3,2.3,1.75),oe.dim=!0,await je(0,.75),await se("Ravi\u2019s leg was bandaged. He nudged me with his fist.",3.2),F.open=!0,F.tapped=!1,Jt("Tap his hand to open it",()=>sl()[0],{words:1.6}),await lc(()=>F.tapped),F.open=!1,nt(),oe.show=[!0,!1];let t=oe.arm.clone(),i=oe.up.clone().addScaledVector(t,-oe.up.dot(t)).normalize(),a=ne.position.clone().sub(n),r=a.addScaledVector(t,-a.dot(t)).normalize().negate(),s=pr(G(0,0,0).crossVectors(i,r).dot(t),i.dot(r));for(let o=1;o<=22;o++)oe.up.copy(i).applyAxisAngle(t,s*lt(o/22)),await E(.03);{let o=M.medicAt.clone(),l=ne.position.clone().add(G(.02,.3,.16));for(let c=1;c<=26;c++)oe.open=lt(c/26),M.medicAt.lerpVectors(o,l,oe.open),M.medicOn=.8-.22*oe.open,await E(.03)}if(ge(14),z("tap",{g:.4,rate:1.8}),await se(m.knows?"It was his match. He\u2019d kept it.":"He told me his was the short one.",2.4),await qb(()=>{let o=s_(0),l=r_(0),c=oe.arm.clone();return{p:l.addScaledVector(c,-.0135),d:o}}),oe.show=[!0,!0],bn(),await E(1.1),await se(m.knows?"Just like he said. They were both long.":"They were both long. Whichever one I picked, I would have gone first.",2.7),!m.knows){await co("y_broke",.3);let o=await Bn("r_carry","Ravi",{via:"head",wet:.15},.4);await E(o.len+.4)}await je(1,.65),oe.show=[!1,!1],Object.assign(oe,{on:!1,k:0,bare:!1,pinch:!1,hold:null,open:0}),S.point=null,M.medicOn=M.medic=0,M.beamTo=0,ie.it.on=e,Xt("jeep")}async function qb(n){let e=1,t=()=>{let i=n(),a=G(0,1,0).transformDirection(ne.matrixWorld);return{p:i.p.addScaledVector(a,.05*e).addScaledVector(ne.position.clone().sub(i.p).normalize(),.012+.05*e),d:i.d}};M.stick=1,Tn(()=>{let i=t();return M.base=i.p.clone(),M.at.copy(i.p).addScaledVector(i.d,.046),{at:M.base.clone().addScaledVector(i.d,.01),up:G(.5,.5,.8).transformDirection(ne.matrixWorld),sx:.2,sy:-.46,sz:-.02}},"pinch","i"),await E(.55);for(let i=1;i<=20;i++)e=1-lt(i/20),await E(.03);M.stick=0,z("tap",{g:.5,rate:2}),ge(12)}async function Xb(n){await BC(),z("mud0",{at:vn(1.2,.1,-1).toArray(),g:1}),z("clack",{at:vn(1,.2,-.4).toArray(),g:.8,rate:.7,delay:.5}),M.medicOn=.7;let e=[sn.x,.9,sn.z],t=async(p,d=.3)=>{sn.up=-.5,sn.turn=.5;let x=sn.voice=await Bn(p,"Medic",{at:e,g:1.9,wet:.4,ref:1.4},d);await E(x.len+d),sn.voice=null,sn.up=sn.turn=0};S.near=.75,F.hold=!n,F.held=!!n;let i=()=>Y.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";n||Jt(i(),()=>sl()[0],{first:.2,words:.8});let a=0,r=0,s=X.now,o=!1,l=0,c=0,h=0,f=X.now,u=()=>Tn(()=>({at:oe.at.clone().addScaledVector(oe.arm,-.032).add(G(0,.02,0)),up:G(0,1,.2),...m.late?{sx:.34,sy:-.42,sz:-.1}:{sx:.36,sy:-.46,sz:-.04}}),"grip","m");for(;a<6.4&&F.on;){await E(.04);let p=X.now,d=p-s;s=p,F.held?(o||(o=!0,r=p,u(),nt(),M.nod=0,M.brow=.3,ge(14),l=0),a+=d,a>1.2&&c<1&&(c=1,co("y_sunday",.2).then(async()=>{M.smile=.6,await ev("r_plates",.3),M.smile=.2})),a>2.4&&c<2&&(c=2,z("drag",{at:vn(.6,.1,.5).toArray(),g:1,rate:.9}),Je("(They push the stretcher in beside him.)","",2.4,2)),a>4.6&&c<3&&(c=3,z("drag",{at:vn(.6,.1,.5).toArray(),g:1,rate:.8}))):(o&&(o=!1,bn(),ge(10),p-r<.7&&!Y.assist&&Jt("Keep holding his hand",()=>sl()[0],{first:0,words:0})),l+=d,M.nod=Vn(.5,l*.22),M.brow=-.6,l>1.6&&p-h>6&&p-f>3&&(h=p,await t("d_hold",.1),s=X.now,Jt(i(),()=>sl()[0],{first:0,words:0})),p-f>26&&(F.held=!0))}nt(),await t("d_lift",.1),v.jolt=.5,z("grip",{at:vn(.5,.4,.8).toArray(),g:.8}),ge([20,40,60]),F.hold=!1,await je(1,.9),bn(),oe.hold=null,oe.on=!1,oe.k=0,Zo(0),Nh(!1),On("")}async function tv(){let e=-2.45,t=()=>{let s=.8+.012*an(sn.phase*2)*sn.go;Object.assign(M.litter||={},{x:e,y:s,z:-4.55,yaw:-dr/2}),Ph(M.litter),sn.x=e-1.42,sn.z=-4.55,ve.x=e+1.42,ve.z=-4.55};Object.assign(ft.outside,{p:[-.75,1.55,-1.75],at:[-2.35,1.02,-4.55]}),M.medicOn=M.medic=0,Nh(!1),On("carried"),Xt("outside"),ke(1,.8),xe("zinc",.3,.6),xe("water",.9,.8),fe.grip=!1,Mm(!1),Sm(!1),Va(-2.75,-4.55-.78,.35,{dead:.42,shine:.14}),fe.bow=fe.bowTo=1,fe.arm=fe.armTo=0,fa(e+1.42,-4.55,{aim:G(e-4,1.1,-4.55),wet:!0,lit:1.2,torch:!1,yaw:-dr/2,carry:1}),ve.up=0,Object.assign(sn,{mode:"carry",yaw:-dr/2,lit:1.1,was:null}),t(),Object.assign(Le,{on:!0,x:-9.6,y:1,z:-5.6}),Le.k=.8,Ps({moon:.5}),M.own=!0,M.beamTo=1.15,S.point=null,S.near=0;let i=async(s,o)=>{let l=0,c=X.now;for(let h=0;h<s/o;){await E(.016);let f=Vn(.1,X.now-c);c=X.now,h+=f,e-=f*o,t(),h>l&&(l+=.52,z("mud"+(F.foot=((F.foot||0)+1)%3),{at:[e+1.4,.05,-4.55],g:.8}))}};await je(0,1.2),await i(.75,.62),await E(.5),await se("The medic was with Ravi. Nobody was with Rahim.",2.8);let a=[e+1.4,1.55,-4.55];v.grab||Me(-2.45,1.22,-4.55-.4,1.2),ve.face=G(ie.it.x,1.4,ie.it.z),ve.hurt=.6,await gt("s_rahim",a,1.1,{g:2,ref:2.2}),fe.bowTo=0,await E(1.9),await gt("s_together",a,1.1,{g:2,ref:2.2}),ve.face=null,v.grab||Me(-3.4,1.1,-4.55,2.4);let r=!1;(async()=>{await E(1.1);for(let s=X.now,o=0;!r;){await E(.016);let l=Vn(.1,X.now-s);s=X.now;let c=pr(an(-dr/2-ie.it.yaw),ri(-dr/2-ie.it.yaw));ie.it.yaw+=c*Vn(1,l*2.6),!(Lh(c)>.9)&&(ie.it.x-=l*.8,(o+=l)>.55&&(o=0,z("mud1",{at:[ie.it.x,.1,ie.it.z],g:.8})))}})(),E(3.4).then(()=>je(1,1.8)),await i(4.2,.78),r=!0,Rf(),On(""),M.own=!1,ve.carry=0,fi(),await E(.2)}var Qi=null,Nb="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function HC(){Qi=new Ht;let n=(d,x,g,y,b=0,C=0)=>(d.position.set(x,g,y),d.rotation.set(C,b,0),d.layers.set(1),d.frustumCulled=!1,Qi.add(d),d);n(new Ve(qt(7,2.2),_n(Nb+`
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
    }`,{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e={value:0},t={value:.5},i={value:0};Qi.view=Qi.children[0].material,Qi.view.uniforms.pass=e,Qi.view.uniforms.lx=t;let a=new Map;function r(d,x,g,y,b,C=0,A=0,_=0){d.index&&(d=d.toNonIndexed()),d.rotateX(C).rotateY(A).rotateZ(_).translate(g,y,b),a.has(x)||a.set(x,[]),a.get(x).push(d)}let s=(d,x,g,y,b,C,A,_=.005,R=0,w=0)=>r(new gm(b,C,A,2,_),d,x,g,y,R,0,w),o=(d,x,g,y,b,C=0,A=0)=>r(new Uc(y,y,b,12),"steel",d,x,g,C,0,A),l=Math.PI/2,c=qt(3.8,2.4,40,16),h=c.attributes.position;for(let d=0;d<h.count;d++){let x=h.getX(d),g=h.getY(d);h.setZ(d,.048*Math.cos((x+.06)*5.8)+.008*Math.sin(33*x+3*g)-.064*g*g)}c.computeVertexNormals(),n(new Ve(c,_n(`
    uniform sampler2D tDet;
    uniform float pass;
    void main(){
      float fold=texture(tDet,O.xy*vec2(1.7,.34)).r;
      vec3 base=vec3(.013,.016,.011)*(.5+fold)*(.86+N.z*.4);
      o=vec4(grade(base*(.27+.58*pass)),1.);
    }`,{pass:e})),0,1.99,-.9,0,-l),s("canvas",0,1.9,-1.84,3.8,.39,.075,.032),s("canvas",0,.71,-1.84,3.8,.65,.072,.03);for(let d of[1.025,1.717])s("binding",0,d,-1.792,3.8,.042,.024),o(0,d+(d>1.5?.08:-.07),-1.74,.025,3.8,0,l);for(let d of[-1.55,-.48,.6,1.68]){s("canvas",d,1.38,-1.84,.132,.84,.08,.028);for(let g of[-1,1])s("binding",d+g*.058,1.37,-1.79,.022,.68,.015);o(d,1.28,-1.714,.026,1.06,-.09),o(d,1.87,-1.57,.026,.34,1.01),o(d,1.93,-.63,.026,1.65,l);for(let g of[1.08,1.65])s("web",d,g,-1.7,.093,.058,.087,.013),o(d,g,-1.65,.011,.012,l);let x=d+.158;s("web",x,1.84,-1.68,.048,.26,.024,.006,.15),s("steel",x,1.737,-1.64,.065,.048,.016),s("web",x-.009,1.668,-1.62,.043,.153,.014,.004,.22,-.13),o(x-.014,1.62,-1.596,.006,.009,l)}s("paint",0,.4,-1.47,3.65,.4,.5,.036);for(let d=-3;d<=3;d++){let x=.05+d*.46;s("seat",x,.628,-1.46,.458,.127,.53,.047),s("seat",x,.839,-1.625,.458,.308,.128,.048,-.14),s("binding",x,.653,-1.201,.404,.009,.011);for(let g of[.78,.88])s("binding",x,g,-1.56-(g-.84)*.14,.366,.006,.009);for(let g of[-1,1])o(x+g*.16,.555,-1.218,.012,.02,l)}for(let d of[-1,1]){o(0,.6+d*.14,-.5-d*.277,.018,3.4,0,l);for(let x of[-.18,.18])o(x,.6+d*.14,-.5-d*.277,.024,.055,0,l)}let f={steel:[.039,.045,.042],paint:[.037,.044,.033],canvas:[.057,.061,.037],binding:[.012,.014,.011],web:[.092,.084,.052],seat:[.028,.033,.025]};for(let[d,x]of a){let g=_n(`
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
      }`,{pass:e,lx:t,wetk:i});d==="seat"&&(g.defines.SEAT=1),n(new Ve(Tb(x),g),0,0,0)}let u=qt(3.4,.62,54,24),p=u.attributes.position;for(let d=0;d<p.count;d++){let x=p.getX(d),g=p.getY(d);p.setZ(d,(1-(g/.31)**2)*(-.036+.006*Math.sin(51*x+4*g)))}n(new Ve(u,_n(Nb+`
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
    }`,{pass:e})),0,.6,-.5,0,-1.1),Qi.wetk=i,Qi.position.set(60,0,0),We.add(Qi)}async function GC(n){for(let e=0;e<n;e++)z("jeep",{via:"head",g:.8}),await E(3.7)}async function _m(n=!1){Qi||HC(),Qi.visible=!0,ke(.5,.6),xe("zinc",.4,.6),xe("water",0,.6),mr(!1),M.beam=0,M.expo=2.6,Ps({moon:.2,spill:0,amb:.7}),Le.on=!1,Le.k=0,fi(),Xt("jeep"),fe.bow=fe.bowTo=.15,Va(60.05,-1.44,.9,{y:-.4,gain:.59,lit:.5});let e=!0,t=!1,i=0;(async()=>{for(;e;)z("jeep",{via:"head",g:.85}),await E(3.6)})(),(async()=>{for(;e;)v.shake=cc(v.shake,.05+Lf()*.07),await E(.35+Lf()*.5)})();let a=s=>{Qi.view.uniforms.pass.value=s},r=async(s=1)=>{for(let o=0;o<=1;o+=.022)i=s*an(o*dr)**2,a(i),Qi.view.uniforms.lx.value=-.1+1.2*o,M.beamAt.set(58.7+2.7*o,1.75,-.55),M.beamAim.set(60.05,1.12,-1.42),M.beam=M.beamTo=i*.8,await E(.03);a(0),M.beam=M.beamTo=0};Qi.wetk.value=0,n&&await VC(),await je(0,1.2),se("Sergeant was driving. He kept looking in the mirror, at the seat across from me.",4),await r(),await E(1.2),jy(1.6,3),await r(),await E(.6),await se("We drove past our bunk, and the third door, to the medical centre.",2.8),ie.it.on=!1,Qi.wetk.value=1,z("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),z("drip",{at:[60,.6,-1.3],g:1}),await se("When I looked back at Rahim, his seat was empty, and soaking wet.",3.6),await je(1,1.4),e=!1,Qi.visible=!1,await E(.4)}async function WC(){oe.cold=!0,await se("His hand was cold.",2.2),xe("night",.1,1),F.see=!0,F.tapped=!1,Jt("Tap Ravi to wake him",G($t.x,.66,$t.z),{words:.4}),await lc(()=>F.tapped),F.see=!1,nt(),z("cloth",{at:[$t.x,.6,$t.z],g:1.1}),ge([18,60,18]),v.jolt=.12,co("y_ravi",.6),await E(.5),z("cloth",{at:[$t.x,.6,$t.z],g:1.2,rate:.9}),ge([24,50,24]),v.jolt=.16,await E(1.7),sn.work=G(0,.42,.4),Me(sn.x,1.02,sn.z,1.1),sn.up=-.95,sn.turn=.55,await E(1.3);let n=!0;(async()=>{for(let i=0;n;i+=.03)sn.turn=.55+.3*an(i*4.2)*cc(0,1-i/2.4),await E(.03)})(),await se("I looked at the medic. He shook his head.",3.4),n=!1,sn.up=-.1,sn.turn=0,dt("kneel",1.2),await E(1),bn();let e=yf(0,0),t=re.ravi_slump.geometry;if(e){Object.assign(ft.other,{p:[e.at.x-.17,.6,e.at.z-.3],at:[e.palm.x,e.palm.y,e.palm.z]});let i=(a,r)=>{let s=yf(a,r);oe.at.copy(s.at),oe.arm.copy(s.arm),oe.lone=r>.02||a>.9?{at:s.palm.clone().addScaledVector(s.along,-.023),along:s.along}:null};oe.on=!1,oe.k=0,i(0,0),M.beamTo=.62,S.point=oe.at,dt("other",1.6),await se("His other hand was closed around something.",2.6);for(let a=1;a<=26;a++)i(a/26,0),await E(.03);F.open=!0,F.tapped=!1,Jt("Tap his hand to open it",()=>sl()[0],{words:1.6}),await lc(()=>F.tapped),F.open=!1,nt();for(let a=1;a<=40;a++)i(1,lt(a/40)),await E(.03);ge(14),await E(.8)}else{let i=G(.117,.112,1.107),a=G(.62,.42,.62).normalize(),r=G(0,1,0);r.addScaledVector(a,-r.dot(a)).normalize();let s=dr*.94,o=l=>{oe.arm.copy(a),oe.at.copy(i).addScaledVector(a,-.018),oe.up.copy(r).applyAxisAngle(a,l)};t.setDrawRange(0,t.parts[1]),Object.assign(oe,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),o(0),M.beamTo=.5,dt("other",1.6),await se("His other hand was closed around something.",2.6);for(let l=1;l<=26;l++)o(s*lt(l/26)),await E(.03);oe.show=[!0,!1],F.open=!0,F.tapped=!1,Jt("Tap his hand to open it",()=>sl()[0],{words:1.6}),await lc(()=>F.tapped),F.open=!1,nt();for(let l=1;l<=34;l++)oe.open=lt(l/34),await E(.03);ge(14),await E(.8)}if(e&&oe.lone){let i=oe.lone,a=G(0,0,0).crossVectors(i.along,yf(1,1).up).normalize().multiplyScalar(.0125);a.dot(oe.arm)<0&&a.negate(),await se("It was his match.",1.9),await qb(()=>({p:i.at.clone().add(a),d:i.along.clone()})),i.beside=a,bn(),await E(.7),await se("It was as long as mine.",2.6)}else await se("His match. It was as long as mine.",3.2);await se("He never broke one. He just wanted me to go first.",4),await je(1,1.8),oe.lone=null,oe.on=!1,oe.k=0,yf(0,0),S.point=null,t.setDrawRange(0,t.parts[0])}var{random:Ff,max:Uh,min:uc,abs:Kb,PI:Uf,sin:gr,cos:Fh,atan2:Nf,hypot:qC}=Math,Yb=G(0,1,0),cl=[.2,1,.15],Re={};async function Ni(n,e=.45,t={}){let i=await Bn(n,"Ravi",{at:Re.voice||cl,g:2.1,wet:.15,ref:1.2,face:!!M.pose,...t},e);M.voice=i,await E(i.len+e),M.voice=null}var yr=async(n,e=.35)=>{let t=await Bn(n,"You",{via:"head",g:1},e);await E(t.len+e)},Oh=(n,e=!0)=>{S.flash=n,E(.1).then(()=>{S.flash=n*.75}),E(.22).then(()=>{S.flash=Uh(S.flash,n*.9)}),e&&z("thunder"+(Ff()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Jb=n=>{Object.assign(S.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},av=()=>Yo(-.068+.03*Re.k,-.132+.007*Re.k,-.43);function XC(){let n=()=>(Re.lit?G(-.42,.9,-.05):G(-.92,.34,-.12)).normalize().transformDirection(ne.matrixWorld);M.stick=1,Tn(()=>{let e=M.at.clone().addScaledVector(n(),-.046);return M.base=e,{at:e,up:Re.lit?G(.75,.55,.35).transformDirection(ne.matrixWorld):G(-.3,1,.2),sx:Re.lit?.44:.3,sy:Re.lit?-.56:-.46,sz:Re.lit?-.12:-.02}},"pinch","i")}var YC=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,a=!1;return{move(r,s){t||!Re.strike||(i=Uh(i,Math.hypot(r-n.x0,s-n.y0)/e),Re.k=.8-1.65*Ut(i),!a&&i>.18&&(a=!0,z("strike",{at:[.95,.95,.45],g:1,rate:.95+Ff()*.1}),ge(10)),i>=1&&(t=!0,Re.struck=!0))},up(r){if(!(t||!Re.strike)){if(Re.k=.8,Y.assist&&!r?.cancelled){t=!0,a||z("strike",{at:[.95,.95,.45],g:1}),Re.struck=!0;return}r?.cancelled||!a||(Re.tries++,M.flame=.95,ge(12),Li("Swipe farther across the box",1/0))}}}};Ho([{id:"strike",when:()=>M.on&&Re.strike,hit:()=>.001,grab:YC},{id:"draw",when:()=>M.on&&Re.draw,hit:()=>.001,grab:n=>{let e=r=>{let s=_s(r),o=Js(s);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Re.pick>=0||t[i]>86)return Re.pick<0&&Li("Touch either red match head",1/0),{move(){},up(){}};Re.pick=i,e6(i),ge(8),nt();let a=r=>{Re.pulled=Uh(Re.pulled,r),oe.pull[i]=Re.pulled};return Re.pulled=0,oe.pull[1-i]=0,{move(r,s){Re.draw&&a(Ut(qC(r-n.x0,s-n.y0)/uc(96,innerHeight*.13),0,.98))},async up(r){if(Re.draw){if(r.cancelled){oe.pull[i]=Re.pulled=0,Re.pick=-1,bn(),Li("Touch either red match head",1/0);return}for(;Re.draw&&Re.pulled<1;)a(uc(1,Re.pulled+.08)),await E(.03)}}}}}]);async function Em(){for(let o in Re)delete Re[o];Object.assign(Re,{k:.8,tries:0}),m.phase="hut";let n=Mh(),e=!1;if(await Ai("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await Oe(()=>e,14),e!=="yes")return;vf(),Ko(!0),ei(it.mesh.material,.46,.38,.33),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),On("lean"),Jb({moon:.3,spill:.22}),Object.assign(S.L,S.T),Xt("hut"),xe("fan",0,.1),xe("zinc",1,1.2),xe("water",.35,1.2),xe("rain",.7,1),xe("rainOut",0,.1),xe("night",.8,1),v.onStep=()=>M.on&&z("mud"+(Re.step=((Re.step||0)+1)%3),{at:[v.p.x,.05,v.p.z],g:.9}),await je(0,1.5),await se("My buddy Ravi and I told Sergeant we were going to pee. Then we went across the drain, to smoke in the range hut.",4.2),await Ni("h_light",.3),M.box=!0;for(let o=0;o<=12;o++)M.boxK=o/12,await E(.03);M.at.copy(av()),Re.lit=!1,XC(),Re.strike=!0;let t=X.now,i=!1;for(;!Re.struck;)M.at.copy(av()),!i&&X.now-t>.6&&!Re.tries&&(i=!0,Jt("Swipe across the box",()=>M.at,{first:0,words:1})),await Oe(()=>Re.struck,.001);Re.strike=!1,nt(),z("flare",{at:[.9,1,.45],g:1.1}),ge([10,20,30]),M.flame=1.6,M.flameTo=1,Re.lit=!0,M.expo=2;let a=av(),r=G(.375,.925,.285);await E(.45);for(let o=1;o<=40;o++)M.at.lerpVectors(a,r,lt(o/40)).y+=.05*gr(o/40*Uf),o===8&&(M.box=!1),await E(.028);await E(.2),M.emberTo=1,z("puff",{at:cl,g:.5,rate:1.5}),await E(.7),M.emberTo=.5;let s=G(.6,1,.33);for(let o=1;o<=24;o++)M.at.lerpVectors(r,s,lt(o/24)),await E(.03);z("puff",{at:cl,g:.8}),await se("One match, two cigarettes. Two matches left in the box.",3.2),M.flameTo=.55,await E(.25),M.flame=0,M.flameTo=0,z("fizz",{at:[.6,1,.3],g:.8}),M.stick=0,bn(),await E(.2),On(""),await E(.3),On("sit"),M.expo=2.5,z("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])S.tubeF=o,S.L.tube=S.T.tube=1,await E(.07);z("tap",{at:[-.3,.6,.5],g:.9}),await E(.3),S.tubeF=1,await E(.3),n3(),fc(...ZC,{gain:.07,dead:.95}),Re.flash=!0,M.smile=.35,M.tilt=.035,M.arm=-.22,M.brow=.3,M.glance=.38,v.grab||Me(...re.hutphone.position.toArray(),1.1),await E(.8),await yr("y_phone",.25),M.smile=.7,M.arm=-.5,await Ni("h_phone",.5),M.glance=0,n6(),await E(.4),M.smile=0,M.brow=.5,M.tilt=-.07,M.rub=0,await se("Ravi\u2019s right shoulder was hurt. If he reported sick, he couldn\u2019t go home tomorrow. So I carried his gun.",4.6),await yr("y_gun",.25),M.smile=.8,M.brow=-.2,M.tilt=.05,await Ni("h_stupid",.7),M.smile=.35,M.brow=.5,M.nod=.1,await Ni("h_thanks",.8),M.nod=0,M.emberTo=1,z("puff",{at:cl,g:.5}),await E(1),M.emberTo=.45,M.smile=.85,M.arm=-.5,await Ni("h_sunday",.8),uo(),Re.flash=!1,await $b(),await Qb(),await e3(),await t3(),await i3()}async function $b(){M.smile=.3,M.brow=.4,M.arm=-.3,await Ni("h_door",.2),await yr("y_dont",.2),JC(),M.tilt=.05,await Ni("h_last",.3),rv(0),await yr("y_then",.2),M.smile=0,M.brow=.2,M.glance=.3,await Ni("h_found",.4),rv(1),M.glance=0,M.brow=.6,M.arm=-.6,M.tilt=-.06,xe("zinc",.55,1),xe("night",.3,1),KC(),await Ni("h_face",.6),rv(2),await yr("y_third",.3),M.smile=.1,M.brow=.1,M.glance=-.42,await Ni("h_third",.5),M.glance=0,await yr("y_shut",.3)}var ZC=[-9.2,-12.2],jb=[[-7,-9.4],[-4.8,-6.65],[-3.05,-4.3]];function fc(n,e,t={}){Object.assign(ie.it,{on:!0,x:n,z:e,yaw:Math.atan2(ne.position.x-n,ne.position.z-e),y:0,lit:.5,warm:0,gain:.1,rx:0,rz:0,dead:.9,shine:0,...t}),re.fig_it.layers.enable(1),S.stay=!0}var uo=()=>{ie.it.on=!1,S.stay=!1};async function rv(n){Re.near>n||ie.it.on||(Re.near=n+1,Re.flash=!0,fc(...jb[n]),fe.bow=fe.bowTo=.9,await E(.05),Oh([.5,.6,.75][n],n>1),await E(.42),Y.sway||await Oe(()=>Te.flash.value<.09,3),uo(),Re.flash=!1)}async function KC(){if(ie.it.on)return;let[n,e]=[-2.55,-2.72],t=X.now,i=()=>Fh(v.yaw+v.ox-Nf(v.p.x-n,v.p.z-e));Re.flash=!0,fc(n,e,{gain:.075,dead:.95,shine:.3}),fe.bow=fe.bowTo=.9,await E(4.6),fe.bowTo=0,ct(.14,1.2),ge([14,300,14]),await Oe(()=>!M.on||i()>.992||X.now-t>9),ct(0,.8),uo(),Re.flash=!1}async function JC(){Re.watch=!0,Re.near=0;let n=9,e=0,t=0,i=0;mr(!0),M.beamTo=1.35,z("torch",{via:"head",g:.7}),ge(8),E(.9).then(()=>{Re.watch&&Jt("Drag to shine your torch outside",null,{words:.2,secs:6})});let a=(r,s,o)=>Fh(v.yaw+v.ox-Nf(v.p.x-r,v.p.z-s))>o;for(;Re.watch&&M.on;){if(await E(.05),Re.flash){n=0;continue}let[r,s]=jb[uc(Re.near,2)],o=a(r,s,.84);if(ie.it.on){if(a(r,s,.972)&&Kb(v.oy+v.pitch)<.45?(e+=.05,e>.12&&!t&&(t=1,nt(),ge([12,50,20]),z("heart",{via:"head",g:.5}),ct(.16,.1))):!o&&e&&(e=9),e>(Y.sway?.85:1.3)){Re.near++;for(let l of[.2,1.2,.1,0,0])M.beamTo=l,M.beam=l,await E(.05);uo(),z("torch",{via:"head",g:.4}),await E(.22),M.beamTo=1.35,ct(0,1.5),e=t=0,n=-1.2}}else{n=o?uc(n,0):n+.05,i=o?i+.05:0;let l=i>2&&Re.near<3;if(l){i=0;for(let c of[.3,1.1,.1,0,0,0])M.beamTo=c,M.beam=c,await E(.05);z("torch",{via:"head",g:.4})}(l||n>.7)&&Re.near<3&&Re.watch&&(fc(r,s,{gain:.05,dead:.9}),fe.bow=fe.bowTo=.9,e=t=0),l&&(await E(.2),M.beamTo=1.35,v.grab||Me(r,1.1,s,.8))}}uo(),ct(0,.8)}async function $C(){let[n,e]=[-.46,-.62];for(let[r,s]of[[0,0],[1,.5]])z("wet"+r*2,{at:[n-.3+r*.2,.05,e-.5+r*.35],g:1.5,ref:.8,delay:s});ge([12,480,16]),await E(.55),v.grab||Me(-.16,1.14,-.24,.75),await E(.95),jC(!0),fc(n,e,{gain:.24,shine:1,dead:.95,lit:.9}),fe.bow=fe.bowTo=.42;let t=Math.cos(ie.it.yaw),i=gr(ie.it.yaw),a=G(-.04-n,-.34,-.16-e).normalize();fe.side="R",fe.aim.set(a.x*t-a.z*i,a.y,a.x*i+a.z*t),fe.arm=fe.armTo=.86,Oh(1.15),z("inhale",{at:[n,1.3,e],g:1.3,ref:.8}),ct(.4,.05),ge([30,40,90]),Y.sway&&(v.jolt=.45),await E(.42),S.flash=.95,await E(.34),Y.sway||await Oe(()=>Te.flash.value<.09,3),uo(),fe.arm=fe.armTo=0,fe.side="L",ct(0,1.4),await E(.35)}var ll=null;function jC(n){if(!ll){if(!n)return;let e=[],t=[],i=[],a=[],r=[];for(let[s,o,l]of[[-.86,-1.2,.35],[-.5,-.98,.3],[-.58,-.66,.55],[-.36,-.58,.55]])for(let[c,h,f]of[[.045,.048,.078],[-.075,.037,.042]]){let u=e.length/3,p=16,d=(x,g)=>{let y=x*(1+.08*gr(g*5+s*40)),b=Fh(g)*h*y,C=c+gr(g)*f*y;e.push(s+b*Fh(l)+C*gr(l),.022,o-b*gr(l)+C*Fh(l)),t.push(0,1,0),i.push(0,0),a.push(9,9,9,255)};d(0,0);for(let x=0;x<p;x++)d(1,x/p*2*Uf),r.push(u,u+1+(x+1)%p,u+1+x)}ll=new Ve(qn(new Float32Array(e),new Float32Array(t),new Float32Array(i),new Uint8Array(a),new Uint16Array(r)),pn({vcol:!0,live:1})),ai(ll.material),ll.material.uniforms.gain.value=.22,ll.frustumCulled=!1,ll.layers.set(1),We.add(ll)}ll.visible=!!n}async function Qb(){Re.watch=!1,nt();for(let n of[.3,1.1,.1,.6,0])M.beamTo=M.beam=n,await E(.07);mr(!1),z("torch",{via:"head",g:.5,rate:.9}),Re.listening=!0,M.smile=.2,M.glance=-.42,xe("zinc",.3,.5),xe("rain",.25,.5),await dt("field",1),await E(.6),fc(-.35,-3.3,{shine:.8}),fe.bow=fe.bowTo=1,Oh(1),ge(22),await E(.5),fe.bowTo=0,S.flash=.8,await E(.5),S.flash=.9,ge([14,60,30]),await E(.55),Y.sway||await Oe(()=>Te.flash.value<.09,3),uo(),await E(.5),await $C(),await yr("y_people",.1),mr(!0),M.beamTo=1.35,z("torch",{via:"head",g:.7}),v.grab||Me(-.5,.3,-.95,1.1),M.glance=-.3,await Ni("h_where",.4),await se("There were wet bootprints behind him.",2.4),mr(!1),z("torch",{via:"head",g:.5,rate:.9}),qr(),dt("talk",.8),M.glance=0,xe("zinc",1,.8),xe("rain",.7,.8),Re.listening=!1,await E(.8)}async function e3(){M.smile=0,M.brow=.4,await yr("y_plank",.3),M.glance=.6,await Ni("h_twenty",.4),M.glance=0,await se("There were only two old planks over the drain. The rain was filling it up.",4),await yr("y_first",.2),M.brow=-.3,await Ni("h_first",.15),await yr("y_you",.15),M.brow=.6,M.smile=.4,await Ni("h_draw",.4),M.glance=-.8,M.arm=-.7,S.tubeF=.25,z("cloth",{at:cl,g:.6}),z("tap",{at:cl,g:.6,rate:1.9,delay:.7}),await se("He turned away to break it.",2.4),S.tubeF=.7,M.glance=0}async function t3(){let n=G(.62,.84,.16),e=0;M.glance=0,M.brow=.2,S.tubeF=.42,v.drawn=!1,dt("draw",1.5),Object.assign(oe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),oe.hold=()=>{let r=Zo(e,!0);oe.at.copy(r.at).addScaledVector(r.arm,-.018),oe.arm.copy(r.arm),oe.up.copy(r.arm).cross(Yb).normalize().lerp(Yb,1-e)},z("cloth",{at:cl,g:.5});for(let r=1;r<=24;r++)e=lt(r/24),await E(.03);QC(),await E(1.9),Re.draw=!0,Re.pick=-1,Re.pulled=0,E(.6).then(()=>{Re.draw&&Re.pick<0&&Jt("Pull out one match",()=>_s(0).lerp(_s(1),.5),{first:0,words:1.2})}),await Oe(()=>Re.pulled>=1),Re.draw=!1,nt(),M.gaze=oe.at,v.drawn=!0;let t=Re.pick,i=_s(t);oe.show[t]=!1,ge(16),z("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let a=Yo(.015,-.024,-.38);M.at.copy(i),M.base=null,t6();for(let r=1;r<=20;r++)M.at.lerpVectors(i,a,lt(r/20)),await E(.03);oe.pull[1-t]=-.9,await E(.5),z("cloth",{at:cl,g:.4});for(let r=23;r>=0;r--)e=lt(r/24),r===15&&(oe.on=!1,oe.k=0,oe.hold=null,oe.show=[!1,!1]),r<=15&&Zo(e,!1),await E(.03);M.gaze=null,await se("I got the long one. So I went first.",2.2),await Ni("h_lucky",.3),M.gaze=G(.52,.3,.3),E(1).then(()=>{M.gaze=null}),await se("He closed his hand over the other one. He didn\u2019t show me.",3.4);for(let r=1;r<=14;r++)M.at.lerpVectors(a,Yo(.12,-.42,-.3),lt(r/14)),await E(.03);M.stick=0,bn(),z("cloth",{via:"head",g:.3}),oe.show=[!1,!1],oe.on=!1,oe.k=0,oe.hold=null,Zo(0),await dt("hut",1.2)}async function QC(){let n=()=>ne.position.clone(),e=G(3.6,1.3,-3.4),t=X.now,i=()=>!oe.on||v.drawn||Re.pick>=0;M.gaze=oe.at,await Oe(i,1.5);for(let a=0;!i()&&(M.gaze=n(),await Oe(i,a?1.6+Ff()*1.8:1.3),!i());a++)M.gaze=a%2?oe.at:e,M.glance=a%2?0:.1,await Oe(i,a%2?.7:.55),M.glance=0;v.drawn||(M.gaze=oe.at)}var e6=n=>Tn(()=>({at:_s(n).add(G(0,.001,0)),up:G(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),t6=()=>{M.stick=1,Tn(()=>{let n=G(-.3,.95,.05).normalize().transformDirection(ne.matrixWorld);return M.base=M.at.clone().addScaledVector(n,-.046),{at:M.base,up:G(1,.25,.35).transformDirection(ne.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},n6=()=>{v.grab||Me(.19,.99,.2,1.25)};async function n3(){for(;M.on&&M.pose==="sit"&&S.T.tube&&(await E(5+Ff()*6),!!S.T.tube);)Re.listening||(S.tubeF=.25,await E(.07),S.tubeF=1,await E(.09),S.tubeF=.5,await E(.05),S.tubeF=1)}async function i6(){for(let n=0;n<3.2&&M.on;n+=.03)K1(n<.3?n/.3:n<1.5?1:1-lt((n-1.5)/1.7)),await E(.03);K1(0)}async function i3(){z("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),Je("(A whistle, from the track.)","",2,2),M.smile=0,M.brow=-.6,M.glance=.65,await E(1.1),v.grab||Me(4,1.1,-5,1.6),await gt("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),S.T.tube=0,S.tubeF=0,z("torch",{at:[-.3,.6,.5],g:.9}),M.emberTo=M.ember=0,M.torch=!1,On(""),Re.phase="cross",v.breath=2.4,M.expo=3,await dt("hutout",1.1),xe("zinc",.35,.6),xe("rain",1.6,.4),xe("water",1.1,.4),M.beamAt.set(3.6,1.35,-2.1),M.beamAim.set(4.3,.05,-2.3),M.beamTo=1.4,await se("Ravi was right behind me.",2),await dt("plank",1.4),z("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await dt("across",1.5),Oh(1.2,!1),z("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let r of[3.2,2.4,2.9,1.7])S.flash=r,await E(.09);z("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Je("(Behind you, wood snaps.)","",2.4,2),v.shake=.5,ge([30,40,60]),M.beamTo=0,zf(!0),await E(1.1),Re.voice=[4.1,-.7,-1.9];let n=v.ox,e=()=>Kb(v.ox-n)>.2,t=()=>Math.cos(v.yaw+v.ox-Math.atan2(v.p.x-4.1,v.p.z+1.9))>.45,i=Ni("h_lee1",.6,{g:2.4,ref:1.8});i.then(()=>{!t()&&!e()&&Jt("Drag to look back",null,{words:.1,secs:7})}),await Oe(()=>t()||e(),4.6),!t()&&e()&&(v.lock=!0,Me(4.1,-.35,-2.2,1.5,!0),v.glance.on=!0,await Oe(t,2.6),v.lock=!1),await i;let a=t();a&&(nt(),i6(),Me(4.1,-.35,-2.2,1.1),await se("The lightning was so bright, I couldn\u2019t see anything.",1.9)),await Ni("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),nt(),a&&(m.sawDrain=!0,Me(4.1,-.35,-2.2,.6),await se("When I could see again, Ravi wasn\u2019t there.",2.8)),dt("flee",9),await se("He shouted my name twice. I don\u2019t think anybody else heard.",3.4),await se("I told myself he\u2019d catch up.",2.4),await se("I was scared. So I ran.",2.4),ct(.2,.6),await s6()}function a6(){let n=new Ht,e=[26,26,27],t=(i,a,r,s,o,l=0,c=e,h=8)=>{let f=nn([[0,-a/2,0],[0,a/2,0]],i,c,h);f.position.set(r,s,o),f.rotation.x=l,n.add(f)};return t(.008,.24,0,.47,0),t(.024,.3,0,.22,0,0,[32,32,33],10),t(.026,.2,0,-.03,0,0,e,4),t(.008,.15,0,0,.055),t(.007,.05,0,.07,.035,Uf/2),t(.007,.05,0,-.07,.035,Uf/2),t(.017,.15,0,0,-.085,1.25,e,4),t(.015,.1,0,-.1,-.055,1,e,4),t(.024,.27,0,-.27,-.012,.06,[32,32,33],4),n.traverse(i=>{i.layers.set(1),i.frustumCulled=!1,i.material&&ai(i.material)}),We.add(n),n}var Am,Zb=0;function sv(n){let e=++Zb;if(!n){Am?.forEach(s=>{s.p.root.visible=!1,s.gun.visible=!1});return}if(!ht.men.length)return;Am||=ht.men.slice(0,4).map(s=>({p:s,gun:a6()}));let t=G(Le.x-v.p.x,0,Le.z-v.p.z).normalize(),i=G(-t.z,0,t.x),a=v.p.clone(),r=X.now;Am.forEach((s,o)=>Object.assign(s,{d:[1.95,2.45,3.1,3.7][o],s:[-.68,.8,-.82,.98][o],off:[6.4,5.4,4.2,3.4][o],yaw:Nf(t.x,t.z)+[1.9,-1.7,.5,-.6][o],n:Ff()*6})),(async()=>{let s=X.now;for(;e===Zb;){let o=X.now-r,l=X.now-s;s=X.now,Am.forEach((c,h)=>{let f=Uh(0,o-c.off),u=uc(1,f*1.6),p=a.clone().addScaledVector(t,c.d+f*2.1).addScaledVector(i,c.s+f*(c.s<0?-.35:.35)),d=c.p,x=u?0:Uh(0,gr(uc(1,Uh(0,(o-.3-h*.5)/1.1))*Uf));d.hut||d.place(!0),d.root.visible=c.gun.visible=f<2.6,!(f>=2.6)&&(u&&(c.yaw+=Math.atan2(gr(Nf(t.x,t.z)-c.yaw),Fh(Nf(t.x,t.z)-c.yaw))*uc(1,l*6)),d.root.position.set(p.x,0,p.z),d.root.rotation.set(0,c.yaw,0),c.phase=(c.phase||c.n)+l*9*u,d.pose(g=>{rr({bow:.1+.35*x,lean:.1*u+.008*gr(o*2+c.n),sway:.4*gr(o*.7+c.n),turn:u?0:.3*gr(o*.5+c.n),go:u,phase:c.phase})(g);let y=1.1-.3*x+.015*gr((c.phase||0)*2)*u;g.arm("R",G(-.13,y,.25),G(-.7,-1,-.2)),g.palm("R",G(.7,.3,.55),G(.4,-.2,.8)),g.fingers("R",.9,1,.9,.4),g.arm("L",G(.15,y+.17,.27),G(.8,-1,-.1)),g.palm("L",G(-.6,.5,.5),G(-.5,-.3,.8)),g.fingers("L",.9,1,.9,.4),c.y=y}),d.root.updateMatrixWorld(),c.gun.position.set(.01,c.y+.09,.315).applyMatrix4(d.root.matrixWorld),c.gun.quaternion.copy(d.root.quaternion).multiply(r6),d.look.set(.12,0,0),d.each(g=>{g.grin.value=0,g.gain.value=.36,g.probe.value.set(.9,.1,.3),g.soaked.value=.9}))}),await E(.016)}})()}var r6=new Wt().setFromEuler(new Za(0,0,-1.02));async function s6(){for(let a=0;a<7;a++)z("mud"+a%3,{via:"head",g:.7,delay:a*.27});await je(1,.5),await E(1.5),Re.voice=null,Xt("track"),Le.on=!0,Object.assign(Le,{x:v.p.x+4.4,y:1.62,z:v.p.z-.9}),Le.k=1,fa(v.p.x+3,v.p.z-.62,{aim:G(v.p.x+2,.9,v.p.z+.5),wet:!0,lit:1.25,pace:1.4}),S.beam=null,M.beamAt.set(v.p.x-1.5,1.75,v.p.z+.5),M.beamAim.set(v.p.x+2.4,1.35,v.p.z-.52),M.beamTo=.6,sv(!0);for(let a=0;a<4;a++)z("clack",{at:[v.p.x+1.4,.4,v.p.z+.5-a*.4],g:.5,delay:.3+a*.5,rate:.8});await je(0,.6),Je("(Back at the track. Everybody is grabbing a rifle. Goh has the machine gun.)","",2.4,2),await E(1.2);let n=[v.p.x+2.2,1.6,v.p.z-.5];ve.aim.set(v.p.x+2.4,1,v.p.z-1.2),await gt("s_count",n,.15,{ref:3}),ve.aim.set(v.p.x+1,.15,v.p.z-.1),ve.face=v.p.clone(),di([v.p.x+1.75,v.p.z-.38]),ge(12),v.grab||Me(v.p.x+1.75,1.5,v.p.z-.38,1.2),await gt("s_here",n,.1,{ref:3}),ct(0,1),await se("I hadn\u2019t seen Ravi cross. If I told Sergeant that, he\u2019d know we\u2019d been smoking. Ravi had to be right behind me.",3.6);let e=!1,t=async()=>{for(;!e;)await Oe(()=>e,6),e||await gt("s_here",n,.1,{ref:3})};t(),await Kn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"},{t:"Look back for him first",id:"look",act:!0}])==="look"&&(e=!0,Me(v.p.x-2,1.3,v.p.z+.2,.7),await E(.9),Je("(Only rain. Nobody\u2019s there.)","",1.2,2),await E(1.6),fc(v.p.x-3.1,v.p.z+.42,{gain:.07,dead:0}),fe.bow=fe.bowTo=1,ge(18),Oh(.75,!1),await E(.95),await se("Somebody was behind me in the rain. I thought it must be Ravi.",2.8),uo(),qr(),m.looked=!0,ja("track"),e=!1,await gt("s_here",n,.1,{ref:3}),Me(v.p.x+1.75,1.5,v.p.z-.38,.7),await E(.3),t(),m.honest=await Kn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"},{t:"\u201CI can\u2019t see him, Sergeant!\u201D",id:"cant"}])==="cant"),e=!0,m.lied=!0,ge(20),await yr(m.honest?"y_cantsee":"y_here",.25),m.honest&&await gt("s_behind",n,.1,{ref:3}),ke(.35,.3),Object.assign(ie.ravi,{on:!0,x:v.p.x-.7,z:v.p.z-.12,yaw:1.4,y:0,lit:.9,warm:0,gain:.16,rx:0,rz:0,dead:.25,shine:.9}),re.fig_ravi.layers.enable(1),S.stay=!0,S.beam=null,z("mud1",{at:[v.p.x-.8,.1,v.p.z-.1],g:1}),xe("rain",.5,.2),xe("night",.1,.2),await E(.6),z("inhale",{at:[v.p.x-.35,1.55,v.p.z-.06],g:1.1,ref:.5}),z("drip",{via:"head",g:.7,delay:.7}),Je("(Somebody is breathing, right behind you.)","",2.8,2),await E(1.3),Jt("Turn around",null,{words:.3});let i=()=>{let a=v.yaw+v.ox,r=Math.atan2(-(ie.ravi.x-v.p.x),-(ie.ravi.z-v.p.z));return Math.cos(a-r)>.86};await Oe(i,5)||Me(ie.ravi.x,1.45,ie.ravi.z,1.5),await Oe(i,4),nt(),ge([14,60,14]),ie.ravi.yaw=Math.atan2(v.p.x-ie.ravi.x,v.p.z-ie.ravi.z),z("heart",{via:"head",g:.6}),ct(.26,.1),await E(1.5),Oh(.5,!1),await E(.35),m.honest&&(await E(.9),await se("I couldn\u2019t see his face. I said it anyway.",2.2),await yr("y_here",.3)),M.beamAt.set(v.p.x+.9,1.75,v.p.z-.5),M.beamAim.set(ie.ravi.x,1.5,ie.ravi.z),M.beamTo=.17,Object.assign(ie.ravi,{gain:.44,lit:.85,dead:0,shine:0}),ct(0,.6),xe("rain",1.6,.8),xe("night",1,.8),await E(.9),Je("(Ravi. Soaking wet.)","",2.6,0),z("cloth",{at:[ie.ravi.x,1,ie.ravi.z],g:.8}),z("clack",{at:[v.p.x+.3,.6,v.p.z],g:.8,rate:.8,delay:1}),await E(2.9),await gt("s_eight",n,.2,{ref:3}),ke(1,1),await je(1,.8),sv(!1),fi(),re.fig_ravi.layers.disable(1),ie.ravi.on=!1,S.stay=!1,Le.on=!1,Le.k=0;for(let a=0;a<8;a++)z("mud"+a%3,{via:"head",g:.6-a*.05,delay:a*.26});Tm(),await E(.5),await se("He picked up the last rifle and ran behind me. I never asked him how he got across.",3.8)}var a3=()=>{sv(!1),fi(),M.on&&Tm()},r3=()=>Re.strike?M.at.clone():Re.draw?_s(0).lerp(_s(1),.5):null;function Tm(){ei(it.mesh.material),uo(),qr(),oe.hold=null,oe.on=!1,oe.k=0,Ko(!1),v.onStep=null,v.breath=1,ni(null),bn(),M.stick=0,M.box=!1,M.near=M.extra=!1,M.mid=null,M.beam=M.beamTo=0,S.tubeF=1,On(""),xe("zinc",0,.4),xe("rain",1,.6),xe("rainOut",1,.4),xe("night",1,.6),xe("fan",1,.6),Object.assign(S.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(S.L,S.T)}async function s3(n){for(let t in Re)delete Re[t];Object.assign(Re,{k:.8,tries:0}),m.phase="hut",await Mh(),vf(),Ko(!0),ei(it.mesh.material,.46,.38,.33),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),On("sit"),Jb({tube:1}),Object.assign(S.L,S.T),Xt("hut"),xe("fan",0,.1),Te.shut.value=0,n3(),n==="tale"&&(await $b(),n=0);let e=[Qb,e3,t3,i3];for(let t of e.slice(n))await t()}var Yr=n=>document.querySelector(n),Of=()=>{},l3=n=>{Of=n},Cm={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said that was impossible. He\u2019d just been home for dinner. In our bunk, his bed was empty. It was soaking wet.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me twice, and he called me twice. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found Ravi. In our bunk, his bed was empty and soaking wet. That phone had one wire. It could never have been a wrong number.","You let him answer the phone, both times."],both:["Both of us","Sergeant went back for his buddy after nine years. I went back for mine after nearly three hours. We were both too late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]},o6={match:" By then you knew which one was Ravi, because of the match.",asked:" You\u2019d asked them both, and only one of them sounded like Ravi.",none:" You never asked them anything first."};function l6(n){let e=r=>Y.ways.includes(r),t=r=>Y.found.includes(r),i=m.askedBefore||m.asked?.size||m.caught,a={wrong:i?null:["You never asked either of them anything.","retry"],nobody:i||m.first==="let"?null:["You never asked either of them anything.","retry"],present:m.thrice?["Sergeant asked you three times. You could have told him the truth.","retry"]:["You were awake both times. You could have climbed down.","retry"],both:[m.first==="let"?"You were awake the first time it rang. You could have climbed down.":m.forcedDown?"The first time, Rahim stopped you. You could have fought harder.":"You only believed Ravi the second time he called.","retry"]}[n];return m.lost?["Ravi was right next to you. You could have fought harder.","rangeAgain"]:a||[[!e("match"),"You still had your match. You never asked about his.","retry"],[!e("tin"),"You never opened the tin in Ravi\u2019s locker.","bunkAgain"],[!e("third"),"There was one door you never tried.","bunkAgain"],[!t("present"),"He offered to answer the phone for you. What would he have said?","retry"],[!t("wrong")&&!t("nobody"),"What if you\u2019d believed the one next to you?","retry"],[!t("both"),"What if Ravi had to call you twice?","retry"]].filter(r=>r[0]).map(r=>r.slice(1))[0]||["","retry"]}var o3={seven:"0% 0%",both:"100% 0%",present:"0% 100%",nobody:"100% 100%",wrong:"50% 100%"},Rm=new Map;function c6(n,e){if(n.querySelector(".still")?.remove(),!o3[e])return;let i=document.createElement("div");i.className="still",i.setAttribute("aria-hidden","true"),i.style.backgroundPosition=o3[e];let a=e==="wrong"?"sunday":"epilogues";a==="sunday"&&(i.style.backgroundSize="100% auto"),n.querySelector("article").prepend(i),Rm.has(a)||Rm.set(a,fetch("assets/"+a+".webp?v=4dc09ab243").then(r=>{if(!r.ok)throw Error(a);return r.blob()}).then(r=>URL.createObjectURL(r))),Rm.get(a).then(r=>{i.style.backgroundImage="url("+r+")"}).catch(()=>{Rm.delete(a),i.remove()})}function h6(){return m.waited?["I held on until I couldn\u2019t hear him breathing. I never called for anybody.","The second time, you stayed on the line and said nothing."]:m.first==="let"?["He called twice. The first time, I let someone else answer. The second time, I heard him beg me to stay.","You let him take the first call and hung up on the second."]:m.missedSecond?["I can still hear that phone ringing. I waited for it to stop.",m.forcedDown?"He ended the first call. You let the second one ring.":"You hung up once and let the second call ring."]:m.forcedDown?["The first time, he cut the line. The second time, I put the phone down myself.","He ended the first call. You ended the second."]:Cm.nobody.slice(1)}function Bh(n){if(m.ended)return;m.ended=!0;let[e]=Cm[n],[t,i]=n==="present"&&m.thrice?["The medic went to the hut and found nobody. On Monday they found Ravi, hidden behind the sandbags. In our bunk, his bed was empty and soaking wet.","You told Sergeant three times that Ravi was here."]:n==="nobody"?h6():n==="both"&&m.lost?["Sergeant went back for his buddy after nine years. I went back the same night, but I was still too slow. We were both too late.","You got Sergeant the first time Ravi called. In the dark, Rahim stopped you "+(m.honest?"three times":"twice")+", and Ravi ran out of time."]:n==="seven"&&(m.slow||m.again)?["Ravi was in hospital for two months. He still limps. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.",Cm.seven[2]+(m.drain?" At the range you followed the wrong voice, and he waited longer.":m.slow?m.slowBy==="grip"?" At the range you let go of his hand, and he waited longer.":m.slowBy==="run"?" At the range you stood still, and he waited longer.":" In the dark Rahim stopped you once, and Ravi waited longer.":m.again==="wait"?" But you took so long on the phone that he blacked out.":" But you told Sergeant he was here a second time, and he waited longer.")]:Cm[n].slice(1);Y.nights++,Po.includes(n)&&!Y.found.includes(n)&&Y.found.push(n),Y.resume={at:"phone",tin:!!m.tin},ti();let a=J2(n);Yl(!1);let r=Yr("#outcome");c6(r,n),r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=i+(n==="seven"&&o6[m.how]||"")+(n==="seven"&&m.honest?" At the track you\u2019d told Sergeant you couldn\u2019t see Ravi, so he believed you faster.":"");let s=Object.keys(Kc).filter(c=>m.noticed?.has(c)),[o,l]=l6(n);Yr("#clues").hidden=!s.length,Yr("#clues ul").innerHTML=s.map(c=>`<li>${Kc[c]}</li>`).join(""),Yr("#wonder").textContent=o,Yr("#rangeAgain").hidden=!m.lost;for(let c of r.querySelectorAll("button"))c.classList.toggle("next",c.id===l);Io("end",{how:n,route:m.how,late:!!m.late,saw:s,ways:[...Y.ways]}),Yr("#archive").textContent=Po.includes(n)?"ENDING "+a+" OF "+Po.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#"+l).focus({preventScroll:!0})}var Im=n=>()=>{Yr("#outcome").hidden=!0,n()};Yr("#rangeAgain").onclick=Im(()=>{Y.resume={at:"range",late:!1,first:m.first,knows:!!m.knows,tin:!!m.tin,how:m.how||"none",forcedDown:!!m.forcedDown},ti(),Of(),Pm()});Yr("#retry").onclick=Im(()=>{Y.resume={at:"phone",tin:!0},ti(),Of(),Pm()});Yr("#bunkAgain").onclick=Im(()=>{Y.resume={at:"bunk"},ti(),Of(),Pm()});Yr("#full").onclick=Im(()=>{n0(),Of(),Pm()});var Pm=()=>ci.begin?.();var{random:vr,abs:Hf,max:dc,min:fo,PI:Gh,atan2:Kr,hypot:lv,sin:Gf,cos:Lm}=Math;Yw(ge);var Zr=(...n)=>e=>Ti(e,n);async function f3(){for(;;){if(!m.ringing||S.held||!Xr()){S.ring=0,await E(.12);continue}z("ring",{at:ji,g:.85,wet:.6}),m.rung=(m.rung||0)+1,!(m.rung%4-1)&&Je(m.rung===1?"(The phone is ringing.)":"(It\u2019s still ringing.)","",2,2),S.ring=1;let n=()=>S.held||!m.ringing;await Oe(n,1.65),S.ring=0,await Oe(n,1.2)}}async function d3(){for(;;)await E(20),(m.phase==="night"||m.phase==="call")&&S.minutes++,m.breaths.length>20&&m.breaths.splice(0,10)}var p3=()=>m.phase==="night"&&!m.busy&&!m.hold&&Xr()&&X.now>m.listen;async function u6(){for(;;)await E(22+vr()*34),await Oe(p3,30)&&qf(vr()<.5?.5:.9)}function Wh(n,e=.3){m.thunder?.gain(n*m.thunder.full,e);for(let t of m.breaths)t.gain(.5*n,e)}function qf(n=1){S.flash=n,Qt(.11,()=>{S.flash=n*.8}),m.thunder=z("thunder"+(vr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6}),m.thunder.full=.35+n*.4}var Hh=[{lamp:1.25,corr:.5,moon:.42,amb:.5,tube:0},{lamp:1.05,corr:.24,moon:.22,amb:.3,tube:0},{lamp:.92,corr:.13,moon:.12,amb:.18,tube:0}],dv=[{dead:0,shine:0},{dead:0,shine:.22},{dead:.3,shine:.62}];function ba(n,e){Object.assign(S.T,Hh[n]),e&&Object.assign(S.L,S.T),Object.assign(Th,dv[n])}var Dm=(n,e=0)=>{let t=Kr(k.x-v.p.x,k.z-v.p.z)+e;return{x:v.p.x+Gf(t)*n,z:v.p.z+Lm(t)*n}},Wf=()=>G(-.17,-.02,.03).applyMatrix4(ne.matrixWorld).toArray(),_a=(n,e,t)=>{m.wet=1-(m.wet||0),z("step"+m.wet,{at:[n,.05,e],g:t})};function m3(){mt.cantTo=mt.stoop=0,nh("fri"),Ih(),Dr(null),cm(),Gb(),a3(),qr(),Nw(),Rw(),Xw(),B0(),_b(),gb(),fi(),Qo(),Oy(),Object.assign(S,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(S.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(Th,dv[0]),ih([]),re.receiver.visible=!0,re.ravicover.visible=re.kitbag.visible=!0,re.ravioff.visible=re.ravishape.visible=!1,Te.sat.value=1,Te.shut.value=0,Te.hut.value=0,m.breaths=[],ct(0),ke(1,.5),xe("fan",1,.5)}var Yh=()=>py([1,1,1,1,1,1,1,1]);function Zh(){m3(),a0(),m.breaths=[],m.phase="title",Yl(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,Lo([Yh(),Il()[0]]),Xt("cover"),Li(Y.atRoll?"Tap to begin \xB7 Bunk 44, 2230":Y.resume?.at==="phone"?`Tap to resume \xB7 ${Y.resume.late?"0020":"2350"}`:Y.resume?.at==="sunday"?"Tap to replay \xB7 Sunday dinner":Y.resume?.at==="ride"?"Tap to replay \xB7 The Land Rover":Y.resume?.at==="range"?"Tap to resume \xB7 The range road":Y.resume?.at==="dawn"?"Tap to resume \xB7 0700":Y.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),tc()}l3(Zh);var Xf=()=>{let n=st.sheets[0];n.f=n.to=1,n.bend(),st.top=1},pv=async()=>{},g3=n=>{pv=n};xt.title=async()=>{if(m.phase!=="title"||m.opening)return;m.opening=!0,nt(),pv(),Oe(()=>mn.missing,40).then(t=>t&&Li("Some sounds could not load. Captions are on.",6)),z("cover",{at:[1.4,.78,.5],g:.9}),ge(14),Nl(1),Yl(!0),f3(),d3(),u6();let n=!1;tc().then(()=>{n=!0});let e=Y.resume;if(m.looked=!!e?.looked,m.honest=!!e?.honest,await E(1),await je(1,.8),await Oe(()=>n&&q1(),2)||(Li("One moment",20),await Oe(()=>n&&q1(),13),nt()),e?.at==="phone")return m.tin=!!e.tin,m.forcedDown=!!e.forcedDown,m.askedBefore=!!e.asked,e.truth?H6(e):e.late?Zf(e.late,!0):Yf(!0);if(e?.at==="sunday")return po("wrong");if(e?.at==="ride")return zm("jeep");if(e?.at==="dawn")return Object.assign(m,{late:!!e.late,slow:!!e.slow,again:e.again||!1,drain:!!e.drain,lost:!!e.lost,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how,forcedDown:!!e.forcedDown}),Te.shut.value=1,R3();if(e?.at==="range")return Object.assign(m,{forcedDown:!!e.forcedDown,again:e.again||!1,late:!!e.late,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how}),zm();e||Y.atRoll?(delete Y.atRoll,await f6()):(await Em(),Y.resume={at:"bunk"},ti()),hv()};async function f6(){let n=i0();n&&Li("Tap to move on",5),m.titled=!0,await Ai("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),n||(await se("Ravi\u2019s right shoulder was hurt. I\u2019d carried the gun for him.",3.8),await se("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await se("Behind me, the planks broke. He shouted my name two times. I was scared. I ran.",4.4)),await se("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6,n)}ci.chapter=n=>{g1(n),Zh(),n&&xt.title()};ci.begin=()=>xt.title();ci.again=()=>{n0(),Zh()};ci.task=()=>m.phase==="hut"?Re.strike?"Swipe across the matchbox to light a match.":Re.draw?"Pull out one match.":"You\u2019re Tan. Listen to your buddy Ravi.":m.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":m.phase==="night"?"Look around for as long as you like. Tap your bed, above Ravi\u2019s, to go to sleep.":m.pressure?"Swipe his hand away, tap it, or shout for Hafiz.":m.phase==="call"?m.truth?"Tell them the truth.":m.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":m.ringing?"The phone is ringing. Only the range hut can call it.":"You\u2019re in your bed, above Ravi\u2019s. Listen.":m.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";ci.where=()=>m.phase==="hut"?r3():m.phase==="night"?G(...ft.upper.at):m.phase==="call"&&!S.held&&!m.live&&!m.truth?G(...ji):m.phase==="rescue"?Hb():null;ci.face=()=>{let n=ci.where();n&&Me(n.x,n.y,n.z,1,!0)};var km=n=>vh.find(e=>e.n===n).at,cv={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},Ui=(n,e,t=1.1,i=5)=>{ve.aim.set(...e),S.beam||={at:G(...n),to:G(...e),k:0},S.beam.at.set(...n),S.beam.to.set(...e),S.beam.k=t,S.beam.speed=i,S.beam.his=ve.on,Object.assign(Le,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function qh(n,e,t,i={}){for(let a=0;a<n;a++){let r=a/dc(1,n-1);z("boot"+a%3,{at:e.map((s,o)=>s+(t[o]-s)*r),g:i.g??.75}),await E(i.gap??.42)}}var mv={tan:[0,.96,4.5,-1],wee:[1,.92,5.62,-1],hafiz:[3,-.95,4.72,1],lim:[2,-.9,5.8,1],kumar:[4,-.96,3.55,1],goh:[5,-.92,2.55,1]},d6=()=>Zy(Object.values(mv).map(([n,e,t,i])=>({i:n,x:e,z:t,yaw:i*Gh/2,face:G(0,1.4,t),lit:.9,wet:.75,specs:!n}))),c3=n=>Is.find(e=>e.i===mv[n][0]);async function p6(){k.yaw=Kr(v.p.x-k.x,v.p.z-k.z),k.stare=1,k.eyes=1,ke(.3,.5),xe("fan",.3,.5),z("drip",{at:[k.x,.6,k.z],g:1.1}),z("drip",{at:[k.x,.6,k.z],g:1,delay:.9}),Je("(Water is dripping, next to you.)","",2.2,2),await E(.5);let n=Pn();v.grab||Me(n.x,n.y-.03,n.z,.8),await Oe(()=>kt(.8),1.6),ge([14,60,14]),z("heart",{via:"head",g:.6}),ct(.16,.5),await E(.7),await se("Ravi wasn\u2019t looking at Sergeant. He was looking at me.",2.4),ct(0,.8),ke(.7,.6),xe("fan",1,1),Qt(.7,()=>{k.stare=0,k.yaw=-2.1})}async function hv(){m.phase="roll",S.minutes=1350,S.T.lamp=S.L.lamp=0,S.T.tube=0,Lo([Yh(),Il()[0]]),Xf(),st.sheets.forEach(a=>a.bend()),Xt("parade"),ga(""),Ot("stand",{x:.7,z:2.66,follow:!1,gain:.42}),k.yaw=-2.1,k.glance=0,d6(),Te.sat.value=.94,ke(.7,.5),fa(-.25,4.35,{aim:G(2.3,.8,5.5),book:!0,wet:!0,lit:.66}),Ui([.45,1.55,5],[2.3,.8,5.5],1.1),k.eyes=1,!Y.nights&&!m.titled&&await Ai("2230","Bunk 44. Lights out.",2.6),Me(.05,1.34,4.2,1.6),await je(0,1.4);let n=Y.seen.roll;n||await se("In the bunk, Sergeant always checked every face himself.",2.4);let e=n?["hafiz","goh"]:["tan","hafiz","goh"];for(let[a,r]of e.entries()){let s=mv[r],o=[s[1],1.52,s[2]],l=[s[1]>0?.22:-.22,s[2]-.62];v.grab||Me(l[0]+(o[0]-l[0])*.32,1.32,l[1]+(o[2]-l[1])*.32,a?.55:.8),Ui([l[0]*1.6,1.42,l[1]+.1],[o[0],o[1]-.03,o[2]],.9,7),di(l),await E(a?.28:.6),gt("s_"+r,cv[r],.05),await E(.62);let c=await Bn("r_"+r,"",{at:o,g:1.7,wet:.7},.05);c3(r)&&(c3(r).voice=c),await E(c.len+(a<2?.4:.12)),a%2&&z("boot"+a%3,{at:[0,.1,cv[r][2]-.5],g:.7}),a===e.length-2&&await p6()}let t=[.06,1.58,2.16];di([-.05,2.6],[t[0],t[2]]),qh(3,[.1,.1,3],[.1,.1,2.2]),Ui(t,[v.p.x+.22,1.12,v.p.z],1,6),ve.face=G(v.p.x,1.52,v.p.z),v.grab||Me(...t,1.4),await E(.9),await gt("s_lee",t,.1),await E(.25),await jt("present",.3);let i=Pn();ve.face=G(i.x,1.5,i.z),Ui([.22,1.36,2.02],i.toArray(),.85,4),v.grab||Me(i.x,i.y,i.z,1.3),await gt("s_ravi",[.1,1.58,2.1],.1),xe("fan",.4,.8),ke(.4,.8),k.stare=1,k.glance=0,k.yaw=Kr(.1-k.x,2.1-k.z),await E(2.6),k.yaw=Kr(v.p.x-k.x,v.p.z-k.z),await E(.9),k.voice=await Bn("r_ravi","Ravi",{at:i.toArray(),g:1.7,wet:.5,face:1},.1),await E(k.voice.len+1.5),k.voice=null,await gt("s_correct",[.1,1.58,2.1],.4),ke(.8,1),Ui([.75,1.5,1],[1.4,.78,.48],1,6),z("cover",{at:[1.4,.78,.5],g:.9}),ve.face=G(v.p.x,1.5,v.p.z),v.grab||Me(ve.x,1.5,ve.z,1),await E(.4),await gt("s_watch",[.4,1.6,.8],.2),ve.face=null,di([-.42,1.75],[-.4,.75],[.05,.05],[.35,-1.7]),Ui([.1,1.5,.55],[0,1,-.6],1,6),z("latch",{at:[-.4,1,0],g:.9}),S.doorTo=1.15,S.T.spill=.55,z("door_open",{at:[0,1,0],g:.7,rate:1.1}),await qh(4,[.2,.1,.5],[.3,.1,-1.6]),S.beam.k=0,Le.on=!1,fi(),Ih(),Ot("sit",{follow:!1}),S.doorTo=0,await E(.7),z("doorold",{at:[0,1,0],g:.6}),S.T.spill=0,await E(.6),S.beam=null,k.stare=0,k.follow=!1,k.glance=.25,S.T.lamp=1.2,z("tap",{at:[1.2,1,.3],g:.5}),await dt("him",1.6),await jt("y_heard",.6),await ea("i_relax",.9),await jt("y_scold",.8),k.follow=!0,await ea("i_thanks",.9),await se("That wasn\u2019t like Ravi. He scolds me for everything.",2.6),await je(1,.7),Ot("lie",{eyes:0,turned:.4}),S.T.lamp=1.5,Xt("desk"),ga("desk"),await se("Two minutes later, everybody else was asleep, still in uniform. You\u2019d have to shout to wake them.",4.8),y3()}async function ea(n,e=.4,t="Ravi",i={}){m.phase==="night"&&(Wh(.3,.2),m.listen=dc(m.listen,X.now+5));let a=await Bn(n,t,{at:Pn().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);k.voice=a,await E(a.len+e),k.voice===a&&(k.voice=null),m.phase==="night"&&!m.hold&&Wh(1,1)}var Nm=(n,...e)=>k.state==="gone"?null:ea(n,...e);async function y3(){m.phase="night",Y.seen.roll=!0,ti(),m.found=new Set,m.busy=!1,S.torch=S.torchOn=!0,ba(0),ke(1,1.4),xe("fan",1,1),vh.forEach((n,e)=>{e!==1&&e!==4&&bb(n.at,e%3,()=>m.phase==="night"&&!m.hold)}),v.onStep=y6,g6(),await je(0,1.2),m6(),x6(),Li("Drag to look. Tap things to check them.",6)}var Ls=n=>{m.found.has(n)||(m.found.add(n),m.foundAt=X.now)};async function m6(){let n=X.now;for(;m.phase==="night";){if(await E(.15),m.busy||m.hold)continue;let e=m.found.size,t=e?1:.6;k.state==="lie"?(m.stage===0&&!k.eyes&&k.turned===1&&k.unseen>2&&X.now>m.listen&&(k.turned=.4,k.mark=null),m.stage===0&&k.unseen>1&&(e>=2||X.now-n>9*t)?(m.stage=1,k.eyes=1):m.stage===1&&k.unseen>1.6&&(e>=3||X.now-n>17*t)?(m.stage=2,k.turned=1,k.turn=1,k.stare=1,z("sag",{at:cr,g:.5})):m.stage===2&&k.unseen>1.6&&(e>=4||X.now-n>24*t)&&(m.stage=3,Bf())):k.state==="sit"&&kt(.7)&&!m.told&&X.now-(m.sat||0)>6&&e>=3?(m.told=!0,await E(.8),m.phase==="night"&&!m.busy&&Nm("i_keep",.3)):k.state==="sit"&&!m.roamed&&k.unseen>2&&X.now-(m.sat||0)>6*t&&(e>=5||X.now-n>31*t)?(m.roamed=X.now,m.spotted=!1,z("sag",{at:cr,g:.7}),Ot("stand",{x:-.3,z:3.75,stare:1,gain:.26,shine:.9}),k.stare=1,ke(.35,.6),_a(.5,2.9,.5),Qt(.8,()=>{k.state==="stand"&&_a(-.3,3.7,.6)}),z("drip",{at:[-.3,.1,3.7],g:.7,delay:1.5}),Je("(Wet steps, between the beds.)","",2.6,2),Qt(3.6,async()=>{let i=()=>m.phase==="night"&&!m.busy&&!v.grab&&k.state==="stand";!i()||m.spotted||(Me(-.3,1.42,3.75,1.3),await E(4),i()&&(await je(1,.07),k.state==="stand"&&(Bf(),ke(1,1.5)),await E(.14),await je(0,.28),await E(.9),m.phase==="night"&&!m.busy&&!v.grab&&k.state==="sit"&&Me(...Pn().toArray(),1.2)))})):k.state==="stand"&&m.roamed&&!m.spotted&&X.now-m.roamed<16?kt(.6)?(m.spotted=!0,ge([14,60,14]),z("heart",{via:"head",g:.5}),ke(.1,.2)):!m.bare&&bv(1.9,2.3,.4)&&(m.bare=!0,Je("(His bed is empty.)","",2.4,0)):k.state==="stand"&&k.unseen>1.4&&(Bf(),ke(1,1.5))}}function Bf(n={}){Ot("sit",{stare:1,...n}),k.stare=1,m.sat=X.now,z("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function g6(){let n=()=>m.phase!=="night"||k.state!=="lie"||m.hold||X.now<m.listen;for(;m.phase==="night";){if(n()){await E(.1);continue}let e=z("sleep1",{at:cr,g:.62,ref:.9,roll:1.2,rate:.92});k.air=k.time,await Oe(n,(e.len||5.3)+.02)&&(e.stop(.12),k.air=null)}k.air=null}function y6(){m.phase==="night"&&(z("mine",{at:[v.p.x,.05,v.p.z]}),k.state==="lie"&&lv(v.p.x-cr[0],v.p.z-cr[2])<1.75&&(m.listen=dc(m.listen,X.now+1.1)))}function Um(n){if(m.phase!=="night"||k.state==="gone")return .8;m.loud++;let e=El("hold"+m.loud,[2.6,3.2,4]),t=!m.heard&&k.state==="lie";return k.state==="stand"?.8:(Qt(.18,()=>{m.listen=dc(m.listen,X.now+e)}),k.mark=G(...n),k.ease=0,v6(e),t&&(m.heard=!0,Qt(.7,()=>{Xr()&&Je("(Ravi\u2019s breathing stops.)","",2.4,2)}),Qt(e+.5,()=>{p3()&&k.state==="lie"&&Je("(It starts again.)","",2,2)})),t?2.6:.9)}async function v6(n){let e=m.look={},t=k.state;t==="lie"&&(k.eyes=1,k.turned=1);let i=()=>m.look!==e||k.state!==t,a=El("eyes"+m.loud,[.6,.85,1.2]),r=X.now+n+20,s=()=>t!=="lie"||ne.position.distanceTo(Pn())<2.1,o=0,l=X.now;for(;o<a&&X.now<r;){if(await E(.05),i())return;o=kt(.5)&&s()?o+X.now-l:0,l=X.now}t==="lie"?m.stage===0&&(k.eyes=0):(k.ease=1.5,k.mark=null,await E(3),m.look===e&&(k.ease=0))}xt.noise=Um;async function x6(){if(await Oe(()=>m.phase!=="night"||m.found.size>=3||X.now-(m.foundAt||m.t0||X.now)>20,20),m.phase==="night"){for(let n=0;m.phase==="night"&&n<2;n++){if(await Oe(()=>!m.busy&&Xr()&&k.state!=="stand"||m.phase!=="night",60),m.phase!=="night")return;Jt("Done looking? Climb up to your bed",G(...ft.upper.at),{words:.8,secs:11,act:_6}),n&&!v.grab&&Me(ft.upper.at[0],ft.upper.at[1]-.25,ft.upper.at[2],.7);let e=m.found.size;await E(n?11:13),m.found.size>e&&m.more!==4&&(m.more=(m.more||0)+1,n--)}await Oe(()=>!m.busy||m.phase!=="night",60),m.phase==="night"&&(m.busy=!0,await se("I\u2019d been awake since five. I told myself I\u2019d just close my eyes for a while.",2.4),Yf(!1))}}var xa=()=>m.phase==="night"&&!m.busy,wa=n=>async e=>{if(xa()){m.busy=!0,nt();try{await n(e)}finally{m.busy=!1}}},w6=[1.95,1.52,2.5,1.95,.86,1.12],_6=wa(async()=>{nt(),Yf(!1)});Ho([{id:"myBunk",when:xa,hit:Zr(...w6),tap:wa(async()=>{if(nt(),!m.sure){m.sure=!0,await se(m.found.has("lockRavi")?"My bed. I could sleep now. Or look around first.":"My bed. I could sleep now. Or look in Ravi\u2019s locker first, next to the door.",3.6);return}Yf(!1)})},{id:"him",when:()=>xa()&&k.state!=="gone",hit:n=>{let e=Pn();return k.state==="stand"?Ti(n,[k.x,1,k.z,.6,1.7,.5]):k.state==="sit"?Ti(n,[k.x,.8,k.z,.8,1.1,.7]):Ti(n,[2,.72,2.5,1.9,.5,1])},tap:wa(T6)},{id:"tin",when:()=>xa()&&Hf(S.lockRavi)>1,at:["lockRavi","tin"],hit:n=>Ti(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:wa(b6)},{id:"slip",when:()=>xa()&&Hf(S.lockRavi)>1,at:["lockRavi","tin"],hit:Fo("p_note",.026),tap:wa(async()=>{Kl("p_note"),Ls("slip"),ja("slip"),await E(1.1),await se("His slip to go home for the weekend.",2.6),await se("If the medic saw his shoulder, he wouldn\u2019t be allowed to go.",3.2),uf(),await E(.6)})},{id:"third",when:xa,hit:Zr(-2.98,1.05,1.36,.1,2.1,.95),tap:wa(S6)},{id:"second",when:xa,hit:Zr(2.98,1.05,1.46,.1,2.1,.95),tap:wa(async()=>{v.at!=="desk"&&await dt("desk"),Me(2.9,1.2,1.4,1.2),Ls("second"),await se("This was the way out. It was pouring outside.",2.6)})},{id:"first",when:xa,hit:Zr(0,1.05,0,.95,2.1,.08),tap:wa(async()=>{await dt("door"),Ls("first"),z("rattle",{at:[-.35,1,.04],g:.6}),await E(Um([-.35,1,.04])),await se("This was the way in. Sergeant had locked it for the night.",3)})},{id:"switch",when:xa,hit:Zr(-.66,1.32,.02,.13,.17,.06),tap:wa(async()=>{await dt("door"),hi(G(-.65,1.32,.035),"point","i",.6),z("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),await se("Lights out. Sergeant switches them off from outside.",2.8)})},{id:"boots",when:()=>xa()&&Se.boots.visible,hit:Zr(1.26,.1,1.8,.5,.3,.5),tap:wa(async()=>{await dt("boots",1.1),Ls("boots"),z("drip",{at:[1.3,.1,1.8],g:.8}),hi(G(1.18,.115,1.8),"point","i",1),await se("Ravi\u2019s boots. They were soaking wet.",2.6),await Nm("i_fell",.4)})},{id:"phoneLook",when:xa,hit:Zr(1.72,.92,.24,.36,.4,.3),tap:wa(async()=>{await dt("cradle",1),Ls("phone"),hi(G(1.7,.9,.3),"palm","p",.8),await se("The duty phone. One wire, straight from the range hut. Nobody else can call it, and it can\u2019t call out.",5.4)})},{id:"matchLook",when:()=>xa()&&["desk","cradle","cover"].includes(v.at),hit:Zr(1.585,.785,.545,.13,.06,.12),tap:wa(async()=>{Ls("match"),hi(G(1.585,.7735,.545),"pinch","i",1.1,G(.3,1,.2)),await se("My match from the hut. The long one.",2.2),await se("I never saw the short one. Ravi kept it.",2.2)})},{id:"bookLook",when:()=>xa()&&v.at!=="cover",hit:Zr(1.4,.78,.475,.27,.06,.37),tap:wa(async()=>{await dt("cover",1),Ls("book"),await se("The roll call book. Eight names, and all eight are ticked.",3)})},{id:"sleepers",when:xa,hit:n=>{for(let e of vh){let t=Ti(n,e.box);if(t!=null)return m.who=e,t}return null},tap:wa(async()=>{let n=m.who;v.at!=="aisle"&&n.at[2]>4&&await dt("aisle"),Me(...n.at,1.2),await se({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function b6(){if(await dt("tin",1),m.tin||(hi(G(-.95,1.73,.42),"grip","m",.8),z("lid_off",{at:[-.95,1.7,.4]}),Se.lidTo=1,await E(Um([-.95,1.7,.4]))),m.tin){await se("There was still one left.",1.8);return}m.tin=!0,Qa("tin"),Ls("tin"),m.hold=!0,await se("Pineapple tarts from Ravi\u2019s mum. There was only one left.",3),await se("Ravi and I always fight over the last one.",2.8),m.busy=!0,Wh(.15,.6),(k.state==="stand"||kt(1))&&await Oe(()=>!kt(1),3),await E(El("tin",[.1,.7,1.5])),Bf(),z("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),Je("(Behind you, wet cloth moves.)","",2.8,2),ke(.45,.6),Qt(1.4,()=>{kt(.8)||Li("Turn around",6)}),await Oe(()=>kt(.72),6)||(Me(...Pn().toArray(),1.5),await Oe(()=>kt(.72),3)),nt(),ge([12,50,12]),await E(1.5),await Nm("i_looking",.5),m.sat=X.now,ke(1,1),m.hold=!1,Wh(1,1)}async function S6(){await dt("third",1.5),Ls("third"),z("handle",{at:[-2.9,.95,1.5],g:.8}),ge([10,40,10]),await E(Um([-2.9,.95,1.5])),await se("The third door. It was locked.",2),await se("A long time ago, somebody scratched a name into the paint.",3),ja("name"),Qa("third"),m.hold=!0,Wh(.1,.6),await Oe(()=>!kt(1.05),2),ke(.2,.6),await E(El("third",[.3,.9,1.7]));let n=(t,i,a)=>{m.wet=1-(m.wet||0),z("step"+m.wet,{at:[t,.05,i],g:a})},e=El("steps",[.55,.7,.9]);kt(1.05)||(k.state!=="stand"&&(z("sag",{at:cr,g:.7}),await E(.8)),n(.7,1.9,.6),await E(e),n(.1,1.75,.7),await E(e)),kt(1.05)||(Ot("stand",{x:-.45,z:1.62,stare:1}),k.stare=1,n(-.4,1.6,.8)),await E(.7),Se.shade.on=!0,qf(.9),Qt(.24,()=>{S.flash=dc(S.flash,.85)}),Qt(2.4,()=>{Se.shade.on=!1}),z("inhale",{at:[-.6,1.5,1.55],ref:.8}),await E(1.95),await Nm("i_touch",.2),Qt(.5,()=>{!kt(.75)&&m.hold&&Jt("He\u2019s right behind you",null,{words:0,secs:6})}),Qt(1.9,()=>{m.hold&&!v.grab&&!kt(.9)&&Me(k.x,1.45,k.z,1.5)}),await Oe(()=>kt(.7),7)?(nt(),ge([14,60,14]),await E(1.8)):await M6(n,e),ke(1,1),m.hold=!1,Wh(1,1)}async function M6(n,e){if(nt(),k.state==="stand"){Je("(Wet steps, going back to his bed.)","",3.4,2);for(let[t,i,a]of[[.15,1.75,.7],[.75,1.9,.55]]){if(kt(.9)){ge([14,60,14]);return}Ot("stand",{x:t,z:i,stare:1}),k.stare=1,n(t,i,a),await E(e)}kt(.9)||(Bf(),z("sag",{at:cr,g:.8})),await E(1)}}async function T6(){for(k.state==="lie"?(k.turned=1,await dt("asleep",1.2)):k.state==="sit"?await dt("him",1.1):Me(...Pn().toArray()),Ls("him");;){let n=[];if(m.askedShoulder||n.push({t:"\u201CYour shoulder still pain?\u201D",id:"shoulder"}),m.tin&&!m.askedTart&&n.push({t:"\u201CLast pineapple tart. You want?\u201D",id:"tart"}),m.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await se("He kept looking at me.",2.6);return}let e=await Kn(n);if(e==="leave"||!e)return;if(pi(.7),await Oe(()=>kt(.55),1.4)||(v.ox=v.oy=0,pi(.5),await Oe(()=>kt(.55),1)),e==="shoulder"&&(m.askedShoulder=!0,await jt("y_shoulder",.5),k.eyes=1,await ea("i_pain",.5),k.rub=1,z("cloth",{at:Pn().toArray(),g:.6}),await se("He rubbed it. The left one.",2.8),ja("shoulder"),k.rub=0),e==="tart"&&(m.askedTart=!0,await jt("y_tart",.6),k.eyes=1,await ea("i_tart",.6),await se("Ravi had never said no to a pineapple tart before.",2.6),ja("tart")),e==="torch"){m.shone=!0;let t=Pn();z("torch",{g:.7}),S.beam={at:G(v.p.x-.1,v.p.y-.12,v.p.z),to:t.clone(),k:1.25,speed:40},ge(10),await E(.35),k.eyes=1,k.stare=1,k.shine=.5,ke(.3,.4),await E(4.2),k.eyes=.28,await ea("i_eyes",.4),await se("Everybody else was dry by now. His face was still wet.",2.8),ja("face"),z("torch",{g:.6}),S.beam.k=0,await E(.5),S.beam=null,k.stare=0,k.eyes=1}}}async function A6(){let n=[-.95,1.6,.45],e=["lockRavi","lockLee"].filter(a=>Hf(S[a+"To"])>1),t=(a,r,s)=>{m.wet=1-(m.wet||0),z("step"+m.wet,{at:[a,.05,r],g:s})},i=El("dark",[.5,.65,.85]);if(m.hold=!0,v.onStep=null,m.tin&&Se.lidTo&&(ke(.3,.5),await E(.6+i),Se.lidTo=0,z("lid_on",{at:n,g:1.2}),Je("(The lid goes back on the tin.)","",3,2),await E(1.3)),e.length){ke(.3,.5),await E(.4+i);for(let a of e)S[a+"To"]=0;z("locker_shut",{at:n,g:.6}),m.tin||Je("(A locker door closes.)","",3,2),await E(1.2)}e.length||m.tin?(t(-.2,1.3,.6),await E(i),t(.6,1.7,.55),await E(i+.2),z("sag",{at:cr,g:.7}),await E(1.1)):m.loud||(await E(.5+i),z("step0",{at:[1.15,.05,1.5],g:.35}),Je("(One wet step, next to your bed.)","",2.6,2),await E(2.8)),await E6(i),m.hold=!1,ke(1,.6)}async function E6(n){ke(.14,.8),xe("fan",.12,.6),await E(.7),_a(1.5,1.5,.5),await E(n+.25),_a(2,1.72,.6),await E(.5);let e=r=>z("inhale",{at:[2.3,1.72,1.98],g:r,ref:.5});e(1),Je("(Somebody is breathing, next to your face.)","",3,2),await E(2),ba(2,!0),Xt("pillow"),Ot("stand",{x:2.19,z:1.9,stare:1,dead:.42,shine:.8,gain:.8}),k.stare=1;let t=m.over={},i=()=>m.over===t;(async()=>{for(let r=0;i();r++){if(await E(3.4),!i())return;e(.9),r===3&&Y.sway&&li("keep")}})();let a=await Kn([{t:"Open your eyes",id:"open",act:!0},{t:"Keep them shut",id:"keep",act:!0}]);m.over=null,m.slept=a!=="open",a==="open"?(await je(.5,.5),await E(.15),await je(0,.3),ge([20,40,70]),ct(.3,.2),z("heart",{via:"head",g:.6}),z("drip",{at:[2.25,1.6,2],g:.9,delay:.9}),await E(2.7),await je(1,.1),ct(0,.6),await E(.5),_a(1.9,1.7,.6),z("sag",{at:cr,g:1,delay:.6}),Ot("lie",{eyes:0}),await E(1.5),await je(0,.3),await E(1.1),await se("When I looked again, he was back in bed. I told myself he only wanted to see if I was asleep.",4),await je(1,.8)):(await E(.6),z("drip",{via:"head",g:1}),ge(14),Je("(A drop of cold water lands on your cheek.)","",3,2),await E(2.4),e(1),await E(1.5),_a(1.9,1.7,.6),await E(n),_a(1.5,1.8,.5),await E(1.1),await se("He thought I was asleep.",2.2),_a(1.5,1.4,.5),await E(.7),_a(1.4,1.1,.45),Je("(Wet steps. They don\u2019t go back to his bed.)","",3,2),await E(2.2)),xe("fan",1,1)}async function Yf(n){if(m.phase==="call")return;m.phase="call",m.busy=!0,nt(),S.torch=S.torchOn=!1,n?(Lo([Yh(),Il()[0]]),Xf(),st.sheets.forEach(a=>a.bend()),ga("desk"),Y.seen.call?await Ai("2350","Bunk 44",1.4):await Ai("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await dt("him",1),await je(1,.9),await A6(),Y.resume={at:"phone",tin:!!m.tin},ti(),await Ai("2350","Bunk 44",2));let e=!n&&m.slept;S.minutes=1430,ba(1),Xt("top"),e?R6():Ot("lie",{eyes:1}),Sb(),ke(.8,1),m.ringing=!0,await je(0,1.1),await E(1.6),Y.seen.call||(Je("The label says RANGE HUT. Nobody should be there now.","",3.4,0),await E(3.2)),await Oe(()=>!S.ring,2),e&&(Je("(He\u2019s already standing at the phone.)","",2.6,2),await E(1.6),k.follow=!0,k.stare=1,ge([12,50,20]),z("heart",{via:"head",g:.5}),await E(1.5)),await ea("i_take",.3,e?"Ravi, at the phone":"Ravi, below you");let[t,i]=await v3(e);if(t==="let")return Qa("let"),_3(1,i);nt(),await w3(i),await gv(),S3()}var R6=()=>Ot("stand",{x:1.34,z:1.04,yaw:Gh*.93,follow:!1});async function v3(n){let e=m.rise={up:n?2:0},t=()=>m.rise===e,i=Y.assist?1.5:1,a=Kn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}],Y.sway?(n?9:12.1)*i+2.3:0);(async()=>{if(n){Y.sway&&(await E(9*i+2.2),t()&&li("let"));return}await E(4.5*i),t()&&(e.up=1,await x3(.44),t()&&(e.up=2,Je("(He\u2019s standing at the phone.)","",2.6,2),Y.sway&&(await E(4.2*i),t()&&(k.follow=!0,k.stare=1,ge([12,50,20]),z("heart",{via:"head",g:.5}),await E(3.4*i),t()&&li("let")))))})();let r=await a;return m.rise=null,[r,e.up]}async function x3(n){z("sag",{at:cr,g:1}),Ot("stand",{x:.74,z:2.1,yaw:Gh,follow:!1}),k.onStep=()=>{z("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.8}),z("drip",{at:[k.x,.05,k.z],g:.6,delay:.12})},v.grab||Me(1.4,1.1,.8),await nc(1.34,1.04,n),k.follow=!1,k.yaw=Gh*.93}async function w3(n){if(!n)return dt("desk",2.2);m.upright=!0,k.to=k.arrived=null,await je(1,.4),z("blanket",{at:[1.9,1.5,2.3],g:.6}),await E(.5),Ot("stand",{x:.84,z:1.5,stare:1}),k.stare=1,Xt("desk"),_a(.9,1.5,.6),await je(0,.4)}async function gv(){S.held||ar(),await E(.7),m.ringing=!1}async function _3(n,e=0){e?e===1&&(k.follow=!1,await nc(1.34,1.04,.5)):(await E(.3),await x3(.5)),k.follow=!1,k.stare=0,k.yaw=Gh*.93,await E(.4),m.ringing=!1,z("pick",{at:ji,g:.9}),k.ear=1,await E(.7);let t=z(n>1?"p_let1":"p_lee",{at:ji,g:.55,lp:1500});if(Je(n>1?"(The voice is much weaker now.)":"(A small voice in the receiver. Too far to hear the words.)","",t.len,2),await E(t.len+.35),await ea("i_every",.5),k.ear=0,await E(.35),z("clack",{at:ji,g:.8}),await E(.9),await jt("y_whowas",.5),k.follow=!0,k.stare=1,await E(1.4),n===2&&await se("He\u2019d answered that phone twice now. He never asked who was calling.",3.5),await ea(n>1?"i_wrong2":"i_wrong",.8),n>1)return po("present");await se("A wrong number, at midnight. I closed my eyes again.",2.8),await E(.4),await je(1,1),Zf("let")}async function Zf(n,e){if(m.late=!0,m.first=n,m.busy=!0,Y.resume={at:"phone",tin:!!m.tin,late:n,forcedDown:!!m.forcedDown,asked:!!(m.askedBefore||m.asked?.size)},ti(),e?(m.phase="call",nt(),Lo([Yh(),Il()[0]]),Xf(),st.sheets.forEach(a=>a.bend()),ga("desk"),await Ai("0020",n==="let"?"The man in Ravi\u2019s bed said it was a wrong number.":"Ravi had called from the range hut. The line went dead.",3.6)):await Ai("0020","Half an hour later",2),S.minutes=1460,ba(1),n==="down")return L6();Xt("top"),Ot("lie",{eyes:0}),m.ringing=!0,await je(0,1),await E(1.8),await Oe(()=>!S.ring,2),await ea("i_take",.3,"Ravi, below you");let[t,i]=await v3();if(t==="let")return _3(2,i);await w3(i),await gv(),wv()}var Ei=[.74,.77];async function yv(){let n=b3;for(k.path=n;m.live&&!m.beside;){if(await Oe(()=>!m.live||m.beside||k.unseen>2.2&&!m.hold&&!m.scare&&Xr(),60),!m.live||m.beside)return;k.unseen<=2.2||(vv(),k.unseen=0,await E(3))}}var b3=[["stand",.7,2.34],["stand",.72,1.74],["stand",.78,1.24]];function vv(){let n=b3[m.near];if(!n||m.beside)return;let[e,t,i]=n;Ot(e,{x:t,z:i,stare:1}),k.stare=1,z("step0",{at:[t,.05,i],g:.35}),z("drip",{at:[t,.05,i],g:.5,delay:.3}),m.near++}var Vh=async(n,e)=>{Kh(),await En(n,e),kt(1)||(vv(),k.unseen=0),pi(1.4),await E(.35)},En=(n,e=.4,t)=>Mf(n,e,{who:"On the phone",...t}),Si=(n,e=.4)=>(m.live&&C6(),ea)(n,e,m.beside?"Next to you":kt(.7)?"In front of you":"Behind you"),ov=1,C6=()=>{ov=-ov,mt.cantTo=ov*(.1+.035*fo(3,m.asked?.size||0)),mt.stoop=.04*fo(3,m.asked?.size||0)},pi=(n=1.1)=>{v.grab||Me(...Pn().toArray(),n)},Kh=()=>{v.grab||Me(1.7,.95,.25,1)};async function S3(){ni("open"),await jt("y_bunk",.3),ke(.55,1),await En("p_lee",.3),await En("p_leg",.35),m.upright||(z("sag",{at:cr,g:1.2}),Ot("sit",{stare:0})),await E(.5),m.live=!0,await Si("i_who",.5),Qt(.2,()=>{kt(.8)||Li("Drag to look behind you",5)}),await jt("y_hes",.7),pi(),await Oe(()=>kt(.7),1.6)||(v.ox=0,pi(1.6),await Oe(()=>kt(.7),1)),await se("Ravi wasn\u2019t looking at me. He was looking at the phone.",3.2),await Si("i_dont",.4),nt(),await jt("y_why",.25),await Si("i_forgot",.35),Kh(),await En("p_who",.45),await En("p_voice",.35),await En("p_notme",.3),m.near=m.upright?2:0,kt(1)||vv(),pi(1.3),k.stare=1,xe("fan",.16,.25),ke(.16,.3),await E(1.05),await Si("i_good",.3),xe("fan",1,1),ke(.55,.9),Y.seen.call=!0,ti(),yv(),M3()}var h3={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await Vh("p_sun",.3),await Si("i_sun",.4)}},gun:{t:"\u201CWho carried your SAW today?\u201D",ask:"q_gun",run:async()=>{await Vh("p_gun",.35),await Si("i_gun",.4)}},track:{t:"\u201CDid you see me look back just now?\u201D",ask:"q_track",when:()=>m.looked,run:async()=>{await Vh("p_track",.4),await Si("i_track",.5),m.slip=!0,await se("Nobody had waved at me.",2.2)}},plank:{t:"\u201CWhat happened at the drain?\u201D",ask:"q_plank",run:async()=>{await Vh("p_plank",.4),await Si("i_plank",.5),m.sawDrain&&(m.slip=!0,await se("I\u2019d looked back at that drain. I never saw anybody climb out.",3.2),ja("plank"))}},sho:{t:"\u201CWhich shoulder did you hurt?\u201D",ask:"q_sho",run:async()=>{await Vh("p_sho",.4),m.slip=!0,k.rub=1,await Si("i_sho",.6),await jt("y_sho",.4),await Si("i_sho2",.5),k.rub=0}},tart:{t:"\u201CWho gets the last pineapple tart?\u201D",ask:"q_tart",when:()=>m.tin,run:async()=>{await Vh("p_tart",.4),m.slip=!0,await Si("i_tart2",.5),await jt("y_tart2",.4),await Si("i_tart3",.5)}}};async function M3(){m.asked||=new Set;let n="top",e=()=>X.now-m.idle;for(m.idle=X.now,k6();m.live;){let t=Object.entries(h3).filter(([o,l])=>!m.asked.has(o)&&(!l.when||l.when())),i=t.length&&m.asked.size<3&&!m.faint;m.faint&&(n="top");let a=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})).slice(0,4),...m.found?.has("match")||m.asked.size>=2?[{t:"\u201CWhere\u2019s the match you kept?\u201D",id:"match"}]:[],{t:"Not now",id:"back",act:!0}]:[...m.slip&&!m.named?[{t:"\u201CYou\u2019re not Ravi.\u201D",id:"named"}]:[],...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0},{t:"Pull out the phone wire",id:"wire",act:!0}];if(m.want&&(m.want=!1,!m.faint))return u3();if(m.scare){await Oe(()=>!m.scare);continue}let r=await Kn(a);if(!m.live)return;if(r==="wait"||!r){await Oe(()=>!m.scare);continue}if(r==="pressure"){n="top",await uv();continue}if(r==="ask"||r==="back"){n=r==="ask"?"ask":"top",m.idle=dc(m.idle,X.now-3);continue}if(r==="sergeant")return _v();if(r==="down")return fv();if(r==="wire")return F6();if(r==="match")return u3();if(r==="named"){await I6();continue}n="top",m.talking=!0;let s=h3[r];m.asked.add(r),Qa("ask"),r==="sho"&&ja("shoulder"),r==="tart"&&ja("tart"),await jt(s.ask,.35),await s.run(),m.asked.size>=3&&await En("p_nomore",.5),m.talking=!1,m.idle=X.now,m.asked.size>=2&&!m.both&&await uv()}}async function I6(){if(m.named=m.talking=!0,Qa("ask"),await jt("y_named",.5),k.stare=1,k.smile=0,kt(.7)||pi(1.2),ke(0,.3),xe("fan",0,.3),await E(1.9),!!m.live&&(await Si("i_counted",.9),!!m.live)){if(ke(.5,.8),xe("fan",1,1),m.talking=!1,!m.both)return uv();m.scare=!0,m.beside||(m.beside=!0,ba(2),Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1})),k.stare=1,await E(.5),await A3(),m.scare=!1,m.idle=X.now}}async function P6(){m.faint=m.scare=!0,m.again||="wait",v.glance=null,ke(.1,.4),xe("fan",.1,.4),z("clack",{via:"phone",g:1.3,rate:.7}),z("drag",{via:"phone",g:.7,rate:.8}),ge([20,40,60]),Je("(The receiver hits a wall.)","",2.2,0),await E(2.4),m.live&&(await jt("y_ravi",.5),m.live&&(Je("(Only rain.)","",2,2),pi(1.2),await E(1.2),m.live&&(k.smile=.55,ct(.3,.4),await E(1.5),k.smile=0,ct(.05,1.5),ke(.5,1),xe("fan",1,1.5),m.scare=!1,m.idle=X.now,li(""))))}async function k6(){let n=0;for(;m.live;){if(await E(.5),!m.live)return;if(m.talking||m.scare||!nf()){m.idle=X.now;continue}let e=X.now-m.idle;e>9&&!m.both&&n<1&&(n=1,En("p_still",.3)),e>15&&!m.both&&(li("pressure"),n=1),m.both&&!m.faint&&e>(n===2?9:7)&&(n!==2?(n=2,m.talking=!0,await En("p_say",.3),m.talking=!1,m.idle=X.now):Y.sway&&await P6())}}async function uv(){if(m.both=m.scare=!0,!S.held){m.scare=!1;return}Kh(),ke(.15,.5),await E(.5),Mf("p_listen",.2,{who:"On the phone"}),await E(.34),z("i_listen",{at:Pn().toArray(),g:1.6,wet:.4}),await E(1.7),k.state!=="gone"&&kt(1)&&await Oe(()=>!kt(1),2.2),k.y=-9,Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1}),k.y=-9,ba(2),v.grab||Me(1.5,.9,2.3,1.3),await E(1.1),bv(1.9,2.3,.7)||Je("(His bed is empty.)","",2,0),await E(.9),await En("p_down",.35),v.glance=null,m.beside=!0,z("i_down",{at:Wf(),g:1.3,wet:0,ref:.5,lp:3600}),Je("Hang up.","In your other ear",2.4,0),ge([10,30,60]),await E(.9),k.y=0,Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1}),k.stare=1,await Oe(()=>kt(.6),1.6)||Me(...Pn().toArray(),1.6),await Oe(()=>kt(.6),2.6),ct(.35,.3),v.shake=.22,ge([30,40,80]),T3(),await E(1.7),await A3(),m.scare=!1,m.idle=X.now}async function T3(){for(Fa.drops=[];m.beside&&(m.live||m.truth)&&!k.boy;){let n=Pn();if(n.y-=.1,n.x+=.3,n.z-=.16,await E(1.3+vr()*1.6),!m.beside||k.boy)return;j_(n,.782,()=>{z("drip",{at:[1.35,.78,.5],g:Xr()?.9:.3}),Fa.drops.push([650+(vr()-.5)*74,628+(vr()-.5)*60,12+vr()*20]),Fa.drops.length>14&&Fa.drops.shift(),Vo()})}}async function u3(){for(m.talking=!0,hi(G(1.585,.7735,.545),"pinch","i",1.2,G(.3,1,.2)),z("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),ga(""),ge(10),await E(.5),await jt("q_match",.4),await Si("i_match",.6),await En("p_match",.9),await En("p_long",.6),await jt("y_cannot",.5),await En("p_both",.8),await se("He was right. I never heard the match break.",2.4),ja("match"),Qa("match"),ba(2),m.beside||(m.beside=!0,Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1})),pi(1.3),await Oe(()=>kt(.7),2),m.stop=!0,ke(.2,.5),await jt("y_both",.4),k.stare=1,ke(0,.25),xe("fan",0,.3),await E(2.2),await Si("i_how",1.6),await jt("y_how",.4),await E(2.8),await Si("i_please",.55),ke(.5,1.2),xe("fan",1,1.5),m.caught=!0,m.talking=!1,Kh();;)if(await Kn([{t:"Wake the bunk and get help",id:"sergeant",act:!0}])==="sergeant")return _v()}async function fv(){if(m.live=!1,Qa("down"),nt(),Ts(),ke(.8,1),await E(1),pi(),await Oe(()=>kt(.8),2),await Si("i_sleep",.6),await se(m.late?"He sounded so sure. I wanted to believe him.":"This Ravi was right in front of me. I wanted to believe him.",3.4),m.late)return po("nobody");await je(1,.9),Zf("down")}async function L6(){if(m.forcedDown)return D6();if(m.beside=!1,Ot("sit",{eyes:1}),Xt("desk"),m.rung=0,m.ringing=!0,await je(0,.9),await E(1.4),Jt("Tap the phone to answer",G(...ji),{words:1.8,secs:24}),m.canLift=!0,await Oe(()=>S.held||m.gaveUp,26),m.canLift=!1,nt(),!S.held)return m.missedSecond=!0,m.ringing=!1,po("nobody");m.ringing=!1,await E(.6),wv()}async function D6(){m.beside=!1,m.ringing=!1,ba(2,!0),Xt("pillow"),Ot("stand",{x:2.19,z:1.9,stare:1,dead:.42,shine:.8,gain:.8}),k.stare=1,ke(.3,.4),await je(0,.9),z("drip",{at:[2.25,1.6,2],g:.8}),await E(1),await se("He hadn\u2019t moved. Each time I opened my eyes, he was looking at me.",3.6),m.ringing=!0,await E(1),k.follow=!1,k.stare=0,k.yaw=Kr(ji[0]-k.x,ji[2]-k.z),await E(1.2),await Oe(()=>!S.ring,2);let n=Y.sway?Y.assist?18:11:1/0,e=m.rise={};Oe(()=>m.rise!==e,n).then(i=>{!i&&m.rise===e&&li("still")});let t=await Kn([{t:"Get to the phone before him",id:"down",act:!0},{t:"Keep still",id:"still",act:!0}],n<99?n:0);if(m.rise=null,t!=="down")return k.follow=!0,k.stare=1,await Oe(()=>!S.ring,3),m.ringing=!1,await E(1.6),await ea("i_sleep",.8,"Next to you"),m.missedSecond=!0,po("nobody");await je(1,.22),z("blanket",{at:[1.9,1.5,2.3],g:.9}),await se("I jumped down the other side of the bed, and got to the phone before him.",2.4),Ot("stand",{x:.8,z:1.4,stare:1}),k.stare=1,m.upright=!0,Xt("desk"),await je(0,.25),await gv(),wv()}async function A3(){await dt("cradle",.8);let n=G(1.34,1.02,.24),e=m.pressure={tipAt:n,start:X.now,limit:Y.assist?14:9},t=()=>m.pressure===e;Dr(n),z("cloth",{at:[1.25,1,.38],g:.85}),xe("fan",.14,.35);let i=Kn([{t:"Shout for Hafiz",id:"sergeant",act:!0}]);Qt(.5,()=>{t()&&Jt("Swipe or tap his hand away",()=>n,{first:0,words:.1})}),Qt(1.45,()=>{t()&&En("p_still",.15)});for(let[r,s]of[[.4,.22],[3.8,.33],[5.1,.42],[6.2,.5],[7.1,.56],[7.9,.62]])Qt(r,()=>{t()&&z("heart",{via:"head",g:s})});Qt(4,()=>{t()&&(z("drip",{at:ji,g:.8}),ge(18))}),Oe(()=>!t()||Y.sway&&X.now-e.start>=e.limit).then(()=>{t()&&li("cut")});let a=await i;if(m.pressure=null,nt(),S.hangAsk=0,a==="cut"){m.live=!1,E3(n),await E(1.5),Oe(()=>m.pressed!==n,14).then(o=>{o||li("back")});let s=await Kn([{t:"Shout for Hafiz",id:"sergeant",act:!0},{t:"Put the receiver back",id:"back",act:!0}]);return m.pressed=null,s==="back"?(m.forcedDown=!0,m.beside=m.scare=!1,Qa("down"),Ts(),Dr(null),ct(.04,.6),await dt("desk",.62),ke(.7,.6),pi(),await ea("i_sleep",.6,"Next to you"),await se("He followed me back to my bed. Each time I tried to shout, he covered my mouth again.",4.8),await je(1,.8),Zf("down")):(m.both=!0,m.scare=!1,Xh(n))}if(await xv(n),xe("fan",1,.8),ct(.04,.6),await dt("desk",.62),a==="sergeant")return m.scare=!1,_v();z("crackle",{via:"phone",g:.5}),await se("He looked at the others, asleep. Then he looked at me.",3.2),z6()}function E3(n){m.pressed=n,n.y=.858,Dr(n),z("tap",{at:ji,g:1}),ni(null),ke(.2,.2),xe("fan",0,.2),ge([30,45,80]),Je("(The line goes dead.)","",1.8,0)}async function xv(n){let e=n.x,t=n.y,i=X.now;m.pressed=null,z("cloth",{at:ji,g:1.2,rate:1.4}),ge(30),Y.sway&&(v.jolt=.24),await Oe(()=>{let a=fo(1,(X.now-i)/.22);return n.x=e-.55*a*a,n.y=t+.14*a,Dr(n),a>=1}),Dr(null)}async function z6(){let n=()=>nf()&&!m.talking&&!m.scare&&Xr();for(let e=0;e<3&&m.live;e++){if(await E(e?9:6),await Oe(()=>!m.live||n(),60),!m.live)return;let t=i=>{S.T.lamp=i,Y.sway&&(S.L.lamp=i)};if(Y.sway)for(let i of[.3,.9,.12,.7,0])t(i),z("tap",{at:[1.5,1.1,.2],g:.12,rate:2.2}),await E(.07);else t(0),await E(.8);if(ke(.08,.1),xe("fan",0,.15),await E(.8),!m.live){t(Hh[2].lamp);return}if(Ot("stand",{...Dm([.62,.5,.42][e],[0,.3,-.12][e]),gain:.72,stare:1,dead:.36+.14*e,shine:.8+.1*e}),k.stare=1,_a(k.x,k.z,.7),await E(.55),z("inhale",{at:Wf(),g:1,ref:.5}),e===1&&(z("i_down",{at:Wf(),g:1.1,wet:0,ref:.5,lp:3e3}),Je("Hang up.","In the dark",2,0)),await E(1),!m.live){t(Hh[2].lamp);return}if(v.grab||Me(...Pn().toArray(),Y.sway?.25:.9),t(.55),ct(.34,.15),ge([30,40,80]),z("heart",{via:"head",g:.6}),Y.sway&&(v.shake=.25),await E(2),!m.live)return;S.T.lamp=Hh[2].lamp-.12*e,ct(.08,1.4),ke(.4,1.4),xe("fan",.5,1.4)}}async function N6(){m.both=!0,xe("fan",.14,.3),z("cloth",{at:[1.25,1,.38],g:.85}),await dt("cradle",.7);let n=G(1.34,1.02,.24),e=m.pressure={tipAt:n,start:X.now,limit:1.9},t=()=>m.pressure===e;Dr(n);let i=Kn([{t:"Knock his hand away",id:"push",act:!0}]);Qt(1.9,()=>{t()&&(e.start=-99,E3(n),e.down=!0)}),Qt(2.6,()=>{t()&&Jt("Swipe or tap his hand away",()=>n,{first:0,words:.1})}),Qt(6.4,()=>{if(t())for(let r=0;r<5;r++)z("boot"+r%3,{at:[.1,.1,-3+r*.4],g:.9,delay:r*.24})}),Qt(7.4,()=>{t()&&Je("(Sergeant\u2019s boots, outside. The hand lets go.)","",2.6,0)}),Qt(8.4,()=>{t()&&li("free")}),await i;let a=e.down;m.pressure=null,nt(),await xv(n),ni("open"),z("crackle",{via:"phone",g:.6}),ke(.6,.6),xe("fan",1,.8),await dt("desk",.6),a&&!m.faint&&await En("p_say",.5)}function U6(){let n=m.pressure;if(!n||n.down)return;let e=X.now-n.start,t=fo(1,e/n.limit);n.tipAt.set(1.697-.35*Math.exp(-e*2.1),.991-.117*t-.026*Math.exp(-((e-2.3)**2)/.15)+.002*Gf(4*e),.217+.035*(1-t)),Dr(n.tipAt)}async function F6(){m.live=!1,Qa("wire"),Kh(),await dt("cradle",.8),hi(G(1.86,.74,.05),"grip","m",1),await E(.55),Se.cut=!0,Se.wire.visible=!1,Se.torn.visible=!0,z("rattle",{at:[1.86,.6,.05],g:1}),z("crackle",{via:"phone",g:.9}),ge([30,30,60]),v.jolt=.7,await E(.8),ni(null),Ts(),ke(.7,1),await E(1.1),await dt("desk",.8),pi(),await Oe(()=>kt(.8),2.4),await Si("i_sleep",.7),await se(m.both?"If that was Rahim on the phone, I couldn\u2019t send Hafiz out there.":"Ravi was standing right next to me. I wasn\u2019t going to send Hafiz out there for a ghost.",3.8),v.grab||Me(1.84,.74,.06,1.2),await se("All night I could see the loose wire, hanging off the desk.",2.8),po("wrong")}async function wv(){ni("open"),ke(.5,1),await jt("y_bunk",.4),await En(m.first==="let"?"p_let1":"p_weak",1),await En(m.first==="let"?"p_let2":m.caught||m.forcedDown||m.gagged?"p_weak3":"p_weak2",.6),m.live=!0,!m.upright&&k.state!=="sit"&&Ot("sit",{}),m.late=!0,yv();let n=0;for(let[e,t]of[[11,"(He\u2019s breathing slower now.)"],[21,"(You can hardly hear him.)"]])Qt(e,()=>{m.live&&Xr()&&Je(t,"",2.8,2)});for(Y.sway&&Oe(()=>!m.live,Y.assist?46:32).then(e=>{!e&&m.live&&li("gone")});;){let e=await Kn([{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0}]);if(e==="sergeant")return Xh();if(e==="down")return fv();if(e==="gone")return O6();if(++n>6)return fv()}}async function O6(){m.live=!1,m.waited=!0,nt(),ke(.1,.5),xe("fan",.1,.5),Je("(The breathing on the line has stopped.)","",3,0),await E(3.2),pi(),await Oe(()=>kt(.8),2),await Si("i_sleep",.9),po("nobody")}async function _v(){return m.late||m.gagged?Xh():(m.gagged=!0,await B6()?Xh():V6())}async function B6(){m.live=!1,m.scare=!0,nt();let n=z("y_wake",{via:"head",g:1,wet:.35});Je("Every...","You",1,1),await E(.42),n.stop(.02);let e=m.gag={k:0,slip:0,hits:0,need:3,start:X.now,limit:Y.assist?14:9},t=()=>m.gag===e,i=()=>Y.sway?fo(1,(X.now-e.start)/e.limit):.25;if(z("grip",{via:"head",g:1.4}),z("cloth",{via:"head",g:1}),ge([60,30,120]),v.jolt=Y.sway?.8:.2,ke(0,.04),xe("fan",0,.04),ct(.5,.05),S.T.lamp=m.beside?.5:.03,e.t=X.now,m.beside||(m.beside=!0,Qt(.55,()=>{t()&&(S.T.lamp=.5)})),v.lock=!0,k.stare=1,Ot("stand",{...Dm(.46),gain:.85,stare:1,dead:.5,shine:.9}),v.ox*=.2,v.oy*=.2,!v.grab){let r=Pn();Me(r.x,r.y-(innerWidth>innerHeight?-.03:.1),r.z,.28)}Je("(A wet hand closes over your mouth.)","",2.6,0),Qt(.7,()=>{t()&&Jt(Y.assist?"Tap again and again to pull it off":"Swipe hard, again and again, to pull it off",null,{first:9,words:.1})}),Qt(1.5,()=>{t()&&!m.faint&&En("p_still",.2)}),Qt(4.4,()=>{t()&&(z("i_down",{at:Wf(),g:1.3,wet:0,ref:.5,lp:3600}),Je("Hang up.","In your ear",2.2,0))});for(let r=.5,s=0;r<e.limit;r+=dc(.42,.95-s++*.05))Qt(r,()=>{t()&&z("heart",{via:"head",g:.35+.55*i()})});await Oe(()=>(Te.shut.value=.58*i()**2,e.hits>=e.need||Y.sway&&X.now-e.start>e.limit));let a=e.hits>=e.need;if(m.gag=null,nt(),ct(.04,.5),a){z("cloth",{via:"head",g:1.3,rate:1.5}),z("gasp",{via:"head",g:1.1}),ge(40);for(let r=0;r<.24;r+=.03)Xn(1-r/.24,1+r*5,X.now),Te.shut.value*=.6,await E(.03);return Xn(0),Te.shut.value=0,S.T.lamp=Hh[2].lamp,Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1}),k.stare=1,v.ox=v.oy=0,Me(Ei[0],1.46,Ei[1],.35),ke(.6,.6),xe("fan",1,.8),m.scare=!1,Qt(1.5,()=>{v.lock=!1}),await E(.25),!0}return v.lock=!1,await je(1,.5),Xn(0),!1}async function V6(){return z("tap",{at:ji,g:1}),ni(null),ge([30,45,80]),await E(.9),m.forcedDown=!0,m.beside=m.scare=!1,Qa("down"),Ts(),Dr(null),S.T.lamp=Hh[2].lamp,await se("I couldn\u2019t breathe. I don\u2019t remember getting back to my bed.",3.8),Zf("down")}async function H6(n){return Object.assign(m,{caught:!!n.caught,looked:!!n.looked,faint:!!n.faint,again:n.again||!1,late:!!n.late,first:n.late||void 0,both:!0,gagged:!0,beside:!0,upright:!0,busy:!0,phase:"call"}),nt(),Lo([Yh(),Il()[0]]),Xf(),st.sheets.forEach(e=>e.bend()),ga("desk"),await Ai(n.late?"0020":"2350","Ravi was still on the phone. I\u2019d just got free.",3),S.minutes=n.late?1460:1430,ba(2),Xt("desk"),Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1}),k.stare=1,ar(),ni("open"),await je(0,.8),await E(.6),Xh()}async function Xh(n){Y.resume={at:"phone",truth:!0,tin:!!m.tin,late:m.late?m.first||"down":!1,asked:!!(m.askedBefore||m.asked?.size),caught:!!m.caught,looked:!!m.looked,faint:!!m.faint,forcedDown:!!m.forcedDown,again:m.again||!1},ti(),m.live=!1,n&&(await xv(n),ni("open"),z("crackle",{via:"phone",g:.6}),await dt("desk",.5)),ba(2),m.truth=!0,m.how=m.caught?"match":m.asked?.size?"asked":"none",Qa(m.late?"late":"first"),nt(),ke(.6,.6),ct(0,.6),await jt("y_wake",.3),m.late&&await se("This time he let me shout. That was how I knew it was too late.",3.6),m.beside||(m.beside=!0,kt(1)&&await Oe(()=>!kt(1),1.5),Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1})),k.stare=1,(!m.both||m.late)&&T3();for(let u of["tan","hafiz","lim"])z("blanket",{at:km(u),g:.8,delay:vr()*.6});for(let u=0;u<6;u++)z("mine",{at:[0,.05,3.6-u*.6],g:1.6,delay:.5+u*.2});let e=G(v.p.x,1.3,v.p.z);Zy([{i:0,x:.85,z:4.9,to:[.3,3.25],face:e,specs:1},{i:3,x:-.9,z:5.1,to:[-.62,2.95],face:e,pace:1.3},{i:4,x:-.85,z:5.9,to:[-.15,4.05],face:e,pace:.9,hug:1}]),S.T.spill=.22,v.grab||Me(.12,1.38,3.2,1.1),await E(.9),await Bn("t_who","Ong",{at:[.3,1.5,3.3],g:2,wet:.5},.3).then(u=>(Is[0]&&(Is[0].voice=u),E(u.len+.9))),v.grab||Me(1.4,1.05,.4,1);for(let u=0;u<4;u++)z("tap",{at:[.55,1.3,.15],g:.8,rate:1.5,delay:.2+u*.28});Je("(Somebody tries the big lights. They won\u2019t come on.)","",2.6,2),await E(1.9),m.late?(await jt("y_ravi",.8),Je("(Only rain.)","",2.4,2),await E(2.2),await se("I\u2019d told Sergeant he was here. Nobody had gone to look for him.",3.4)):(n&&!m.faint?await En("p_still",.4):!m.both&&S.held&&await N6(),Kh(),m.faint&&(await E(.5),await En("p_weak",.7)),await En("p_tell",.5),await Kn([{t:"\u201CBecause of me.\u201D",id:"said"},{t:"Only tell him they\u2019re coming",id:"dodge",act:!0}])==="dodge"?(await jt("y_coming",.6),await En("p_lee3",.6),await En("p_story",.6),await se("I couldn\u2019t answer him.",2),await En("p_never",.9)):(await jt("y_said",2.2),ke(.35,.6),await En("p_rahim",2.6)));let t=[.05,1.55,.35];z("latch",{at:[-.4,1,0],g:1.1}),S.doorTo=1.15,S.T.spill=.6,z("door_open",{at:[0,1,0],g:1,rate:1.25});for(let u=0;u<5;u++)z("boot"+u%3,{at:[.1,.1,-1.6+u*.4],g:.9,delay:u*.2});fa(.3,-1.5,{aim:G(v.p.x,1.1,v.p.z),wet:!0,pace:2.1,lit:1.7}),di([.12,-.35],[-.02,.62]),Ui(t,[v.p.x,1.05,v.p.z],1,9),ve.face=G(v.p.x,1.25,v.p.z),v.grab||Me(...t,1.5),await E(1);let i=[.95,1.62,1.66];await gt("s_who",[.02,1.6,.5],.1);for(let u=0;u<4;u++)z("boot"+u%3,{at:[.1+u*.25,.1,.6+u*.3],g:1,delay:u*.3});ve.pace=1.5,ve.low=!0,di([.1,1.35],[.52,2.02]),v.grab||E(.7).then(()=>Me(...i,1)),await E(1.3),pi(1.3),await ea("i_nobody",.5,"Next to you");let a=Pn();Ui(i,a.toArray(),1,5),ve.face=null,await E(1.9),Ui(i,[v.p.x,v.p.y-.32,v.p.z],.85,4),ve.face=G(v.p.x,v.p.y,v.p.z),v.grab||Me(...i,1),await E(1.4),Ui(i,a.toArray(),1,4),ve.face=null,pi(1),await E(1.5),k.stare=1,ve.face=G(0,1.5,-.6),await gt("s_medic",i,.15),z("jeep",{via:"out",g:.48});for(let u=0;u<6;u++)z("boot"+u%3,{at:[.2-u*.3,.1,-.8-u*.4],g:.8-u*.1,delay:u*.22});if(await E(.5),v.grab||Me(ve.x,1.52,ve.z,1),await E(.6),ve.face=G(v.p.x,v.p.y,v.p.z),Ui(i,[v.p.x,v.p.y-.34,v.p.z],.7,4),await G6(i),await gt(m.honest?"s_first2":"s_first",i,.4),m.looked&&!m.honest&&await se("I did see somebody at the track. But I never saw his face.",2.2),await Kn([{t:"\u201CI never saw his face, Sergeant.\u201D",id:"first"},{t:"\u201CYes, Sergeant. I saw him.\u201D",id:"again"}])==="again"){if(await W6(i)==="over")return po("present");await jt("y_nothere",.6),await jt("y_said2",.4)}else await jt("y_said2",.7),await jt("y_nothere",.4);pi(1.5),await Oe(()=>kt(.8),1.5),S.beam.k=0,Le.on=!1;for(let u of[.1,1,0])Te.lamp.value.multiplyScalar(u),S.T.lamp=u,S.L.lamp=u,await E(.07);S.T.lamp=S.L.lamp=0,S.T.spill=.12,ke(0,.1),xe("fan",0,.1),nt(),v.glance=null,await E(.9),_a(k.x,k.z,.8),await E(.55),z("inhale",{at:Wf(),g:1.2,ref:.5}),z("drip",{via:"head",g:.8,delay:.5});let s=Dm(.44);Ot("stand",{...s,boy:!0,stare:1,dead:1,shine:.8,bright:.22}),k.boy=!0,k.stare=1,v.grab||Me(s.x,1.5,s.z,.5),await E(1.9);let o=[[-.02,3.95],[-.5,3.8],[-.16,4.55]];for(let[u,p]of Is.entries())Object.assign(p,{to:o[u]||[p.x,p.z+1.3],back:1,pace:1.7,hands:1,wide:1,face:G(v.p.x-.5,1.4,v.p.z)});z("gasp",{at:[.3,1.5,3.6],g:1.6,rate:1.15}),Ui([v.p.x-.75,1.05,v.p.z+.25],G(k.x,1.5,k.z).toArray(),.34,40),S.beam.now=.34,S.beam.cur=S.beam.to.clone(),ge([40,60,140]),v.shake=Y.sway?.55:.15,ct(.55,.08),z("heart",{via:"head",g:.8}),m.beside=!1,Qt(1.1,()=>Bn("t_that","Ong, behind you",{at:[.3,1.5,3.6],g:2,wet:.5},.1)),await E(3.4),ct(.16,1.6);let l=()=>[k.x,1.45,k.z];v.grab||(Me(-.06,1.34,4.1,.7,!0),z("boot1",{at:[.3,.1,3.8],g:.9}),z("boot2",{at:[-.3,.1,4],g:.8,delay:.35}),await E(1.9),_a(k.x,k.z,.8),Me(k.x,1.5,k.z,.45,!0),await E(.6),ct(.3,.1)),await Vf("a_came",1.1),ct(.05,2.5),ke(.4,2),k.follow=!0;for(let u=0;u<24;u++){let p=.44+.48*fo(1,u/18);Object.assign(k,Dm(p)),k.dead=1-.45*u/24,k.shine=.8-.6*u/24,u%9===4&&_a(k.x,k.z,.6),await E(.05)}S.T.lamp=.26,fe.sad=.8,fe.hug=1,await Vf("a_out",.35),fe.sad=1,await Vf("a_nobody",.7),v.grab||Me(ve.x,1.5,ve.z,1.1),ve.bow=.22,ve.hurt=1,await gt("s_rahim",i,1.2,{g:1.7}),await gt("s_know",i,.35,{g:1.7}),z("handle",{at:[-2.9,1,1.4],g:1}),z("third",{at:[-2.9,1,1.4],g:1.2,delay:.5}),Se.thirdTo=1,xe("rainOut",2.2,.8),xe("rain",1.6,1),S.T.moon=1.3,await E(.7),qf(.8),k.follow=!1,fe.hug=0,v.grab||Me(-2.9,1.2,1.4,1.1),k.onStep=()=>z("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.9});let c=[],h=nc(-1.2,1.42,.62);for(let u=0;u<6;u++)Qt(.4+u*.5,()=>{c.push([u%2,.55-u*.32,.95+u*.09+(u%2?.07:-.07),-Gh/2]),ih(c)});await E(1.6),await h,await nc(-2.72,1.36,.62),await nc(-3.7,1.36,.62),Qo(),re.ravioff.visible=Se.stain.visible=!0,re.ravicover.visible=re.kitbag.visible=!1,ve.bow=0,ve.pace=1.9,ve.face=G(-3.6,1.4,1.36),Ui([-.6,1.6,1],[-2.9,1,1.36],1.2,5),di([.25,1.75],[-.95,1.3]),await gt("s_wait",[-.6,1.6,1],.3,{g:2.6}),m.late||(ve.face=G(v.p.x,v.p.y,v.p.z));let f=()=>{S.held&&(S.held=!1,ni(null),bn())};m.late?(Qt(.5,f),await se("I gave Hafiz the phone. He kept calling Ravi\u2019s name.",3.5)):(await gt("s_stay",[-.4,1.6,1],.4),f()),ve.face=null,di([-2.4,1.36],[-3.7,1.36]),Oe(()=>ve.x<-2.8||!ve.on,9).then(()=>{Le.on=!1,Le.k=0,S.beam=null,fi()}),await qh(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),m.caught||(hi(G(1.585,.7735,.545),"pinch","i",.9,G(.3,1,.2)),z("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),await se("I took my match off the desk. I don\u2019t know why.",2.6)),await je(1,.8),m.knows=!!m.caught,Y.resume={at:"range",again:m.again||!1,late:!!m.late,first:m.first,knows:m.knows,tin:!!m.tin,how:m.how},ti(),zm()}async function G6(n){if(await gt("s_phone",n,.3),S.out=!0,z("cloth",{via:"head",g:.6}),ve.bow=.24,m.late&&ni(null),await E(.7),await gt("s_isit",n,.5),m.late?(Je("(Only rain.)","",2.2,2),await E(2)):await Mf("p_sgt",.25,{who:"On the phone"}),pi(1.4),k.stare=1,await E(.35),await ea("i_sgt",.5,"Next to you"),Ui(n,Pn().toArray(),1,5),ve.face=null,!m.late){await E(.4);let e=Mf("b_dont",0,{who:""});await E(.05),k.voice=z("b_dont",{at:Pn().toArray(),g:1.75,wet:.35,ref:1.3}),Je("Don\u2019t listen to him, Sergeant!","Both of them, at the same time",2.8,2),ct(.24,.3),ge([30,60,30]),await e,await E(.9),ct(.06,2)}S.out=!1,ve.bow=0,v.grab||Me(ve.x,1.52,ve.z,1),ve.face=G(v.p.x,v.p.y,v.p.z),Ui(n,[v.p.x,v.p.y-.34,v.p.z],.7,4),await E(.6),m.late?ni("open"):await gt("s_both",n,.5)}async function W6(n){m.again="lie",ge(20),await jt("y_lie2",.5),ke(.1,.3),xe("fan",.1,.3),Ui(n,Pn().toArray(),1,6),ve.face=null,pi(1.3),k.stare=1,await E(1.1),k.smile=.95,await E(1.8),ct(.3,.4),await se("He smiled. Ravi never smiled like that.",2.8),m.late?(Je("(Only rain, on the phone.)","",2.4,2),await E(2.4)):await En("p_weak",.6),v.grab||Me(ve.x,1.52,ve.z,1),ve.hurt=.6,ct(.05,1),Ui(n,[v.p.x,v.p.y-.34,v.p.z],.7,4),ve.face=G(v.p.x,v.p.y,v.p.z),await gt("s_again",n,.3);let e=await Kn([{t:"\u201CNo, Sergeant. That\u2019s not Ravi.\u201D",id:"first"},{t:"\u201CYes. That\u2019s Ravi, Sergeant.\u201D",id:"third"}]);if(k.smile=0,e==="third")return q6(n);ke(.5,.6)}async function q6(n){return m.thrice=!0,ge(24),await jt("y_lie3",.7),k.smile=1,pi(1.2),await E(1.6),v.grab||Me(ve.x,1.52,ve.z,1),await gt("s_correct",n,1.1),ke(.1,1),xe("fan",.2,1),z("tap",{at:n,g:.9,rate:1.4}),S.beam.k=0,Le.on=!1,Le.k=0,ve.lit=.55,await E(.5),await se("Sergeant didn\u2019t look sure. But I was Ravi\u2019s buddy, and I said he was here.",3.4),pi(1.1),await E(.5),ni(null),S.held=!1,z("clack",{at:ji,g:.8}),Je("(Ravi takes the phone out of your hand, and puts it down.)","",2.8,2),await E(2.6),await je(1,1.2),Ih(),fi(),S.beam=null,Le.on=!1,k.smile=0,S.door=S.doorTo=0,Object.assign(S.T,{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(S.L,S.T),"over"}async function zm(n){return Ih(),m.live=m.truth=!1,S.held=!1,ni(null),S.beam=null,Le.on=!1,fi(),Qo(),await Vb(n),Y.resume={at:"dawn",late:!!m.late,slow:!!m.slow,again:m.again||!1,drain:!!m.drain,lost:!!m.lost,first:m.first,knows:!!m.knows,tin:!!m.tin,how:m.how,forcedDown:!!m.forcedDown},ti(),R3()}async function R3(){m.phase="end",Yl(!0),m.late?await P3():await I3(),Bh(m.late?"both":"seven")}var Vf=async(n,e)=>{let t=await Bn(n,"The boy",{at:[k.x,1.45,k.z],g:1.8,wet:.6,ref:1.3},e);fe.voice=t,await E(t.len+e),fe.voice===t&&(fe.voice=null)};async function po(n){m.phase="end",nt(),m.live=m.truth=!1,Te.shut.value<.9&&await je(1,.9),S.held=!1,re.receiver.visible=!0,Dr(null),Object.assign(Th,dv[0]),S.beam=null,Le.on=!1,ni(null),n==="wrong"&&await X6(),n==="nobody"&&await Y6(),n==="present"&&await Z6(),cm(),Bh(n)}async function X6(){nb(),Qo(),ke(0,.6),xe("fan",.5,1),await Ai("Sunday","Ravi\u2019s house. His mum had set my usual place.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ne.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]],a=async()=>{for(;m.phase==="end"&&!m.hushed;)z(vr()<.5?"tap":"clack",{at:i([vr()*1.4-.7,.8,-.8]),g:.22,rate:1.7+vr()*.6}),await E(.5+vr()*1.1)};ib(),a();let r=async(l,c)=>{let h=await Bn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await E(h.len+c)},s=l=>jt(l,.4);await r("m_eat",.5),await s("y_wash"),await r("m_wah",.4),await s("y_promise"),Je("(She laughs.)","",1.8,2),await E(1.6),await r("m_quiet",.7),await r("m_nice",1.4);let o=await Bn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await E(o.len+.4),m.hushed=!0,xe("fan",0,.4),await E(1.3),Je("(She stops chewing.)","",2,2),await E(1.16),ab(),await E(.44);for(let l=0;l<5;l++)rb(),z("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||Je("(Water is dripping from his chair.)","",3.4,2),await E(.95-l*.1);await E(.6)}async function Y6(){nh("mon"),Qo(),S.dawn=1,S.T.lamp=0,S.T.tube=0,S.T.moon=.9,m.forcedDown||m.waited?(await se("In the morning Ravi was up before me, laughing with Ong.",3.4),await se("Every time I opened my mouth to tell them, he looked at me.",3.2)):(await se("In the morning, I told Ong that a ghost had called me. He laughed. So did Ravi.",4.4),await se("So I told myself I\u2019d done the right thing.",2.8)),await se("At the ferry, the guard checked Ravi\u2019s photo twice. Then he let him board.",4.3),re.ravicover.visible=re.kitbag.visible=re.ravishape.visible=!1,re.ravioff.visible=Se.stain.visible=!0,Xt("him"),ih([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),ke(.4,.5),xe("rain",0,.5),xe("rainOut",0,.5),await Ai("Monday","Bunk 44",2.2),await je(0,1.4),z("drip",{at:[1.6,.1,2.1],g:1}),Je("(Ravi\u2019s bed is empty. The mattress is soaking wet.)","",3.6,0),await E(1),z("drip",{at:[1.5,.1,2.1],g:1}),await E(2.8);let n=[.2,1.3,1.9];fa(-.1,3.1,{aim:v.p.clone(),torch:!1,lit:1.25}),di([.12,2.25]),v.grab||Me(.12,1.52,2.25,1.2),await E(1.1),ve.hurt=.55,await gt("s_opened",n,.7,{g:1.6}),await gt("s_died",n,.9,{g:1.6}),await gt("s_counted",n,1.2,{g:1.6}),v.grab||Me(1.7,.75,2.3,1.2),z("drip",{at:[1.6,.1,2.1],g:1}),v.grab||Me(ve.x,1.5,ve.z,1.2),ve.face=G(...ji),v.grab||Me(...ji,1.1),await E(1.2),await se("That phone only calls our bunk. And I was on duty that night.",3.8),ve.face=v.p.clone(),v.grab||Me(ve.x,1.5,ve.z,1.1),await E(1.4),await gt("s_lee",n,1.4,{g:1.6}),await je(1,1.2)}async function Z6(){nh("sat"),await se(m.thrice?"The medic came back alone. Nobody at the hut, he said, only rain. And nobody was missing, so nobody looked again.":"I was so tired, I fell asleep straight away.",3.4),S.dawn=1,S.T.lamp=0,ke(.35,.5),xe("rain",0,.5),xe("rainOut",0,.5),Xt("top"),Ot("stand",{x:1,z:1.15,follow:!0,stare:1}),k.stare=1,S.minutes=420,z("koel",{at:[2,3,12],g:.5,ref:4}),fa(.08,.55,{aim:G(1,1.4,1.15),book:!0,torch:!1}),await Ai("0700","Roll call",2),await je(0,1.4),await E(.8);let n=[.1,1.6,.7];v.grab||Me(k.x-.22,1.36,k.z-.1,1.1),await gt("s_ravi",n,.8,{g:1.8}),await ea("r_ravi",.7),await gt("s_correct",n,1.4,{g:1.8}),await je(1,1.2)}async function C3(n,e){nh("sat"),Qo(),Oy(),ih([]),B0(),S.held=!1,re.receiver.visible=!0,S.door=S.doorTo=0,S.dawn=n,Object.assign(S.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:n<1?.25:.3,amb:n<1?1.2:1.35}),Object.assign(S.L,S.T),S.tubeF=1,Te.sat.value=1,S.minutes=420,ke(.35,.5),xe("rain",n<1?.8:0,.5),xe("rainOut",n<1?.8:0,.5),xe("fan",.6,.6),re.ravicover.visible=re.kitbag.visible=re.ravishape.visible=!1,re.ravioff.visible=Se.stain.visible=!0,Xt("parade"),n===1&&z("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),fa(-.3,4.6,{aim:G(...km("kumar")),book:!0,torch:!1,lit:1.25}),await Ai("0700",e,3);let t=cv.kumar;di([-.25,3]),qh(2,[.2,.1,4],[-.2,.1,3.2]),je(0,1.6),await E(.5);for(let a of["kumar","goh"]){ve.aim.set(...km(a)),v.grab||Me(ve.x+.3,1.4,ve.z,.9),await gt("s_"+a,t,.1);let r=km(a),s=await Bn("r_"+a,"",{at:[r[0]*.85,r[1],r[2]],g:1.7,wet:.7},.05);await E(s.len+.4)}let i=[.45,1.6,2.2];return di([i[0],i[2]+.1]),ve.aim.copy(v.p),qh(2,[.1,.1,3],[.45,.1,2.3]),v.grab||Me(...i,1),await gt("s_lee",i,.1),await E(.25),await jt("present",.6),ve.aim.set(1.9,.7,2.4),v.grab||Me(1.9,.7,2.4,.9),await gt("s_ravi",i,.5),i}var ks=[-2.35,1.36],bv=(n,e,t=.5)=>{let i=v.yaw+v.ox-Kr(-(n-v.p.x),-(e-v.p.z));return Hf(Kr(Gf(i),Lm(i)))<t};async function I3(){let n=await C3(1,"The rain had stopped. Ravi was in the operating theatre.");await E(1.1),await jt("y_hosp",.6),ve.aim.copy(v.p),v.grab||Me(ve.x,1.5,ve.z,1),await gt("s_seven",n,.7),z("cover",{at:[n[0],1.2,n[2]],g:.9}),ve.book=!1,await E(1),await se("He closed the book, but he didn\u2019t leave.",2.6),ve.aim.set(ks[0],1.4,ks[1]),ve.bow=.3,await gt("s_rec",n,1),ke(.12,1),xe("fan",.1,1),await E(2.4),Ot("stand",{x:ks[0],z:ks[1],boy:!0,follow:!1,bright:.2,gain:.4,dead:.46,shine:.22}),fe.bow=fe.bowTo=.8,await gt("s_rec2",n,1.4),fe.sad=.35,fe.hug=0,await Vf("a_here",.4),ge([12,50,20]),v.grab||Me(ks[0],1.35,ks[1],1.2),await Oe(()=>kt(.8),3),await E(1.2);let e=[-1.22,1.55,1.86];v.grab||Me(-1.95,1.3,1.62,1.4),ve.bow=.12,ve.hurt=.9,ve.pace=.8,di([e[0],e[2]]),qh(3,[.4,.1,2.2],[-1.2,.1,1.86],{gap:.55}),await E(1.4),await gt("s_nine",e,.8,{g:1.9}),Qt(3.4,()=>{v.grab||Me(ks[0]+.12,1.42,ks[1]+.06,1.6)}),await gt("s_bed",e,.9,{g:1.9}),v.grab||Me(-1.95,1.34,1.66,1.3),await se("So that was why he checked every face himself.",3.6),await gt("s_batch",e,1,{g:1.9}),await se("Nobody in the bunk said a word.",2.4),await gt("s_sorry",e,1.8,{g:1.9}),fe.bowTo=0,fe.sad=.75,await E(1.6),await Vf("a_home",1.1),await gt("s_can",e,.9,{g:1.9}),z("handle",{at:[-2.9,1,1.4],g:.8}),z("third",{at:[-2.9,1,1.4],g:1.1,delay:.4}),Se.thirdTo=1,S.T.moon=1.5,S.T.spill=.5,z("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await E(1.8),k.onStep=()=>z("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.6}),await nc(-3.6,1.36,.5),Qo(),await E(.6),await E(2.6),await je(1,1.8),qr()}async function P3(){let n=await C3(.3,"It was still raining. Nobody had slept.");await E(2.6),await se("This time, nobody answered for him.",2.6),ke(.2,.6),z("handle",{at:[-2.9,1,1.4],g:1}),ge([20,40,60]),await E(.9),Object.assign(Th,{dead:.5,shine:.3}),S.stay=!0,fe.bow=fe.bowTo=.5,k.rub=0;let e=[[ie.it,-2.55,1.74,"fig_it"],[ie.ravi,-2.62,1.1,"fig_ravi"]];for(let[o,l,c]of e)Object.assign(o,{on:!0,x:l,z:c,yaw:Kr(v.p.x-l,v.p.z-c),y:0,lit:.8,warm:0,rx:0,rz:0,gain:o===ie.it?.3:.92,dead:.3,shine:.25,ease:1,sees:o===ie.ravi});z("third",{at:[-2.9,1,1.4],g:1.2}),Se.thirdTo=1,xe("rainOut",2.2,.8),S.T.moon=.7,v.grab||Me(-2.6,1.25,1.42,1.1),await E(2.6),z("drip",{at:[-2.5,1,1.5],g:1}),await se("Two boys were standing at the third door. One of them was Ravi.",3.4);let t=[-1.22,1.55,1.92];ve.aim.set(-2.6,1.3,1.4),ve.book=!1,ve.bow=.12,ve.hurt=.9;let i=ie.ravi.yaw,a=Kr(ie.it.x-ie.ravi.x,ie.it.z-ie.ravi.z),r=async(o,l)=>{let c=ie.ravi.yaw,h=Kr(Gf(o-c),Lm(o-c));for(let f=0;f<l&&S.stay;f+=.03){let u=f/l;ie.ravi.yaw=c+h*u*u*(3-2*u),await E(.03)}};E(1.4).then(()=>r(i+.55*Kr(Gf(a-i),Lm(a-i)),.9)),E(4.4).then(()=>r(i,1.1)),di([-.3,2.1],[t[0],t[2]]),v.grab||Me(-2.05,1.28,1.6,1.2),await E(1.2),await gt("s_shout",t,1.4,{g:1.9}),fe.bowTo=0,ie.it.sees=!0,await E(1.2),await Kn([{t:"\u201CI should have gone back for you.\u201D",id:"sorry"},{t:"Say nothing",id:"nothing",act:!0}])==="nothing"?(m.unsaid=!0,await E(1.6)):await jt("y_sorry2",1.6);let s=k.voice=await Bn(m.unsaid?"r_wait":"r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await E(s.len+1.8),m.unsaid&&await se("I know. I couldn\u2019t look at him.",2.8),await je(1,.35),ie.it.on=ie.ravi.on=ie.it.sees=ie.ravi.sees=!1,ie.ravi.ease=0,S.stay=!1,k.rub=0,xe("rain",0,1.2),xe("rainOut",0,1.2),S.dawn=1,qr(),await E(.8),await je(0,.8),z("drip",{at:[-2.5,.1,1.5],g:1}),await se(bv(ks[0],ks[1])?"The rain stopped.":"The rain stopped. When I looked again, there was nobody there.",3.4),await je(1,1.6)}function K6(){if(m.canLift&&!S.held){ar();return}if(!(!S.held||X.now-S.liftedAt<2.4)&&!(!m.live||m.talking||m.scare||!nf())){if(!(X.now<S.hangAsk)){S.hangAsk=X.now+3.2,Li("Tap once more to put it down",3);return}S.hangAsk=0,li("down")}}Ho([{id:"gag",when:()=>!!m.gag,hit:()=>0,grab:n=>{let e=m.gag,t=!1,i=a=>{t&&a===1||m.gag!==e||X.now-e.start<.5||(a===1&&(t=!0),e.hits+=a,e.slip=fo(1.6,e.slip+.9*a),z("cloth",{via:"head",g:.8+.3*a,rate:1.2}),ge(a===1?30:12),Y.sway&&(v.jolt=.3*a))};return{move(a,r){lv(a-n.x0,r-n.y0)>60&&i(1)},up(a){!t&&!a.moved&&i(Y.assist?.5:.34)}}}},{id:"guard",when:()=>!!m.pressure,hit:()=>0,grab:n=>{let e=m.pressure;function t(i,a,r){if(m.pressure!==e||X.now-e.start<.16)return;let s=Js(e.tipAt);(r||Y.assist||Hf(a-s.y)<108&&i<s.x+95)&&li("push")}return{move(i,a){lv(i-n.x0,a-n.y0)>22&&t(i,a,!0)},up(i){t(i.x,i.y,i.moved)}}}},{id:"matchLive",when:()=>m.live&&S.held&&!m.scare&&!m.late&&!m.caught,hit:Zr(1.585,.785,.545,.16,.09,.15),tap:()=>{ge(8),nf()&&!m.talking?li("match"):m.want=!0}},{id:"phoneLive",when:()=>m.phase==="call"&&(S.held||m.canLift),hit:Zr(1.72,.87,.26,.34,.26,.3),tap:K6},{id:"title",when:()=>m.phase==="title",hit:()=>0,tap:()=>xt.title()}]);my(["gag","guard","myBunk","him","tin","slip","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","listen","feel","tear","calm","keepHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);function J6(){let n=m.gag;if(!n)return;let e=fo(.1,X.now-n.t);n.t=X.now,n.k=fo(1,n.k+e*7),n.slip*=Math.exp(-e*2.6),Xn(n.k,n.slip,X.now)}function k3(){U6(),J6(),sb()}var L3=async(n,e={})=>{m3(),a0(),Object.assign(m,e),Yl(!0),document.querySelector("#chapters").hidden=!0,Lo([Yh(),Il()[0]]),Xf(),st.sheets.forEach(t=>t.bend()),pv(),f3(),d3(),await tc(),n==="roll"&&hv(),n==="look"&&(Ot("lie",{eyes:0,turned:.4}),ba(0,!0),Xt("desk"),ga("desk"),y3()),n==="phone"&&Yf(!0),n==="rescue"&&(Te.shut.value=1,zm(e.from)),(n==="seven"||n==="both")&&(Te.shut.value=1,m.phase="end",(n==="seven"?I3:P3)().then(()=>Bh(n))),n==="hut"&&s3(e.part).then(()=>{e.part<4&&hv()}),n==="call"&&(ga("desk"),Ot("lie",{eyes:1}),ba(1,!0),m.phase="call",m.busy=!0,Xt("desk"),ar(),E(.4).then(S3)),n==="ask"&&(ga("desk"),ba(1,!0),m.phase="call",m.busy=!0,Xt("desk"),ar(),Ot("sit",{stare:0}),m.live=!0,E(2.6).then(()=>{yv(),M3()})),n==="truth"&&(m.phase="call",m.busy=!0,ba(1,!0),Xt("desk"),ar(),m.beside=!0,Ot("stand",{x:Ei[0],z:Ei[1],gain:.72,stare:1}),E(.4).then(Xh)),["wrong","nobody","present"].includes(n)&&po(n)};var Kf=[],mo=new W,Sv=new W;function $6(n){if(!Kf[n]){let e=new Ve(qt(1,1),_n("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.-k*smoothstep(1.,.12,d)),1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:ep,blendEquation:Vs,blendSrc:np,blendDst:tp}));e.rotation.order="YXZ",e.rotation.x=-Math.PI/2,e.frustumCulled=!1,e.renderOrder=1,We.add(e),Kf[n]=e}return Kf[n]}var D3=(n,e,t,i,a,r,s,o)=>{let l=$6(n);l.visible=s>.02,l.position.set(e,.007,t),l.rotation.y=i,l.scale.set(a,r,1),l.material.uniforms.k.value=s,l.layers.mask=o};function z3(){let n=0;for(let e of[ht.ravi,ht.boy,ht.sgt,...ht.men]){if(!e?.root.visible||!e.meshes.body.visible)continue;e.root.updateMatrixWorld();let t=e.root.matrixWorld,i=e.meshes.body.layers.mask,a=e.root.rotation.y,r=0;for(let s of["footL","footR"]){mo.copy(e.b.P[e.b.I[s]]).applyMatrix4(t),Sv.set(0,0,1).transformDirection(t);let o=Math.max(0,1-Math.max(0,mo.y-.1)/.14)*(mo.y>-.05?1:0);r=Math.max(r,o),D3(n++,mo.x+Sv.x*.055,mo.z+Sv.z*.055,a,.28,.46,.88*o,i)}mo.copy(e.b.P[e.b.I.hips]).applyMatrix4(t),D3(n++,mo.x,mo.z,a,1,.85,mo.y>.6?.5*r:0,i)}for(;n<Kf.length;n++)Kf[n].visible=!1}var N3=n=>document.querySelector(n);function Jf(n){Ew(n),k3(n),lm(n),xy(n),S.expo=Y.bright,M1(n),N1(n),ub(n),q_(n),Q_(n,ne),I_(n,ie,re,k,fe),wb(n),Cb(n),z3(),a_(n),mb(n),tw(n),zo(n),zw(n)}var Fm=0,Mv=!1;function U3(n){if(Mv)return;if(requestAnimationFrame(U3),window.HOLD){Fm=n;return}let e=(n-Fm)/1e3;if(It.half&&e<.0265||(Fm=n,ql.on))return;let t=Math.min(.4,e)*(js.on?7:1);do{let i=Math.min(.05,t);Jf(i),t-=i}while(t>.002);Qn.render(We,ne),G2(e)}function j6(){qs.addEventListener("pointerdown",n=>{Nu("input"),n.preventDefault();try{qs.setPointerCapture(n.pointerId)}catch{}S0(),gy(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),qs.addEventListener("pointermove",n=>yy(n.pointerId,n.clientX,n.clientY)),qs.addEventListener("pointerup",n=>vy(n.pointerId)),qs.addEventListener("pointercancel",n=>Go(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>mn.ctx&&S0(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||W2());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])qs.addEventListener(n,e=>e.preventDefault(),{passive:!1})}function Q6(n){if(n.preventDefault(),Mv)return;Mv=!0,Go(),oh(!0);let e=K2()&&!Pr,t={roll:"roll",night:"roll",call:"bunk",rescue:"road"}[m.phase];ku(e?"The picture stopped.<br>Your place is saved.<br>Tap to go back.":"The picture stopped.<br>Tap to start this chapter again.",()=>{if(!e&&t)try{let i=new URL(location.href);for(let a of["range","roll","bunk","road","ride","sunday"])i.searchParams.delete(a);i.searchParams.set(t,""),location.replace(i);return}catch{}location.reload()})}async function eI(){let n=N3("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Qn.getContext())throw Error("webgl");Pw(),await Promise.all([V2(a=>t(a*.95)),ew(),rw(),aw()]),z1(),i_(),$_();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,Go()),Xc(),dy(),ql.on&&(M1(0),Qn.render(We,ne))}),Xc(),ci.release=()=>Go(),mn.lost=Jw,g3(async()=>{await S0(),M0(Y.sound)}),Zh(),Jf(1/60),Qn.compile(We,ne);for(let a in re)re[a].userData.v=re[a].visible,re[a].visible=!0;Qn.render(We,ne);for(let a in re)re[a].visible=re[a].userData.v;Jf(1/60),Qn.render(We,ne),t(1),j6(),qs.addEventListener("webglcontextlost",Q6),N3("#load").classList.add("gone"),Nu("cover"),requestAnimationFrame(a=>{Fm=a,U3(a)}),tc()}catch(i){console.error(i),ku("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={medic:sn,setLitter:Ph,sgt:ve,bring:fa,dismiss:fi,walkTo:di,LOG:Yc,folk:ht,loadFolk:Wo,standing:rr,sitting:xh,cast:mt,GAIN:wh,drawRaw:()=>Qn.render(We,ne),R:F,boy:fe,poseBoy:fm,armParts:fb,H:M,E:Re,fist:oe,him:k,put:Ot,headAt:Pn,seen:kt,loadHim:tc,finish:Bh,P:Se,headOf:_s,jump:L3,go:dt,turnTo:Me,match:{lay:ga,slide:k0,carry:l_},hut:{show:Ko,pose:On,chest:Yo,evening:Em,recruit:Q0},glare:Le,reach:Tn,drop:bn,G:m,W:S,U:Te,rig:v,reset:Xt,ST:ft,world:F1,obj:re,hand:it,cam:ne,perf:It,clock:X,touch:wy,saved:Y,save:ti,play:z,A:mn,fig:ie,lightning:qf,frame:Jf,title:Zh,gl:Qn,scene:We,async run(n,e=1/30){for(let t=0;t<n;t+=e)Jf(e*(js.on?7:1)),await 0,await 0,await 0,await 0},draw:()=>Qn.render(We,ne)});eI();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
