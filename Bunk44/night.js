(()=>{var F3=Object.defineProperty;var kv=(n,e)=>{for(var t in e)F3(n,t,{get:e[t],enumerable:!0})};var rx=0,ug=1,sx=2;var du=1,ox=2,Nc=3,So=0,ia=1,Vi=2,wl=0,zc=1,as=2,fg=3,dg=4,Yd=5;var Os=100,lx=101,cx=102,hx=103,ux=104,Zd=200,fx=201,dx=202,px=203,pg=204,mg=205,mx=206,gx=207,Kd=208,yx=209,vx=210,xx=211,wx=212,_x=213,bx=214,xd=0,Mc=1,wd=2,Tc=3,_d=4,bd=5,Sd=6,Md=7,gg=0,Sx=1,Mx=2,rs=0,yg=1,vg=2,xg=3,wg=4,_g=5,bg=6,Sg=7;var Mg=300,Bs=301,Mo=302,pu=303,mu=304,ml=1e3,$r=1001,Td=1002,Un=1003,Jd=1004;var Tg=1005;var Ci=1006,Tx=1007;var ss=1008;var Ca=1009,Ag=1010,Eg=1011,Uc=1012,$d=1013,Mr=1014,da=1015,Tr=1016,jd=1017,Qd=1018,_l=1020,Rg=35902,Cg=35899,Ig=1021,Pg=1022,Ia=1023,Qr=1026,os=1027,kg=1028,ep=1029,To=1030,tp=1031;var np=1033,gu=33776,yu=33777,vu=33778,xu=33779,ip=35840,ap=35841,rp=35842,sp=35843,op=36196,lp=37492,cp=37496,hp=37488,up=37489,wu=37490,fp=37491,dp=37808,pp=37809,mp=37810,gp=37811,yp=37812,vp=37813,xp=37814,wp=37815,_p=37816,bp=37817,Sp=37818,Mp=37819,Tp=37820,Ap=37821,Ep=36492,Rp=36494,Cp=36495,Ip=36283,Pp=36284,_u=36285,kp=36286;var $h=2300,Ad=2301,yd=2302,ag=2303,rg=2400,sg=2401,og=2402;var Ax=3200;var Lg=0,Ex=1,$a="",Aa="srgb",gl="srgb-linear",jh="linear",un="srgb";var vd=7680;var Rx=519,Cx=512,Ix=513,Px=514,Dg=515,kx=516,Lx=517,Ng=518,zg=519,Dx=35044;var Vs="300 es",Za=2e3,Qh=2001;function O3(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var B3={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B3.Float16Array=Float16Array);function V3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function eu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nx(){let n=eu("canvas");return n.style.display="block",n}var Lv={},Ac=null;function Ug(...n){let e="THREE."+n.shift();Ac?Ac("log",e,...n):console.log(e,...n)}function zx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Tt(...n){n=zx(n);let e="THREE."+n.shift();if(Ac)Ac("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yt(...n){n=zx(n);let e="THREE."+n.shift();if(Ac)Ac("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jr(...n){let e=n.join(" ");e in Lv||(Lv[e]=!0,Tt(...n))}function Ux(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Fx={[xd]:xd,[wd]:Sd,[_d]:_d,[Tc]:bd,[Mc]:Mc,[Sd]:wd,[Md]:Md,[bd]:Tc},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nm=Math.PI/180,Ed=180/Math.PI;function bu(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oi[n&255]+Oi[n>>8&255]+Oi[n>>16&255]+Oi[n>>24&255]+"-"+Oi[e&255]+Oi[e>>8&255]+"-"+Oi[e>>16&15|64]+Oi[e>>24&255]+"-"+Oi[t&63|128]+Oi[t>>8&255]+"-"+Oi[t>>16&255]+Oi[t>>24&255]+Oi[i&255]+Oi[i>>8&255]+Oi[i>>16&255]+Oi[i>>24&255]).toLowerCase()}function Jt(n,e,t){return Math.max(e,Math.min(t,n))}function H3(n,e){return(n%e+e)%e}function zm(n,e,t){return(1-t)*n+t*e}function Lp(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function G3(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function W3(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Gg=class Gg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*a+e.x,this.y=r*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gg.prototype.isVector2=!0;var Dt=Gg,Ht=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,s,o){let l=i[a+0],c=i[a+1],u=i[a+2],f=i[a+3],h=r[s+0],p=r[s+1],d=r[s+2],x=r[s+3];if(f!==x||l!==h||c!==p||u!==d){let g=l*h+c*p+u*d+f*x;g<0&&(h=-h,p=-p,d=-d,x=-x,g=-g);let y=1-o;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);y=Math.sin(y*S)/C,o=Math.sin(o*S)/C,l=l*y+h*o,c=c*y+p*o,u=u*y+d*o,f=f*y+x*o}else{l=l*y+h*o,c=c*y+p*o,u=u*y+d*o,f=f*y+x*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],f=r[s],h=r[s+1],p=r[s+2],d=r[s+3];return e[t]=o*d+u*f+l*p-c*h,e[t+1]=l*d+u*h+c*f-o*p,e[t+2]=c*d+u*p+o*h-l*f,e[t+3]=u*d-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),f=o(r/2),h=l(i/2),p=l(a/2),d=l(r/2);switch(s){case"XYZ":this._x=h*u*f+c*p*d,this._y=c*p*f-h*u*d,this._z=c*u*d+h*p*f,this._w=c*u*f-h*p*d;break;case"YXZ":this._x=h*u*f+c*p*d,this._y=c*p*f-h*u*d,this._z=c*u*d-h*p*f,this._w=c*u*f+h*p*d;break;case"ZXY":this._x=h*u*f-c*p*d,this._y=c*p*f+h*u*d,this._z=c*u*d+h*p*f,this._w=c*u*f-h*p*d;break;case"ZYX":this._x=h*u*f-c*p*d,this._y=c*p*f+h*u*d,this._z=c*u*d-h*p*f,this._w=c*u*f+h*p*d;break;case"YZX":this._x=h*u*f+c*p*d,this._y=c*p*f+h*u*d,this._z=c*u*d-h*p*f,this._w=c*u*f-h*p*d;break;case"XZY":this._x=h*u*f-c*p*d,this._y=c*p*f-h*u*d,this._z=c*u*d+h*p*f,this._w=c*u*f+h*p*d;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(s-a)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-a)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+a*c-r*l,this._y=a*u+s*l+r*o-i*c,this._z=r*u+s*c+i*l-a*o,this._w=s*u-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wg=class Wg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*i),u=2*(o*t-r*a),f=2*(r*i-s*t);return this.x=t+l*c+s*f-o*u,this.y=i+l*u+o*c-r*f,this.z=a+l*f+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Um.copy(this).projectOnVector(e),this.sub(Um)}reflect(e){return this.sub(Um.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wg.prototype.isVector3=!0;var H=Wg,Um=new H,Dv=new Ht,qg=class qg{constructor(e,t,i,a,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c)}set(e,t,i,a,r,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],d=i[8],x=a[0],g=a[3],y=a[6],S=a[1],C=a[4],M=a[7],_=a[2],E=a[5],w=a[8];return r[0]=s*x+o*S+l*_,r[3]=s*g+o*C+l*E,r[6]=s*y+o*M+l*w,r[1]=c*x+u*S+f*_,r[4]=c*g+u*C+f*E,r[7]=c*y+u*M+f*w,r[2]=h*x+p*S+d*_,r[5]=h*g+p*C+d*E,r[8]=h*y+p*M+d*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*r*u+i*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*s-o*c,h=o*l-u*r,p=c*r-s*l,d=t*f+i*h+a*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return e[0]=f*x,e[1]=(a*c-u*i)*x,e[2]=(o*i-a*s)*x,e[3]=h*x,e[4]=(u*t-a*l)*x,e[5]=(a*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(s*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fm.makeScale(e,t)),this}rotate(e){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fm.makeRotation(-e)),this}translate(e,t){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qg.prototype.isMatrix3=!0;var At=qg,Fm=new At,Nv=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zv=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q3(){let n={enabled:!0,workingColorSpace:gl,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===un&&(a.r=Us(a.r),a.g=Us(a.g),a.b=Us(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===un&&(a.r=Sc(a.r),a.g=Sc(a.g),a.b=Sc(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===$a?jh:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gl]:{primaries:e,whitePoint:i,transfer:jh,toXYZ:Nv,fromXYZ:zv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Aa},outputColorSpaceConfig:{drawingBufferColorSpace:Aa}},[Aa]:{primaries:e,whitePoint:i,transfer:un,toXYZ:Nv,fromXYZ:zv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Aa}}}),n}var Bt=q3();function Us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hc,Rd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hc===void 0&&(hc=eu("canvas")),hc.width=e.width,hc.height=e.height;let a=hc.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=hc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eu("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Us(r[s]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Us(t[i]/255)*255):t[i]=Us(t[i]);return{data:t,width:e.width,height:e.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X3=0,Ec=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X3++}),this.uuid=bu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Om(a[s].image)):r.push(Om(a[s]))}else r=Om(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function Om(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var Y3=0,Bm=new H,Ii=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=$r,a=$r,r=Ci,s=ss,o=Ia,l=Ca,c=n.DEFAULT_ANISOTROPY,u=$a){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y3++}),this.uuid=bu(),this.name="",this.source=new Ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bm).x}get height(){return this.source.getSize(Bm).y}get depth(){return this.source.getSize(Bm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Tt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ml:e.x=e.x-Math.floor(e.x);break;case $r:e.x=e.x<0?0:1;break;case Td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ml:e.y=e.y-Math.floor(e.y);break;case $r:e.y=e.y<0?0:1;break;case Td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=Mg;Ii.DEFAULT_ANISOTROPY=1;var Xg=class Xg{constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Jt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],d=l[9],x=l[2],g=l[6],y=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,M=(p+1)/2,_=(y+1)/2,E=(u+h)/4,w=(f+x)/4,T=(d+g)/4;return C>M&&C>_?C<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(C),a=E/i,r=w/i):M>_?M<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(M),i=E/a,r=T/a):_<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(_),i=w/r,a=T/r),this.set(i,a,r,t),this}let S=Math.sqrt((g-d)*(g-d)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-d)/S,this.y=(f-x)/S,this.z=(h-u)/S,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this.w=Jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this.w=Jt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xg.prototype.isVector4=!0;var dn=Xg,Cd=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new Ii({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ec(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class extends Cd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tu=class extends Ii{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Un,this.minFilter=Un,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Id=class extends Ii{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Un,this.minFilter=Un,this.wrapR=$r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xd=class Xd{constructor(e,t,i,a,r,s,o,l,c,u,f,h,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c,u,f,h,p,d,x,g)}set(e,t,i,a,r,s,o,l,c,u,f,h,p,d,x,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=a,y[1]=r,y[5]=s,y[9]=o,y[13]=l,y[2]=c,y[6]=u,y[10]=f,y[14]=h,y[3]=p,y[7]=d,y[11]=x,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,a=1/uc.setFromMatrixColumn(e,0).length(),r=1/uc.setFromMatrixColumn(e,1).length(),s=1/uc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=s*u,p=s*f,d=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,d=c*u,x=c*f;t[0]=h+x*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-d,t[6]=x+h*o,t[10]=s*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,d=c*u,x=c*f;t[0]=h-x*o,t[4]=-s*f,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*u,t[9]=x-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let h=s*u,p=s*f,d=o*u,x=o*f;t[0]=l*u,t[4]=d*c-p,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let h=s*l,p=s*c,d=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=d*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+d,t[10]=h-x*f}else if(e.order==="XZY"){let h=s*l,p=s*c,d=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=s*u,t[9]=p*f-d,t[2]=d*f-p,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z3,e,K3)}lookAt(e,t,i){let a=this.elements;return Ma.subVectors(e,t),Ma.lengthSq()===0&&(Ma.z=1),Ma.normalize(),fo.crossVectors(i,Ma),fo.lengthSq()===0&&(Math.abs(i.z)===1?Ma.x+=1e-4:Ma.z+=1e-4,Ma.normalize(),fo.crossVectors(i,Ma)),fo.normalize(),Xf.crossVectors(Ma,fo),a[0]=fo.x,a[4]=Xf.x,a[8]=Ma.x,a[1]=fo.y,a[5]=Xf.y,a[9]=Ma.y,a[2]=fo.z,a[6]=Xf.z,a[10]=Ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],d=i[2],x=i[6],g=i[10],y=i[14],S=i[3],C=i[7],M=i[11],_=i[15],E=a[0],w=a[4],T=a[8],U=a[12],D=a[1],B=a[5],Y=a[9],L=a[13],V=a[2],K=a[6],ee=a[10],$=a[14],ce=a[3],J=a[7],he=a[11],Ce=a[15];return r[0]=s*E+o*D+l*V+c*ce,r[4]=s*w+o*B+l*K+c*J,r[8]=s*T+o*Y+l*ee+c*he,r[12]=s*U+o*L+l*$+c*Ce,r[1]=u*E+f*D+h*V+p*ce,r[5]=u*w+f*B+h*K+p*J,r[9]=u*T+f*Y+h*ee+p*he,r[13]=u*U+f*L+h*$+p*Ce,r[2]=d*E+x*D+g*V+y*ce,r[6]=d*w+x*B+g*K+y*J,r[10]=d*T+x*Y+g*ee+y*he,r[14]=d*U+x*L+g*$+y*Ce,r[3]=S*E+C*D+M*V+_*ce,r[7]=S*w+C*B+M*K+_*J,r[11]=S*T+C*Y+M*ee+_*he,r[15]=S*U+C*L+M*$+_*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],d=e[3],x=e[7],g=e[11],y=e[15],S=l*p-c*h,C=o*p-c*f,M=o*h-l*f,_=s*p-c*u,E=s*h-l*u,w=s*f-o*u;return t*(x*S-g*C+y*M)-i*(d*S-g*_+y*E)+a*(d*C-x*_+y*w)-r*(d*M-x*E+g*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(r*u-o*l)+a*(r*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],d=e[12],x=e[13],g=e[14],y=e[15],S=t*o-i*s,C=t*l-a*s,M=t*c-r*s,_=i*l-a*o,E=i*c-r*o,w=a*c-r*l,T=u*x-f*d,U=u*g-h*d,D=u*y-p*d,B=f*g-h*x,Y=f*y-p*x,L=h*y-p*g,V=S*L-C*Y+M*B+_*D-E*U+w*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return e[0]=(o*L-l*Y+c*B)*K,e[1]=(a*Y-i*L-r*B)*K,e[2]=(x*w-g*E+y*_)*K,e[3]=(h*E-f*w-p*_)*K,e[4]=(l*D-s*L-c*U)*K,e[5]=(t*L-a*D+r*U)*K,e[6]=(g*M-d*w-y*C)*K,e[7]=(u*w-h*M+p*C)*K,e[8]=(s*Y-o*D+c*T)*K,e[9]=(i*D-t*Y-r*T)*K,e[10]=(d*E-x*M+y*S)*K,e[11]=(f*M-u*E-p*S)*K,e[12]=(o*U-s*B-l*T)*K,e[13]=(t*B-i*U+a*T)*K,e[14]=(x*C-d*_-g*S)*K,e[15]=(u*_-f*C+h*S)*K,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,s=e.x,o=e.y,l=e.z,c=r*s,u=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*s,0,c*l-a*o,u*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,s){return this.set(1,i,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,u=s+s,f=o+o,h=r*c,p=r*u,d=r*f,x=s*u,g=s*f,y=o*f,S=l*c,C=l*u,M=l*f,_=i.x,E=i.y,w=i.z;return a[0]=(1-(x+y))*_,a[1]=(p+M)*_,a[2]=(d-C)*_,a[3]=0,a[4]=(p-M)*E,a[5]=(1-(h+y))*E,a[6]=(g+S)*E,a[7]=0,a[8]=(d+C)*w,a[9]=(g-S)*w,a[10]=(1-(h+x))*w,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let s=uc.set(a[0],a[1],a[2]).length(),o=uc.set(a[4],a[5],a[6]).length(),l=uc.set(a[8],a[9],a[10]).length();r<0&&(s=-s),xr.copy(this);let c=1/s,u=1/o,f=1/l;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=u,xr.elements[5]*=u,xr.elements[6]*=u,xr.elements[8]*=f,xr.elements[9]*=f,xr.elements[10]*=f,t.setFromRotationMatrix(xr),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,a,r,s,o=Za,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-a),h=(t+e)/(t-e),p=(i+a)/(i-a),d,x;if(l)d=r/(s-r),x=s*r/(s-r);else if(o===Za)d=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===Qh)d=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,r,s,o=Za,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-a),h=-(t+e)/(t-e),p=-(i+a)/(i-a),d,x;if(l)d=1/(s-r),x=s/(s-r);else if(o===Za)d=-2/(s-r),x=-(s+r)/(s-r);else if(o===Qh)d=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xd.prototype.isMatrix4=!0;var Ct=Xd,uc=new H,xr=new Ct,Z3=new H(0,0,0),K3=new H(1,1,1),fo=new H,Xf=new H,Ma=new H,Uv=new Ct,Fv=new Ht,Ka=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],f=a[2],h=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fv.setFromEuler(this),this.setFromQuaternion(Fv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ka.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J3=0,Ov=new H,fc=new Ht,ks=new Ct,Yf=new H,Yh=new H,$3=new H,j3=new Ht,Bv=new H(1,0,0),Vv=new H(0,1,0),Hv=new H(0,0,1),Gv={type:"added"},Q3={type:"removed"},dc={type:"childadded",child:null},Vm={type:"childremoved",child:null},Hm=!0,Gm=!0,Ja=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J3++}),this.uuid=bu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ka,i=new Ht,a=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ct},normalMatrix:{value:new At}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Hm,this.matrixWorldAutoUpdate=Gm,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fc.setFromAxisAngle(e,t),this.quaternion.multiply(fc),this}rotateOnWorldAxis(e,t){return fc.setFromAxisAngle(e,t),this.quaternion.premultiply(fc),this}rotateX(e){return this.rotateOnAxis(Bv,e)}rotateY(e){return this.rotateOnAxis(Vv,e)}rotateZ(e){return this.rotateOnAxis(Hv,e)}translateOnAxis(e,t){return Ov.copy(e).applyQuaternion(this.quaternion),this.position.add(Ov.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bv,e)}translateY(e){return this.translateOnAxis(Vv,e)}translateZ(e){return this.translateOnAxis(Hv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yf.copy(e):Yf.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),Yh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(Yh,Yf,this.up):ks.lookAt(Yf,Yh,this.up),this.quaternion.setFromRotationMatrix(ks),a&&(ks.extractRotation(a.matrixWorld),fc.setFromRotationMatrix(ks),this.quaternion.premultiply(fc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gv),dc.child=e,this.dispatchEvent(dc),dc.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q3),Vm.child=e,this.dispatchEvent(Vm),Vm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gv),dc.child=e,this.dispatchEvent(dc),dc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yh,e,$3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yh,j3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*a,r[13]+=i-r[1]*t-r[5]*i-r[9]*a,r[14]+=a-r[2]*t-r[6]*i-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),f=s(e.shapes),h=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=a,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gm=e}};Ja.DEFAULT_UP=new H(0,1,0);var Vt=class extends Ja{constructor(){super(),this.isGroup=!0,this.type="Group"}},eS={type:"move"},Rc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),y=this._getHandJoint(c,x);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&h>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eS)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Wm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var en=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Aa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=Bt.workingColorSpace){if(e=H3(e,1),t=Jt(t,0,1),i=Jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Wm(s,r,e+1/3),this.g=Wm(s,r,e),this.b=Wm(s,r,e-1/3)}return Bt.colorSpaceToWorking(this,a),this}setStyle(e,t=Aa){function i(r){r!==void 0&&parseFloat(r)<1&&Tt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Tt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Aa){let i=Ox[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=Sc(e.r),this.g=Sc(e.g),this.b=Sc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Aa){return Bt.workingToColorSpace(Bi.copy(this),e),Math.round(Jt(Bi.r*255,0,255))*65536+Math.round(Jt(Bi.g*255,0,255))*256+Math.round(Jt(Bi.b*255,0,255))}getHexString(e=Aa){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(Bi.copy(this),t);let i=Bi.r,a=Bi.g,r=Bi.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let f=s-o;switch(c=u<=.5?f/(s+o):f/(2-s-o),s){case i:l=(a-r)/f+(a<r?6:0);break;case a:l=(r-i)/f+2;break;case r:l=(i-a)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(Bi.copy(this),t),e.r=Bi.r,e.g=Bi.g,e.b=Bi.b,e}getStyle(e=Aa){Bt.workingToColorSpace(Bi.copy(this),e);let t=Bi.r,i=Bi.g,a=Bi.b;return e!==Aa?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(hl),wr.s===0&&(wr.h=hl.h),hl.s===0&&(hl.h=wr.h);let i=zm(wr.h,hl.h,t),a=zm(wr.s,hl.s,t),r=zm(wr.l,hl.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bi=new en;en.NAMES=Ox;var nu=class extends Ja{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ka,this.environmentIntensity=1,this.environmentRotation=new Ka,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_r=new H,Ls=new H,qm=new H,Ds=new H,pc=new H,mc=new H,Wv=new H,Xm=new H,Ym=new H,Zm=new H,Km=new dn,Jm=new dn,$m=new dn,iu=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),_r.subVectors(e,t),a.cross(_r);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){_r.subVectors(a,t),Ls.subVectors(i,t),qm.subVectors(e,t);let s=_r.dot(_r),o=_r.dot(Ls),l=_r.dot(qm),c=Ls.dot(Ls),u=Ls.dot(qm),f=s*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(c*l-o*u)*h,d=(s*u-o*l)*h;return r.set(1-p-d,d,p)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,i,a,r,s,o,l){return this.getBarycoord(e,t,i,a,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(s,Ds.y),l.addScaledVector(o,Ds.z),l)}static getInterpolatedAttribute(e,t,i,a,r,s){return Km.setScalar(0),Jm.setScalar(0),$m.setScalar(0),Km.fromBufferAttribute(e,t),Jm.fromBufferAttribute(e,i),$m.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Km,r.x),s.addScaledVector(Jm,r.y),s.addScaledVector($m,r.z),s}static isFrontFacing(e,t,i,a){return _r.subVectors(i,t),Ls.subVectors(e,t),_r.cross(Ls).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _r.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),_r.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,s,o;pc.subVectors(a,i),mc.subVectors(r,i),Xm.subVectors(e,i);let l=pc.dot(Xm),c=mc.dot(Xm);if(l<=0&&c<=0)return t.copy(i);Ym.subVectors(e,a);let u=pc.dot(Ym),f=mc.dot(Ym);if(u>=0&&f<=u)return t.copy(a);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(i).addScaledVector(pc,s);Zm.subVectors(e,r);let p=pc.dot(Zm),d=mc.dot(Zm);if(d>=0&&p<=d)return t.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(mc,o);let g=u*d-p*f;if(g<=0&&f-u>=0&&p-d>=0)return Wv.subVectors(r,a),o=(f-u)/(f-u+(p-d)),t.copy(a).addScaledVector(Wv,o);let y=1/(g+x+h);return s=x*y,o=h*y,t.copy(i).addScaledVector(pc,s).addScaledVector(mc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yo=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,br):br.fromBufferAttribute(r,s),br.applyMatrix4(e.matrixWorld),this.expandByPoint(br);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zf.copy(i.boundingBox)),Zf.applyMatrix4(e.matrixWorld),this.union(Zf)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zh),Kf.subVectors(this.max,Zh),gc.subVectors(e.a,Zh),yc.subVectors(e.b,Zh),vc.subVectors(e.c,Zh),!jm(tS,gc,yc,vc,Kf)))return!1;po.subVectors(yc,gc),mo.subVectors(vc,yc),ul.subVectors(gc,vc);let t=[0,-po.z,po.y,0,-mo.z,mo.y,0,-ul.z,ul.y,po.z,0,-po.x,mo.z,0,-mo.x,ul.z,0,-ul.x,-po.y,po.x,0,-mo.y,mo.x,0,-ul.y,ul.x,0];return jm(t,gc,yc,vc,Kf)?(Jf.crossVectors(po,mo),t=[Jf.x,Jf.y,Jf.z],jm(t,gc,yc,vc,Kf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ns=[new H,new H,new H,new H,new H,new H,new H,new H],br=new H,Zf=new yo,gc=new H,yc=new H,vc=new H,po=new H,mo=new H,ul=new H,Zh=new H,Kf=new H,Jf=new H,fl=new H,tS=[1,0,0,0,1,0,0,0,1];function jm(n,e,t,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){fl.fromArray(n,r);let o=a.x*Math.abs(fl.x)+a.y*Math.abs(fl.y)+a.z*Math.abs(fl.z),l=e.dot(fl),c=t.dot(fl),u=i.dot(fl);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ri=new H,$f=new Dt,nS=0,$t=class extends es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dx,this.updateRanges=[],this.gpuType=da,this.version=0,this._normalizationScale=e!==void 0?Fg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$f.fromBufferAttribute(this,t),$f.applyMatrix3(e),this.setXY(t,$f.x,$f.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix3(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):G3(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):W3(e,this.array)}};var Cc=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ic=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gi=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},iS=new yo,Kh=new H,Qm=new H,Pc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):iS.setFromPoints(e).getCenter(i);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kh.subVectors(e,this.center);let t=Kh.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Kh,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kh.copy(e.center).add(Qm)),this.expandByPoint(Kh.copy(e.center).sub(Qm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},aS=0,Ya=new Ct,eg=new Ja,xc=new H,Ta=new yo,Jh=new yo,Kr=new H,jf=new H,Qf=new H,yi=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aS++}),this.uuid=bu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O3(e)?Ic:Cc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new At().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ya.makeRotationFromQuaternion(e),this.applyMatrix4(Ya),this}rotateX(e){return Ya.makeRotationX(e),this.applyMatrix4(Ya),this}rotateY(e){return Ya.makeRotationY(e),this.applyMatrix4(Ya),this}rotateZ(e){return Ya.makeRotationZ(e),this.applyMatrix4(Ya),this}translate(e,t,i){return Ya.makeTranslation(e,t,i),this.applyMatrix4(Ya),this}scale(e,t,i){return Ya.makeScale(e,t,i),this.applyMatrix4(Ya),this}lookAt(e){return eg.lookAt(e),eg.updateMatrix(),this.applyMatrix4(eg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xc).negate(),this.translate(xc.x,xc.y,xc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gi(i,3))}else{let i=Math.min(e.length,t.count);for(let a=0;a<i;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];Ta.setFromBufferAttribute(r),this.morphTargetsRelative?(jf.addVectors(this.boundingBox.min,Ta.min),Qf.addVectors(this.boundingBox.max,Ta.max),this.boundingBox.expandByPoint(jf),this.boundingBox.expandByPoint(Qf)):(this.boundingBox.expandByPoint(Ta.min),this.boundingBox.expandByPoint(Ta.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Ta.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];Jh.setFromBufferAttribute(o),this.morphTargetsRelative?(jf.addVectors(Ta.min,Jh.min),Qf.addVectors(Ta.max,Jh.max),Ta.expandByPoint(jf),Ta.expandByPoint(Qf)):(Ta.expandByPoint(Jh.min),Ta.expandByPoint(Jh.max))}Ta.getCenter(i);let a=0;for(let r=0,s=e.count;r<s;r++)Kr.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(Kr));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kr.fromBufferAttribute(o,c),l&&(xc.fromBufferAttribute(e,c),Kr.add(xc)),a=Math.max(a,i.distanceToSquared(Kr))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new H,l[U]=new H;let u=new H,f=new H,h=new H,p=new Dt,d=new Dt,x=new Dt,g=new H,y=new H;function S(U,D,B){c[U]=c[D]=c[B]=1,u.fromBufferAttribute(i,U),f.fromBufferAttribute(i,D),h.fromBufferAttribute(i,B),p.fromBufferAttribute(r,U),d.fromBufferAttribute(r,D),x.fromBufferAttribute(r,B),f.sub(u),h.sub(u),d.sub(p),x.sub(p);let Y=1/(d.x*x.y-x.x*d.y);isFinite(Y)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(Y),y.copy(h).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(Y),o[U].add(g),o[D].add(g),o[B].add(g),l[U].add(y),l[D].add(y),l[B].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let U=0,D=C.length;U<D;++U){let B=C[U],Y=B.start,L=B.count;for(let V=Y,K=Math.min(e.count,Y+L);V<K;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new H,_=new H,E=new H,w=new H;function T(U){E.fromBufferAttribute(a,U),w.copy(E);let D=o[U];M.copy(D),M.sub(E.multiplyScalar(E.dot(D))).normalize(),M.lengthSq()===0&&(Math.abs(w.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(w,M).normalize()),_.crossVectors(w,D);let Y=_.dot(l[U])<0?-1:1;s.setXYZW(U,M.x,M.y,M.z,Y)}for(let U=0,D=i.count;U<D;++U)c[U]&&T(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let a=new H,r=new H,s=new H,o=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,p=e.count;h<p;h+=3){let d=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);a.fromBufferAttribute(t,d),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),u.subVectors(s,r),f.subVectors(a,r),u.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)a.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,r),f.subVectors(a,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kr.fromBufferAttribute(e,t),Kr.normalize(),e.setXYZ(t,Kr.x,Kr.y,Kr.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let y=0;y<u;y++)h[d++]=c[p++]}return new $t(h,u,f)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(a[l]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tg=new H,rS=new H,sS=new At,Sr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=tg.subVectors(i,t).cross(rS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(tg),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sS.getNormalMatrix(e),a=this.coplanarPoint(tg).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},oS=0,yl=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=bu(),this.name="",this.type="Material",this.blending=zc,this.side=So,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pg,this.blendDst=mg,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new en(0,0,0),this.blendAlpha=0,this.depthFunc=Tc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vd,this.stencilZFail=vd,this.stencilZPass=vd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Tt(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new en().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zs=new H,ng=new H,ed=new H,td=new H,au=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zs.copy(this.origin).addScaledVector(this.direction,t),zs.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){ng.copy(e).add(t).multiplyScalar(.5),ed.copy(t).sub(e).normalize(),td.copy(this.origin).sub(ng);let r=e.distanceTo(t)*.5,s=-this.direction.dot(ed),o=td.dot(this.direction),l=-td.dot(ed),c=td.lengthSq(),u=Math.abs(1-s*s),f,h,p,d;if(u>0)if(f=s*l-o,h=s*o-l,d=r*u,f>=0)if(h>=-d)if(h<=d){let x=1/u;f*=x,h*=x,p=f*(f+s*h+2*o)+h*(s*f+h+2*l)+c}else h=r,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-d?(f=Math.max(0,-(-s*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=d?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(s*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=s>0?-r:r,f=Math.max(0,-(s*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(ng).addScaledVector(ed,h),p}intersectSphere(e,t){if(e.radius<0)return null;zs.subVectors(e.center,this.origin);let i=zs.dot(this.direction),a=zs.dot(zs)-i*i,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,s,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,a=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,a=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,zs)!==null}intersectTriangle(e,t,i,a,r){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-s.x,h=e.y-s.y,p=e.z-s.z,d=t.x-s.x,x=t.y-s.y,g=t.z-s.z,y=i.x-s.x,S=i.y-s.y,C=i.z-s.z,M=Math.abs(l),_=Math.abs(c),E=Math.abs(u),w,T,U,D,B,Y,L,V,K,ee,$,ce;if(M>=_&&M>=E?(U=l,Y=f,K=d,ce=y,l>=0?(w=c,T=u,D=h,B=p,L=x,V=g,ee=S,$=C):(w=u,T=c,D=p,B=h,L=g,V=x,ee=C,$=S)):_>=E?(U=c,Y=h,K=x,ce=S,c>=0?(w=u,T=l,D=p,B=f,L=g,V=d,ee=C,$=y):(w=l,T=u,D=f,B=p,L=d,V=g,ee=y,$=C)):(U=u,Y=p,K=g,ce=C,u>=0?(w=l,T=c,D=f,B=h,L=d,V=x,ee=y,$=S):(w=c,T=l,D=h,B=f,L=x,V=d,ee=S,$=y)),U===0)return null;let J=w/U,he=T/U,Ce=1/U,Fe=D-J*Y,St=B-he*Y,le=L-J*K,Ie=V-he*K,Je=ee-J*ce,Ge=$-he*ce,Ae=Je*Ie-Ge*le,gt=Fe*Ge-St*Je,Gn=le*St-Ie*Fe;if(a){if(Ae<0||gt<0||Gn<0)return null}else if((Ae<0||gt<0||Gn<0)&&(Ae>0||gt>0||Gn>0))return null;let dt=Ae+gt+Gn;if(dt===0)return null;let an=Ce*(Ae*Y+gt*K+Gn*ce);return(dt>0?an<0:an>0)?null:this.at(an/dt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vl=class extends yl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new en(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ka,this.combine=gg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qv=new Ct,dl=new au,nd=new Pc,Xv=new H,id=new H,ad=new H,rd=new H,Yv=new H,Zv=new H,Kv=new H,sd=new Dt,od=new Dt,ld=new Dt,ig=new dn,cd=new dn,Jv=new H,hd=new H,We=class extends Ja{constructor(e=new yi,t=new vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let a=this.geometry,r=a.attributes[e],s=a.morphAttributes[e],o=a.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(s&&l){cd.setScalar(0);for(let c=0,u=s.length;c<u;c++){let f=l[c];f!==0&&(ig.fromBufferAttribute(s[c],t),o?cd.addScaledVector(ig,f):cd.addScaledVector(ig.sub(i),f))}i.add(cd)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nd.copy(i.boundingSphere),nd.applyMatrix4(r),dl.copy(e.ray).recast(e.near),!(nd.containsPoint(dl.origin)===!1&&(dl.intersectSphere(nd,Xv)===null||dl.origin.distanceToSquared(Xv)>(e.far-e.near)**2))&&(qv.copy(r).invert(),dl.copy(e.ray).applyMatrix4(qv),!(i.boundingBox!==null&&dl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dl)))}_computeIntersections(e,t,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,x=h.length;d<x;d++){let g=h[d],y=s[g.materialIndex],S=Math.max(g.start,p.start),C=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=S,_=C;M<_;M+=3){let E=o.getX(M),w=o.getX(M+1),T=o.getX(M+2);a=ud(this,y,e,i,c,u,f,E,w,T),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,y=x;g<y;g+=3){let S=o.getX(g),C=o.getX(g+1),M=o.getX(g+2);a=ud(this,s,e,i,c,u,f,S,C,M),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let d=0,x=h.length;d<x;d++){let g=h[d],y=s[g.materialIndex],S=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=S,_=C;M<_;M+=3){let E=M,w=M+1,T=M+2;a=ud(this,y,e,i,c,u,f,E,w,T),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,y=x;g<y;g+=3){let S=g,C=g+1,M=g+2;a=ud(this,s,e,i,c,u,f,S,C,M),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function lS(n,e,t,i,a,r,s,o){let l;if(e.side===ia?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,e.side===So,o),l===null)return null;hd.copy(o),hd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hd);return c<t.near||c>t.far?null:{distance:c,point:hd.clone(),object:n}}function ud(n,e,t,i,a,r,s,o,l,c){n.getVertexAttribute("position",o,id),n.getVertexAttribute("position",l,ad),n.getVertexAttribute("position",c,rd);let u=lS(n,e,t,i,id,ad,rd,Jv);if(u){let f=new H;iu.getBarycoord(Jv,id,ad,rd,f),a&&(n.getVertexAttribute("uv",o,sd),n.getVertexAttribute("uv",l,od),n.getVertexAttribute("uv",c,ld),u.uv=new Dt().addScaledVector(sd,f.x).addScaledVector(od,f.y).addScaledVector(ld,f.z)),r&&(n.getVertexAttribute("uv1",o,sd),n.getVertexAttribute("uv1",l,od),n.getVertexAttribute("uv1",c,ld),u.uv1=new Dt().addScaledVector(sd,f.x).addScaledVector(od,f.y).addScaledVector(ld,f.z)),s&&(n.getVertexAttribute("normal",o,Yv),n.getVertexAttribute("normal",l,Zv),n.getVertexAttribute("normal",c,Kv),u.normal=new H().addScaledVector(Yv,f.x).addScaledVector(Zv,f.y).addScaledVector(Kv,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};iu.getNormal(id,ad,rd,h.normal),u.face=h,u.barycoord=f}return u}var kc=class extends Ii{constructor(e=null,t=1,i=1,a,r,s,o,l,c=Un,u=Un,f,h){super(null,s,o,l,c,u,a,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pl=new Pc,cS=new Dt(.5,.5),fd=new H,xl=class{constructor(e=new Sr,t=new Sr,i=new Sr,a=new Sr,r=new Sr,s=new Sr){this.planes=[e,t,i,a,r,s]}set(e,t,i,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Za,i=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],d=r[8],x=r[9],g=r[10],y=r[11],S=r[12],C=r[13],M=r[14],_=r[15];if(a[0].setComponents(c-s,p-u,y-d,_-S).normalize(),a[1].setComponents(c+s,p+u,y+d,_+S).normalize(),a[2].setComponents(c+o,p+f,y+x,_+C).normalize(),a[3].setComponents(c-o,p-f,y-x,_-C).normalize(),i)a[4].setComponents(l,h,g,M).normalize(),a[5].setComponents(c-l,p-h,y-g,_-M).normalize();else if(a[4].setComponents(c-l,p-h,y-g,_-M).normalize(),t===Za)a[5].setComponents(c+l,p+h,y+g,_+M).normalize();else if(t===Qh)a[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pl)}intersectsSprite(e){pl.center.set(0,0,0);let t=cS.distanceTo(e.center);return pl.radius=.7071067811865476+t,pl.applyMatrix4(e.matrixWorld),this.intersectsSphere(pl)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(fd.x=a.normal.x>0?e.max.x:e.min.x,fd.y=a.normal.y>0?e.max.y:e.min.y,fd.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(fd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$v=new Ct,Pd=class n{constructor(){this.coordinateSystem=Za,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let a=0;a<t.length;a++){let r=t[a];$v.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[a]===void 0&&(i[a]=new xl),i[a].setFromProjectionMatrix($v,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new xl),t[a].copy(i[a]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ru=class extends Ii{constructor(e=[],t=Bs,i,a,r,s,o,l,c,u){super(e,t,i,a,r,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vo=class extends Ii{constructor(e,t,i,a,r,s,o,l,c){super(e,t,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends Ii{constructor(e,t,i=Mr,a,r,s,o=Un,l=Un,c,u=Qr,f=1){if(u!==Qr&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,a,r,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},su=class extends Fs{constructor(e,t=Mr,i=Bs,a,r,s=Un,o=Un,l,c=Qr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,a,r,s,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends Ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xo=class n extends yi{constructor(e=1,t=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=0,p=0;d("z","y","x",-1,-1,i,t,e,s,r,0),d("z","y","x",1,-1,i,t,-e,s,r,1),d("x","z","y",1,1,e,i,t,a,s,2),d("x","z","y",1,-1,e,i,-t,a,s,3),d("x","y","z",1,-1,e,t,i,a,r,4),d("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new gi(c,3)),this.setAttribute("normal",new gi(u,3)),this.setAttribute("uv",new gi(f,2));function d(x,g,y,S,C,M,_,E,w,T,U){let D=M/w,B=_/T,Y=M/2,L=_/2,V=E/2,K=w+1,ee=T+1,$=0,ce=0,J=new H;for(let he=0;he<ee;he++){let Ce=he*B-L;for(let Fe=0;Fe<K;Fe++){let St=Fe*D-Y;J[x]=St*S,J[g]=Ce*C,J[y]=V,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[y]=E>0?1:-1,u.push(J.x,J.y,J.z),f.push(Fe/w),f.push(1-he/T),$+=1}}for(let he=0;he<T;he++)for(let Ce=0;Ce<w;Ce++){let Fe=h+Ce+K*he,St=h+Ce+K*(he+1),le=h+(Ce+1)+K*(he+1),Ie=h+(Ce+1)+K*he;l.push(Fe,St,Ie),l.push(St,le,Ie),ce+=6}o.addGroup(p,ce,U),p+=ce,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lc=class n extends yi{constructor(e=1,t=1,i=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let u=[],f=[],h=[],p=[],d=0,x=[],g=i/2,y=0;S(),s===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new gi(f,3)),this.setAttribute("normal",new gi(h,3)),this.setAttribute("uv",new gi(p,2));function S(){let M=new H,_=new H,E=0,w=(t-e)/i;for(let T=0;T<=r;T++){let U=[],D=T/r,B=D*(t-e)+e;for(let Y=0;Y<=a;Y++){let L=Y/a,V=L*l+o,K=Math.sin(V),ee=Math.cos(V);_.x=B*K,_.y=-D*i+g,_.z=B*ee,f.push(_.x,_.y,_.z),M.set(K,w,ee).normalize(),h.push(M.x,M.y,M.z),p.push(L,1-D),U.push(d++)}x.push(U)}for(let T=0;T<a;T++)for(let U=0;U<r;U++){let D=x[U][T],B=x[U+1][T],Y=x[U+1][T+1],L=x[U][T+1];(e>0||U!==0)&&(u.push(D,B,L),E+=3),(t>0||U!==r-1)&&(u.push(B,Y,L),E+=3)}c.addGroup(y,E,0),y+=E}function C(M){let _=d,E=new Dt,w=new H,T=0,U=M===!0?e:t,D=M===!0?1:-1;for(let Y=1;Y<=a;Y++)f.push(0,g*D,0),h.push(0,D,0),p.push(.5,.5),d++;let B=d;for(let Y=0;Y<=a;Y++){let V=Y/a*l+o,K=Math.cos(V),ee=Math.sin(V);w.x=U*ee,w.y=g*D,w.z=U*K,f.push(w.x,w.y,w.z),h.push(0,D,0),E.x=K*.5+.5,E.y=ee*.5*D+.5,p.push(E.x,E.y),d++}for(let Y=0;Y<a;Y++){let L=_+Y,V=B+Y;M===!0?u.push(V,V+1,L):u.push(V+1,V,L),T+=3}c.addGroup(y,T,M===!0?1:2),y+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var lu=class n extends yi{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,f=e/o,h=t/l,p=[],d=[],x=[],g=[];for(let y=0;y<u;y++){let S=y*h-s;for(let C=0;C<c;C++){let M=C*f-r;d.push(M,-S,0),x.push(0,0,1),g.push(C/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<o;S++){let C=S+c*y,M=S+c*(y+1),_=S+1+c*(y+1),E=S+1+c*y;p.push(C,M,E),p.push(M,_,E)}this.setIndex(p),this.setAttribute("position",new gi(d,3)),this.setAttribute("normal",new gi(x,3)),this.setAttribute("uv",new gi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var cu=class n extends yi{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],f=new H,h=new H,p=[],d=[],x=[],g=[];for(let y=0;y<=i;y++){let S=[],C=y/i,M=s+C*o,_=e*Math.cos(M),E=Math.sqrt(e*e-_*_),w=0;y===0&&s===0?w=.5/t:y===i&&l===Math.PI&&(w=-.5/t);for(let T=0;T<=t;T++){let U=T/t,D=a+U*r;f.x=-E*Math.cos(D),f.y=_,f.z=E*Math.sin(D),d.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(U+w,1-C),S.push(c++)}u.push(S)}for(let y=0;y<i;y++)for(let S=0;S<t;S++){let C=u[y][S+1],M=u[y][S],_=u[y+1][S],E=u[y+1][S+1];(y!==0||s>0)&&p.push(C,M,E),(y!==i-1||l<Math.PI)&&p.push(M,_,E)}this.setIndex(p),this.setAttribute("position",new gi(d,3)),this.setAttribute("normal",new gi(x,3)),this.setAttribute("uv",new gi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];if(jv(a))a.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone();else if(Array.isArray(a))if(jv(a[0])){let r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][i]=r}else e[t][i]=a.slice();else e[t][i]=a}}return e}function Hi(n){let e={};for(let t=0;t<n.length;t++){let i=bl(n[t]);for(let a in i)e[a]=i[a]}return e}function jv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Og(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var Bx={clone:bl,merge:Hi},uS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ns=class extends yl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uS,this.fragmentShader=fS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bl(e.uniforms),this.uniformsGroups=hS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new en().setHex(a.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new H().fromArray(a.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(a.value);break;case"m3":this.uniforms[i].value=new At().fromArray(a.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},is=class extends ns{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var kd=class extends yl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ld=class extends yl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wo=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=t[++i],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=i[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dd=class extends wo{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rg,endingEnd:rg}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case sg:r=e,o=2*t-i;break;case og:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sg:s=e,l=2*i-t;break;case og:s=1,l=i+a[1]-a[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,d=(i-t)/(a-t),x=d*d,g=x*d,y=-h*g+2*h*x-h*d,S=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*d+1,C=(-1-p)*g+(1.5+p)*x+.5*d,M=p*g-p*x;for(let _=0;_!==o;++_)r[_]=y*s[u+_]+S*s[c+_]+C*s[l+_]+M*s[f+_];return r}},Nd=class extends wo{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(a-t),f=1-u;for(let h=0;h!==o;++h)r[h]=s[c+h]*f+s[l+h]*u;return r}},zd=class extends wo{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Ud=class extends wo{interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let d=(i-t)/(a-t),x=1-d;for(let g=0;g!==o;++g)r[g]=s[c+g]*x+s[l+g]*d;return r}let h=o*2,p=e-1;for(let d=0;d!==o;++d){let x=s[c+d],g=s[l+d],y=p*h+d*2,S=f[y],C=f[y+1],M=e*h+d*2,_=u[M],E=u[M+1],w=pS(i,t,S,_,a);r[d]=Vx(w,x,C,E,g)}return r}};function Vx(n,e,t,i,a){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*a}function dS(n,e,t,i,a){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(a-i)}function pS(n,e,t,i,a){let r=(n-e)/(a-e);for(let s=0;s<8;s++){let o=Vx(r,e,t,i,a)-n;if(Math.abs(o)<1e-10)break;let l=dS(r,e,t,i,a);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ra=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wc(t,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wc(e.times,Array),values:wc(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),dd(e.settings)&&(i.settings={inTangents:wc(e.settings.inTangents,Array),outTangents:wc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ud(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $h:t=this.InterpolantFactoryMethodDiscrete;break;case Ad:t=this.InterpolantFactoryMethodLinear;break;case yd:t=this.InterpolantFactoryMethodSmooth;break;case ag:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $h;case this.InterpolantFactoryMethodLinear:return Ad;case this.InterpolantFactoryMethodSmooth:return yd;case this.InterpolantFactoryMethodBezier:return ag}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;dd(this.settings)&&(Qv(this.settings.inTangents,e),Qv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;dd(this.settings)&&(ex(this.settings.inTangents,e),ex(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<e;)++r;for(;s!==-1&&i[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){yt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){yt("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&V3(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){yt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===yd,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(a)l=!0;else{let f=o*i,h=f-i,p=f+i;for(let d=0;d!==i;++d){let x=t[f+d];if(x!==t[h+d]||x!==t[p+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,h=s*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,dd(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Qv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ex(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ra.prototype.ValueTypeName="";Ra.prototype.TimeBufferType=Float32Array;Ra.prototype.ValueBufferType=Float32Array;Ra.prototype.DefaultInterpolation=Ad;var _o=class extends Ra{constructor(e,t,i){super(e,t,i)}};_o.prototype.ValueTypeName="bool";_o.prototype.ValueBufferType=Array;_o.prototype.DefaultInterpolation=$h;_o.prototype.InterpolantFactoryMethodLinear=void 0;_o.prototype.InterpolantFactoryMethodSmooth=void 0;var Fd=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}};Fd.prototype.ValueTypeName="color";var Od=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}};Od.prototype.ValueTypeName="number";var Bd=class extends wo{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ht.slerpFlat(r,0,s,c-o,s,c,l);return r}},hu=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Bd(this.times,this.values,this.getValueSize(),e)}};hu.prototype.ValueTypeName="quaternion";hu.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Ra{constructor(e,t,i){super(e,t,i)}};bo.prototype.ValueTypeName="string";bo.prototype.ValueBufferType=Array;bo.prototype.DefaultInterpolation=$h;bo.prototype.InterpolantFactoryMethodLinear=void 0;bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vd=class extends Ra{constructor(e,t,i,a){super(e,t,i,a)}};Vd.prototype.ValueTypeName="vector";var Hd=class{constructor(e,t,i){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&a.onStart!==void 0&&a.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,a.onProgress!==void 0&&a.onProgress(u,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hx=new Hd,Gd=class{constructor(e){this.manager=e!==void 0?e:Hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gd.DEFAULT_MATERIAL_NAME="__DEFAULT";var pd=new H,md=new Ht,Jr=new H,uu=class extends Ja{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Za,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pd,md,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,Jr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let a=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(pd,md,Jr),Jr.x===1&&Jr.y===1&&Jr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,Jr.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},go=new H,tx=new Dt,nx=new Dt,na=class extends uu{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ed*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ed*2*Math.atan(Math.tan(Nm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){go.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(go.x,go.y).multiplyScalar(-e/go.z),go.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(go.x,go.y).multiplyScalar(-e/go.z)}getViewSize(e,t){return this.getViewBounds(e,tx,nx),t.subVectors(nx,tx)}setViewOffset(e,t,i,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nm*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wd=class extends uu{constructor(e=-1,t=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,s=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _c=-90,bc=1,Dc=class extends Ja{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new na(_c,bc,e,t);a.layers=this.layers,this.add(a);let r=new na(_c,bc,e,t);r.layers=this.layers,this.add(r);let s=new na(_c,bc,e,t);s.layers=this.layers,this.add(s);let o=new na(_c,bc,e,t);o.layers=this.layers,this.add(o);let l=new na(_c,bc,e,t);l.layers=this.layers,this.add(l);let c=new na(_c,bc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===Za)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qh)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},qd=class extends na{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bg="\\[\\]\\.:\\/",mS=new RegExp("["+Bg+"]","g"),Vg="[^"+Bg+"]",gS="[^"+Bg.replace("\\.","")+"]",yS=/((?:WC+[\/:])*)/.source.replace("WC",Vg),vS=/(WCOD+)?/.source.replace("WCOD",gS),xS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vg),wS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vg),_S=new RegExp("^"+yS+vS+xS+wS+"$"),bS=["material","materials","bones","map"],gd=["__proto__","constructor","prototype"],lg=class{constructor(e,t,i){let a=i||In.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},In=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mS,"")}static parseTrackName(e){let t=_S.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);bS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gd.includes(i)||gd.includes(t.objectIndex)||gd.includes(a)||gd.includes(r)){yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};In.Composite=lg;In.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};In.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};In.prototype.GetterByBindingType=[In.prototype._getValue_direct,In.prototype._getValue_array,In.prototype._getValue_arrayElement,In.prototype._getValue_toArray];In.prototype.SetterByBindingTypeAndVersioning=[[In.prototype._setValue_direct,In.prototype._setValue_direct_setNeedsUpdate,In.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[In.prototype._setValue_array,In.prototype._setValue_array_setNeedsUpdate,In.prototype._setValue_array_setMatrixWorldNeedsUpdate],[In.prototype._setValue_arrayElement,In.prototype._setValue_arrayElement_setNeedsUpdate,In.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[In.prototype._setValue_fromArray,In.prototype._setValue_fromArray_setNeedsUpdate,In.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X6=new Float32Array(1);var ix=new Ct,fu=class{constructor(e,t,i=0,a=1/0){this.ray=new au(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ix.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ix),this}intersectObject(e,t=!0,i=[]){return cg(e,this,i,t),i.sort(ax),i}intersectObjects(e,t=!0,i=[]){for(let a=0,r=e.length;a<r;a++)cg(e[a],this,i,t);return i.sort(ax),i}};function ax(n,e){return n.distance-e.distance}function cg(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)cg(r[s],e,t,!0)}}var Yg=class Yg{constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};Yg.prototype.isMatrix2=!0;var hg=Yg;function Hg(n,e,t,i){let a=SS(i);switch(t){case Ig:return n*e;case kg:return n*e/a.components*a.byteLength;case ep:return n*e/a.components*a.byteLength;case To:return n*e*2/a.components*a.byteLength;case tp:return n*e*2/a.components*a.byteLength;case Pg:return n*e*3/a.components*a.byteLength;case Ia:return n*e*4/a.components*a.byteLength;case np:return n*e*4/a.components*a.byteLength;case gu:case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ap:case sp:return Math.max(n,16)*Math.max(e,8)/4;case ip:case rp:return Math.max(n,8)*Math.max(e,8)/2;case op:case lp:case hp:case up:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cp:case wu:case fp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dp:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pp:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mp:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gp:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yp:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vp:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wp:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _p:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mp:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tp:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ap:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ep:case Rp:case Cp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ip:case Pp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _u:case kp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function SS(n){switch(n){case Ca:case Ag:return{byteLength:1,components:1};case Uc:case Eg:case Tr:return{byteLength:2,components:1};case jd:case Qd:return{byteLength:2,components:4};case Mr:case $d:case da:return{byteLength:4,components:1};case Rg:case Cg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function h2(){let n=null,e=!1,t=null,i=null;function a(r,s){i=n.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function kS(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,f),l.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(a);let p=0;for(let d=1;d<h.length;d++){let x=h[p],g=h[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,h[p]=g)}h.length=p+1;for(let d=0,x=h.length;d<x;d++){let g=h[d];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:s,update:o}}var LS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DS=`#ifdef USE_ALPHAHASH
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
#endif`,NS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,US=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OS=`#ifdef USE_AOMAP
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
#endif`,BS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VS=`#ifdef USE_BATCHING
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
#endif`,HS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XS=`#ifdef USE_IRIDESCENCE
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
#endif`,YS=`#ifdef USE_BUMPMAP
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
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,KS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$S=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nM=`#define PI 3.141592653589793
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
} // validated`,iM=`vec3 transformedNormal = objectNormal;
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
#endif`,aM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lM="gl_FragColor = linearToOutputTexel( gl_FragColor );",cM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,dM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xM=`#ifdef USE_GRADIENTMAP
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
}`,wM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,MM=`#ifdef USE_ANISOTROPY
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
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
#endif`,IM=`uniform sampler2D dfgLUT;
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
}`,PM=`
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HM=`#if defined( USE_POINTS_UV )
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
#endif`,GM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XM=`#if defined( USE_MORPHCOLORS )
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
#endif`,YM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`#ifdef USE_MORPHTARGETS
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
#endif`,KM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$M=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t5=`#ifdef USE_NORMALMAP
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
#endif`,n5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y5=`float getShadowMask() {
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
}`,v5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x5=`#ifdef USE_SKINNING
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
#endif`,w5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_5=`#ifdef USE_SKINNING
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
#endif`,b5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A5=`#ifdef USE_TRANSMISSION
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
#endif`,E5=`#ifdef USE_TRANSMISSION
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
#endif`,R5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L5=`uniform sampler2D t2D;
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
}`,D5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N5=`uniform float backgroundBlurriness;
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
}`,z5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F5=`#include <common>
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
}`,O5=`#if DEPTH_PACKING == 3200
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
}`,B5=`#define DISTANCE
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
}`,V5=`#define DISTANCE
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
}`,H5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W5=`uniform float scale;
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
}`,q5=`uniform vec3 diffuse;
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
}`,X5=`#include <common>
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
}`,Y5=`uniform vec3 diffuse;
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
}`,Z5=`#define LAMBERT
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
}`,K5=`#define LAMBERT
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
}`,J5=`#define MATCAP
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
}`,$5=`#define MATCAP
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
}`,j5=`#define NORMAL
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
}`,Q5=`#define NORMAL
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
}`,eT=`#define PHONG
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
}`,tT=`#define PHONG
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
}`,nT=`#define STANDARD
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
}`,iT=`#define STANDARD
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
}`,aT=`#define TOON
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
}`,rT=`#define TOON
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
}`,sT=`uniform float size;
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
}`,oT=`uniform vec3 diffuse;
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
}`,lT=`#include <common>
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
}`,cT=`uniform vec3 color;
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
}`,hT=`uniform float rotation;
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
}`,uT=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:LS,alphahash_pars_fragment:DS,alphamap_fragment:NS,alphamap_pars_fragment:zS,alphatest_fragment:US,alphatest_pars_fragment:FS,aomap_fragment:OS,aomap_pars_fragment:BS,batching_pars_vertex:VS,batching_vertex:HS,begin_vertex:GS,beginnormal_vertex:WS,bsdfs:qS,iridescence_fragment:XS,bumpmap_pars_fragment:YS,clipping_planes_fragment:ZS,clipping_planes_pars_fragment:KS,clipping_planes_pars_vertex:JS,clipping_planes_vertex:$S,color_fragment:jS,color_pars_fragment:QS,color_pars_vertex:eM,color_vertex:tM,common:nM,defaultnormal_vertex:iM,displacementmap_pars_vertex:aM,displacementmap_vertex:rM,emissivemap_fragment:sM,emissivemap_pars_fragment:oM,colorspace_fragment:lM,colorspace_pars_fragment:cM,envmap_fragment:hM,envmap_common_pars_fragment:uM,envmap_pars_fragment:fM,envmap_pars_vertex:dM,envmap_physical_pars_fragment:MM,envmap_vertex:pM,fog_vertex:mM,fog_pars_vertex:gM,fog_fragment:yM,fog_pars_fragment:vM,gradientmap_pars_fragment:xM,lightmap_pars_fragment:wM,lights_lambert_fragment:_M,lights_lambert_pars_fragment:bM,lights_pars_begin:SM,lights_toon_fragment:TM,lights_toon_pars_fragment:AM,lights_phong_fragment:EM,lights_phong_pars_fragment:RM,lights_physical_fragment:CM,lights_physical_pars_fragment:IM,lights_fragment_begin:PM,lights_fragment_maps:kM,lights_fragment_end:LM,lightprobes_pars_fragment:DM,logdepthbuf_fragment:NM,logdepthbuf_pars_fragment:zM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:FM,map_fragment:OM,map_pars_fragment:BM,map_particle_fragment:VM,map_particle_pars_fragment:HM,metalnessmap_fragment:GM,metalnessmap_pars_fragment:WM,morphinstance_vertex:qM,morphcolor_vertex:XM,morphnormal_vertex:YM,morphtarget_pars_vertex:ZM,morphtarget_vertex:KM,normal_fragment_begin:JM,normal_fragment_maps:$M,normal_pars_fragment:jM,normal_pars_vertex:QM,normal_vertex:e5,normalmap_pars_fragment:t5,clearcoat_normal_fragment_begin:n5,clearcoat_normal_fragment_maps:i5,clearcoat_pars_fragment:a5,iridescence_pars_fragment:r5,opaque_fragment:s5,packing:o5,premultiplied_alpha_fragment:l5,project_vertex:c5,dithering_fragment:h5,dithering_pars_fragment:u5,roughnessmap_fragment:f5,roughnessmap_pars_fragment:d5,shadowmap_pars_fragment:p5,shadowmap_pars_vertex:m5,shadowmap_vertex:g5,shadowmask_pars_fragment:y5,skinbase_vertex:v5,skinning_pars_vertex:x5,skinning_vertex:w5,skinnormal_vertex:_5,specularmap_fragment:b5,specularmap_pars_fragment:S5,tonemapping_fragment:M5,tonemapping_pars_fragment:T5,transmission_fragment:A5,transmission_pars_fragment:E5,uv_pars_fragment:R5,uv_pars_vertex:C5,uv_vertex:I5,worldpos_vertex:P5,background_vert:k5,background_frag:L5,backgroundCube_vert:D5,backgroundCube_frag:N5,cube_vert:z5,cube_frag:U5,depth_vert:F5,depth_frag:O5,distance_vert:B5,distance_frag:V5,equirect_vert:H5,equirect_frag:G5,linedashed_vert:W5,linedashed_frag:q5,meshbasic_vert:X5,meshbasic_frag:Y5,meshlambert_vert:Z5,meshlambert_frag:K5,meshmatcap_vert:J5,meshmatcap_frag:$5,meshnormal_vert:j5,meshnormal_frag:Q5,meshphong_vert:eT,meshphong_frag:tT,meshphysical_vert:nT,meshphysical_frag:iT,meshtoon_vert:aT,meshtoon_frag:rT,points_vert:sT,points_frag:oT,shadow_vert:lT,shadow_frag:cT,sprite_vert:hT,sprite_frag:uT},Tu=class extends Ea{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new ru(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new xo(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:bl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ia,blending:wl});r.uniforms.tEquirect.value=t;let s=new We(a,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=Ci),new Dc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}},zp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dc(1,10,null),this._boxMesh=new We(new xo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Bs||e.mapping===Mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Up(n,e,t){return new Tu(n,{minFilter:ss,generateMipmaps:e,type:Tr,colorSpace:gl,depthBuffer:t})}function Oc(n,e,t){return new ns({name:n,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:ia,blending:wl,depthTest:!1,depthWrite:!1})}function Gx(n){return Oc(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wx(n){return Oc(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fT=256,qx=256,dT=512,Jg=class{constructor(e){this._cubeMapGenerator=new zp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(Lp(6/r),16),fT),o=Math.min(2*s,qx),l=2/o,c=2/s,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Up(s,!1,!1),i.texture.minFilter=Ci);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pT());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=s>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===Bs||e.mapping===Mo?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lp(a),qx),dT);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Up(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pT(){return Oc("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new en(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new en(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new en(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new en(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},cs={basic:{uniforms:Hi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Hi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new en(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Hi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new en(0)},specular:{value:new en(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Hi([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new en(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Hi([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new en(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Hi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Hi([Ze.points,Ze.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Hi([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Hi([Ze.common,Ze.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Hi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Hi([Ze.sprite,Ze.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:Hi([Ze.common,Ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:Hi([Ze.lights,Ze.fog,{color:{value:new en(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};cs.physical={uniforms:Hi([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new en(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new en(0)},specularColor:{value:new en(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Dp={r:0,b:0,g:0},mT=new Ct,u2=new At;u2.set(-1,0,0,0,1,0,0,0,1);function gT(n,e,t,i,a,r){let s=new en(0),o=a===!0?0:1,l,c,u=null,f=0,h=null,p=new WeakMap,d=null;function x(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let w=E.mapping;(w===Bs||w===Mo||w===pu||w===mu)&&_.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(_):E=e.get(E)}return E}function g(_){let E=_.background,w=p.get(_);w===void 0&&(w={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){w.texture.removeEventListener("dispose",w.onTextureDispose),w.texture=null,w.renderTarget.dispose(),w.renderTarget=null}},p.set(_,w));let T=_.backgroundBlurriness;if(w.texture!==E||w.version!==E.pmremVersion||w.blurriness!==T){let U=E.image;if(!(U&&(E.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;d===null&&(d=new Jg(n)),w.renderTarget=d.fromTexture(E,T,w.renderTarget),w.texture!==E&&(w.texture!==null&&w.texture.removeEventListener("dispose",w.onTextureDispose),E.addEventListener("dispose",w.onTextureDispose),w.texture=E),w.version=E.pmremVersion,w.blurriness=T}return w.renderTarget.texture}function y(_){let E=!1,w=x(_);w===null?C(s,o):w&&w.isColor&&(C(w,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(_,E){let w=x(E);w&&w.isCubeTexture?(c===void 0&&(c=new We(new xo(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:bl(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ia,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mT.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(u2),c.material.toneMapped=Bt.getTransfer(w.colorSpace)!==un,(u!==w||f!==w.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new We(new lu(2,2),new ns({name:"BackgroundMaterial",uniforms:bl(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:So,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(w.colorSpace)!==un,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function C(_,E){_.getRGB(Dp,Og(n)),t.buffers.color.setClear(Dp.r,Dp.g,Dp.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return s},setClearColor:function(_,E=1){s.set(_),o=E,C(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,C(s,o)},render:y,addToRenderList:S,dispose:M}}function yT(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=h(null),r=a,s=!1;function o(B,Y,L,V,K){let ee=!1,$=f(B,V,L,Y);r!==$&&(r=$,c(r.object)),ee=p(B,V,L,K),ee&&d(B,V,L,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ee||s)&&(s=!1,M(B,Y,L,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function f(B,Y,L,V){let K=V.wireframe===!0,ee=i[Y.id];ee===void 0&&(ee={},i[Y.id]=ee);let $=B.isInstancedMesh===!0?B.id:0,ce=ee[$];ce===void 0&&(ce={},ee[$]=ce);let J=ce[L.id];J===void 0&&(J={},ce[L.id]=J);let he=J[K];return he===void 0&&(he=h(l()),J[K]=he),he}function h(B){let Y=[],L=[],V=[];for(let K=0;K<t;K++)Y[K]=0,L[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:L,attributeDivisors:V,object:B,attributes:{},index:null}}function p(B,Y,L,V){let K=r.attributes,ee=Y.attributes,$=0,ce=L.getAttributes();for(let J in ce)if(ce[J].location>=0){let Ce=K[J],Fe=ee[J];if(Fe===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Fe=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Fe=B.instanceColor)),Ce===void 0||Ce.attribute!==Fe||Fe&&Ce.data!==Fe.data)return!0;$++}return r.attributesNum!==$||r.index!==V}function d(B,Y,L,V){let K={},ee=Y.attributes,$=0,ce=L.getAttributes();for(let J in ce)if(ce[J].location>=0){let Ce=ee[J];Ce===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Ce=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Ce=B.instanceColor));let Fe={};Fe.attribute=Ce,Ce&&Ce.data&&(Fe.data=Ce.data),K[J]=Fe,$++}r.attributes=K,r.attributesNum=$,r.index=V}function x(){let B=r.newAttributes;for(let Y=0,L=B.length;Y<L;Y++)B[Y]=0}function g(B){y(B,0)}function y(B,Y){let L=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;L[B]=1,V[B]===0&&(n.enableVertexAttribArray(B),V[B]=1),K[B]!==Y&&(n.vertexAttribDivisor(B,Y),K[B]=Y)}function S(){let B=r.newAttributes,Y=r.enabledAttributes;for(let L=0,V=Y.length;L<V;L++)Y[L]!==B[L]&&(n.disableVertexAttribArray(L),Y[L]=0)}function C(B,Y,L,V,K,ee,$){$===!0?n.vertexAttribIPointer(B,Y,L,K,ee):n.vertexAttribPointer(B,Y,L,V,K,ee)}function M(B,Y,L,V){x();let K=V.attributes,ee=L.getAttributes(),$=Y.defaultAttributeValues;for(let ce in ee){let J=ee[ce];if(J.location>=0){let he=K[ce];if(he===void 0&&(ce==="instanceMatrix"&&B.instanceMatrix&&(he=B.instanceMatrix),ce==="instanceColor"&&B.instanceColor&&(he=B.instanceColor)),he!==void 0){let Ce=he.normalized,Fe=he.itemSize,St=e.get(he);if(St===void 0)continue;let le=St.buffer,Ie=St.type,Je=St.bytesPerElement,Ge=Ie===n.INT||Ie===n.UNSIGNED_INT||he.gpuType===$d;if(he.isInterleavedBufferAttribute){let Ae=he.data,gt=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Gn=he.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let dt=0;dt<J.locationSize;dt++)y(J.location+dt,Ae.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let dt=0;dt<J.locationSize;dt++)g(J.location+dt);n.bindBuffer(n.ARRAY_BUFFER,le);for(let dt=0;dt<J.locationSize;dt++)C(J.location+dt,Fe/J.locationSize,Ie,Ce,gt*Je,(Gn+Fe/J.locationSize*dt)*Je,Ge)}else{if(he.isInstancedBufferAttribute){for(let Ae=0;Ae<J.locationSize;Ae++)y(J.location+Ae,he.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)g(J.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,le);for(let Ae=0;Ae<J.locationSize;Ae++)C(J.location+Ae,Fe/J.locationSize,Ie,Ce,Fe*Je,Fe/J.locationSize*Ae*Je,Ge)}}else if($!==void 0){let Ce=$[ce];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(J.location,Ce);break;case 3:n.vertexAttrib3fv(J.location,Ce);break;case 4:n.vertexAttrib4fv(J.location,Ce);break;default:n.vertexAttrib1fv(J.location,Ce)}}}}S()}function _(){U();for(let B in i){let Y=i[B];for(let L in Y){let V=Y[L];for(let K in V){let ee=V[K];for(let $ in ee)u(ee[$].object),delete ee[$];delete V[K]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;let Y=i[B.id];for(let L in Y){let V=Y[L];for(let K in V){let ee=V[K];for(let $ in ee)u(ee[$].object),delete ee[$];delete V[K]}}delete i[B.id]}function w(B){for(let Y in i){let L=i[Y];for(let V in L){let K=L[V];if(K[B.id]===void 0)continue;let ee=K[B.id];for(let $ in ee)u(ee[$].object),delete ee[$];delete K[B.id]}}}function T(B){for(let Y in i){let L=i[Y],V=B.isInstancedMesh===!0?B.id:0,K=L[V];if(K!==void 0){for(let ee in K){let $=K[ee];for(let ce in $)u($[ce].object),delete $[ce];delete K[ee]}delete L[V],Object.keys(L).length===0&&delete i[Y]}}}function U(){D(),s=!0,r!==a&&(r=a,c(r.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function vT(n,e,t){let i;function a(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function xT(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==Ia&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let T=w===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ca&&w!==da&&!T&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:M,maxSamples:_,samples:E}}function wT(n){let e=this,t=null,i=0,a=!1,r=!1,s=new Sr,o=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||a;return a=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let d=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,y=n.get(f);if(!a||d===null||d.length===0||r&&!g)r?u(null):c();else{let S=r?0:i,C=S*4,M=y.clippingState||null;l.value=M,M=u(d,h,C,p);for(let _=0;_!==C;++_)M[_]=t[_];y.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,d){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let y=p+x*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<y)&&(g=new Float32Array(y));for(let C=0,M=p;C!==x;++C,M+=4)s.copy(f[C]).applyMatrix4(S,o),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Xx=256,_T=3,bT=20,f2=256,d2=16,ST=3,MT=new H,TT=new en,Fp=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,a=100,r={}){let{size:s=256,position:o=MT}=r,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(TT));let g=new Dc(i,a,u);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=d,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xx,Lp(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===Mo?this._setSize(e.image.length===0?Xx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Up(e,!1,!1),i=Math.log2(e)-_T;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Up(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AT(),this._integrationMaterial=ET());let t=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/d2);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-ST)r.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(f2*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RT());let i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),a.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function AT(){return Oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f2}u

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
	`)}function ET(){return Oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d2}},`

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
	`)}function RT(){return Oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bT}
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
	`)}function CT(n){let e=new WeakMap,t=new WeakMap,i=null;function a(h,p=!1){return h==null?null:p?s(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===pu||p===mu)if(e.has(h)){let d=e.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let x=new Tu(d.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,d=p===pu||p===mu,x=p===Bs||p===Mo;if(d||x){let g=t.get(h),y=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new Fp(n)),g=d?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let S=h.image;return d&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new Fp(n)),g=d?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===pu?h.mapping=Bs:p===mu&&(h.mapping=Mo),h}function l(h){let p=0,d=6;for(let x=0;x<d;x++)h[x]!==void 0&&p++;return p===d}function c(h){let p=h.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function IT(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&jr("WebGLRenderer: "+i+" extension not supported."),a}}}function PT(n,e,t,i){let a={},r=new WeakMap,s=new FinalizationRegistry(d=>delete a[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete a[d.id],s.unregister(d);let x=r.get(d);x&&(e.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),s.register(x,x.id,x),t.memory.geometries++),x}function u(d){let x=d.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function f(d){let x=d.index,g=d.attributes.position,y=0;if(g===void 0)return;let S=x!==null?x.count:g.count-1,C=g.count>=65535?Ic:Cc,M=new C(Math.ceil(S/3)*6,1),_=M.array;if(x!==null){let w=x.array;y=x.version;for(let T=0,U=0;T<S;T+=3){let D=w[T+0],B=w[T+1],Y=w[T+2];_[U++]=D,_[U++]=B,_[U++]=B,_[U++]=Y,_[U++]=Y,_[U++]=D}}else{y=g.version;for(let w=0,T=0;w<S;w+=3){let U=w+0,D=w+1,B=w+2;_[T++]=U,_[T++]=D,_[T++]=D,_[T++]=B,_[T++]=B,_[T++]=U}}M.version=y;let E=r.get(d);E&&e.remove(E),r.set(d,M)}function h(d){let x=r.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in a){let x=a[d].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function kT(n,e,t){let i;function a(f){i=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*s),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,f*s,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,p);let x=0;for(let g=0;g<p;g++)x+=h[g];t.update(x,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function LT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function DT(n,e,t){let i=new WeakMap,a=new dn;function r(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let U=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;p===!0&&(C=1),d===!0&&(C=2),x===!0&&(C=3);let M=o.attributes.position.count*C,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*_*4*f),w=new tu(E,M,_,f);w.type=da,w.needsUpdate=!0;let T=C*4;for(let D=0;D<f;D++){let B=g[D],Y=y[D],L=S[D],V=M*_*4*D;for(let K=0;K<B.count;K++){let ee=K*T;p===!0&&(a.fromBufferAttribute(B,K),E[V+ee+0]=a.x,E[V+ee+1]=a.y,E[V+ee+2]=a.z,E[V+ee+3]=0),d===!0&&(a.fromBufferAttribute(Y,K),E[V+ee+4]=a.x,E[V+ee+5]=a.y,E[V+ee+6]=a.z,E[V+ee+7]=0),x===!0&&(a.fromBufferAttribute(L,K),E[V+ee+8]=a.x,E[V+ee+9]=a.y,E[V+ee+10]=a.z,E[V+ee+11]=L.itemSize===4?a.w:1)}}h={count:f,texture:w,size:new Dt(M,_)},i.set(o,h),o.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function NT(n,e,t,i,a){let r=new WeakMap;function s(c){let u=a.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}var zT={[yg]:"LINEAR_TONE_MAPPING",[vg]:"REINHARD_TONE_MAPPING",[xg]:"CINEON_TONE_MAPPING",[wg]:"ACES_FILMIC_TONE_MAPPING",[bg]:"AGX_TONE_MAPPING",[Sg]:"NEUTRAL_TONE_MAPPING",[_g]:"CUSTOM_TONE_MAPPING"};function UT(n,e,t,i,a,r){let s=new Ea(e,t,{type:n,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new yi;u.setAttribute("position",new gi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gi([0,2,0,0,2,0],2));let f=new is({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(u,f),p=new Wd(-1,1,1,-1,0,1),d=null,x=null,g=!1,y,S=null,C=[],M=!1,_=performance.now();this.setSize=function(E,w){s.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let T=0;T<C.length;T++){let U=C[T];U.setSize&&U.setSize(E,w)}},this.setEffects=function(E){C=E,M=C.length>0&&C[0].isRenderPass===!0;let w=s.width,T=s.height;C.length>0&&o===null&&(o=new Ea(w,T,{type:Tr,depthBuffer:!1,stencilBuffer:!1}),l=new Ea(w,T,{type:Tr,depthBuffer:!1,stencilBuffer:!1}));let U=a===!0&&C.some(D=>D.needsDepthTexture===!0);U!==(s.depthTexture!==null)&&(U===!0&&c===null&&(c=new Fs(w,T),r===!0&&(c.format=os,c.type=_l)),s.dispose(),s.depthTexture=U?c:null,s.resolveDepthBuffer=U,s.storeMultisampledDepthBuffer=U);for(let D=0;D<C.length;D++){let B=C[D];B.setSize&&B.setSize(w,T),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(E,w){if(g||E.toneMapping===rs&&C.length===0)return!1;if(S=w,w!==null){let T=w.width,U=w.height;(s.width!==T||s.height!==U)&&this.setSize(T,U)}return M===!1&&E.setRenderTarget(s),y=E.toneMapping,E.toneMapping=rs,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=y,g=!0;let w=performance.now(),T=(w-_)/1e3;_=w;let U=s,D=o;for(let B=0;B<C.length;B++){let Y=C[B];Y.enabled!==!1&&(Y.render(E,D,U,T),Y.needsSwap!==!1&&(U=D,D=D===o?l:o))}if(d!==E.outputColorSpace||x!==E.toneMapping){d=E.outputColorSpace,x=E.toneMapping,f.defines={},Bt.getTransfer(d)===un&&(f.defines.SRGB_TRANSFER="");let B=zT[x];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,E.setRenderTarget(S),E.render(h,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var p2=new Ii,m2=new Fs(1,1),g2=new su(1),y2=new tu,v2=new Id,x2=new ru,Yx=[],Zx=[],Kx=new Float32Array(16),Jx=new Float32Array(9),$x=new Float32Array(4);function Bc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=Yx[a];if(r===void 0&&(r=new Float32Array(a),Yx[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function vi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bp(n,e){let t=Zx[e];t===void 0&&(t=new Int32Array(e),Zx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;n.uniform2fv(this.addr,e),xi(t,e)}}function BT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vi(t,e))return;n.uniform3fv(this.addr,e),xi(t,e)}}function VT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;n.uniform4fv(this.addr,e),xi(t,e)}}function HT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xi(t,e)}else{if(vi(t,i))return;$x.set(i),n.uniformMatrix2fv(this.addr,!1,$x),xi(t,i)}}function GT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xi(t,e)}else{if(vi(t,i))return;Jx.set(i),n.uniformMatrix3fv(this.addr,!1,Jx),xi(t,i)}}function WT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xi(t,e)}else{if(vi(t,i))return;Kx.set(i),n.uniformMatrix4fv(this.addr,!1,Kx),xi(t,i)}}function qT(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function XT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;n.uniform2iv(this.addr,e),xi(t,e)}}function YT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;n.uniform3iv(this.addr,e),xi(t,e)}}function ZT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;n.uniform4iv(this.addr,e),xi(t,e)}}function KT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function JT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;n.uniform2uiv(this.addr,e),xi(t,e)}}function $T(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;n.uniform3uiv(this.addr,e),xi(t,e)}}function jT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;n.uniform4uiv(this.addr,e),xi(t,e)}}function Vp(n){return n.version===0&&(n.compareFunction=zg,n.needsUpdate=!0),n}function QT(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vp(m2):r=p2,t.setTexture2D(e||r,a)}function eA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||v2,a)}function tA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vp(g2):r=x2,t.setTextureCube(e||r,a)}function nA(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||y2,a)}function iA(n){switch(n){case 5126:return FT;case 35664:return OT;case 35665:return BT;case 35666:return VT;case 35674:return HT;case 35675:return GT;case 35676:return WT;case 5124:case 35670:return qT;case 35667:case 35671:return XT;case 35668:case 35672:return YT;case 35669:case 35673:return ZT;case 5125:return KT;case 36294:return JT;case 36295:return $T;case 36296:return jT;case 35678:case 36198:case 36298:case 36306:case 35682:return QT;case 35679:case 36299:case 36307:return eA;case 35680:case 36300:case 36308:case 36293:return tA;case 36289:case 36303:case 36311:case 36292:return nA}}function aA(n,e){n.uniform1fv(this.addr,e)}function rA(n,e){let t=Bc(e,this.size,2);n.uniform2fv(this.addr,t)}function sA(n,e){let t=Bc(e,this.size,3);n.uniform3fv(this.addr,t)}function oA(n,e){let t=Bc(e,this.size,4);n.uniform4fv(this.addr,t)}function lA(n,e){let t=Bc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cA(n,e){let t=Bc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hA(n,e){let t=Bc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function uA(n,e){n.uniform1iv(this.addr,e)}function fA(n,e){n.uniform2iv(this.addr,e)}function dA(n,e){n.uniform3iv(this.addr,e)}function pA(n,e){n.uniform4iv(this.addr,e)}function mA(n,e){n.uniform1uiv(this.addr,e)}function gA(n,e){n.uniform2uiv(this.addr,e)}function yA(n,e){n.uniform3uiv(this.addr,e)}function vA(n,e){n.uniform4uiv(this.addr,e)}function xA(n,e,t){let i=this.cache,a=e.length,r=Bp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));let s;this.type===n.SAMPLER_2D_SHADOW?s=Vp(m2):s=p2;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function wA(n,e,t){let i=this.cache,a=e.length,r=Bp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||v2,r[s])}function _A(n,e,t){let i=this.cache,a=e.length,r=Bp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Vp(g2):s=x2;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||s,r[o])}function bA(n,e,t){let i=this.cache,a=e.length,r=Bp(t,a);vi(i,r)||(n.uniform1iv(this.addr,r),xi(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||y2,r[s])}function SA(n){switch(n){case 5126:return aA;case 35664:return rA;case 35665:return sA;case 35666:return oA;case 35674:return lA;case 35675:return cA;case 35676:return hA;case 5124:case 35670:return uA;case 35667:case 35671:return fA;case 35668:case 35672:return dA;case 35669:case 35673:return pA;case 5125:return mA;case 36294:return gA;case 36295:return yA;case 36296:return vA;case 35678:case 36198:case 36298:case 36306:case 35682:return xA;case 35679:case 36299:case 36307:return wA;case 35680:case 36300:case 36308:case 36293:return _A;case 36289:case 36303:case 36311:case 36292:return bA}}var $g=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iA(t.type)}},jg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=SA(t.type)}},Qg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],i)}}},Zg=/(\w+)(\])?(\[|\.)?/g;function jx(n,e){n.seq.push(e),n.map[e.id]=e}function MA(n,e,t){let i=n.name,a=i.length;for(Zg.lastIndex=0;;){let r=Zg.exec(i),s=Zg.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){jx(t,c===void 0?new $g(o,n,e):new jg(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Qg(o),jx(t,f)),t=f}}}var Fc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);MA(o,l,this)}let a=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&i.push(s)}return i}};function Qx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var TA=37297,AA=0;function EA(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var e2=new At;function RA(n){Bt._getMatrix(e2,Bt.workingColorSpace,n);let e=`mat3( ${e2.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case jh:return[e,"LinearTransferOETF"];case un:return[e,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function t2(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+EA(n.getShaderSource(e),o)}else return r}function CA(n,e){let t=RA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IA={[yg]:"Linear",[vg]:"Reinhard",[xg]:"Cineon",[wg]:"ACESFilmic",[bg]:"AgX",[Sg]:"Neutral",[_g]:"Custom"};function PA(n,e){let t=IA[e];return t===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Np=new H;function kA(){Bt.getLuminanceCoefficients(Np);let n=Np.x.toFixed(4),e=Np.y.toFixed(4),t=Np.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mu).join(`
`)}function DA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function NA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Mu(n){return n!==""}function n2(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function i2(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zA=/^[ \t]*#include +<([\w\d./]+)>/gm;function e1(n){return n.replace(zA,UA)}function UA(n,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return e1(t)}var FA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a2(n){return n.replace(FA,OA)}function OA(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function r2(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var BA={[du]:"SHADOWMAP_TYPE_PCF",[Nc]:"SHADOWMAP_TYPE_VSM"};function VA(n){return BA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HA={[Mo]:"ENVMAP_MODE_REFRACTION"};function GA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WA={[gg]:"ENVMAP_BLENDING_MULTIPLY",[Sx]:"ENVMAP_BLENDING_MIX",[Mx]:"ENVMAP_BLENDING_ADD"};function qA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":WA[n.combine]||"ENVMAP_BLENDING_NONE"}function XA(n,e,t,i){let a=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=VA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=GA(t),f=qA(t),h=LA(t),p=DA(r),d=a.createProgram(),x,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mu).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mu).join(`
`),g.length>0&&(g+=`
`)):(x=[r2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mu).join(`
`),g=[r2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?Nt.tonemapping_pars_fragment:"",t.toneMapping!==rs?PA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,CA("linearToOutputTexel",t.outputColorSpace),kA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mu).join(`
`)),s=e1(s),s=n2(s,t),s=i2(s,t),o=e1(o),o=n2(o,t),o=i2(o,t),s=a2(s),o=a2(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Vs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=y+x+s,C=y+g+o,M=Qx(a,a.VERTEX_SHADER,S),_=Qx(a,a.FRAGMENT_SHADER,C);a.attachShader(d,M),a.attachShader(d,_),t.index0AttributeName!==void 0?a.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(d,0,"position"),a.linkProgram(d);function E(D){if(n.debug.checkShaderErrors){let B=a.getProgramInfoLog(d)||"",Y=a.getShaderInfoLog(M)||"",L=a.getShaderInfoLog(_)||"",V=B.trim(),K=Y.trim(),ee=L.trim(),$=!0,ce=!0;if(a.getProgramParameter(d,a.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,d,M,_);else{let J=t2(a,M,"vertex"),he=t2(a,_,"fragment");yt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(d,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+J+`
`+he)}else V!==""?Tt("WebGLProgram: Program Info Log:",V):(K===""||ee==="")&&(ce=!1);ce&&(D.diagnostics={runnable:$,programLog:V,vertexShader:{log:K,prefix:x},fragmentShader:{log:ee,prefix:g}})}a.deleteShader(M),a.deleteShader(_),w=new Fc(a,d),T=NA(a,d)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=a.getProgramParameter(d,TA)),U},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AA++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=_,this}var YA=0,t1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new n1(e),t.set(e,i)),i}},n1=class{constructor(e){this.id=YA++,this.code=e,this.usedTimes=0}};function ZA(n){return n===To||n===wu||n===_u}function KA(n,e,t,i,a,r){let s=new ts,o=new t1,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(w){return l.add(w),w===0?"uv":`uv${w}`}function d(w,T,U,D,B,Y){let L=D.fog,V=B.geometry,K=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,$=e.get(w.envMap||K,ee),ce=h[w.type],J=i.precision;w.precision!==null&&(J=i.getMaxPrecision(w.precision),J!==w.precision&&Tt("WebGLProgram.getParameters:",w.precision,"not supported, using",J,"instead."));let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ce=he!==void 0?he.length:0,Fe=0;V.morphAttributes.position!==void 0&&(Fe=1),V.morphAttributes.normal!==void 0&&(Fe=2),V.morphAttributes.color!==void 0&&(Fe=3);let St,le,Ie,Je;if(ce){let Ye=cs[ce];St=Ye.vertexShader,le=Ye.fragmentShader}else{St=w.vertexShader,le=w.fragmentShader;let Ye=o.getVertexShaderStage(w),Lt=o.getFragmentShaderStage(w);o.update(w,Ye,Lt),Ie=Ye.id,Je=Lt.id}let Ge=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),gt=B.isInstancedMesh===!0,Gn=B.isBatchedMesh===!0,dt=!!w.map,an=!!w.matcap,xn=!!$,Zt=xn&&$.isPMREMTexture===!0,Ei=!!w.aoMap,Wn=!!w.lightMap,Ga=!!w.bumpMap&&w.wireframe===!1,kn=!!w.normalMap,gr=!!w.displacementMap,Ri=!!w.emissiveMap,Sa=!!w.metalnessMap,Wa=!!w.roughnessMap,qa=w.anisotropy>0,Z=w.clearcoat>0,Xa=w.diffuseRoughness>0,Ln=w.dispersion>0,Dn=w.retroreflectivity>0,De=w.iridescence>0,pi=w.sheen>0,wt=w.transmission>0,Et=qa&&!!w.anisotropyMap,z=Z&&!!w.clearcoatMap,I=Z&&!!w.clearcoatNormalMap,j=Z&&!!w.clearcoatRoughnessMap,xe=Xa&&!!w.diffuseRoughnessMap,me=De&&!!w.iridescenceMap,Pe=De&&!!w.iridescenceThicknessMap,Ne=pi&&!!w.sheenColorMap,fe=pi&&!!w.sheenRoughnessMap,de=!!w.specularMap,Le=!!w.specularColorMap,je=!!w.specularIntensityMap,O=wt&&!!w.transmissionMap,ue=wt&&!!w.thicknessMap,we=!!w.gradientMap,Ee=!!w.alphaMap,Be=w.alphaTest>0,Xe=!!w.alphaHash,_t=!!w.extensions,_e=rs;w.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(_e=n.toneMapping);let kt=Zt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,rt={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:St,fragmentShader:le,defines:w.defines,customVertexShaderID:Ie,customFragmentShaderID:Je,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:J,batching:Gn,batchingColor:Gn&&B._colorsTexture!==null,instancing:gt,instancingColor:gt&&B.instanceColor!==null,instancingMorph:gt&&B.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:dt,matcap:an,envMap:xn,envMapMode:xn&&$.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?kt.length-1:null,envMapSize:Zt?kt[0].width:null,aoMap:Ei,lightMap:Wn,bumpMap:Ga,normalMap:kn,displacementMap:gr,emissiveMap:Ri,normalMapObjectSpace:kn&&w.normalMapType===Ex,normalMapTangentSpace:kn&&w.normalMapType===Lg,packedNormalMap:kn&&w.normalMapType===Lg&&ZA(w.normalMap.format),metalnessMap:Sa,roughnessMap:Wa,anisotropy:qa,anisotropyMap:Et,clearcoat:Z,clearcoatMap:z,clearcoatNormalMap:I,clearcoatRoughnessMap:j,diffuseRoughness:Xa,diffuseRoughnessMap:xe,dispersion:Ln,retroreflection:Dn,iridescence:De,iridescenceMap:me,iridescenceThicknessMap:Pe,sheen:pi,sheenColorMap:Ne,sheenRoughnessMap:fe,specularMap:de,specularColorMap:Le,specularIntensityMap:je,transmission:wt,transmissionMap:O,thicknessMap:ue,gradientMap:we,opaque:w.transparent===!1&&w.blending===zc&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Be,alphaHash:Xe,combine:w.combine,mapUv:dt&&p(w.map.channel),aoMapUv:Ei&&p(w.aoMap.channel),lightMapUv:Wn&&p(w.lightMap.channel),bumpMapUv:Ga&&p(w.bumpMap.channel),normalMapUv:kn&&p(w.normalMap.channel),displacementMapUv:gr&&p(w.displacementMap.channel),emissiveMapUv:Ri&&p(w.emissiveMap.channel),metalnessMapUv:Sa&&p(w.metalnessMap.channel),roughnessMapUv:Wa&&p(w.roughnessMap.channel),anisotropyMapUv:Et&&p(w.anisotropyMap.channel),clearcoatMapUv:z&&p(w.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(w.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(w.sheenColorMap.channel),sheenRoughnessMapUv:fe&&p(w.sheenRoughnessMap.channel),specularMapUv:de&&p(w.specularMap.channel),specularColorMapUv:Le&&p(w.specularColorMap.channel),specularIntensityMapUv:je&&p(w.specularIntensityMap.channel),transmissionMapUv:O&&p(w.transmissionMap.channel),thicknessMapUv:ue&&p(w.thicknessMap.channel),alphaMapUv:Ee&&p(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(kn||qa),vertexNormals:!!V.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(dt||Ee),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||V.attributes.normal===void 0&&kn===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ye=>Ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:dt&&w.map.isVideoTexture===!0&&Bt.getTransfer(w.map.colorSpace)===un,decodeVideoTextureEmissive:Ri&&w.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(w.emissiveMap.colorSpace)===un,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Vi,flipSided:w.side===ia,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_t&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&w.extensions.multiDraw===!0||Gn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function x(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)T.push(U),T.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(g(T,w),y(T,w)),T.push(w.customProgramCacheKey),T.join()}function g(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapPMREM),w.push(T.envMapMaxLod),w.push(T.envMapSize),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.diffuseRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.numSunLights),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numSunLightShadows),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbeGrids),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function y(w,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),w.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),w.push(s.mask)}function S(w){let T=h[w.type],U;if(T){let D=cs[T];U=Bx.clone(D.uniforms)}else U=w.uniforms;return U}function C(w,T){let U=u.get(T);return U!==void 0?++U.usedTimes:(U=new XA(n,T,w,a),c.push(U),u.set(T,U)),U}function M(w){if(--w.usedTimes===0){let T=c.indexOf(w);c[T]=c[c.length-1],c.pop(),u.delete(w.cacheKey),w.destroy()}}function _(w){o.remove(w)}function E(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:S,acquireProgram:C,releaseProgram:M,releaseShaderCache:_,programs:c,dispose:E}}function JA(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function $A(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function s2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function o2(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function s(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,d,x,g,y){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:d,materialVariant:s(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:y},n[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=d,S.materialVariant=s(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=g,S.group=y),e++,S}function l(h,p,d,x,g,y,S){S.reversedDepth===!0&&(g=-g);let C=o(h,p,d,x,g,y);d.transmission>0?i.push(C):d.transparent===!0?a.push(C):t.push(C)}function c(h,p,d,x,g,y){let S=o(h,p,d,x,g,y);d.transmission>0?i.unshift(S):d.transparent===!0?a.unshift(S):t.unshift(S)}function u(h,p){t.length>1&&t.sort(h||$A),i.length>1&&i.sort(p||s2),a.length>1&&a.sort(p||s2)}function f(){for(let h=e,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:c,finish:f,sort:u}}function jA(){let n=new WeakMap;function e(i,a){let r=n.get(i),s;return r===void 0?(s=new o2,n.set(i,[s])):a>=r.length?(s=new o2,r.push(s)):s=r[a],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function QA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new en};break;case"SpotLight":t={position:new H,direction:new H,color:new en,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new en,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new en,groundColor:new en};break;case"RectAreaLight":t={color:new en,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function e4(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var t4=0;function n4(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function i4(n){let e=new QA,t=e4(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new H,r=new Ct,s=new Ct;function o(c){let u=0,f=0,h=0,p=0,d=0,x=0,g=0,y=0,S=0,C=0,M=0,_=0,E=0,w=0,T=0,U=0;c.sort(n4);for(let B=0,Y=c.length;B<Y;B++){let L=c[B],V=L.color,K=L.intensity,ee=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===To?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=V.r*K,f+=V.g*K,h+=V.b*K;else if(L.isSunLight){let ce=e.get(L);if(ce.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[d]=he,i.sunShadowMap[d]=$;let Ce=J.getViewportCount();for(let Fe=0;Fe<Ce;Fe++)i.sunShadowMatrix[x+Fe]=J.getMatrix(Fe),i.sunShadowCascade[x+Fe]=J._cascadeData[Fe];x+=Ce,d++}i.sun[p]=ce,p++}else if(L.isDirectionalLight){let ce=e.get(L);if(ce.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,i.directionalShadow[g]=he,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=L.shadow.matrix,_++}i.directional[g]=ce,g++}else if(L.isSpotLight){let ce=e.get(L);ce.position.setFromMatrixPosition(L.matrixWorld),ce.color.copy(V).multiplyScalar(K),ce.distance=ee,ce.coneCos=Math.cos(L.angle),ce.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ce.decay=L.decay,i.spot[S]=ce;let J=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,J.updateMatrices(L),L.castShadow&&U++),i.spotLightMatrix[S]=J.matrix,L.castShadow){let he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,i.spotShadow[S]=he,i.spotShadowMap[S]=$,w++}S++}else if(L.isRectAreaLight){let ce=e.get(L);ce.color.copy(V).multiplyScalar(K),ce.halfWidth.set(L.width*.5,0,0),ce.halfHeight.set(0,L.height*.5,0),i.rectArea[C]=ce,C++}else if(L.isPointLight){let ce=e.get(L);if(ce.color.copy(L.color).multiplyScalar(L.intensity),ce.distance=L.distance,ce.decay=L.decay,L.castShadow){let J=L.shadow,he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,he.shadowCameraNear=J.camera.near,he.shadowCameraFar=J.camera.far,i.pointShadow[y]=he,i.pointShadowMap[y]=$,i.pointShadowMatrix[y]=L.shadow.matrix,E++}i.point[y]=ce,y++}else if(L.isHemisphereLight){let ce=e.get(L);ce.skyColor.copy(L.color).multiplyScalar(K),ce.groundColor.copy(L.groundColor).multiplyScalar(K),i.hemi[M]=ce,M++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2):(i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==y||D.spotLength!==S||D.rectAreaLength!==C||D.hemiLength!==M||D.numSunShadows!==d||D.numDirectionalShadows!==_||D.numPointShadows!==E||D.numSpotShadows!==w||D.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=C,i.point.length=y,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+T-U,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=U,D.sunLength=p,D.directionalLength=g,D.pointLength=y,D.spotLength=S,D.rectAreaLength=C,D.hemiLength=M,D.numSunShadows=d,D.numDirectionalShadows=_,D.numPointShadows=E,D.numSpotShadows=w,D.numSpotMaps=T,i.version=t4++)}function l(c,u){let f=0,h=0,p=0,d=0,x=0,g=0,y=u.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let M=c[S];if(M.isSunLight){let _=i.sun[f];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(y),f++}else if(M.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(y),h++}else if(M.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(y),_.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(y),d++}else if(M.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(y),s.identity(),r.copy(M.matrixWorld),r.premultiply(y),s.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),x++}else if(M.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(y),p++}else if(M.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(y),g++}}}return{setup:o,setupView:l,state:i}}function l2(n){let e=new i4(n),t=[],i=[],a=[];function r(f){u.camera=f,t.length=0,i.length=0,a.length=0}function s(f){f.isLightProbeGrid?a.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),a.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function a4(n){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new l2(n),e.set(a,[o])):r>=s.length?(o=new l2(n),s.push(o)):o=s[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var r4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s4=`uniform sampler2D shadow_pass;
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
}`,o4=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],l4=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],c2=new Ct,Su=new H,Kg=new H;function c4(n,e,t){let i=new xl,a=new Dt,r=new Dt,s=new dn,o=new kd,l=new Ld,c={},u=t.maxTextureSize,f={[So]:ia,[ia]:So,[Vi]:Vi},h=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:r4,fragmentShader:s4}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let d=new yi;d.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let y=this.type;this.render=function(E,w,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===ox&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=du);let U=n.getRenderTarget(),D=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(wl),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let L=y!==this.type;L&&w.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=E.length;V<K;V++){let ee=E[V],$=ee.shadow;if($===void 0){Tt("WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let ce=$.getFrameExtents();a.multiply(ce),r.copy($.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/ce.x),a.x=r.x*ce.x,$.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/ce.y),a.y=r.y*ce.y,$.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=J,$.map===null||L===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Nc){if(ee.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Ea(a.x,a.y,{format:To,type:Tr,minFilter:Ci,magFilter:Ci,generateMipmaps:!1}),$.map.texture.name=ee.name+".shadowMap",$.map.depthTexture=new Fs(a.x,a.y,da),$.map.depthTexture.name=ee.name+".shadowMapDepth",$.map.depthTexture.format=Qr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un}else ee.isPointLight?($.map=new Tu(a.x),$.map.depthTexture=new su(a.x,Mr)):($.map=new Ea(a.x,a.y),$.map.depthTexture=new Fs(a.x,a.y,Mr)),$.map.depthTexture.name=ee.name+".shadowMap",$.map.depthTexture.format=Qr,this.type===du?($.map.depthTexture.compareFunction=J?Ng:Dg,$.map.depthTexture.minFilter=Ci,$.map.depthTexture.magFilter=Ci):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==a.x||$.map.height!==a.y)&&$.map.setSize(a.x,a.y);let he=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ee.isPointLight!==!0&&$.updateMatrices(ee,T);let Ce=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let Fe=0;Fe<he;Fe++){let St=$.getCamera(Fe);if(ee.isPointLight){let le=$.camera,Ie=$.matrix,Je=ee.distance||le.far;Je!==le.far&&(le.far=Je,le.updateProjectionMatrix()),Su.setFromMatrixPosition(ee.matrixWorld),le.position.copy(Su),Kg.copy(le.position),Kg.add(o4[Fe]),le.up.copy(l4[Fe]),le.lookAt(Kg),le.updateMatrixWorld(),Ie.makeTranslation(-Su.x,-Su.y,-Su.z),c2.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),$._frustum.setFromProjectionMatrix(c2,le.coordinateSystem,le.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Fe),n.clear();else{Fe===0&&(n.setRenderTarget($.map),n.clear());let le=$.getViewport(Fe);s.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),Y.viewport(s)}i=$.getFrustum(Fe),M(w,T,St,ee,Ce,this.type)}$.isPointLightShadow!==!0&&this.type===Nc&&S($,T),$.needsUpdate=!1}y=this.type,g.needsUpdate=!1,n.setRenderTarget(U,D,B)};function S(E,w){let T=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ea(a.x,a.y,{format:To,type:Tr}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,T,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,T,p,x,null)}function C(E,w,T,U){let D=null,B=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)D=B;else if(D=T.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let Y=D.uuid,L=w.uuid,V=c[Y];V===void 0&&(V={},c[Y]=V);let K=V[L];K===void 0&&(K=D.clone(),V[L]=K,w.addEventListener("dispose",_)),D=K}if(D.visible=w.visible,D.wireframe=w.wireframe,U===Nc?D.side=w.shadowSide!==null?w.shadowSide:w.side:D.side=w.shadowSide!==null?w.shadowSide:f[w.side],D.alphaMap=w.alphaMap,D.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,D.map=w.map,D.clipShadows=w.clipShadows,D.clippingPlanes=w.clippingPlanes,D.clipIntersection=w.clipIntersection,D.displacementMap=w.displacementMap,D.displacementScale=w.displacementScale,D.displacementBias=w.displacementBias,D.wireframeLinewidth=w.wireframeLinewidth,D.linewidth=w.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Y=n.properties.get(D);Y.light=T}return D}function M(E,w,T,U,D,B){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Nc)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let V=e.update(E),K=E.material;if(Array.isArray(K)){let ee=V.groups;for(let $=0,ce=ee.length;$<ce;$++){let J=ee[$],he=K[J.materialIndex];if(he&&he.visible){let Ce=C(E,he,U,B);E.onBeforeShadow(n,E,w,T,V,Ce,J),n.renderBufferDirect(T,null,V,Ce,E,J),E.onAfterShadow(n,E,w,T,V,Ce,J)}}}else if(K.visible){let ee=C(E,K,U,B);E.onBeforeShadow(n,E,w,T,V,ee,null),n.renderBufferDirect(T,null,V,ee,E,null),E.onAfterShadow(n,E,w,T,V,ee,null)}}let L=E.children;for(let V=0,K=L.length;V<K;V++)M(L[V],w,T,U,D,B)}function _(E){E.target.removeEventListener("dispose",_);for(let T in c){let U=c[T],D=E.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function h4(n,e){function t(){let O=!1,ue=new dn,we=null,Ee=new dn(0,0,0,0);return{setMask:function(Be){we!==Be&&!O&&(n.colorMask(Be,Be,Be,Be),we=Be)},setLocked:function(Be){O=Be},setClear:function(Be,Xe,_t,_e,kt){kt===!0&&(Be*=_e,Xe*=_e,_t*=_e),ue.set(Be,Xe,_t,_e),Ee.equals(ue)===!1&&(n.clearColor(Be,Xe,_t,_e),Ee.copy(ue))},reset:function(){O=!1,we=null,Ee.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,we=null,Ee=null,Be=null;return{setReversed:function(Xe){if(ue!==Xe){let _t=e.get("EXT_clip_control");Xe?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),ue=Xe;let _e=Be;Be=null,this.setClear(_e)}},getReversed:function(){return ue},setTest:function(Xe){Xe?Ae(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Xe){we!==Xe&&!O&&(n.depthMask(Xe),we=Xe)},setFunc:function(Xe){if(ue&&(Xe=Fx[Xe]),Ee!==Xe){switch(Xe){case xd:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case wd:n.depthFunc(n.LESS);break;case Tc:n.depthFunc(n.LEQUAL);break;case _d:n.depthFunc(n.EQUAL);break;case bd:n.depthFunc(n.GEQUAL);break;case Sd:n.depthFunc(n.GREATER);break;case Md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=Xe}},setLocked:function(Xe){O=Xe},setClear:function(Xe){Be!==Xe&&(Be=Xe,ue&&(Xe=1-Xe),n.clearDepth(Xe))},reset:function(){O=!1,we=null,Ee=null,Be=null,ue=!1}}}function a(){let O=!1,ue=null,we=null,Ee=null,Be=null,Xe=null,_t=null,_e=null,kt=null;return{setTest:function(rt){O||(rt?Ae(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!O&&(n.stencilMask(rt),ue=rt)},setFunc:function(rt,Ye,Lt){(we!==rt||Ee!==Ye||Be!==Lt)&&(n.stencilFunc(rt,Ye,Lt),we=rt,Ee=Ye,Be=Lt)},setOp:function(rt,Ye,Lt){(Xe!==rt||_t!==Ye||_e!==Lt)&&(n.stencilOp(rt,Ye,Lt),Xe=rt,_t=Ye,_e=Lt)},setLocked:function(rt){O=rt},setClear:function(rt){kt!==rt&&(n.clearStencil(rt),kt=rt)},reset:function(){O=!1,ue=null,we=null,Ee=null,Be=null,Xe=null,_t=null,_e=null,kt=null}}}let r=new t,s=new i,o=new a,l={},c=new WeakMap,u={},f={},h={},p=new WeakMap,d=[],x=null,g=!1,y=null,S=null,C=null,M=null,_=null,E=null,w=null,T=new en(0,0,0),U=0,D=!1,B=null,Y=null,L=null,V=null,K=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ce=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=ce>=1):J.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=ce>=2);let he=null,Ce={},Fe=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),le=new dn().fromArray(Fe),Ie=new dn().fromArray(St);function Je(O,ue,we,Ee){let Be=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(O,Xe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<we;_t++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Be):n.texImage2D(ue+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Be);return Xe}let Ge={};Ge[n.TEXTURE_2D]=Je(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),s.setFunc(Tc),kn(!1),gr(ug),Ae(n.CULL_FACE),Wn(wl);function Ae(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function gt(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Gn(O,ue){return O===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ue&&h[n.READ_FRAMEBUFFER]===ue?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ue),h[n.DRAW_FRAMEBUFFER]=ue,h[n.READ_FRAMEBUFFER]=ue,!0):h[O]===ue?!1:(n.bindFramebuffer(O,ue),h[O]=ue,!0)}function dt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),h[O]||null}function an(O,ue){let we=d,Ee=!1;if(O){we=p.get(ue),we===void 0&&(we=[],p.set(ue,we));let Be=O.textures;if(we.length!==Be.length||we[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,_t=Be.length;Xe<_t;Xe++)we[Xe]=n.COLOR_ATTACHMENT0+Xe;we.length=Be.length,Ee=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(we)}function xn(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let Zt={[Os]:n.FUNC_ADD,[lx]:n.FUNC_SUBTRACT,[cx]:n.FUNC_REVERSE_SUBTRACT};Zt[hx]=n.MIN,Zt[ux]=n.MAX;let Ei={[Zd]:n.ZERO,[fx]:n.ONE,[dx]:n.SRC_COLOR,[pg]:n.SRC_ALPHA,[vx]:n.SRC_ALPHA_SATURATE,[Kd]:n.DST_COLOR,[mx]:n.DST_ALPHA,[px]:n.ONE_MINUS_SRC_COLOR,[mg]:n.ONE_MINUS_SRC_ALPHA,[yx]:n.ONE_MINUS_DST_COLOR,[gx]:n.ONE_MINUS_DST_ALPHA,[xx]:n.CONSTANT_COLOR,[wx]:n.ONE_MINUS_CONSTANT_COLOR,[_x]:n.CONSTANT_ALPHA,[bx]:n.ONE_MINUS_CONSTANT_ALPHA};function Wn(O,ue,we,Ee,Be,Xe,_t,_e,kt,rt){if(O===wl){g===!0&&(gt(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),O!==Yd){if(O!==y||rt!==D){if((S!==Os||_!==Os)&&(n.blendEquation(n.FUNC_ADD),S=Os,_=Os),rt)switch(O){case zc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case as:n.blendFunc(n.ONE,n.ONE);break;case fg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yt("WebGLState: Invalid blending: ",O);break}else switch(O){case zc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fg:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dg:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",O);break}C=null,M=null,E=null,w=null,T.set(0,0,0),U=0,y=O,D=rt}return}Be=Be||ue,Xe=Xe||we,_t=_t||Ee,(ue!==S||Be!==_)&&(n.blendEquationSeparate(Zt[ue],Zt[Be]),S=ue,_=Be),(we!==C||Ee!==M||Xe!==E||_t!==w)&&(n.blendFuncSeparate(Ei[we],Ei[Ee],Ei[Xe],Ei[_t]),C=we,M=Ee,E=Xe,w=_t),(_e.equals(T)===!1||kt!==U)&&(n.blendColor(_e.r,_e.g,_e.b,kt),T.copy(_e),U=kt),y=O,D=!1}function Ga(O,ue){O.side===Vi?gt(n.CULL_FACE):Ae(n.CULL_FACE);let we=O.side===ia;ue&&(we=!we),kn(we),O.blending===zc&&O.transparent===!1?Wn(wl):Wn(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ee=O.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Sa(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kn(O){B!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),B=O)}function gr(O){O!==rx?(Ae(n.CULL_FACE),O!==Y&&(O===ug?n.cullFace(n.BACK):O===sx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),Y=O}function Ri(O){O!==L&&($&&n.lineWidth(O),L=O)}function Sa(O,ue,we){O?(Ae(n.POLYGON_OFFSET_FILL),(V!==ue||K!==we)&&(V=ue,K=we,s.getReversed()&&(ue=-ue,we=-we),n.polygonOffset(ue,we))):gt(n.POLYGON_OFFSET_FILL)}function Wa(O){O?Ae(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function qa(O){O===void 0&&(O=n.TEXTURE0+ee-1),he!==O&&(n.activeTexture(O),he=O)}function Z(O,ue,we){we===void 0&&(he===null?we=n.TEXTURE0+ee-1:we=he);let Ee=Ce[we];Ee===void 0&&(Ee={type:void 0,texture:void 0},Ce[we]=Ee),(Ee.type!==O||Ee.texture!==ue)&&(he!==we&&(n.activeTexture(we),he=we),n.bindTexture(O,ue||Ge[O]),Ee.type=O,Ee.texture=ue)}function Xa(){let O=Ce[he];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ln(){try{n.compressedTexImage2D(...arguments)}catch(O){yt("WebGLState:",O)}}function Dn(){try{n.compressedTexImage3D(...arguments)}catch(O){yt("WebGLState:",O)}}function De(){try{n.texSubImage2D(...arguments)}catch(O){yt("WebGLState:",O)}}function pi(){try{n.texSubImage3D(...arguments)}catch(O){yt("WebGLState:",O)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){yt("WebGLState:",O)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(O){yt("WebGLState:",O)}}function z(){try{n.texStorage2D(...arguments)}catch(O){yt("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){yt("WebGLState:",O)}}function j(){try{n.texImage2D(...arguments)}catch(O){yt("WebGLState:",O)}}function xe(){try{n.texImage3D(...arguments)}catch(O){yt("WebGLState:",O)}}function me(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function Pe(O,ue){f[O]!==ue&&(n.pixelStorei(O,ue),f[O]=ue)}function Ne(O){le.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),le.copy(O))}function fe(O){Ie.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Ie.copy(O))}function de(O,ue){let we=c.get(ue);we===void 0&&(we=new WeakMap,c.set(ue,we));let Ee=we.get(O);Ee===void 0&&(Ee=n.getUniformBlockIndex(ue,O.name),n.uniformBlockBinding(ue,Ee,Ee),we.set(O,Ee))}function Le(O,ue,we){let Be=c.get(ue).get(O);l[Be]!==we&&(n.bindBufferBase(n.UNIFORM_BUFFER,Be,we),l[Be]=we)}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},he=null,Ce={},h={},l={},p=new WeakMap,d=[],x=null,g=!1,y=null,S=null,C=null,M=null,_=null,E=null,w=null,T=new en(0,0,0),U=0,D=!1,B=null,Y=null,L=null,V=null,K=null,le.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Ae,disable:gt,bindFramebuffer:Gn,getBoundFramebuffer:dt,drawBuffers:an,useProgram:xn,setBlending:Wn,setMaterial:Ga,setFlipSided:kn,setCullFace:gr,setLineWidth:Ri,setPolygonOffset:Sa,setScissorTest:Wa,activeTexture:qa,bindTexture:Z,unbindTexture:Xa,compressedTexImage2D:Ln,compressedTexImage3D:Dn,texImage2D:j,texImage3D:xe,pixelStorei:Pe,getParameter:me,updateUBOMapping:de,uniformBlockBinding:Le,texStorage2D:z,texStorage3D:I,texSubImage2D:De,texSubImage3D:pi,compressedTexSubImage2D:wt,compressedTexSubImage3D:Et,scissor:Ne,viewport:fe,reset:je}}function u4(n,e,t,i,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,u=new WeakMap,f=new Set,h,p=new WeakMap,d=new Set,x=new FinalizationRegistry(z=>d.delete(z)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,I){return g?new OffscreenCanvas(z,I):eu("canvas")}function S(z,I,j){let xe=1,me=Et(z);if((me.width>j||me.height>j)&&(xe=j/Math.max(me.width,me.height)),xe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Pe=Math.floor(xe*me.width),Ne=Math.floor(xe*me.height);h===void 0&&(h=y(Pe,Ne));let fe=I?y(Pe,Ne):h;return fe.width=Pe,fe.height=Ne,fe.getContext("2d").drawImage(z,0,0,Pe,Ne),Tt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Pe+"x"+Ne+")."),fe}else return"data"in z&&Tt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),z;return z}function C(z){return z.type===da&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function M(z){n.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(z,I,j,xe,me,Pe=!1){if(z!==null){if(n[z]!==void 0)return n[z];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ne;xe&&(Ne=e.get("EXT_texture_norm16"),Ne||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=I;if(I===n.RED&&(j===n.FLOAT&&(fe=n.R32F),j===n.HALF_FLOAT&&(fe=n.R16F),j===n.UNSIGNED_BYTE&&(fe=n.R8),j===n.UNSIGNED_SHORT&&Ne&&(fe=Ne.R16_EXT),j===n.SHORT&&Ne&&(fe=Ne.R16_SNORM_EXT)),I===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.R8UI),j===n.UNSIGNED_SHORT&&(fe=n.R16UI),j===n.UNSIGNED_INT&&(fe=n.R32UI),j===n.BYTE&&(fe=n.R8I),j===n.SHORT&&(fe=n.R16I),j===n.INT&&(fe=n.R32I)),I===n.RG&&(j===n.FLOAT&&(fe=n.RG32F),j===n.HALF_FLOAT&&(fe=n.RG16F),j===n.UNSIGNED_BYTE&&(fe=n.RG8),j===n.UNSIGNED_SHORT&&Ne&&(fe=Ne.RG16_EXT),j===n.SHORT&&Ne&&(fe=Ne.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.RG8UI),j===n.UNSIGNED_SHORT&&(fe=n.RG16UI),j===n.UNSIGNED_INT&&(fe=n.RG32UI),j===n.BYTE&&(fe=n.RG8I),j===n.SHORT&&(fe=n.RG16I),j===n.INT&&(fe=n.RG32I)),I===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),j===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),j===n.UNSIGNED_INT&&(fe=n.RGB32UI),j===n.BYTE&&(fe=n.RGB8I),j===n.SHORT&&(fe=n.RGB16I),j===n.INT&&(fe=n.RGB32I)),I===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),j===n.UNSIGNED_INT&&(fe=n.RGBA32UI),j===n.BYTE&&(fe=n.RGBA8I),j===n.SHORT&&(fe=n.RGBA16I),j===n.INT&&(fe=n.RGBA32I)),I===n.RGB&&(j===n.UNSIGNED_SHORT&&Ne&&(fe=Ne.RGB16_EXT),j===n.SHORT&&Ne&&(fe=Ne.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),I===n.RGBA){let de=Pe?jh:Bt.getTransfer(me);j===n.FLOAT&&(fe=n.RGBA32F),j===n.HALF_FLOAT&&(fe=n.RGBA16F),j===n.UNSIGNED_BYTE&&(fe=de===un?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Ne&&(fe=Ne.RGBA16_EXT),j===n.SHORT&&Ne&&(fe=Ne.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function w(z,I){let j;return z?I===null||I===Mr||I===_l?j=n.DEPTH24_STENCIL8:I===da?j=n.DEPTH32F_STENCIL8:I===Uc&&(j=n.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Mr||I===_l?j=n.DEPTH_COMPONENT24:I===da?j=n.DEPTH_COMPONENT32F:I===Uc&&(j=n.DEPTH_COMPONENT16),j}function T(z,I){return C(z)===!0||z.isFramebufferTexture&&z.minFilter!==Un&&z.minFilter!==Ci?Math.log2(Math.max(I.width,I.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?I.mipmaps.length:1}function U(z){let I=new WeakRef(z);i.get(z).__ref=I,d.add(I),x.register(z,I,I)}function D(z){let I=i.get(z).__ref;I!==void 0&&(d.delete(I),x.unregister(I))}function B(z){L(z.target)}function Y(z){V(z.target)}function L(z){z.removeEventListener("dispose",B),D(z),ee(z),z.isVideoTexture&&u.delete(z),z.isHTMLTexture&&f.delete(z)}function V(z){z.removeEventListener("dispose",Y),D(z),ce(z)}function K(){for(let z of d){let I=z.deref();I!==void 0&&(I.isRenderTarget===!0?V(I):L(I))}d.clear(),f.clear()}function ee(z){let I=i.get(z);if(I.__webglInit===void 0)return;let j=z.source,xe=p.get(j);if(xe){let me=xe[I.__cacheKey];me.usedTimes--,me.usedTimes===0&&$(z),Object.keys(xe).length===0&&p.delete(j)}i.remove(z)}function $(z){let I=i.get(z);n.deleteTexture(I.__webglTexture);let j=z.source,xe=p.get(j);delete xe[I.__cacheKey],s.memory.textures--}function ce(z){let I=i.get(z);I.__depthDisposeCallback&&I.__depthDisposeCallback();let j=z.depthTexture;if(j&&j.renderTarget===z&&L(j),z.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(I.__webglFramebuffer[me]))for(let Pe=0;Pe<I.__webglFramebuffer[me].length;Pe++)n.deleteFramebuffer(I.__webglFramebuffer[me][Pe]);else n.deleteFramebuffer(I.__webglFramebuffer[me]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[me])}else{if(Array.isArray(I.__webglFramebuffer))for(let me=0;me<I.__webglFramebuffer.length;me++)n.deleteFramebuffer(I.__webglFramebuffer[me]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let me=0;me<I.__webglColorRenderbuffer.length;me++)I.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[me]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let xe=z.textures;for(let me=0,Pe=xe.length;me<Pe;me++){let Ne=i.get(xe[me]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),s.memory.textures--),i.remove(xe[me])}i.remove(z)}let J=0;function he(){J=0}function Ce(){return J}function Fe(z){J=z}function St(){let z=J;return z>=a.maxTextures&&Tt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+a.maxTextures),J+=1,z}function le(z){let I=[];return I.push(z.wrapS),I.push(z.wrapT),I.push(z.wrapR||0),I.push(z.magFilter),I.push(z.minFilter),I.push(z.anisotropy),I.push(z.internalFormat),I.push(z.format),I.push(z.type),I.push(z.generateMipmaps),I.push(z.mipmapsAutoUpdate),I.push(z.premultiplyAlpha),I.push(z.flipY),I.push(z.unpackAlignment),I.push(z.colorSpace),I.join()}function Ie(z,I){let j=i.get(z);if(z.isVideoTexture&&pi(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&j.__version!==z.version){let xe=z.image;if(xe===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Wn(j,z,I);return}}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+I)}function Je(z,I){let j=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){Wn(j,z,I);return}else z.isExternalTexture&&(j.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+I)}function Ge(z,I){let j=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){Wn(j,z,I);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+I)}function Ae(z,I){let j=i.get(z);if(z.version>0&&j.__version!==z.version){Ga(j,z,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+I)}let gt={[ml]:n.REPEAT,[$r]:n.CLAMP_TO_EDGE,[Td]:n.MIRRORED_REPEAT},Gn={[Un]:n.NEAREST,[Jd]:n.NEAREST_MIPMAP_NEAREST,[Tg]:n.NEAREST_MIPMAP_LINEAR,[Ci]:n.LINEAR,[Tx]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},dt={[Cx]:n.NEVER,[zg]:n.ALWAYS,[Ix]:n.LESS,[Dg]:n.LEQUAL,[Px]:n.EQUAL,[Ng]:n.GEQUAL,[kx]:n.GREATER,[Lx]:n.NOTEQUAL};function an(z,I){let j=I.magFilter,xe=I.minFilter;if(I.type===da&&I.format!==Qr&&I.format!==os&&e.has("OES_texture_float_linear")===!1&&((j!==Un||xe!==Un&&xe!==Jd)&&jr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Un,xe=xe!==Un&&xe!==Ci&&I.mipmaps.length>0?Jd:Un),n.texParameteri(z,n.TEXTURE_WRAP_S,gt[I.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,gt[I.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,gt[I.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,Gn[j]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,Gn[xe]),I.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,dt[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Un||I.minFilter!==Tg&&I.minFilter!==ss||I.type===da&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,a.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function xn(z,I){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,I.addEventListener("dispose",B),U(I));let xe=I.source,me=p.get(xe);me===void 0&&(me={},p.set(xe,me));let Pe=le(I);if(Pe!==z.__cacheKey){me[Pe]===void 0&&(me[Pe]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,j=!0),me[Pe].usedTimes++;let Ne=me[z.__cacheKey];Ne!==void 0&&(me[z.__cacheKey].usedTimes--,Ne.usedTimes===0&&$(I)),z.__cacheKey=Pe,z.__webglTexture=me[Pe].texture}return j}function Zt(z,I,j){return Math.floor(Math.floor(z/j)/I)}function Ei(z,I,j,xe){let Pe=z.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,j,xe,I.data);else{Pe.sort((je,O)=>je.start-O.start);let Ne=0;for(let je=1;je<Pe.length;je++){let O=Pe[Ne],ue=Pe[je],we=O.start+O.count,Ee=Zt(ue.start,I.width,4),Be=Zt(O.start,I.width,4);ue.start<=we+1&&Ee===Be&&Zt(ue.start+ue.count-1,I.width,4)===Ee?O.count=Math.max(O.count,ue.start+ue.count-O.start):(++Ne,Pe[Ne]=ue)}Pe.length=Ne+1;let fe=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let je=0,O=Pe.length;je<O;je++){let ue=Pe[je],we=Math.floor(ue.start/4),Ee=Math.ceil(ue.count/4),Be=we%I.width,Xe=Math.floor(we/I.width),_t=Ee,_e=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(n.TEXTURE_2D,0,Be,Xe,_t,_e,j,xe,I.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function Wn(z,I,j){let xe=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(xe=n.TEXTURE_3D);let me=xn(z,I),Pe=I.source;t.bindTexture(xe,z.__webglTexture,n.TEXTURE0+j);let Ne=i.get(Pe);if(Pe.version!==Ne.__version||me===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let _e=Bt.getPrimaries(Bt.workingColorSpace),kt=I.colorSpace===$a?null:Bt.getPrimaries(I.colorSpace),rt=I.colorSpace===$a||_e===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let de=S(I.image,!1,a.maxTextureSize);de=wt(I,de);let Le=r.convert(I.format,I.colorSpace),je=r.convert(I.type),O=E(I.internalFormat,Le,je,I.normalized,I.colorSpace,I.isVideoTexture);an(xe,I);let ue,we=I.mipmaps,Ee=I.isVideoTexture!==!0,Be=Ne.__version===void 0||me===!0,Xe=Pe.dataReady,_t=T(I,de);if(I.isDepthTexture)O=w(I.format===os,I.type),Be&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,O,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,O,de.width,de.height,0,Le,je,null));else if(I.isDataTexture)if(we.length>0){Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,_t,O,we[0].width,we[0].height);for(let _e=0,kt=we.length;_e<kt;_e++)ue=we[_e],Ee?Xe&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ue.width,ue.height,Le,je,ue.data):t.texImage2D(n.TEXTURE_2D,_e,O,ue.width,ue.height,0,Le,je,ue.data);I.generateMipmaps=!1}else Ee?(Be&&t.texStorage2D(n.TEXTURE_2D,_t,O,de.width,de.height),Xe&&Ei(I,de,Le,je)):t.texImage2D(n.TEXTURE_2D,0,O,de.width,de.height,0,Le,je,de.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ee&&Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,O,we[0].width,we[0].height,de.depth);for(let _e=0,kt=we.length;_e<kt;_e++)if(ue=we[_e],I.format!==Ia)if(Le!==null)if(Ee){if(Xe)if(I.layerUpdates.size>0){let rt=Hg(ue.width,ue.height,I.format,I.type);for(let Ye of I.layerUpdates){let Lt=ue.data.subarray(Ye*rt/ue.data.BYTES_PER_ELEMENT,(Ye+1)*rt/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,Ye,ue.width,ue.height,1,Le,Lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ue.width,ue.height,de.depth,Le,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,O,ue.width,ue.height,de.depth,0,ue.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,ue.width,ue.height,de.depth,Le,je,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,O,ue.width,ue.height,de.depth,0,Le,je,ue.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Ee&&Be&&t.texStorage2D(n.TEXTURE_2D,_t,O,we[0].width,we[0].height);for(let _e=0,kt=we.length;_e<kt;_e++)ue=we[_e],I.format!==Ia?Le!==null?Ee?Xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,ue.width,ue.height,Le,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,O,ue.width,ue.height,0,ue.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Xe&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,ue.width,ue.height,Le,je,ue.data):t.texImage2D(n.TEXTURE_2D,_e,O,ue.width,ue.height,0,Le,je,ue.data)}else if(I.isDataArrayTexture)if(Ee){if(Be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,O,de.width,de.height,de.depth),Xe)if(I.layerUpdates.size>0){let _e=Hg(de.width,de.height,I.format,I.type);for(let kt of I.layerUpdates){let rt=de.data.subarray(kt*_e/de.data.BYTES_PER_ELEMENT,(kt+1)*_e/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,de.width,de.height,1,Le,je,rt)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Le,je,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,de.width,de.height,de.depth,0,Le,je,de.data);else if(I.isData3DTexture)Ee?(Be&&t.texStorage3D(n.TEXTURE_3D,_t,O,de.width,de.height,de.depth),Xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Le,je,de.data)):t.texImage3D(n.TEXTURE_3D,0,O,de.width,de.height,de.depth,0,Le,je,de.data);else if(I.isFramebufferTexture){if(Be)if(Ee)t.texStorage2D(n.TEXTURE_2D,_t,O,de.width,de.height);else{let _e=de.width,kt=de.height;for(let rt=0;rt<_t;rt++)t.texImage2D(n.TEXTURE_2D,rt,O,_e,kt,0,Le,je,null),_e>>=1,kt>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _e=n.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==_e){_e.appendChild(de),f.add(I),_e.onpaint=Lt=>{let ai=Lt.changedElements;for(let yr of f)ai.includes(yr.image)&&(yr.needsUpdate=!0)},_e.requestPaint();return}let kt;try{kt=_e.getElementImageDefaultSize(de)}catch(Lt){if(Lt.name!=="InvalidStateError")throw Lt;_e.requestPaint();return}let rt=Math.ceil(kt.width),Ye=Math.ceil(kt.height);if(rt===0||Ye===0)return;(Be||z.__width!==rt||z.__height!==Ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,rt,Ye,0,n.RGBA,n.UNSIGNED_BYTE,null),z.__width=rt,z.__height=Ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,de,{width:rt,height:Ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(we.length>0){if(Ee&&Be){let _e=Et(we[0]);t.texStorage2D(n.TEXTURE_2D,_t,O,_e.width,_e.height)}for(let _e=0,kt=we.length;_e<kt;_e++)ue=we[_e],Ee?Xe&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Le,je,ue):t.texImage2D(n.TEXTURE_2D,_e,O,Le,je,ue);I.generateMipmaps=!1}else if(Ee){if(Be){let _e=Et(de);t.texStorage2D(n.TEXTURE_2D,_t,O,_e.width,_e.height)}Xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,je,de)}else t.texImage2D(n.TEXTURE_2D,0,O,Le,je,de);C(I)&&I.mipmapsAutoUpdate===!0&&M(xe),Ne.__version=Pe.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function Ga(z,I,j){if(I.image.length!==6)return;let xe=xn(z,I),me=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+j);let Pe=i.get(me);if(me.version!==Pe.__version||xe===!0){t.activeTexture(n.TEXTURE0+j);let Ne=Bt.getPrimaries(Bt.workingColorSpace),fe=I.colorSpace===$a?null:Bt.getPrimaries(I.colorSpace),de=I.colorSpace===$a||Ne===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Le=I.isCompressedTexture||I.image[0].isCompressedTexture,je=I.image[0]&&I.image[0].isDataTexture,O=[];for(let Ye=0;Ye<6;Ye++)!Le&&!je?O[Ye]=S(I.image[Ye],!0,a.maxCubemapSize):O[Ye]=je?I.image[Ye].image:I.image[Ye],O[Ye]=wt(I,O[Ye]);let ue=O[0],we=r.convert(I.format,I.colorSpace),Ee=r.convert(I.type),Be=E(I.internalFormat,we,Ee,I.normalized,I.colorSpace),Xe=I.isVideoTexture!==!0,_t=Pe.__version===void 0||xe===!0,_e=me.dataReady,kt=T(I,ue);an(n.TEXTURE_CUBE_MAP,I);let rt;if(I.isDepthTexture){if(Be=w(I.format===os,I.type),_t)if(Xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Be,ue.width,ue.height);else for(let Ye=0;Ye<6;Ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Be,ue.width,ue.height,0,we,Ee,null)}else if(Le){Xe&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Be,ue.width,ue.height);for(let Ye=0;Ye<6;Ye++){rt=O[Ye].mipmaps;for(let Lt=0;Lt<rt.length;Lt++){let ai=rt[Lt];I.format!==Ia?we!==null?Xe?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt,0,0,ai.width,ai.height,we,ai.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt,Be,ai.width,ai.height,0,ai.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt,0,0,ai.width,ai.height,we,Ee,ai.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt,Be,ai.width,ai.height,0,we,Ee,ai.data)}}}else{if(rt=I.mipmaps,Xe&&_t){rt.length>0&&kt++;let Ye=Et(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Be,Ye.width,Ye.height)}for(let Ye=0;Ye<6;Ye++)if(je){Xe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,O[Ye].width,O[Ye].height,we,Ee,O[Ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Be,O[Ye].width,O[Ye].height,0,we,Ee,O[Ye].data);for(let Lt=0;Lt<rt.length;Lt++){let yr=rt[Lt].image[Ye].image;Xe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt+1,0,0,yr.width,yr.height,we,Ee,yr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt+1,Be,yr.width,yr.height,0,we,Ee,yr.data)}}else{Xe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,we,Ee,O[Ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Be,we,Ee,O[Ye]);for(let Lt=0;Lt<rt.length;Lt++){let ai=rt[Lt];Xe?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt+1,0,0,we,Ee,ai.image[Ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,Lt+1,Be,we,Ee,ai.image[Ye])}}}C(I)&&I.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Pe.__version=me.version,I.onUpdate&&I.onUpdate(I)}z.__version=I.version}function kn(z,I,j,xe,me,Pe){let Ne=r.convert(j.format,j.colorSpace),fe=r.convert(j.type),de=E(j.internalFormat,Ne,fe,j.normalized,j.colorSpace),Le=i.get(I),je=i.get(j);if(je.__renderTarget=I,!Le.__hasExternalTextures){let O=Math.max(1,I.width>>Pe),ue=Math.max(1,I.height>>Pe);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Pe,de,O,ue,I.depth,0,Ne,fe,null):t.texImage2D(me,Pe,de,O,ue,0,Ne,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),De(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,me,je.__webglTexture,0,Dn(I)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,me,je.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gr(z,I,j){if(n.bindRenderbuffer(n.RENDERBUFFER,z),I.depthBuffer){let xe=I.depthTexture,me=xe&&xe.isDepthTexture?xe.type:null,Pe=w(I.stencilBuffer,me),Ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;De(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dn(I),Pe,I.width,I.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dn(I),Pe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,z)}else{let xe=I.textures;for(let me=0;me<xe.length;me++){let Pe=xe[me],Ne=r.convert(Pe.format,Pe.colorSpace),fe=r.convert(Pe.type),de=E(Pe.internalFormat,Ne,fe,Pe.normalized,Pe.colorSpace);De(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dn(I),de,I.width,I.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dn(I),de,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,de,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ri(z,I,j){let xe=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(I.depthTexture);me.__renderTarget=I;let Pe=xe?I.depthTexture.image[0]:I.depthTexture.image;(!me.__webglTexture||Pe.width!==I.width||Pe.height!==I.height)&&(Pe.width=I.width,Pe.height=I.height,I.depthTexture.needsUpdate=!0),xe?Ae(I.depthTexture,0):Ie(I.depthTexture,0);let Ne=me.__webglTexture,fe=Dn(I),de=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Le=I.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Qr)De(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,de,Ne,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Le,de,Ne,0);else if(I.depthTexture.format===os)De(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,de,Ne,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Le,de,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sa(z){let I=i.get(z),j=z.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==z.depthTexture){let xe=z.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),xe){let me=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,xe.removeEventListener("dispose",me)};xe.addEventListener("dispose",me),I.__depthDisposeCallback=me}I.__boundDepthTexture=xe}if(z.depthTexture&&!I.__autoAllocateDepthBuffer)if(j)for(let xe=0;xe<6;xe++)Ri(I.__webglFramebuffer[xe],z,xe);else z.texture.mipmaps.length>0?Ri(I.__webglFramebuffer[0],z,0):Ri(I.__webglFramebuffer,z,0);else if(j){I.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[xe]),I.__webglDepthbuffer[xe]===void 0)I.__webglDepthbuffer[xe]=n.createRenderbuffer(),gr(I.__webglDepthbuffer[xe],z,!1);else{let me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=I.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Pe)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),gr(I.__webglDepthbuffer,z,!1);else{let me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wa(z,I,j){let xe=i.get(z);I!==void 0&&kn(xe.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Sa(z)}function qa(z){let I=z.texture,j=i.get(z),xe=i.get(I);z.addEventListener("dispose",Y),U(z);let me=z.textures,Pe=z.isWebGLCubeRenderTarget===!0,Ne=me.length>1;if(Ne||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=I.version,s.memory.textures++),Pe){j.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(I.mipmaps.length>0){j.__webglFramebuffer[fe]=[];for(let de=0;de<I.mipmaps.length;de++)j.__webglFramebuffer[fe][de]=n.createFramebuffer()}else j.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(I.mipmaps.length>0){j.__webglFramebuffer=[];for(let fe=0;fe<I.mipmaps.length;fe++)j.__webglFramebuffer[fe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let fe=0,de=me.length;fe<de;fe++){let Le=i.get(me[fe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),s.memory.textures++)}if(z.samples>0&&De(z)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){let de=me[fe];j.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[fe]);let Le=r.convert(de.format,de.colorSpace),je=r.convert(de.type),O=E(de.internalFormat,Le,je,de.normalized,de.colorSpace,z.isXRRenderTarget===!0),ue=Dn(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,O,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,j.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),gr(j.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),an(n.TEXTURE_CUBE_MAP,I);for(let fe=0;fe<6;fe++)if(I.mipmaps.length>0)for(let de=0;de<I.mipmaps.length;de++)kn(j.__webglFramebuffer[fe][de],z,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,de);else kn(j.__webglFramebuffer[fe],z,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);C(I)?M(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let fe=0,de=me.length;fe<de;fe++){let Le=me[fe],je=i.get(Le),O=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(O=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,je.__webglTexture),an(O,Le),kn(j.__webglFramebuffer,z,Le,n.COLOR_ATTACHMENT0+fe,O,0),C(Le)&&M(O)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(fe=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,xe.__webglTexture),an(fe,I),I.mipmaps.length>0)for(let de=0;de<I.mipmaps.length;de++)kn(j.__webglFramebuffer[de],z,I,n.COLOR_ATTACHMENT0,fe,de);else kn(j.__webglFramebuffer,z,I,n.COLOR_ATTACHMENT0,fe,0);C(I)?M(fe):I.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&Sa(z)}function Z(z){let I=z.textures;for(let j=0,xe=I.length;j<xe;j++){let me=I[j];if(C(me)&&me.mipmapsAutoUpdate===!0){let Pe=_(z),Ne=i.get(me).__webglTexture;t.bindTexture(Pe,Ne),M(Pe),t.unbindTexture()}}}let Xa=[];function Ln(z){if(z.samples>0){if(De(z)===!1){let I=z.textures,j=z.width,xe=z.height,me=n.COLOR_BUFFER_BIT,Pe=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(z),fe=I.length>1;if(fe)for(let Le=0;Le<I.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<I.length;Le++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let je=i.get(I[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,j,xe,0,0,j,xe,me,n.NEAREST),l===!0&&(Xa.length=0,Xa.push(n.COLOR_ATTACHMENT0+Le),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Xa.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xa))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Le=0;Le<I.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let je=i.get(I[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let I=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Dn(z){return Math.min(a.maxSamples,z.samples)}function De(z){let I=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function pi(z){let I=s.render.frame;u.get(z)!==I&&(u.set(z,I),z.update())}function wt(z,I){let j=z.colorSpace,xe=z.format,me=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==gl&&j!==$a&&(Bt.getTransfer(j)===un?(xe!==Ia||me!==Ca)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",j)),I}function Et(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=he,this.getTextureUnits=Ce,this.setTextureUnits=Fe,this.setTexture2D=Ie,this.setTexture2DArray=Je,this.setTexture3D=Ge,this.setTextureCube=Ae,this.rebindTextures=Wa,this.setupRenderTarget=qa,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Ln,this.setupDepthRenderbuffer=Sa,this.setupFrameBufferTexture=kn,this.useMultisampledRTT=De,this.dispose=K}function f4(n,e){function t(i,a=$a){let r,s=Bt.getTransfer(a);if(i===Ca)return n.UNSIGNED_BYTE;if(i===jd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ag)return n.BYTE;if(i===Eg)return n.SHORT;if(i===Uc)return n.UNSIGNED_SHORT;if(i===$d)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===da)return n.FLOAT;if(i===Tr)return n.HALF_FLOAT;if(i===Ig)return n.ALPHA;if(i===Pg)return n.RGB;if(i===Ia)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===kg)return n.RED;if(i===ep)return n.RED_INTEGER;if(i===To)return n.RG;if(i===tp)return n.RG_INTEGER;if(i===np)return n.RGBA_INTEGER;if(i===gu||i===yu||i===vu||i===xu)if(s===un)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ip||i===ap||i===rp||i===sp)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ip)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ap)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===op||i===lp||i===cp||i===hp||i===up||i===wu||i===fp)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===op||i===lp)return s===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hp)return r.COMPRESSED_R11_EAC;if(i===up)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wu)return r.COMPRESSED_RG11_EAC;if(i===fp)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dp||i===pp||i===mp||i===gp||i===yp||i===vp||i===xp||i===wp||i===_p||i===bp||i===Sp||i===Mp||i===Tp||i===Ap)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_p)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tp)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ap)return s===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ep||i===Rp||i===Cp)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ep)return s===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ip||i===Pp||i===_u||i===kp)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ip)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_u)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_l?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var d4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p4=`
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

}`,i1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ns({vertexShader:d4,fragmentShader:p4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new lu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a1=class extends es{constructor(e,t){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new i1,y={},S=t.getContextAttributes(),C=null,M=null,_=[],E=[],w=new Dt,T=null,U=null,D=new na;D.viewport=new dn;let B=new na;B.viewport=new dn;let Y=[D,B],L=new qd,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Ie=_[le];return Ie===void 0&&(Ie=new Rc,_[le]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(le){let Ie=_[le];return Ie===void 0&&(Ie=new Rc,_[le]=Ie),Ie.getGripSpace()},this.getHand=function(le){let Ie=_[le];return Ie===void 0&&(Ie=new Rc,_[le]=Ie),Ie.getHandSpace()};function ee(le){let Ie=E.indexOf(le.inputSource);if(Ie===-1)return;let Je=_[Ie];Je!==void 0&&(Je.update(le.inputSource,le.frame,c||s),Je.dispatchEvent({type:le.type,data:le.inputSource}))}function $(){a.removeEventListener("select",ee),a.removeEventListener("selectstart",ee),a.removeEventListener("selectend",ee),a.removeEventListener("squeeze",ee),a.removeEventListener("squeezestart",ee),a.removeEventListener("squeezeend",ee),a.removeEventListener("end",$),a.removeEventListener("inputsourceschange",ce);for(let le=0;le<_.length;le++){let Ie=E[le];Ie!==null&&(E[le]=null,_[le].disconnect(Ie))}V=null,K=null,g.reset();for(let le in y)delete y[le];if(e.setRenderTarget(C),p=null,h=null,f=null,a=null,M=null,St.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),U!==null){let le=U.camera;le.fov=U.fov,le.zoom=U.zoom,le.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,i.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,i.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(a,t)),f},this.getFrame=function(){return d},this.getSession=function(){return a},this.setSession=async function(le){if(a=le,a!==null){if(C=e.getRenderTarget(),a.addEventListener("select",ee),a.addEventListener("selectstart",ee),a.addEventListener("selectend",ee),a.addEventListener("squeeze",ee),a.addEventListener("squeezestart",ee),a.addEventListener("squeezeend",ee),a.addEventListener("end",$),a.addEventListener("inputsourceschange",ce),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Je=null,Ge=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=S.stencil?os:Qr,Ge=S.stencil?_l:Mr);let gt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(gt),a.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Ea(h.textureWidth,h.textureHeight,{format:Ia,type:Ca,depthTexture:new Fs(h.textureWidth,h.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Je={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,Je),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ea(p.framebufferWidth,p.framebufferHeight,{format:Ia,type:Ca,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),St.setContext(a),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(le){for(let Ie=0;Ie<le.removed.length;Ie++){let Je=le.removed[Ie],Ge=E.indexOf(Je);Ge>=0&&(E[Ge]=null,_[Ge].disconnect(Je))}for(let Ie=0;Ie<le.added.length;Ie++){let Je=le.added[Ie],Ge=E.indexOf(Je);if(Ge===-1){for(let gt=0;gt<_.length;gt++)if(gt>=E.length){E.push(Je),Ge=gt;break}else if(E[gt]===null){E[gt]=Je,Ge=gt;break}if(Ge===-1)break}let Ae=_[Ge];Ae&&Ae.connect(Je)}}function J(le,Ie){Ie===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Ie.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(a===null)return;let Ie=le.near,Je=le.far;g.texture!==null&&(g.depthNear>0&&(Ie=g.depthNear),g.depthFar>0&&(Je=g.depthFar)),L.near=B.near=D.near=Ie,L.far=B.far=D.far=Je,(V!==L.near||K!==L.far)&&(a.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,K=L.far),L.layers.mask=le.layers.mask|6,D.layers.mask=L.layers.mask&-5,B.layers.mask=L.layers.mask&-3;let Ge=le.parent,Ae=L.cameras;J(L,Ge);for(let gt=0;gt<Ae.length;gt++)J(Ae[gt],Ge);L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&le.isPerspectiveCamera&&(U={camera:le,fov:le.fov,zoom:le.zoom}),he(le,L,Ge)};function he(le,Ie,Je){Je===null?le.matrix.copy(Ie.matrixWorld):(le.matrix.copy(Je.matrixWorld),le.matrix.invert(),le.matrix.multiply(Ie.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Ie.projectionMatrix),le.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Ed*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(le){l=le,h!==null&&(h.fixedFoveation=le),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=le)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(le){return y[le]};let Ce=null;function Fe(le,Ie){if(u=Ie.getViewerPose(c||s),d=Ie,u!==null){let Je=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ge=!1;Je.length!==L.cameras.length&&(L.cameras.length=0,Ge=!0);for(let dt=0;dt<Je.length;dt++){let an=Je[dt],xn=null;if(p!==null)xn=p.getViewport(an);else{let Ei=f.getViewSubImage(h,an);xn=Ei.viewport,dt===0&&(e.setRenderTargetTextures(M,Ei.colorTexture,Ei.depthStencilTexture),e.setRenderTarget(M))}let Zt=Y[dt];Zt===void 0&&(Zt=new na,Zt.layers.enable(dt),Zt.viewport=new dn,Y[dt]=Zt),Zt.matrix.fromArray(an.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(an.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(xn.x,xn.y,xn.width,xn.height),dt===0&&(L.matrix.copy(Zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ge===!0&&L.cameras.push(Zt)}let Ae=a.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let dt=f.getDepthInformation(Je[0]);dt&&dt.isValid&&dt.texture&&g.init(dt,a.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let dt=0;dt<Je.length;dt++){let an=Je[dt].camera;if(an){let xn=y[an];xn||(xn=new ou,y[an]=xn);let Zt=f.getCameraImage(an);xn.sourceTexture=Zt}}}}for(let Je=0;Je<_.length;Je++){let Ge=E[Je],Ae=_[Je];Ge!==null&&Ae!==void 0&&Ae.update(Ge,Ie,c||s)}Ce&&Ce(le,Ie),Ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ie}),d=null}let St=new h2;St.setAnimationLoop(Fe),this.setAnimationLoop=function(le){Ce=le},this.dispose=function(){}}},m4=new Ct,w2=new At;w2.set(-1,0,0,0,1,0,0,0,1);function g4(n,e){function t(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function i(g,y){y.color.getRGB(g.fogColor.value,Og(n)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function a(g,y,S,C,M){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(g,y):y.isMeshLambertMaterial?(r(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(g,y),f(g,y)):y.isMeshPhongMaterial?(r(g,y),u(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(g,y),h(g,y),y.isMeshPhysicalMaterial&&p(g,y,M)):y.isMeshMatcapMaterial?(r(g,y),d(g,y)):y.isMeshDepthMaterial?r(g,y):y.isMeshDistanceMaterial?(r(g,y),x(g,y)):y.isMeshNormalMaterial?r(g,y):y.isLineBasicMaterial?(s(g,y),y.isLineDashedMaterial&&o(g,y)):y.isPointsMaterial?l(g,y,S,C):y.isSpriteMaterial?c(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,t(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===ia&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,t(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===ia&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,t(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,t(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);let S=e.get(y),C=S.envMap,M=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(m4.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(w2),g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,g.aoMapTransform))}function s(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform))}function o(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function l(g,y,S,C){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*S,g.scale.value=C*.5,y.map&&(g.map.value=y.map,t(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function c(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function u(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function f(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function h(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function p(g,y,S){g.ior.value=y.ior,y.diffuseRoughness>0&&(g.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ia&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.retroreflectivity>0&&(g.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,y){y.matcap&&(g.matcap.value=y.matcap)}function x(g,y){let S=e.get(y).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function y4(n,e,t,i){let a={},r={};function s(S,C){let M=C.program;i.uniformBlockBinding(S,M,a[S.id])}function o(S,C){let M=a[S.id];M===void 0&&(d(S),M=l(S),a[S.id]=M,S.addEventListener("dispose",g));let _=C.program;i.updateUBOMapping(S,_);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let C=n.createBuffer(),M=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,M,_),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=a[S.id],M=S.uniforms,_=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,w=M.length;E<w;E++){let T=M[E];if(Array.isArray(T))for(let U=0,D=T.length;U<D;U++)u(T[U],E,U,_);else u(T,E,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,C,M,_){if(h(S,C,M,_)===!0){let E=S.__offset,w=S.value;if(Array.isArray(w)){let T=0;for(let U=0;U<w.length;U++){let D=w[U],B=x(D,!0);f(D,S.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(w,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function f(S,C,M){typeof S=="number"||typeof S=="boolean"?C[M]=S:S.isMatrix3?(C[M]=S.elements[0],C[M+1]=S.elements[1],C[M+2]=S.elements[2],C[M+3]=0,C[M+4]=S.elements[3],C[M+5]=S.elements[4],C[M+6]=S.elements[5],C[M+7]=0,C[M+8]=S.elements[6],C[M+9]=S.elements[7],C[M+10]=S.elements[8],C[M+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-M),M):S.toArray(C,M)}function h(S,C,M,_){let E=S.value,w=C+"_"+M;if(Array.isArray(E)){_[w]===void 0&&(_[w]=[]);let T=_[w],U=!1;for(let D=0;D<E.length;D++)p(E[D],T,D)===!0&&(U=!0);return U}return p(E,_,w)}function p(S,C,M){if(C[M]===void 0)return typeof S=="number"||typeof S=="boolean"?C[M]=S:ArrayBuffer.isView(S)?C[M]=S.slice():C[M]=S.clone(),!0;{let _=C[M];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return C[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function d(S){let C=S.uniforms,M=0,_=16;for(let w=0,T=C.length;w<T;w++){let U=Array.isArray(C[w])?C[w]:[C[w]];for(let D=0,B=U.length;D<B;D++){let Y=U[D],L=Array.isArray(Y.value)?Y.value:[Y.value],V=Array.isArray(C[w])||Array.isArray(Y.value),K=M;for(let $=0,ce=L.length;$<ce;$++){let J=L[$],he=x(J,V),Ce=M%_,Fe=Ce%he.boundary,St=Ce+Fe;M+=Fe,St!==0&&_-St<he.storage&&(M+=_-St),$===0&&(K=M),M+=he.storage}let ee=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ee((M-K)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=K}}let E=M%_;return E>0&&(M+=_-E),S.__size=M,S.__cache={},this}function x(S,C){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(S){let C=S.target;C.removeEventListener("dispose",g),n.deleteBuffer(a[C.id]),delete a[C.id],delete r[C.id]}function y(){for(let S in a)n.deleteBuffer(a[S]);a={},r={}}return{bind:s,update:o,dispose:y}}var v4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function x4(){return ls===null&&(ls=new kc(v4,16,16,To,Tr),ls.name="DFG_LUT",ls.minFilter=Ci,ls.magFilter=Ci,ls.wrapS=$r,ls.wrapT=$r,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Op=class{constructor(e={}){let{canvas:t=Nx(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Ca}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let x=p,g=new Set([np,tp,ep]),y=new Set([Ca,Mr,Uc,_l,jd,Qd]),S=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,w=[],T=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,Y=null,L=null,V=null,K=null;this._outputColorSpace=Aa;let ee=0,$=0,ce=null,J=-1,he=null,Ce=new dn,Fe=new dn,St=null,le=new en(0),Ie=0,Je=t.width,Ge=t.height,Ae=1,gt=null,Gn=null,dt=new dn(0,0,Je,Ge),an=new dn(0,0,Je,Ge),xn=!1,Zt=new xl,Ei=new Pd,Wn=!1,Ga=!1,kn=new Ct,gr=new H,Ri=new dn,Sa={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wa=!1;function qa(){return ce===null?Ae:1}let Z=i;function Xa(P,W){return t.getContext(P,W)}let Ln,Dn,De,pi,wt,Et,z,I,j,xe,me,Pe,Ne,fe,de,Le,je,O,ue,we,Ee,Be,Xe;try{let P={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),Z===null){let W="webgl2";if(Z=Xa(W,P),Z===null)throw Xa(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(P){throw t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),yt("WebGLRenderer: "+P.message),P}function _t(){Ln=new IT(Z),Ln.init(),Ee=new f4(Z,Ln),Dn=new xT(Z,Ln,e,Ee),De=new h4(Z,Ln),Dn.reversedDepthBuffer&&h&&De.buffers.depth.setReversed(!0),L=Z.createFramebuffer(),V=Z.createFramebuffer(),K=Z.createFramebuffer(),pi=new LT(Z),wt=new JA,Et=new u4(Z,Ln,De,wt,Dn,Ee,pi),z=new CT(D),I=new kS(Z),Be=new yT(Z,I),j=new PT(Z,I,pi,Be),xe=new NT(Z,j,I,Be,pi),O=new DT(Z,Dn,Et),de=new wT(wt),me=new KA(D,z,Ln,Dn,Be,de),Pe=new g4(D,wt),Ne=new jA,fe=new a4(Ln),je=new gT(D,z,De,xe,d,l),Le=new c4(D,xe,Dn),Xe=new y4(Z,pi,Dn,De),ue=new vT(Z,Ln,pi),we=new kT(Z,Ln,pi),pi.programs=me.programs,D.capabilities=Dn,D.extensions=Ln,D.properties=wt,D.renderLists=Ne,D.shadowMap=Le,D.state=De,D.info=pi}x!==Ca&&(U=new UT(x,t.width,t.height,o,a,r));let _e=new a1(D,Z);this.xr=_e,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let P=Ln.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ln.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(P){P===void 0||P===Ae||(Ae=P,this.setSize(Je,Ge,!1))},this.getSize=function(P){return P.set(Je,Ge)},this.setSize=function(P,W,ie=!0){if(_e.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=P,Ge=W,t.width=Math.floor(P*Ae),t.height=Math.floor(W*Ae),ie===!0&&(t.style.width=P+"px",t.style.height=W+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(Je*Ae,Ge*Ae).floor()},this.setDrawingBufferSize=function(P,W,ie){Je=P,Ge=W,Ae=ie,t.width=Math.floor(P*ie),t.height=Math.floor(W*ie),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(x===Ca){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Ce)},this.getViewport=function(P){return P.copy(dt)},this.setViewport=function(P,W,ie,Q){P.isVector4?dt.set(P.x,P.y,P.z,P.w):dt.set(P,W,ie,Q),De.viewport(Ce.copy(dt).multiplyScalar(qa()).round())},this.getScissor=function(P){return P.copy(an)},this.setScissor=function(P,W,ie,Q){P.isVector4?an.set(P.x,P.y,P.z,P.w):an.set(P,W,ie,Q),De.scissor(Fe.copy(an).multiplyScalar(qa()).round())},this.getScissorTest=function(){return xn},this.setScissorTest=function(P){De.setScissorTest(xn=P)},this.setOpaqueSort=function(P){gt=P},this.setTransparentSort=function(P){Gn=P},this.getClearColor=function(P){return P.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,ie=!0){let Q=0;if(P){let te=!1;if(ce!==null){let ze=ce.texture.format;te=g.has(ze)}if(te){let ze=ce.texture.type,et=y.has(ze),Ue=je.getClearColor(),Ke=je.getClearAlpha(),ht=Ue.r,Mt=Ue.g,Kt=Ue.b;et?(S[0]=ht,S[1]=Mt,S[2]=Kt,S[3]=Ke,Z.clearBufferuiv(Z.COLOR,0,S)):(C[0]=ht,C[1]=Mt,C[2]=Kt,C[3]=Ke,Z.clearBufferiv(Z.COLOR,0,C))}else Q|=Z.COLOR_BUFFER_BIT}W&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),Y=P},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),U!==null&&U.dispose(),je.dispose(),Ne.dispose(),fe.dispose(),Et.dispose(),wt.dispose(),z.dispose(),xe.dispose(),j.dispose(),Be.dispose(),Xe.dispose(),me.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",bv),_e.removeEventListener("sessionend",Sv),ol.stop()};function kt(P){P.preventDefault(),Ug("WebGLRenderer: Context Lost."),B=!0}function rt(){Ug("WebGLRenderer: Context Restored."),B=!1;let P=pi.autoReset,W=Le.enabled,ie=Le.autoUpdate,Q=Le.needsUpdate,te=Le.type;_t(),pi.autoReset=P,Le.enabled=W,Le.autoUpdate=ie,Le.needsUpdate=Q,Le.type=te}function Ye(P){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Lt(P){let W=P.target;W.removeEventListener("dispose",Lt),ai(W)}function ai(P){yr(P),wt.remove(P)}function yr(P){let W=wt.get(P).programs;W!==void 0&&(W.forEach(function(ie){me.releaseProgram(ie)}),(P.isShaderMaterial||P.isNodeMaterial)&&me.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,ie,Q,te,ze){W===null&&(W=Sa);let et=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ue=N3(P,W,ie,Q,te);De.setMaterial(Q,et);let Ke=ie.index,ht=1;if(Q.wireframe===!0){if(Ke=j.getWireframeAttribute(ie),Ke===void 0)return;ht=2}let Mt=ie.drawRange,Kt=ie.attributes.position,at=Mt.start*ht,Ot=(Mt.start+Mt.count)*ht;ze!==null&&(at=Math.max(at,ze.start*ht),Ot=Math.min(Ot,(ze.start+ze.count)*ht)),Ke!==null?(at=Math.max(at,0),Ot=Math.min(Ot,Ke.count)):Kt!=null&&(at=Math.max(at,0),Ot=Math.min(Ot,Kt.count));let qn=Ot-at;if(qn<0||qn===1/0)return;Be.setup(te,Q,Ue,ie,Ke);let Mn,wn=ue;if(Ke!==null&&(Mn=I.get(Ke),wn=we,wn.setIndex(Mn)),te.isMesh)Q.wireframe===!0?(De.setLineWidth(Q.wireframeLinewidth*qa()),wn.setMode(Z.LINES)):wn.setMode(Z.TRIANGLES);else if(te.isLine){let Ui=Q.linewidth;Ui===void 0&&(Ui=1),De.setLineWidth(Ui*qa()),te.isLineSegments?wn.setMode(Z.LINES):te.isLineLoop?wn.setMode(Z.LINE_LOOP):wn.setMode(Z.LINE_STRIP)}else te.isPoints?wn.setMode(Z.POINTS):te.isSprite&&wn.setMode(Z.TRIANGLES);if(te.isBatchedMesh)if(Ln.get("WEBGL_multi_draw"))wn.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ui=te._multiDrawStarts,tt=te._multiDrawCounts,ta=te._multiDrawCount,on=Ke?I.get(Ke).bytesPerElement:1,ll=wt.get(Q).currentProgram.getUniforms();for(let Fi=0;Fi<ta;Fi++)ll.setValue(Z,"_gl_DrawID",Fi),wn.render(Ui[Fi]/on,tt[Fi])}else if(te.isInstancedMesh)wn.renderInstances(at,qn,te.count);else if(ie.isInstancedBufferGeometry){let Ui=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,tt=Math.min(ie.instanceCount,Ui);wn.renderInstances(at,qn,tt)}else wn.render(at,qn)};function _v(P,W,ie,Q){Y!==null&&P.isNodeMaterial&&Y.setObject(Q,P),Wn===!0&&de.setState(P,ie,!1),P.transparent===!0&&P.side===Vi&&P.forceSinglePass===!1?(P.side=ia,P.needsUpdate=!0,Xh(P,W,Q),P.side=So,P.needsUpdate=!0,Xh(P,W,Q),P.side=Vi):Xh(P,W,Q)}this.compile=function(P,W,ie=null){ie===null&&(ie=P),Y!==null&&Y.renderStart(P,W,ie),E=fe.get(ie),E.init(W),T.push(E),ie.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),P!==ie&&P.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),Y!==null&&Y.updateLights(E.state.lightsArray),Ga=this.localClippingEnabled,Wn=de.init(this.clippingPlanes,Ga),Wn===!0&&de.setGlobalState(this.clippingPlanes,W),Y!==null&&Le.render(E.state.shadowsArray,ie,W);let Q=new Set;return P.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let ze=te.material;if(ze)if(Array.isArray(ze))for(let et=0;et<ze.length;et++){let Ue=ze[et];_v(Ue,ie,W,te),Q.add(Ue)}else _v(ze,ie,W,te),Q.add(ze)}),E=T.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(P,W,ie=null){let Q=this.compile(P,W,ie);return new Promise(te=>{function ze(){if(Q.forEach(function(et){let Ke=wt.get(et).currentProgram;(Ke===void 0||Ke.isReady())&&Q.delete(et)}),Q.size===0){te(P);return}setTimeout(ze,10)}Ln.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Lm=null;function L3(P){Lm&&Lm(P)}function bv(){ol.stop()}function Sv(){ol.start()}let ol=new h2;ol.setAnimationLoop(L3),typeof self<"u"&&ol.setContext(self),this.setAnimationLoop=function(P){Lm=P,_e.setAnimationLoop(P),P===null?ol.stop():ol.start()},_e.addEventListener("sessionstart",bv),_e.addEventListener("sessionend",Sv),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;Y!==null&&Y.renderStart(P,W);let ie=_e.enabled===!0&&_e.isPresenting===!0,Q=U!==null&&(ce===null||ie)&&U.begin(D,ce);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(W),W=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(D,P,W,ce),E=fe.get(P,T.length),E.init(W),E.state.textureUnits=Et.getTextureUnits(),T.push(E),kn.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ei.setFromArrayCamera(W):Zt.setFromProjectionMatrix(kn,Za,W.reversedDepth),Ga=this.localClippingEnabled,Wn=de.init(this.clippingPlanes,Ga),_=Ne.get(P,w.length),_.init(),w.push(_),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let et=D.xr.getDepthSensingMesh();et!==null&&Dm(et,W,-1/0,D.sortObjects)}Dm(P,W,0,D.sortObjects),_.finish(),Y!==null&&Y.updateLights(E.state.lightsArray),D.sortObjects===!0&&_.sort(gt,Gn),Wa=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Wa&&je.addToRenderList(_,P),this.info.autoReset===!0&&this.info.reset(),Wn===!0&&de.beginShadows();let te=E.state.shadowsArray;if(Le.render(te,P,W),Wn===!0&&de.endShadows(),(Q&&U.hasRenderPass())===!1){let et=_.opaque,Ue=_.transmissive;if(E.setupLights(),W.isArrayCamera){let Ke=W.cameras;if(Ue.length>0)for(let ht=0,Mt=Ke.length;ht<Mt;ht++){let Kt=Ke[ht];Tv(et,Ue,P,Kt)}Wa&&je.render(P);for(let ht=0,Mt=Ke.length;ht<Mt;ht++){let Kt=Ke[ht];Mv(_,P,Kt,Kt.viewport)}}else Ue.length>0&&Tv(et,Ue,P,W),Wa&&je.render(P),Mv(_,P,W)}ce!==null&&$===0&&(Et.updateMultisampleRenderTarget(ce),Et.updateRenderTargetMipmap(ce)),Q&&U.end(D),P.isScene===!0&&P.onAfterRender(D,P,W),Be.resetDefaultState(),J=-1,he=null,T.pop(),T.length>0?(E=T[T.length-1],Et.setTextureUnits(E.state.textureUnits),Wn===!0&&de.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,Y!==null&&Y.renderEnd()};function Dm(P,W,ie,Q){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let et=W.isArrayCamera?Ei:Zt;if(!P.frustumCulled||P.intersectsFrustum(et)){Q&&Ri.setFromMatrixPosition(P.matrixWorld).applyMatrix4(kn);let Ue=xe.update(P),Ke=P.material;Ke.visible&&_.push(P,Ue,Ke,ie,Ri.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let et=W.isArrayCamera?Ei:Zt;if(!P.frustumCulled||P.intersectsFrustum(et)){let Ue=xe.update(P),Ke=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ri.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ri.copy(Ue.boundingSphere.center)),Ri.applyMatrix4(P.matrixWorld).applyMatrix4(kn)),Array.isArray(Ke)){let ht=Ue.groups;for(let Mt=0,Kt=ht.length;Mt<Kt;Mt++){let at=ht[Mt],Ot=Ke[at.materialIndex];Ot&&Ot.visible&&_.push(P,Ue,Ot,ie,Ri.z,at,W)}}else Ke.visible&&_.push(P,Ue,Ke,ie,Ri.z,null,W)}}}let ze=P.children;for(let et=0,Ue=ze.length;et<Ue;et++)Dm(ze[et],W,ie,Q)}function Mv(P,W,ie,Q){let{opaque:te,transmissive:ze,transparent:et}=P;E.setupLightsView(ie),Wn===!0&&de.setGlobalState(D.clippingPlanes,ie),Q&&De.viewport(Ce.copy(Q)),te.length>0&&Wf(te,W,ie),ze.length>0&&Wf(ze,W,ie),et.length>0&&Wf(et,W,ie),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Tv(P,W,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let at=Ln.has("EXT_color_buffer_half_float")||Ln.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Ea(1,1,{generateMipmaps:!0,type:at?Tr:Ca,minFilter:ss,samples:Math.max(4,Dn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let ze=E.state.transmissionRenderTarget[Q.id],et=Q.viewport||Ce;ze.setSize(et.z*D.transmissionResolutionScale,et.w*D.transmissionResolutionScale);let Ue=D.getRenderTarget(),Ke=D.getActiveCubeFace(),ht=D.getActiveMipmapLevel();D.setRenderTarget(ze),D.getClearColor(le),Ie=D.getClearAlpha(),Ie<1&&D.setClearColor(16777215,.5),D.clear(),Wa&&je.render(ie);let Mt=D.toneMapping;D.toneMapping=rs;let Kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),Wn===!0&&de.setGlobalState(D.clippingPlanes,Q),Wf(P,ie,Q),Et.updateMultisampleRenderTarget(ze),Et.updateRenderTargetMipmap(ze),Ln.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ot=0,qn=W.length;Ot<qn;Ot++){let Mn=W[Ot],{object:wn,geometry:Ui,material:tt,group:ta}=Mn;if(tt.side===Vi&&wn.layers.test(Q.layers)){let on=tt.side;tt.side=ia,tt.needsUpdate=!0,Av(wn,ie,Q,Ui,tt,ta),tt.side=on,tt.needsUpdate=!0,at=!0}}at===!0&&(Et.updateMultisampleRenderTarget(ze),Et.updateRenderTargetMipmap(ze))}D.setRenderTarget(Ue,Ke,ht),D.setClearColor(le,Ie),Kt!==void 0&&(Q.viewport=Kt),D.toneMapping=Mt}function Wf(P,W,ie){let Q=W.isScene===!0?W.overrideMaterial:null;for(let te=0,ze=P.length;te<ze;te++){let et=P[te],{object:Ue,geometry:Ke,group:ht}=et,Mt=et.material;Mt.allowOverride===!0&&Q!==null&&(Mt=Q),Ue.layers.test(ie.layers)&&Av(Ue,W,ie,Ke,Mt,ht)}}function Av(P,W,ie,Q,te,ze){Y!==null&&te.isNodeMaterial&&Y.setObject(P,te),P.onBeforeRender(D,W,ie,Q,te,ze),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),te.onBeforeRender(D,W,ie,Q,P,ze),te.transparent===!0&&te.side===Vi&&te.forceSinglePass===!1?(te.side=ia,te.needsUpdate=!0,D.renderBufferDirect(ie,W,Q,te,P,ze),te.side=So,te.needsUpdate=!0,D.renderBufferDirect(ie,W,Q,te,P,ze),te.side=Vi):D.renderBufferDirect(ie,W,Q,te,P,ze),P.onAfterRender(D,W,ie,Q,te,ze)}function Ev(P){let W=0;for(let ie of P)ie.texture!==null&&W++;return W}function Xh(P,W,ie){W.isScene!==!0&&(W=Sa);let Q=wt.get(P),te=E.state.lights,ze=E.state.shadowsArray,et=te.state.version,Ue=me.getParameters(P,te.state,ze,W,ie,E.state.lightProbeGridArray),Ke=me.getProgramCacheKey(Ue),ht=Q.programs;Q.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let Mt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Q.envMap=z.get(P.envMap||Q.environment,Mt),Q.envMapRotation=Q.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,ht===void 0&&(P.addEventListener("dispose",Lt),ht=new Map,Q.programs=ht,Q.programVariants=new Map);let Kt=ht.get(Ke);if(Kt!==void 0){if(Q.currentProgram===Kt&&Q.lightsStateVersion===et)return Cv(P,Ue),Kt}else Ue.uniforms=me.getUniforms(P),Y!==null&&P.isNodeMaterial&&Y.build(P,ie,Ue),P.onBeforeCompile(Ue,D),Kt=me.acquireProgram(Ue,Ke),ht.set(Ke,Kt),Q.uniforms=Ue.uniforms;let at=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(at.clippingPlanes=de.uniform),Cv(P,Ue),Q.needsLights=U3(P),Q.lightsStateVersion=et,Q.needsLights&&(at.ambientLightColor.value=te.state.ambient,at.sunLights.value=te.state.sun,at.sunLightShadows.value=te.state.sunShadow,at.directionalLights.value=te.state.directional,at.directionalLightShadows.value=te.state.directionalShadow,at.spotLights.value=te.state.spot,at.spotLightShadows.value=te.state.spotShadow,at.rectAreaLights.value=te.state.rectArea,at.ltc_1.value=te.state.rectAreaLTC1,at.ltc_2.value=te.state.rectAreaLTC2,at.pointLights.value=te.state.point,at.pointLightShadows.value=te.state.pointShadow,at.hemisphereLights.value=te.state.hemi,at.sunShadowMatrix.value=te.state.sunShadowMatrix,at.sunShadowCascade.value=te.state.sunShadowCascade,at.directionalShadowMatrix.value=te.state.directionalShadowMatrix,at.spotLightMatrix.value=te.state.spotLightMatrix,at.spotLightMap.value=te.state.spotLightMap,at.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Ev(E.state.lightProbeGridArray),Q.currentProgram=Kt,Q.uniformsList=null,Kt}function D3(P,W,ie,Q,te){let ze=wt.get(P),et=ze.currentProgram.id+","+Q+","+te,Ue=ze.programVariants.get(et);return Ue===void 0?(Ue=Xh(P,W,ie),ze.programVariants.set(et,Ue)):(ze.currentProgram=Ue,ze.uniformsList=null,ze.outputColorSpace=Q,ze.toneMapping=te),Ue}function Rv(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Fc.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Cv(P,W){let ie=wt.get(P);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function N3(P,W,ie,Q,te){W.isScene!==!0&&(W=Sa),Et.resetTextureUnits();let ze=W.fog,et=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Ue=ce===null?D.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Bt.workingColorSpace,Ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ht=z.get(Q.envMap||et,Ke),Mt=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Kt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),at=!!ie.morphAttributes.position,Ot=!!ie.morphAttributes.normal,qn=!!ie.morphAttributes.color,Mn=rs;Q.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Mn=D.toneMapping);let wn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ui=wn!==void 0?wn.length:0,tt=wt.get(Q),ta=E.state.lights;if(Wn===!0&&(Ga===!0||P!==he)){let Cn=P===he&&Q.id===J;de.setState(Q,P,Cn)}let on=!1,ll=!1;Q.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==ta.state.version||te.isBatchedMesh&&tt.batching===!1||!te.isBatchedMesh&&tt.batching===!0||te.isBatchedMesh&&tt.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&tt.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&tt.instancing===!1||!te.isInstancedMesh&&tt.instancing===!0||te.isSkinnedMesh&&tt.skinning===!1||!te.isSkinnedMesh&&tt.skinning===!0||te.isInstancedMesh&&tt.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&tt.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&tt.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&tt.instancingMorph===!1&&te.morphTexture!==null||tt.envMap!==ht||Q.fog===!0&&tt.fog!==ze||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==de.numPlanes||tt.numIntersection!==de.numIntersection)||tt.vertexAlphas!==Mt||tt.vertexTangents!==Kt||tt.morphTargets!==at||tt.morphNormals!==Ot||tt.morphColors!==qn||tt.morphTargetsCount!==Ui||tt.numLightProbeGrids!==Ev(E.state.lightProbeGridArray)?on=!0:(tt.outputColorSpace!==Ue||tt.toneMapping!==Mn)&&(ll=!0):(on=!0,tt.__version=Q.version);let Fi=tt.currentProgram;(on===!0||ll===!0)&&(Fi=ll===!0?D3(Q,W,te,Ue,Mn):Xh(Q,W,te),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,Fi,tt));let qf=!1,uo=!1,cl=!1,Qt=Fi.getUniforms(),Si=tt.uniforms;if(De.useProgram(Fi.program)&&(qf=!0,uo=!0,cl=!0),Q.id!==J&&(J=Q.id,uo=!0),qf||he!==P){De.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Qt.setValue(Z,"projectionMatrix",P.projectionMatrix),Qt.setValue(Z,"viewMatrix",P.matrixWorldInverse);let mi=Qt.map.cameraPosition;mi!==void 0&&mi.setValue(Z,gr.setFromMatrixPosition(P.matrixWorld)),Dn.logarithmicDepthBuffer&&Qt.setValue(Z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Qt.setValue(Z,"isOrthographic",P.isOrthographicCamera===!0),he!==P&&(he=P,uo=!0,cl=!0)}if(tt.needsLights&&(ta.state.sunShadowMap.length>0&&Qt.setValue(Z,"sunShadowMap",ta.state.sunShadowMap,Et),ta.state.directionalShadowMap.length>0&&Qt.setValue(Z,"directionalShadowMap",ta.state.directionalShadowMap,Et),ta.state.spotShadowMap.length>0&&Qt.setValue(Z,"spotShadowMap",ta.state.spotShadowMap,Et),ta.state.pointShadowMap.length>0&&Qt.setValue(Z,"pointShadowMap",ta.state.pointShadowMap,Et)),te.isSkinnedMesh){Qt.setOptional(Z,te,"bindMatrix"),Qt.setOptional(Z,te,"bindMatrixInverse");let Cn=te.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Qt.setValue(Z,"boneTexture",Cn.boneTexture,Et))}te.isBatchedMesh&&(Qt.setOptional(Z,te,"batchingTexture"),Qt.setValue(Z,"batchingTexture",te._matricesTexture,Et),Qt.setOptional(Z,te,"batchingIdTexture"),Qt.setValue(Z,"batchingIdTexture",te._indirectTexture,Et),Qt.setOptional(Z,te,"batchingColorTexture"),te._colorsTexture!==null&&Qt.setValue(Z,"batchingColorTexture",te._colorsTexture,Et));let vr=ie.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&O.update(te,ie,Fi),(uo||tt.receiveShadow!==te.receiveShadow)&&(tt.receiveShadow=te.receiveShadow,Qt.setValue(Z,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Si.envMapIntensity.value=W.environmentIntensity),Si.dfgLUT!==void 0&&(Si.dfgLUT.value=x4()),uo){if(Qt.setValue(Z,"toneMappingExposure",D.toneMappingExposure),tt.needsLights&&z3(Si,cl),ze&&Q.fog===!0&&Pe.refreshFogUniforms(Si,ze),Pe.refreshMaterialUniforms(Si,Q,Ae,Ge,E.state.transmissionRenderTarget[P.id]),tt.needsLights&&tt.numLightProbeGrids>0){let Cn=M,mi=0;for(let Zr of E.state.lightProbeGridArray)Zr.texture!==null&&(Cn.textures[mi]=Zr.texture,Cn.min[mi]=Zr.boundingBox.min,Cn.max[mi]=Zr.boundingBox.max,Cn.resolution[mi]=Zr.resolution,Cn.intensity[mi]=Zr.intensity,mi++);for(let Zr in Cn)Cn[Zr].length=mi;Si.probesSH.value=Cn.textures,Si.probesMin.value=Cn.min,Si.probesMax.value=Cn.max,Si.probesResolution.value=Cn.resolution,Si.probesIntensity.value=Cn.intensity}Fc.upload(Z,Rv(tt),Si,Et)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Fc.upload(Z,Rv(tt),Si,Et),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Qt.setValue(Z,"center",te.center),Qt.setValue(Z,"modelViewMatrix",te.modelViewMatrix),Qt.setValue(Z,"normalMatrix",te.normalMatrix),Qt.setValue(Z,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Cn=Q.uniformsGroups;for(let mi=0,Zr=Cn.length;mi<Zr;mi++){let Pv=Cn[mi];Xe.update(Pv,Fi),Xe.bind(Pv,Fi)}}return Fi}function z3(P,W){P.ambientLightColor.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function U3(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(P,W,ie){let Q=wt.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),wt.get(P.texture).__webglTexture=W,wt.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let ie=wt.get(P);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,ie=0){ce=P,ee=W,$=ie;let Q=null,te=!1,ze=!1;if(P){let Ue=wt.get(P);if(Ue.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(Z.FRAMEBUFFER,Ue.__webglFramebuffer),Ce.copy(P.viewport),Fe.copy(P.scissor),St=P.scissorTest,De.viewport(Ce),De.scissor(Fe),De.setScissorTest(St),J=-1;return}else if(Ue.__webglFramebuffer===void 0)Et.setupRenderTarget(P);else if(Ue.__hasExternalTextures)Et.rebindTextures(P,wt.get(P.texture).__webglTexture,wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Mt=P.depthTexture;if(Ue.__boundDepthTexture!==Mt){if(Mt!==null&&wt.has(Mt)&&(P.width!==Mt.image.width||P.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(P)}}let Ke=P.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(ze=!0);let ht=wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ht[W])?Q=ht[W][ie]:Q=ht[W],te=!0):P.samples>0&&Et.useMultisampledRTT(P)===!1?Q=wt.get(P).__webglMultisampledFramebuffer:Array.isArray(ht)?Q=ht[ie]:Q=ht,Ce.copy(P.viewport),Fe.copy(P.scissor),St=P.scissorTest}else Ce.copy(dt).multiplyScalar(Ae).round(),Fe.copy(an).multiplyScalar(Ae).round(),St=xn;if(ie!==0&&(Q=L),De.bindFramebuffer(Z.FRAMEBUFFER,Q)&&De.drawBuffers(P,Q),De.viewport(Ce),De.scissor(Fe),De.setScissorTest(St),te){let Ue=wt.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ue.__webglTexture,ie)}else if(ze){let Ue=W;for(let Ke=0;Ke<P.textures.length;Ke++){let ht=wt.get(P.textures[Ke]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ke,ht.__webglTexture,ie,Ue)}}else if(P!==null&&ie!==0){let Ue=wt.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ue.__webglTexture,ie)}J=-1};function Iv(P){let W=wt.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Dn.textureFormatReadable(P.format),W.__typeReadable=Dn.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,ie,Q,te,ze,et,Ue=0){if(!(P&&P.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke){let ht=De.getBoundFramebuffer(Z.READ_FRAMEBUFFER);De.bindFramebuffer(Z.READ_FRAMEBUFFER,Ke);try{let Mt=P.textures[Ue],Kt=Mt.format,at=Mt.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);let Ot=Iv(Mt);if(Ot.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-Q&&ie>=0&&ie<=P.height-te&&Z.readPixels(W,ie,Q,te,Ee.convert(Kt),Ee.convert(at),ze)}finally{De.bindFramebuffer(Z.READ_FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(P,W,ie,Q,te,ze,et,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke)if(W>=0&&W<=P.width-Q&&ie>=0&&ie<=P.height-te){let ht=De.getBoundFramebuffer(Z.READ_FRAMEBUFFER);De.bindFramebuffer(Z.READ_FRAMEBUFFER,Ke);let Mt=P.textures[Ue],Kt=Mt.format,at=Mt.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);let Ot=Iv(Mt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qn),Z.bufferData(Z.PIXEL_PACK_BUFFER,ze.byteLength,Z.STREAM_READ),Z.readPixels(W,ie,Q,te,Ee.convert(Kt),Ee.convert(at),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),De.bindFramebuffer(Z.READ_FRAMEBUFFER,ht);let Mn=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Ux(Z,Mn,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,qn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ze),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(qn),Z.deleteSync(Mn),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,ie=0){let Q=Math.pow(2,-ie),te=Math.floor(P.image.width*Q),ze=Math.floor(P.image.height*Q),et=W!==null?W.x:0,Ue=W!==null?W.y:0;Et.setTexture2D(P,0),De.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ie,0,0,et,Ue,te,ze),De.unbindTexture()},this.copyTextureToTexture=function(P,W,ie=null,Q=null,te=0,ze=0){let et,Ue,Ke,ht,Mt,Kt,at,Ot,qn,Mn=P.isCompressedTexture?P.mipmaps[ze]:P.image;if(ie!==null)et=ie.max.x-ie.min.x,Ue=ie.max.y-ie.min.y,Ke=ie.isBox3?ie.max.z-ie.min.z:1,ht=ie.min.x,Mt=ie.min.y,Kt=ie.isBox3?ie.min.z:0;else{let Qt=Math.pow(2,-te);et=Math.floor(P.width*Qt),Ue=Math.floor(P.height*Qt),P.isDataArrayTexture?Ke=Mn.depth:P.isData3DTexture?Ke=Math.floor(Mn.depth*Qt):Ke=1,ht=0,Mt=0,Kt=0}Q!==null?(at=Q.x,Ot=Q.y,qn=Q.z):(at=0,Ot=0,qn=0);let wn=Ee.convert(W.format),Ui=Ee.convert(W.type),tt;W.isData3DTexture?(Et.setTexture3D(W,0),tt=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Et.setTexture2DArray(W,0),tt=Z.TEXTURE_2D_ARRAY):(Et.setTexture2D(W,0),tt=Z.TEXTURE_2D),De.activeTexture(Z.TEXTURE0),De.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),De.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),De.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);let ta=De.getParameter(Z.UNPACK_ROW_LENGTH),on=De.getParameter(Z.UNPACK_IMAGE_HEIGHT),ll=De.getParameter(Z.UNPACK_SKIP_PIXELS),Fi=De.getParameter(Z.UNPACK_SKIP_ROWS),qf=De.getParameter(Z.UNPACK_SKIP_IMAGES);De.pixelStorei(Z.UNPACK_ROW_LENGTH,Mn.width),De.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Mn.height),De.pixelStorei(Z.UNPACK_SKIP_PIXELS,ht),De.pixelStorei(Z.UNPACK_SKIP_ROWS,Mt),De.pixelStorei(Z.UNPACK_SKIP_IMAGES,Kt);let uo=P.isDataArrayTexture||P.isData3DTexture,cl=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Qt=wt.get(P),Si=wt.get(W),vr=wt.get(Qt.__renderTarget),Cn=wt.get(Si.__renderTarget);De.bindFramebuffer(Z.READ_FRAMEBUFFER,vr.__webglFramebuffer),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let mi=0;mi<Ke;mi++)uo&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,wt.get(P).__webglTexture,te,Kt+mi),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,wt.get(W).__webglTexture,ze,qn+mi)),Z.blitFramebuffer(ht,Mt,ht+et,Mt+Ue,at,Ot,at+et,Ot+Ue,Z.DEPTH_BUFFER_BIT,Z.NEAREST);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(te!==0||P.isRenderTargetTexture||wt.has(P)){let Qt=wt.get(P),Si=wt.get(W);De.bindFramebuffer(Z.READ_FRAMEBUFFER,V),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let vr=0;vr<Ke;vr++)uo?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.__webglTexture,te,Kt+vr):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qt.__webglTexture,te),cl?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Si.__webglTexture,ze,qn+vr):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Si.__webglTexture,ze),te!==0?Z.blitFramebuffer(ht,Mt,ht+et,Mt+Ue,at,Ot,at+et,Ot+Ue,Z.COLOR_BUFFER_BIT,Z.NEAREST):cl?Z.copyTexSubImage3D(tt,ze,at,Ot,qn+vr,ht,Mt,et,Ue):Z.copyTexSubImage2D(tt,ze,at,Ot,ht,Mt,et,Ue);De.bindFramebuffer(Z.READ_FRAMEBUFFER,null),De.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else cl?P.isDataTexture||P.isData3DTexture?Z.texSubImage3D(tt,ze,at,Ot,qn,et,Ue,Ke,wn,Ui,Mn.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(tt,ze,at,Ot,qn,Mn.width,Mn.height,Ke,wn,Mn.data):Z.texSubImage3D(tt,ze,at,Ot,qn,et,Ue,Ke,wn,Ui,Mn):P.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ze,at,Ot,et,Ue,wn,Ui,Mn.data):P.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ze,at,Ot,Mn.width,Mn.height,wn,Mn.data):Z.texSubImage2D(Z.TEXTURE_2D,ze,at,Ot,et,Ue,wn,Ui,Mn);De.pixelStorei(Z.UNPACK_ROW_LENGTH,ta),De.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,on),De.pixelStorei(Z.UNPACK_SKIP_PIXELS,ll),De.pixelStorei(Z.UNPACK_SKIP_ROWS,Fi),De.pixelStorei(Z.UNPACK_SKIP_IMAGES,qf),ze===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Z.generateMipmap(tt),De.unbindTexture()},this.initRenderTarget=function(P){wt.get(P).__webglFramebuffer===void 0&&Et.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Et.setTextureCube(P,0):P.isData3DTexture?Et.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Et.setTexture2DArray(P,0):Et.setTexture2D(P,0),De.unbindTexture()},this.resetState=function(){ee=0,$=0,ce=null,De.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Za}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var Pa=Uint8Array,Vc=Uint16Array,w4=Int32Array,_2=new Pa([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),b2=new Pa([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_4=new Pa([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),S2=function(n,e){for(var t=new Vc(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var a=new w4(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)a[r]=r-t[i]<<5|i;return{b:t,r:a}},M2=S2(_2,2),T2=M2.b,b4=M2.r;T2[28]=258,b4[258]=28;var A2=S2(b2,0),S4=A2.b,AL=A2.r,o1=new Vc(32768);for(ln=0;ln<32768;++ln)Hs=(ln&43690)>>1|(ln&21845)<<1,Hs=(Hs&52428)>>2|(Hs&13107)<<2,Hs=(Hs&61680)>>4|(Hs&3855)<<4,o1[ln]=((Hs&65280)>>8|(Hs&255)<<8)>>1;var Hs,ln,Au=(function(n,e,t){for(var i=n.length,a=0,r=new Vc(e);a<i;++a)n[a]&&++r[n[a]-1];var s=new Vc(e);for(a=1;a<e;++a)s[a]=s[a-1]+r[a-1]<<1;var o;if(t){o=new Vc(1<<e);var l=15-e;for(a=0;a<i;++a)if(n[a])for(var c=a<<4|n[a],u=e-n[a],f=s[n[a]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[o1[f]>>l]=c}else for(o=new Vc(i),a=0;a<i;++a)n[a]&&(o[a]=o1[s[n[a]-1]++]>>15-n[a]);return o}),Eu=new Pa(288);for(ln=0;ln<144;++ln)Eu[ln]=8;var ln;for(ln=144;ln<256;++ln)Eu[ln]=9;var ln;for(ln=256;ln<280;++ln)Eu[ln]=7;var ln;for(ln=280;ln<288;++ln)Eu[ln]=8;var ln,E2=new Pa(32);for(ln=0;ln<32;++ln)E2[ln]=5;var ln;var M4=Au(Eu,9,1);var T4=Au(E2,5,1),r1=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Ar=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},s1=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},A4=function(n){return(n+7)/8|0},E4=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Pa(n.subarray(e,t))};var R4=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Er=function(n,e,t){var i=new Error(e||R4[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Er),!t)throw i;return i},C4=function(n,e,t,i){var a=n.length,r=i?i.length:0;if(!a||e.f&&!e.l)return t||new Pa(0);var s=!t,o=s||e.i!=2,l=e.i;s&&(t=new Pa(a*3));var c=function(dt){var an=t.length;if(dt>an){var xn=new Pa(Math.max(an*2,dt));xn.set(t),t=xn}},u=e.f||0,f=e.p||0,h=e.b||0,p=e.l,d=e.d,x=e.m,g=e.n,y=a*8;do{if(!p){u=Ar(n,f,1);var S=Ar(n,f+1,3);if(f+=3,S)if(S==1)p=M4,d=T4,x=9,g=5;else if(S==2){var E=Ar(n,f,31)+257,w=Ar(n,f+10,15)+4,T=E+Ar(n,f+5,31)+1;f+=14;for(var U=new Pa(T),D=new Pa(19),B=0;B<w;++B)D[_4[B]]=Ar(n,f+B*3,7);f+=w*3;for(var Y=r1(D),L=(1<<Y)-1,V=Au(D,Y,1),B=0;B<T;){var K=V[Ar(n,f,L)];f+=K&15;var C=K>>4;if(C<16)U[B++]=C;else{var ee=0,$=0;for(C==16?($=3+Ar(n,f,3),f+=2,ee=U[B-1]):C==17?($=3+Ar(n,f,7),f+=3):C==18&&($=11+Ar(n,f,127),f+=7);$--;)U[B++]=ee}}var ce=U.subarray(0,E),J=U.subarray(E);x=r1(ce),g=r1(J),p=Au(ce,x,1),d=Au(J,g,1)}else Er(1);else{var C=A4(f)+4,M=n[C-4]|n[C-3]<<8,_=C+M;if(_>a){l&&Er(0);break}o&&c(h+M),t.set(n.subarray(C,_),h),e.b=h+=M,e.p=f=_*8,e.f=u;continue}if(f>y){l&&Er(0);break}}o&&c(h+131072);for(var he=(1<<x)-1,Ce=(1<<g)-1,Fe=f;;Fe=f){var ee=p[s1(n,f)&he],St=ee>>4;if(f+=ee&15,f>y){l&&Er(0);break}if(ee||Er(2),St<256)t[h++]=St;else if(St==256){Fe=f,p=null;break}else{var le=St-254;if(St>264){var B=St-257,Ie=_2[B];le=Ar(n,f,(1<<Ie)-1)+T2[B],f+=Ie}var Je=d[s1(n,f)&Ce],Ge=Je>>4;Je||Er(3),f+=Je&15;var J=S4[Ge];if(Ge>3){var Ie=b2[Ge];J+=s1(n,f)&(1<<Ie)-1,f+=Ie}if(f>y){l&&Er(0);break}o&&c(h+131072);var Ae=h+le;if(h<J){var gt=r-J,Gn=Math.min(J,Ae);for(gt+h<0&&Er(3);h<Gn;++h)t[h]=i[gt+h]}for(;h<Ae;++h)t[h]=t[h-J]}}e.l=p,e.p=Fe,e.b=h,e.f=u,p&&(u=1,e.m=x,e.d=d,e.n=g)}while(!u);return h!=t.length&&s?E4(t,0,h):t.subarray(0,h)};var I4=new Pa(0);var P4=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Er(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},k4=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Hp(n,e){var t=P4(n);return t+8>n.length&&Er(6,"invalid gzip data"),C4(n.subarray(t,-8),{i:2},e&&e.out||new Pa(k4(n)),e&&e.dictionary)}var L4=typeof TextDecoder<"u"&&new TextDecoder,D4=0;try{L4.decode(I4,{stream:!0}),D4=1}catch{}var N4="?v=6490c9113b";async function ja(n,e=4){for(let t=1;;t++){let i=new AbortController,a,r=()=>{clearTimeout(a),a=setTimeout(()=>i.abort(),2e4)};try{r();let s=await fetch(n+N4,{signal:i.signal});if(!s.ok)throw Error(n+" "+s.status);if(!s.body?.getReader){let c=await s.blob();return clearTimeout(a),c}let o=[],l=s.body.getReader();for(;;){let{done:c,value:u}=await l.read();if(c)break;r(),o.push(u)}return clearTimeout(a),new Blob(o,{type:s.headers.get("content-type")||""})}catch(s){if(clearTimeout(a),t>=e)throw s;await new Promise(o=>setTimeout(o,500*t))}}}function Ru(n,e=()=>location.reload()){let t=document.querySelector("#load");t.classList.remove("gone"),t.innerHTML=`<p>${n}</p>`,t.style.pointerEvents="auto",t.onclick=e}Bt.enabled=!1;var Gs=document.querySelector("canvas"),$n=(()=>{try{return new Op({canvas:Gs,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw Ru("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();$n.outputColorSpace=gl;var qe=new nu,ne=new na(66,.5,.012,60);ne.rotation.order="YXZ";qe.add(ne);var Nn=(n=0,e=0,t=0)=>new H(n,e,t),Me={lamp:{value:Nn()},corr:{value:Nn()},moon:{value:Nn()},tube:{value:Nn()},spill:{value:Nn()},amb:{value:Nn()},lampAt:{value:Nn(1.162,1.07,.292)},torchAt:{value:Nn()},torchTo:{value:Nn(0,0,-1)},torch:{value:0},medicAt:{value:Nn()},medicTo:{value:Nn(0,0,-1)},medic:{value:0},sunk:{value:0},gash:{value:new dn(0,-9,0,0)},wade:{value:new dn(0,-99,0,0)},time:{value:0},eye:{value:Nn()},feet:{value:new H(-3,-3,0)},gap:{value:0},sil:{value:new H(9,0,.1)},glow:{value:Nn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:Nn(1,1,0)},res:{value:new H(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Gp=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own,sunk;uniform vec4 gash,wade;
`,Wp=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.27,.93,length(q*vec2(.92,1.)));
  if(sunk>.001){float z=1./gl_FragCoord.w,m=exp(-z*z*3.4);c=mix(c,mix(vec3(.034,.021,.009)*(.25+1.5*smoothstep(-.3,.6,q.y+.05*sin(q.x*9.+time*2.3))),c*vec3(1.,.74,.42),m),sunk);}
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.016-.009*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,qp=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,z4=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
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
gl_Position=projectionMatrix*viewMatrix*q;}`,C2=`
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
}`,I2=Gp+`uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;
#ifdef TINT
uniform vec3 tint;uniform float pale;
#endif
in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;`+Wp+C2+`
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
float skin=0.,ball=0.,spark=0.,oral=0.;
#ifdef FOLK
  vec3 tn=texture(tNor,T).rgb;vec3 tc=texture(tCol,T).rgb,alb;float rough,det,kind;
  {vec3 q0=cross(dFdy(P),n),q1=cross(n,dFdx(P));vec2 s0=dFdx(T),s1=dFdy(T);vec3 tg=q0*s0.x+q1*s1.x,bt=q0*s0.y+q1*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float k=dm==0.?0.:inversesqrt(dm);vec2 m=(tn.xy*2.-1.)*bump;
   if(EY.z<.5)n=normalize(tg*(m.x*k)-bt*(m.y*k)+n*sqrt(max(.1,1.-dot(m,m))));}
#ifdef HEAD_
  float browed=0.,lips=step(abs(R.x),.042)*step(R.y,1.650)*step(-.02,R.z),gum=step(.03,EY.w)*lips,crop=step(.24,EY.w)*(1.-lips);ball=step(.5,EY.z);skin=1.-ball-gum;alb=tc*tc;{float hair=max(crop,1.-smoothstep(.10,.42,dot(tc*tc,vec3(.4,.4,.2))/dot(tone*tone,vec3(.4,.4,.2))));alb=mix(alb,min(alb,shorn),crop);alb*=mix(vec3(1.),tan_,skin*(1.-hair));browed=hair;oral=gum;alb*=mix(vec3(1.),vec3(.30,.23,.20),gum);rough=mix(mix(.60,.44,soaked),.86,hair*(1.-ball)*(1.-gum));n=normalize(mix(n,normalize(N)*(gl_FrontFacing||crop>.5?1.:-1.),crop>.5?1.:max(.35,hair*.8)*(1.-ball)));}det=.10;kind=0.;
  {float hs=scalp(R)+(nz(R.xy*260.+R.z*190.)-.5)*.006+(nz(R.xy*900.+R.z*640.)-.5)*.006,hm=smoothstep(-.012,.012,hs)*(1.-gum)*(1.-ball)*step(1.55,R.y);
#ifdef SHELL
   vec3 hc=R*880.+vec3(nz(R.xy*90.),nz(R.yz*90.),nz(R.zx*90.))*2.4;vec3 hi=floor(hc);float fine=smoothstep(.30,1.5,length(fwidth(R))*880.);float len=mix(.30+.70*hash2(hi.xy+hi.z*17.3),.55+.30*nz(R.xy*300.+R.z*210.),fine*.85)*smoothstep(-.001,.046,hs);if(ball+gum>.5||len<shell)discard;alb=shorn*(.24+.58*shell)*(.8+.4*mix(hash2(hi.zy+hi.x*3.7),.5,fine));rough=.78;det=0.;skin=0.;n=normalize(normalize(N)+(fract(vec3(hash2(hi.xy),hash2(hi.yz),hash2(hi.zx)))-.5)*mix(.8,.22,fine));
#else
   vec3 bare=max(alb,tone*tone*tan_*.80);alb=mix(mix(alb,bare,max(step(.001,R.y-1.62)*crop,smoothstep(.040,.052,abs(R.x))*smoothstep(1.655,1.675,R.y)*smoothstep(.070,.084,R.z)*smoothstep(.135,.115,R.z))),mix(shorn*.55,tone*tone*tan_*.22,.34),hm*.90);rough=mix(rough,.85,hm);skin*=1.-hm*.9;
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
  o=vec4(grade(col*gain),1.);}`,U4=Gp+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Wp+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,F4=Gp+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Wp+C2+`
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
  o=vec4(grade(c),1.);}`,Iu=n=>{let e={};for(let t in Me)e[t]=Me[t];return Object.assign(e,n)},jn=(n,e=1,t=e,i=e,a=0)=>(n.uniforms.tint||(n.defines.TINT=1,n.uniforms.tint={value:new H},n.uniforms.pale={value:0},n.needsUpdate=!0),n.uniforms.tint.value.set(e,t,i),n.uniforms.pale.value=a,n);function vn({atlas:n,tex:e,live:t=0,floor:i,fig:a,vcol:r,pic:s,morph:o,out:l=n==="C",hut:c="DEGQ".includes(n||"-"),gain:u=1,probe:f=[.1,.1,.3]}){let h={};["A","B","C"].includes(n)&&(h.ROOM=1),i&&(h.FLOOR=1),a&&(h.FIG=1),r&&(h.VCOL=1),s&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1),(n==="D"||n==="E")&&(h.REAL=1),n==="G"&&(h.BLADE=1);let p=Cu[n]||{};return new is({glslVersion:Vs,vertexShader:qp,fragmentShader:I2,defines:h,side:Vi,uniforms:Iu({tCol:{value:e||p.col||null},tNor:{value:p.nor||null},tGrain:{value:p.grain||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:u},pic:{value:0},blend:{value:0},probe:{value:Nn(...f)}})})}function P2({tex:n,nor:e,head:t,hut:i,bones:a,tone:r,look:s,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new is({glslVersion:Vs,vertexShader:z4,fragmentShader:I2,defines:l,side:Vi,uniforms:Iu({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:Nn(.1,.1,.42)},bones:{value:a},tone:{value:r},look:{value:s},aim:{value:new Dt},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},dead:{value:0},shine:{value:0},shorn:{value:r.x>.55?Nn(.105,.074,.055):Nn(.026,.02,.016)},tan_:{value:r.x>.55?Nn(1,1,1):Nn(.74,.7,.68)}})})}function k2(n,e){let t=n.clone();return t.uniforms={...n.uniforms,shell:{value:e}},t.defines={...n.defines,SHELL:1},t}var L2=n=>l1(n),O4=()=>new is({glslVersion:Vs,vertexShader:qp,fragmentShader:U4,side:Vi,uniforms:Iu({})}),Pu=n=>new is({glslVersion:Vs,vertexShader:qp,fragmentShader:F4,side:Vi,uniforms:Iu({side:{value:n}})}),_n=(n,e={},t={})=>new is({glslVersion:Vs,vertexShader:qp,fragmentShader:Gp+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Wp+n,side:Vi,uniforms:Iu(e),...t}),Cu={};function Sl(n,e){return ja(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,a)=>{let r=new Image;r.onload=()=>i(r),r.onerror=a,r.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Ii(t);return i.flipY=!1,i.colorSpace=$a,i.anisotropy=4,i.needsUpdate=!0,i})}function D2(n){let e=new vo(n);return e.colorSpace=$a,e.anisotropy=8,e.minFilter=ss,e}function B4(){let e=new Uint8Array(1048576),t=(()=>{let u=7;return()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296})(),i=u=>{let f=Float32Array.from({length:u*u},t);return(h,p,d=u)=>{h*=u,p*=d;let x=Math.floor(h),g=Math.floor(p),y=h-x,S=p-g;y=y*y*(3-2*y),S=S*S*(3-2*S);let C=(M,_)=>f[(M%u+u)%u+(_%d+d)%d*u];return(C(x,g)*(1-y)+C(x+1,g)*y)*(1-S)+(C(x,g+1)*(1-y)+C(x+1,g+1)*y)*S}},a=i(8),r=i(31),s=i(97),o=i(211),l=i(256);for(let u=0,f=0;u<512;u++)for(let h=0;h<512;h++,f+=4){let p=h/512,d=u/512,x=r(p,d)*.16+s(p,d)*.4+o(p,d)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(x-.5)*1.5+(a(p,d)-.5)*.1));let g=Math.sin(h*Math.PI/2+(u>>1)%2*1.57)*.22+Math.sin(u*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+g+(s(p,d)-.5)*.5+(r(p,d)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(p,d)-.5)*.5+(l(p,d,16)-.5)*.4+(s(p,d)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(p,d,8)-.5)*.9+(o(p,d,13)-.5)*.5))}let c=new kc(e,512,512,Ia);return c.wrapS=c.wrapT=ml,c.minFilter=ss,c.magFilter=Ci,c.generateMipmaps=!0,c.needsUpdate=!0,c}var ae={},Ws={};function Qn(n,e,t,i,a){let r=new yi;return r.setAttribute("position",new $t(n,3)),r.setAttribute("normal",e instanceof Int8Array?new $t(e,4,!0):new $t(e,3)),r.setAttribute("uv",t instanceof Uint16Array?new $t(t,2,!0):new $t(t,2)),i&&r.setAttribute("prop",new $t(i,4,!0)),r.setIndex(new $t(a,1)),r}var l1=n=>n[0]===31&&n[1]===139?Hp(n):n;function V4(n){let{position:e,normal:t,uv:i,prop:a}=n.attributes,r=[],s=[],o=[],l=[],c=[],u=new Map,f=(h,p)=>{let d=Math.min(h,p)*e.count+Math.max(h,p);if(u.has(d))return u.get(d);let x=Nn().fromBufferAttribute(e,h),g=Nn().fromBufferAttribute(e,p),y=Nn().fromBufferAttribute(t,h),S=Nn().fromBufferAttribute(t,p),C=x.clone().lerp(g,.5);if(x.distanceTo(g)<.055&&y.dot(S)>.35){let _=x.sub(g);C.addScaledVector(y,.25*y.dot(_)).addScaledVector(S,-.25*S.dot(_))}let M=r.length/3;r.push(...C.toArray()),s.push(...y.add(S).normalize().toArray());for(let _=0;_<2;_++)o.push((i.array[2*h+_]+i.array[2*p+_])*.5);return l.push(...a.array.subarray(h*4,h*4+4)),u.set(d,M),M};for(let h=0;h<n.index.count;h+=3){let[p,d,x]=n.index.array.subarray(h,h+3),g=f(p,p),y=f(d,d),S=f(x,x),C=f(p,d),M=f(d,x),_=f(x,p);c.push(g,C,_,C,y,M,M,S,_,C,M,_)}return Qn(new Float32Array(r),new Float32Array(s),new Uint16Array(o),new Uint8Array(l),new Uint16Array(c))}function N2(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),r=4+i;for(let s of a.meshes){let o=new Uint16Array(t,r+s.pos,s.nv*4),l=new Float32Array(s.nv*3);for(let f=0;f<s.nv;f++)for(let h=0;h<3;h++)l[f*3+h]=s.min[h]+o[f*4+h]/65535*s.ext[h];let c=Qn(l,new Int8Array(t,r+s.nor,s.nv*4),new Uint16Array(t,r+s.uv,s.nv*2),new Uint8Array(t,r+s.prop,s.nv*4),s.big?new Uint32Array(t,r+s.idx,s.ni):new Uint16Array(t,r+s.idx,s.ni));if(s.name==="receiver"&&(c=V4(c)),["staticA","staticB","ravicover","ravishape","ravioff"].includes(s.name)){let f=c.attributes.prop;for(let h=0;h<s.nv;h++){if(f.getX(h)!==1||f.getY(h)!==1||Math.abs(f.getZ(h)-1/3)>.01)continue;let p=l[h*3],d=l[h*3+2];if(s.name.startsWith("static")&&(Math.abs(p)<1||d<1.7))continue;let x=Math.sin(14*p+1.6*Math.sin(d*7))+.48*Math.sin(22*d+3*p);l[h*3+1]+=.014*x}}let u=new We(c,e(s));u.name=s.name,u.position.set(...s.pivot),u.matrixAutoUpdate=!0,qe.add(u),ae[s.name]=u}return a}async function z2(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([ja(n+"hut.bin.gz").then(a=>a.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp","norD.webp","colE.webp","lightE1.jpg","lightE2.jpg","norE.webp","grain.jpg"].map(a=>Sl(n+a,e))]);return i[9].wrapS=i[9].wrapT=ml,i[0].anisotropy=i[5].anisotropy=8,Cu.D={col:i[0],l1:i[1],l2:i[2],nor:i[4],grain:i[9]},Cu.E={col:i[5],l1:i[6],l2:i[7],nor:i[8],grain:i[9]},Cu.Q={col:i[3]},N2(l1(new Uint8Array(t)),a=>vn({atlas:a.atlas,live:a.atlas==="Q"?1:0})).meshes.map(a=>a.name)}var R2={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function U2(n){let e=0,t=11,i=()=>n(++e/t),a="assets/";Me.tDet.value=B4();let r=ja(a+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),l1(new Uint8Array(l)))),s=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(s.map(async([l,c,u])=>{let f=await Sl(a+u,i);(Cu[l]||={})[c]=f}));let o=N2(await r,l=>l.name in R2?_n(`void main(){o=vec4(grade(${R2[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?_n("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):O4():vn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Ws[l]=o.pics[l]}function Wt(n,e,t=1,i=1){let a=(t+1)*(i+1),r=new Float32Array(a*3),s=new Float32Array(a*3),o=new Float32Array(a*2),l=new Uint8Array(a*4).fill(255),c=[];for(let u=0,f=0;u<=i;u++)for(let h=0;h<=t;h++,f++)r.set([(h/t-.5)*n,(.5-u/i)*e,0],f*3),s.set([0,0,1],f*3),o.set([h/t,1-u/i],f*2),u<i&&h<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return Qn(r,s,o,l,new Uint16Array(c))}function F2(n,e){let t=e.rot,i=new Ct().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var It={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Hc(){let n=innerWidth,e=innerHeight;$n.setPixelRatio(It.scale),$n.setSize(n,e,!1),ne.aspect=n/e,ne.userData.wide=n>e,Me.res.value.set($n.domElement.width,$n.domElement.height,1),ne.updateProjectionMatrix()}function O2(n){if(n>.2||It.lock)return;It.ms+=(n*1e3-It.ms)*.06,It.fps=1e3/It.ms;let e=It.half?36:21.5,t=Math.abs(It.ms-33.3)<1.6;if(It.ms>e){if(It.good=0,++It.bad<46)return;if(It.bad=0,t&&It.step?.at30){It.scale=It.step.scale,It.half=!0,It.step=null,Hc();return}It.scale>.95?(It.step={scale:It.scale,at30:t},It.scale=Math.max(.9,It.scale*.84),Hc()):It.half||(It.half=!0,It.ms=33)}else It.bad=0,!It.half&&It.ms<17.4&&It.scale<It.max&&++It.good>600&&(It.good=0,It.scale=Math.min(It.max,It.scale*1.1),Hc())}function B2(){Object.assign(It,{half:!1,bad:0,good:0,ms:16,step:null})}var Gc=/[?&]test/.test(location.search)?[]:null,V2=new Set;function Ao(n,e={}){Gc&&Gc.length<4e3&&Gc.push({s:Math.round(performance.now())/1e3,what:n,...e})}function ku(n){Gc&&!V2.has(n)&&(V2.add(n),Ao("first "+n))}var Eo=["present","wrong","nobody","both","seven"],Wc=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",Yp=3,qc={slip:"Ravi\u2019s slip to go home. He hid his shoulder for it.",name:"Somebody scratched a name into the third door.",face:"Everybody else was dry, but Ravi\u2019s face was still wet.",shoulder:"Ravi hurt his right shoulder. In the bunk, he was rubbing the left one.",tart:"Ravi let me have the last pineapple tart. He never does.",match:"Both matches were long.",plank:"You looked back at the drain, and nobody climbed out.",track:"At the track, you saw somebody standing behind you, but not his face."},H4=["tin","third","ask","match","down","wire","let","late","first"],c1=(n,e)=>Array.isArray(n)?[...new Set(n.filter(t=>e.includes(t)))]:[],Xp=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i;function G2(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e=n.resume,t={...Lu(),edition:n.edition,nights:Math.floor(Xp(n.nights,0,9999,0)),found:c1(n.found,Eo),clues:c1(n.clues,Object.keys(qc)),ways:c1(n.ways,H4),met:!!n.met,read:Array.isArray(n.read)?[...new Set(n.read.filter(i=>typeof i=="string"&&/^[0-9a-z]{1,4}$/.test(i)))].slice(0,700):[]};for(let i of["roll","call"])n.seen?.[i]===!0&&(t.seen[i]=!0);return e&&["bunk","phone","range","dawn"].includes(e.at)&&(t.resume={at:e.at,tin:!!e.tin,asked:!!e.asked,forcedDown:!!e.forcedDown,knows:!!e.knows,...e.slow?{slow:!0}:{},...e.drain?{drain:!0}:{},...e.again?{again:e.again}:{},...e.lost?{lost:!0}:{},...e.at==="phone"&&e.truth?{truth:!0,caught:!!e.caught,looked:!!e.looked,faint:!!e.faint}:{},how:["match","asked","none"].includes(e.how)?e.how:"none",late:e.at==="phone"?["down","let"].includes(e.late)?e.late:!1:!!e.late,...["down","let"].includes(e.first)?{first:e.first}:{}}),"captions"in n&&(t.captions=Math.round(Xp(n.captions,0,2,2))),"bright"in n&&(t.bright=Xp(n.bright,.75,1.5,1)),"sound"in n&&(t.sound=Xp(n.sound,0,1,1)),"sway"in n&&(t.sway=n.sway?1:0),"assist"in n&&(t.assist=n.assist?1:0),Array.isArray(n.rhythm)&&n.rhythm.length===2&&n.rhythm.every(Number.isFinite)&&(t.rhythm=n.rhythm),t}var W2=()=>{try{return G2(JSON.parse(localStorage.getItem(Wc)))}catch{return{}}},q2=()=>{try{return localStorage.setItem(Wc+"-try","1"),localStorage.removeItem(Wc+"-try"),!0}catch{return!1}},Lu=()=>({nights:0,found:[],resume:null,met:!1,clues:[],ways:[],seen:{},read:[]}),ka=new URLSearchParams(location.search),Du=ka.has("range")||ka.has("bunk")||ka.has("roll")||ka.has("road")||ka.has("ride")||ka.has("sunday"),Rr=Du,Zp=W2();Rr&&Object.assign(Zp,Lu(),{rhythm:null,read:Zp.read||[]});var G4=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},X=Object.assign({captions:2,bright:1,sound:1,sway:G4()?0:1,assist:0},Lu(),Zp,Zp.edition===Yp?null:Lu(),{edition:Yp});ka.has("bunk")?X.resume={at:"phone",tin:!0}:ka.has("road")?X.resume={at:"range",tin:!0}:ka.has("ride")?X.resume={at:"ride"}:ka.has("sunday")?X.resume={at:"sunday"}:ka.has("roll")&&(X.atRoll=!0);var H2=JSON.stringify(X);function h1(n){if(n)Rr=!0,Object.assign(X,Lu(),{read:X.read||[],atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:n==="ride"?{at:"ride"}:null});else{Rr=Du;let e=Du?JSON.parse(H2):W2();for(let t of Object.keys(X))delete X[t];Object.assign(X,JSON.parse(H2),e.edition===Yp?e:{})}}function Kp(){Rr&&!Du&&h1(null),X.resume=null,delete X.atRoll,ei()}var ei=()=>{try{Rr||localStorage.setItem(Wc,JSON.stringify(X))}catch{}};function X2(n){if(!Rr||Du)return X.found.length;try{let e=G2(JSON.parse(localStorage.getItem(Wc)));return e.edition!==Yp?X.found.length:(Eo.includes(n)&&!e.found.includes(n)&&e.found.push(n),e.nights++,localStorage.setItem(Wc,JSON.stringify(e)),e.found.length)}catch{return X.found.length}}var m={},Qa=n=>{m.noticed?.add(n),X.clues.includes(n)||(X.clues.push(n),ei())},Cr=n=>{X.ways.includes(n)||(X.ways.push(n),ei())},Jp=()=>X.nights>0;function $p(){for(let n in m)delete m[n];Object.assign(m,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,noticed:new Set,breaths:[],rub:0,seed:ka.has("seed")?+ka.get("seed")||0:Math.floor(Math.random()*900)+100,loud:0,listen:0,stage:0})}function Ml(n,e){let t=Math.imul(m.seed+1,2654435761)>>>0;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,e[(t>>>0)%e.length]}$p();var{sin:hs,cos:OL,PI:Ir,abs:u1,min:f1,max:Xc,exp:us,hypot:d1,atan2:Y2,asin:Z2,sqrt:BL}=Math,Ut=(n,e=0,t=1)=>Xc(e,f1(t,n)),lt=n=>(n=Ut(n),n*n*(3-2*n)),er=(n,e,t)=>n+(e-n)*t,ut={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[9,.7,.9],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},pillow:{p:[2.4,1.8,2.47],at:[2.2,1.63,1.9],look:[.35,.22,.25]},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},p1=n=>Y2(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),m1=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Z2(e[1]/d1(...e))},v={at:"cover",p:new H(...ut.cover.p),yaw:p1(ut.cover),pitch:m1(ut.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new H,lock:0,stepped:0,looked:-9,trip:0,quick:1},K2=(n,e)=>{let t=(n-e)%(2*Ir);return e+(t>Ir?t-2*Ir:t<-Ir?t+2*Ir:t)};function ft(n,e){if(v.at===n&&v.t>=1)return v.ox*=.999,Promise.resolve(!0);v.glance=null;let t=ut[n],i=v.p.clone(),a=new H(...t.p),r=d1(i.x-a.x,i.z-a.z),s=v.yaw+v.ox,o=K2(p1(t),s);if(v.from={a:i,b:a,yaw:s,pitch:v.pitch+v.oy,y1:o,p1:m1(t),mid:null,d:r,fov:v.fov,f1:t.fov||0},t.hut)t.mid&&(v.from.mid=new H(...t.mid));else if(i.z<-.3!=a.z<-.3)v.from.mid=new H(.15,1.52,-.2);else if(r>1.15&&i.z>-.3){let l=i.clone().lerp(a,.5);l.x=er(l.x,.1,Xc(i.z,a.z)>1.9?.9:.25),l.y=Xc(i.y,a.y,1.5),v.from.mid=l}return v.trip++,v.dur=e||Ut(.55+r*.62,.6,t.out?3.6:3),X.sway||(v.dur=Xc(v.dur,1.1)),v.t=0,v.at=n,v.ox=v.oy=v.vx=v.vy=0,v.stepped=0,v.onArrive?.(!1),new Promise(l=>v.onArrive=l)}function g1(n,e){if(v.lock)return;let t=1.62/Math.max(480,innerHeight);v.ox+=n*t*v.quick,v.oy+=e*t*.8,v.vx=Ut(n*t,-.039,.039),v.looked=v.phase,v.glance?.on&&(v.glance=null)}function Te(n,e,t,i=1,a=!1){let[r,s,o]=ut[v.at].look,l=r<5,c=K2(Y2(-(n-v.p.x),-(t-v.p.z)),v.yaw+v.ox)-v.yaw,u=Z2(Ut((e-v.p.y)/d1(n-v.p.x,e-v.p.y,t-v.p.z),-1,1))-v.pitch;l&&(c=Ut(c,-r*.8,r*.8),u=Ut(u,-o*.8,s*.8)),v.glance={yaw:c,pitch:u,k:X.sway?i:f1(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:a?0:i>=1.4?.4:1.6}}var y1=()=>jp()*(ne.aspect>1?.8:1),jp=()=>ne.aspect>1?60:Ut(66+(.46-ne.aspect)*60,60,74);function v1(n){let e=ut[v.at];if(v.phase+=n,v.t<1){let _=v.from;v.t=f1(1,v.t+n/v.dur);let E=lt(v.t);if(_.mid){let T=1-E;v.p.set(0,0,0).addScaledVector(_.a,T*T).addScaledVector(_.mid,2*T*E).addScaledVector(_.b,E*E)}else v.p.lerpVectors(_.a,_.b,E);let w=lt(v.t*(_.mid?1.05:1.25));if(v.yaw=er(_.yaw,_.y1,w),v.pitch=er(_.pitch,_.p1,lt(v.t*1.1-.1))-(_.d>1?.1*hs(Ir*v.t):0),v.fov=E===1?_.f1:_.fov||_.f1?er(_.fov||jp(),_.f1||jp(),E):0,_.d>.8){let T=Xc(1,Math.round(_.d/.68)),U=v.t*T;v.bob=hs(Ir*(U%1))*.026*hs(Ir*Ut(v.t*1.15)),Math.floor(U)>v.stepped&&(v.stepped=Math.floor(U),v.onStep?.())}if(v.t===1){let T=v.onArrive;v.onArrive=null,v.bob=0,T?.(!0)}}if(v.glance&&!v.glance.on&&(!v.grab&&v.phase-v.looked>=v.glance.quiet?v.glance.on=!0:(v.glance.patience-=n)<0&&(v.glance=null)),v.glance?.on&&(v.glance.t-=n)<0&&(v.glance=null),v.glance?.on&&(!v.grab||v.lock)){let _=v.glance,E=1-us(-n*2.6*_.k);v.ox+=(_.yaw-v.ox)*E,v.oy+=(_.pitch-v.oy)*E,u1(_.yaw-v.ox)<.03&&(v.glance=null)}v.vx*=us(-n*12);let[t,i,a]=e.look,r=1-us(-n*9),s=v.t<1?v.from.p1:v.pitch,o=t<5?-a:-a-s,l=t<5?i:i-s;if(t<5&&u1(v.ox)>t&&(v.ox=er(v.ox,Math.sign(v.ox)*t,r)),v.oy>l&&(v.oy=er(v.oy,l,r)),v.oy<o&&(v.oy=er(v.oy,o,r)),t<5){let _=us(-n*(v.grab?0:.9));v.ox*=_,v.oy*=_}let c=X.sway?1:0,u=v.at==="upper"?0:v.breath*c,f=v.phase,h=hs(f*1.45)*u,p=(hs(f*.61+1)*.6+hs(f*.37)*.4)*c;v.shake*=us(-n*4.2),v.jolt*=us(-n*7),v.roll+=(v.rollTo-v.roll)*(1-us(-n*3));let d=v.shake*c,x=v.yaw+v.ox+.0065*p+d*.02*hs(f*47),g=v.pitch+v.oy+.0042*h+d*.024*hs(f*53)-v.jolt*.03*c;ne.position.copy(v.p).add(v.extra),ne.position.y+=.0042*h-v.bob*c+d*.006*hs(f*61),ne.position.x+=.004*p+hs(Ir*v.stepped)*v.bob*c,ne.rotation.set(g,x,v.roll*c+.004*p-v.vx*.22*c,"YXZ");let y=(v.fov||jp())*(ne.aspect>1?.8:1),S=v.at==="draw"&&!v.drawn?lt((v.t-.23)/.69):0;v.drawZoom=er(v.drawZoom||0,S,1-us(-n*8)),y=er(y,Ut(360/Ir*Math.atan(innerHeight*335e-6),15,46),v.drawZoom),v.scanZoom=(v.scanZoom||0)+((v.at==="field"||v.at==="choice"?1:0)-(v.scanZoom||0))*(1-us(-n*5));let C=360/Ir*Math.atan(.405/ne.aspect);y+=Xc(0,C-y)*v.scanZoom,u1(ne.fov-y)>.01&&(ne.fov=y,ne.updateProjectionMatrix());let M=ne.aspect>1&&document.documentElement.classList.contains("sayBeside")?.15:0;v.over=(v.over||0)+(M-(v.over||0))*(1-us(-n*6)),v.over>.002?(ne.setViewOffset(innerWidth,innerHeight,innerWidth*v.over,0,innerWidth,innerHeight),v.moved=!0):v.moved&&(ne.clearViewOffset(),v.moved=!1),ne.updateMatrixWorld(),Me.eye.value.copy(ne.position)}function qt(n){let e=ut[n];v.trip++,v.looked=-9,v.at=n,v.t=1,v.p.set(...e.p),v.yaw=p1(e),v.pitch=m1(e),v.ox=v.oy=v.vx=v.vy=v.bob=0,v.drawn=!1,v.drawZoom=v.scanZoom=0,v.grab=!1,v.fov=e.fov||0,v.roll=v.rollTo=0,v.glance=null,v.onArrive=null,v.extra.set(0,0,0)}var nt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new H(0,.4,1),q:new Ht,tips:{},tap:0},Gi,La,Ro;async function J2(){let n=new Uint8Array(await(await ja("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Hp(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Ro=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Ro.n,a,r=4+t;a=new Uint16Array(e,r+Math.ceil(Ro.poses.length*i*6/4)*4+i*4,Ro.tri*3),Gi={},La={},Ro.poses.forEach((l,c)=>{let u=new Int16Array(e,r+c*i*6,i*3),f=new Float32Array(i*3),h=new Float32Array(i*3);for(let p=0;p<i*3;p++)f[p]=u[p]/32767*Ro.scale;for(let p=0;p<a.length;p+=3){let d=a[p]*3,x=a[p+1]*3,g=a[p+2]*3,y=f[x]-f[d],S=f[x+1]-f[d+1],C=f[x+2]-f[d+2],M=f[g]-f[d],_=f[g+1]-f[d+1],E=f[g+2]-f[d+2],w=S*E-C*_,T=C*M-y*E,U=y*_-S*M;for(let D of[d,x,g])h[D]+=w,h[D+1]+=T,h[D+2]+=U}for(let p=0;p<i*3;p+=3){let d=Math.hypot(h[p],h[p+1],h[p+2])||1;h[p]/=d,h[p+1]/=d,h[p+2]/=d}Gi[l]=f,La[l]=h});let s=new Uint8Array(e,r+Math.ceil(Ro.poses.length*i*6/4)*4,i*4);[s,a]=W4(s,a),i=s.length/4;let o=Qn(Gi.relax.slice(),La.relax.slice(),new Float32Array(i*2),s,a);nt.mesh=new We(o,vn({vcol:!0,live:1,probe:[.12,.08,.3]})),nt.mesh.material.defines.HAND=1,nt.mesh.frustumCulled=!1,nt.mesh.visible=!1,nt.tips=Ro.tips,qe.add(nt.mesh)}function W4(n,e){let t=n.length/4,i=Gi.relax,a=new Map,r=new Int32Array(t),s=new Map,o=[];for(let y=0;y<t;y++){let S=[0,1,2].map(C=>Math.round(i[y*3+C]*2e4)).join();a.has(S)||a.set(S,y),r[y]=a.get(S)}for(let y=0;y<e.length;y+=3)for(let S=0;S<3;S++){let C=e[y+S],M=e[y+(S+1)%3],_=r[C]<r[M]?r[C]+"_"+r[M]:r[M]+"_"+r[C];s.has(_)?s.set(_,null):s.set(_,[C,M])}let l=[...s.values()].filter(Boolean),c=Math.max(...l.map(([y])=>i[y*3+2]));l=l.filter(([y,S])=>i[y*3+2]>c-.065&&i[S*3+2]>c-.065);let u=[...new Set(l.flat())],f=new Map(u.map((y,S)=>[y,S])),h=nt.ring=u.length,p=[[.1,1.12],[.62,1.7]],d=t+h*p.length,x=[...e];l.forEach(([y,S])=>{let C=[y,S],M=_=>_;p.forEach((_,E)=>{let w=D=>t+E*h+f.get(D),T=E?t+(E-1)*h+f.get(y):y,U=E?t+(E-1)*h+f.get(S):S;x.push(U,T,w(y),U,w(y),w(S))})});for(let y in Gi){let S=new Float32Array(d*3),C=new Float32Array(d*3),M=[0,0,0];S.set(Gi[y]),C.set(La[y]);for(let _ of u)for(let E=0;E<3;E++)M[E]+=Gi[y][_*3+E]/h;p.forEach(([_,E],w)=>u.forEach((T,U)=>{let D=(t+w*h+U)*3;for(let B=0;B<3;B++)S[D+B]=M[B]+(Gi[y][T*3+B]-M[B])*(B<2?E:0)+(B===2?_:0),C[D+B]=La[y][T*3+B]})),Gi[y]=S,La[y]=C}let g=new Uint8Array(d*4);return g.set(n),p.forEach((y,S)=>u.forEach((C,M)=>g.set(n.subarray(C*4,C*4+4),(t+S*h+M)*4))),[g,new Uint16Array(x)]}var ds=new H,Fn=new H,fn=new H,Yc=new Ct,tr=new H,Tl=new H,Qp=new Ht,Nu=new H;function Tn(n,e,t="i"){nt.mesh&&(nt.pose!==e&&(q4(),nt.pose=e,nt.blend=0),nt.target=n,nt.tip=t,!nt.on&&nt.k<.02&&(nt.k=0,nt.fresh=!0),nt.on=!0)}nt.gripPose=()=>({p:Gi.grip,n:La.grip});nt.poses=()=>({P:Gi,N:La});var bn=()=>{nt.on=!1},e0,w1;function q4(){let n=nt.mesh.geometry;e0=n.attributes.position.array.slice(),w1=n.attributes.normal.array.slice()}function $2(n){let e=nt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&e0){e.blend=Math.min(1,e.blend+n*6.5);let s=e.mesh.geometry,o=s.attributes.position.array,l=s.attributes.normal.array,c=Gi[e.pose],u=La[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=e0[h]+(c[h]-e0[h])*f,l[h]=w1[h]+(u[h]-w1[h])*f;s.attributes.position.needsUpdate=s.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();tr.copy(t.at),Nu.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ne.matrixWorld),t.arm?fn.copy(t.arm):fn.copy(Nu).sub(tr),fn.normalize(),Fn.copy(t.up||ne.up),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ds.crossVectors(Fn,fn),Yc.makeBasis(ds,Fn,fn),Qp.setFromRotationMatrix(Yc);let i=e.tips[e.pose][e.tip];Tl.set(i[0],i[1],i[2]).applyQuaternion(Qp),tr.sub(Tl);let a=1-e.k;tr.addScaledVector(fn,a*.34+e.tap*.035),tr.y-=a*.16,e.fresh&&(e.pos.copy(tr),e.q.copy(Qp),e.fresh=!1);let r=1-Math.exp(-n*26);e.pos.lerp(tr,r),e.q.slerp(Qp,r),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var fs;function kr(n){if(!n){fs&&(fs.visible=!1);return}if(!fs){let e=nt.mesh.geometry.clone();e.attributes.position.array.set(Gi.point),e.attributes.normal.array.set(La.point),fs=new We(e,nt.mesh.material),fs.frustumCulled=!1,qe.add(fs)}fs.visible=!0,fn.set(-1,.27,.43).normalize(),Fn.set(0,1,.22),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ds.crossVectors(Fn,fn),fs.quaternion.setFromRotationMatrix(Yc.makeBasis(ds,Fn,fn)),fs.position.copy(n).sub(Tl.fromArray(nt.tips.point.i).applyQuaternion(fs.quaternion))}var aa;function _1(n,e="pinch",t="i",i=0){if(!n||!nt.mesh){aa&&(aa.visible=!1);return}if(!aa){let r=nt.mesh.geometry.clone(),s=r.index.array;for(let o=0;o<s.length;o+=3){let l=s[o];s[o]=s[o+1],s[o+1]=l}aa=new We(r,nt.mesh.material),aa.frustumCulled=!1,qe.add(aa)}if(aa.layers.mask=nt.mesh.layers.mask,aa.pose!==e){aa.pose=e;let r=aa.geometry.attributes.position,s=aa.geometry.attributes.normal;r.array.set(Gi[e]),s.array.set(La[e]);for(let o=0;o<r.array.length;o+=3)r.array[o]*=-1,s.array[o]*=-1;r.needsUpdate=s.needsUpdate=!0}aa.visible=!0,Nu.set(-.3,-.46,-.02).applyMatrix4(ne.matrixWorld),fn.copy(Nu).sub(n).normalize(),Fn.set(-Math.sin(i),Math.cos(i),.25).transformDirection(ne.matrixWorld),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ds.crossVectors(Fn,fn),aa.quaternion.setFromRotationMatrix(Yc.makeBasis(ds,Fn,fn));let a=nt.tips[e][t];aa.position.copy(n).sub(Tl.set(-a[0],a[1],a[2]).applyQuaternion(aa.quaternion))}var x1=[],Pr=null;function Zc(n,e=0,t=0,i=null){if(!n){Pr&&(Pr.visible=!1);return}if(!Pr){let l=nt.mesh.geometry.clone(),c=vn({vcol:!0,live:1,gain:.62,probe:[1,.55,.9]});l.attributes.position.array.set(Gi.grip),l.attributes.normal.array.set(La.grip),c.defines.HUT=c.defines.HFIG=1,jn(c,.66,.8,.84,.5),Pr=new We(l,c),Pr.frustumCulled=!1,Pr.layers.set(1),qe.add(Pr)}let a=i||nt.mesh,r=.0014*Math.sin(t*37);Pr.visible=i?!0:a.visible,tr.set(-.002,.006,.03-.075*e+r).applyMatrix4(a.matrixWorld);let s=Nu.set(0,0,1).transformDirection(a.matrixWorld),o=Tl.set(0,1,0).transformDirection(a.matrixWorld).clone();fn.copy(n).sub(tr),fn.addScaledVector(s,-.8*fn.dot(s)).normalize(),Fn.copy(o).addScaledVector(fn,-o.dot(fn)).normalize(),ds.crossVectors(Fn,fn),Pr.quaternion.setFromRotationMatrix(Yc.makeBasis(ds,Fn,fn)),Pr.position.copy(tr).sub(Tl.set(-.004,-.04,-.062).applyQuaternion(Pr.quaternion))}function Xn(n,e=0,t=0){for(let o of x1)o&&(o.visible=!1);if(!n)return;let i=ne.layers.isEnabled(1)?1:0,a=x1[i];if(!a){let o=nt.mesh.geometry.clone(),l=vn({vcol:!0,live:1,gain:i?.42:1.7,probe:[.55,.4,.55]});o.attributes.position.array.set(Gi.grip),o.attributes.normal.array.set(La.grip),i&&(l.defines.HUT=l.defines.HFIG=1,l.uniforms.probe.value.set(1,.55,.9)),jn(l,...i?[.62,.74,.8,.6]:[.8,.74,.72,.35]),a=x1[i]=new We(o,l),a.frustumCulled=!1,a.layers.set(i),qe.add(a)}a.visible=!0;let r=1-n,s=.0016*Math.sin(t*31)+.0012*Math.sin(t*47);fn.set(-1,-.3-.25*e,.05+.5*r).normalize().transformDirection(ne.matrixWorld),Fn.set(.1,.42,-1).normalize().transformDirection(ne.matrixWorld),Fn.addScaledVector(fn,-Fn.dot(fn)).normalize(),ds.crossVectors(Fn,fn),a.quaternion.setFromRotationMatrix(Yc.makeBasis(ds,Fn,fn)),tr.set(.03-.24*r-.075*e+s,-.047-.1*r-.03*e+s,-.135-.02*e).applyMatrix4(ne.matrixWorld),a.position.copy(tr).sub(Tl.fromArray(nt.tips.grip.m).applyQuaternion(a.quaternion))}var X4={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},Q2=[],ew=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{Q2[e]=await createImageBitmap(await ja(`assets/${n}.jpg`))})),tw=()=>Promise.all(Object.entries(X4).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),j2=11,Pt=()=>(j2=Math.imul(j2,1664525)+1013904223>>>0)/4294967296,S1="#1b2450",Y4="#3a3836",t0="#8c2420";function Dr(n,e,t="#cfc6ab",i=1){let a=document.createElement("canvas");a.width=n,a.height=e;let r=a.getContext("2d");r.fillStyle=t,r.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Pt()*n,c=Pt()*e,u=(.05+Pt()*.3)*n,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgba(${Pt()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),r.fillStyle=f,r.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)r.fillStyle=`rgba(80,55,30,${Pt()*.22})`,r.beginPath(),r.arc(Pt()*n,Pt()*e,Pt()*n*.0022,0,7),r.fill();let s=r.createLinearGradient(0,0,0,e);return s.addColorStop(0,"rgba(60,40,20,.28)"),s.addColorStop(.05,"rgba(60,40,20,0)"),s.addColorStop(.95,"rgba(60,40,20,0)"),s.addColorStop(1,"rgba(60,40,20,.2)"),r.fillStyle=s,r.fillRect(0,0,n,e),[a,r]}function bt(n,e,t,i,a,r="lee",s=S1,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(r==="form"?0:(Pt()-.5)*.012)),n.fillStyle=s,n.font=`${a}px b${r},"Courier New",monospace`,r==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Pt()*.18,n.fillText(c,l,(Pt()-.5)*a*.07),l+=n.measureText(c+" ").width}n.restore()}var nr=(n,e,t,i,a,r=2,s="rgba(40,50,60,.55)")=>{n.strokeStyle=s,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,a),n.stroke()};function nw(n,e,t,i,a=S1,r=4){n.strokeStyle=a,n.lineWidth=3,n.beginPath();for(let s=0;s<=i;s+=9)n[s?"lineTo":"moveTo"](e+s,t+Math.sin(s*.7)*9*(Pt()+.3)+(s/9%r-r/2)*2);n.stroke()}function Kc(n,e,t,i=1,a=S1,r=1,s=0){n.save(),n.translate(e,t),n.rotate(s),n.scale(r,r),n.strokeStyle=a,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function iw(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let a=n.createRadialGradient(0,0,8,0,0,50);a.addColorStop(0,"rgba(74,58,40,.50)"),a.addColorStop(.72,"rgba(74,58,40,.38)"),a.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=a,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let r=1;r<6;r++)n.beginPath(),n.ellipse(0,7,r*6.2,r*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var pa=768,zu=1040,M1=[pa,zu],Z4=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LIM T. K.","ONG J. W.","RAVI S/O CHANDRAN","TAN W. M.","WEE C. H."],qs=n=>330+n*62;function aw(n,e,t=!0){let[i,a]=Dr(pa,zu);if(t)for(let r of[pa*.3,pa*.7])a.fillStyle="#191410",a.beginPath(),a.arc(r,34,15,0,7),a.fill();return bt(a,n,56,122,40,"form","#22262c"),bt(a,e,56,164,25,"form","#3b3f45"),nr(a,50,182,pa-50,182,4),[i,a]}function rw(n=[],e=!1){let[t,i]=aw("ROLL CALL","BUNK 44    A COY    PULAU TEKONG");return bt(i,"DATE",56,232,24,"form","#3b3f45"),bt(i,e?"31 Aug 96":"30 Aug 96",134,232,36),bt(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||bt(i,"Sun 1 Sep: home!",316,280,32,"lee",Y4),bt(i,e?"0600 h":"2230 h",582,232,36),bt(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),bt(i,"PRESENT",596,282,23,"form","#3b3f45"),Z4.forEach((a,r)=>{nr(i,50,qs(r)+18,pa-50,qs(r)+18,1.5,"rgba(40,50,60,.35)"),bt(i,r+1+"",66,qs(r),29,"form","#22262c"),bt(i,"REC "+a,126,qs(r),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,qs(r)-32,40,40)}),nr(i,50,840,pa-50,840,4),bt(i,"TOTAL",56,898,28,"form","#22262c"),bt(i,"PRESENT",300,898,28,"form","#22262c"),bt(i,"ABSENT",540,898,28,"form","#22262c"),bt(i,"8",176,902,50),bt(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),nr(i,250,984,pa-60,984,1.5),bt(i,"Tan W. M.",270,974,42),n.forEach((a,r)=>a&&Kc(i,650,qs(r)-12)),t}function El(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=aw(n,e);for(let a=0;a<12;a++)nr(i,50,250+a*62,pa-50,250+a*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function sw(){let[n,e]=Dr(pa,zu,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Pt()*pa,Pt()*zu,1+Pt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),bt(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),bt(e,"A COY",160,700,27,"form","#3b3f45"),bt(e,"P. TEKONG",430,700,27,"form","#3b3f45"),bt(e,"From  Jul 96",160,768,40),bt(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",pa/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",pa/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Pt()*.7})`,e.beginPath(),e.ellipse(Pt()*pa,Pt()*zu*.5,Pt()*9,Pt()*3,Pt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var Lr=(n,e,t,i,a=1)=>{let[r,s]=Dr(n,e,t,a);return i(s,n,e),r},Wi={p_orders:n=>Lr(512,708,"#d2ccb8",(e,t)=>{bt(e,"STANDING ORDERS",60,70,43,"form","#20242a"),bt(e,"BUNK 44",176,112,34,"form","#20242a"),nr(e,34,134,t-34,134,4);let i=190;for(let a of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])bt(e,a,36,i,31,"form","#262a30"),i+=60;nr(e,86,i-46,400,i-46,4,t0)}),p_card:()=>Lr(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=t0,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",nr(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>bt(n,t,40,250+i*66,42,"form","#22262c")),bt(n,"Tonight: Tan + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:(n=["30","FRIDAY","\u4E03\u6708\u5341\u4E03","AUGUST 1996"])=>Lr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n[3],t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n[0],t/2,350),e.font="44px bform",e.fillText(n[1],t/2,430),e.fillStyle=t0,e.font="38px serif",e.fillText(n[2],t/2,510),e.textAlign="left"}),p_nameRavi:()=>i0("REC RAVI"),p_nameLee:()=>i0("REC TAN W M"),p_bunk1:()=>i0("TAN"),p_bunk2:()=>i0("RAVI"),p_torch:()=>Lr(384,82,"#b9ae8c",n=>bt(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>Lr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>n0(44),p_out42:()=>n0(42),p_out43:()=>n0(43),p_out44:()=>n0(44),p_str42:()=>b1(42,"7","1"),p_str43:()=>b1(43,"8","-"),p_str44:()=>b1(44,"8","-"),p_note:()=>Lr(512,512,"#cfc7ac",(n,e)=>{bt(n,"BOOK-OUT PASS",40,66,46,"form","#22262c"),bt(n,"A COY  BUNK 44",40,104,25,"form","#3b3f45"),nr(n,30,122,e-30,122,4);for(let[t,i,a]of[["NAME","Ravi S/O C.",176],["FROM","Sat 31 Aug",246],["TO","Sun 1 Sep",316],["STATUS","Fit",386]])bt(n,t,40,a,29,"form","#3b3f45"),bt(n,i,158,a,44,"ravi","#1c2a5c"),nr(n,150,a+12,e-40,a+12,1.5);bt(n,"VALID ONLY IF FIT",40,456,30,"form",t0);for(let[t,i,a,r]of[[0,214,e,208],[262,0,256,512]])nr(n,t,i,a,r,5,"rgba(70,55,35,.30)"),nr(n,t,i+3,a,r+3,2,"rgba(255,250,230,.35)")},.8),p_birthday:n=>Lr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),bt(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),bt(e,"Amma",128,396,64,"ravi","#5b1f2c"),bt(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?bt(e,"Tan",236,488,46,"lee","#1b2450"):bt(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>Lr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},n0=n=>Lr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),b1=(n,e,t)=>Lr(360,460,"#171c19",(i,a)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,a/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([r,s],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(r,34,l),i.fillRect(34,l+26,a-68,2),bt(i,s,262,l+8,78,"lee","#e9e6da")}),t==="1"&&bt(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let r=0;r<26;r++)i.save(),i.translate(Pt()*a,100+Pt()*340),i.rotate(-.4+Pt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),i0=n=>Lr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function ow(){let[n,e]=Dr(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,189,0,7),e.fill(),n}var Al=n=>(62+n*29.5)*Math.PI/180;function lw(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let a=Al(i);e.beginPath(),e.arc(Math.cos(a)*172,-Math.sin(a)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let a=Al(i),r=Math.cos(a)*172,s=-Math.sin(a)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(r,s,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(r,s,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var ps=n=>D2(n);function T1(n){let[e,t]=Dr(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[r,s]of[[70,380],[520,420]])t.strokeRect(58,r,314,s),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,r+6,302,s-12),t.strokeStyle="rgba(10,14,10,.55)";for(let r=0;r<240;r++)t.fillStyle=Pt()<.5?`rgba(12,16,12,${Pt()*.35})`:`rgba(170,150,110,${Pt()*.22})`,t.fillRect(Pt()*430,Pt()*1015,1+Pt()*3,2+Pt()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let a=t.createRadialGradient(367,512,1,372,519,17);if(a.addColorStop(0,"#8d8366"),a.addColorStop(.5,"#544c38"),a.addColorStop(1,"#17140e"),t.fillStyle=a,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,u=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[h,p,d]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=p,t.lineWidth=h,t.beginPath(),t.ellipse(c+d,u+d,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let r=t.createLinearGradient(338,0,388,0);r.addColorStop(0,"#5c4d28"),r.addColorStop(.3,"#7a6737"),r.addColorStop(1,"#2f2714"),t.fillStyle=r,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let s=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of s.entries()){for(let[u,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=u,t.lineJoin="bevel",t.beginPath(),c.forEach(([h,p],d)=>t[d?"lineTo":"moveTo"](o+h+(u>5?2:0),610+p+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function A1(){let[n,e]=Dr(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function cw(){let[n,e]=Dr(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),bt(e,"RAVI",26,66,66,"ravi","#15151a"),bt(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(Pt()*1024,Pt()<.5?Pt()*24:336+Pt()*24,3+Pt()*12,2+Pt()*5);return n}function E1(n){let[e,t]=Dr(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function hw(){let[n,e]=Dr(256,256,"#cfc7b0",.8);for(let a=0;a<70;a++)e.fillStyle=`rgba(150,100,40,${.3+Pt()*.5})`,e.beginPath(),e.arc(Pt()*256,Pt()*256,1+Pt()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let a=0;a<=40;a++){let r=a/40*6.283,s=44+3*Math.sin(r*10);e[a?"lineTo":"moveTo"](t+Math.cos(r)*s,i+Math.sin(r)*s)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let a of[-10,8])e.beginPath(),e.moveTo(t+a-12,i-24),e.lineTo(t+a+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+a+10),e.lineTo(t+24,i+a-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function uw(){let[n,e]=Dr(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function fw(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function dw(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Pt()*.3})`,e.fillRect(0,t,64,1);return n}function pw(n){let[e,t]=Dr(360,522,"#e4dfd0",.4),i=Q2[n?1:0];i&&t.drawImage(i,18,18,324,400);let a=t.createLinearGradient(0,18,324,418);return a.addColorStop(.35,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,.07)"),a.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),bt(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var k1={};kv(k1,{V:()=>G,W:()=>b,across:()=>Wu,book:()=>st,build:()=>C1,closeBook:()=>Q4,day:()=>jc,dialAt:()=>Xu,dialPoint:()=>P1,fig:()=>re,flip:()=>Ll,hitBox:()=>si,holdPencil:()=>Dl,nearest:()=>qu,onPlane:()=>Nl,pagePoint:()=>vs,pages:()=>Co,pic:()=>Yn,rayAt:()=>Da,screen:()=>Zs,skew:()=>aE,track:()=>Qc,update:()=>I1});var{sin:Sn,cos:sa,PI:Xi,abs:Gu,min:Xs,max:ir,exp:zn,atan2:K4,hypot:h0}=Math,G=(n,e,t)=>new H(n,e,t),b={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},Yn={},Fu={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},st={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Pi(n,e,t,i=1,a=!1){let r=Ws[n],s=new We(Wt(r.w,r.h),vn({tex:ps(e),pic:!0,live:i,probe:t,out:a}));return F2(s,r),n==="p_dial"&&s.translateZ(.0032),qe.add(s),Yn[n]=s,s}var J4={fri:["30","FRIDAY","\u4E03\u6708\u5341\u4E03","AUGUST 1996"],sat:["31","SATURDAY","\u4E03\u6708\u5341\u516B","AUGUST 1996"],mon:["2","MONDAY","\u4E03\u6708\u4E8C\u5341","SEPTEMBER 1996"]},mw="fri";function jc(n){let e=Yn.p_calendar?.material.uniforms.tCol.value;!e||n===mw||(mw=n,e.image=Wi.p_calendar(J4[n]),e.needsUpdate=!0)}var u0=class{constructor(e,t,i){let a=i?2:22;this.n=a,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=ps(e),this.mesh=new We(Wt(st.w*(i?1.04:1),st.h*(i?1.03:1),1,a),vn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(st.x,st.y+.013-t*.0012,st.z-st.h/2),this.mesh.frustumCulled=!1,qe.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=st.h*(this.stiff?1.03:1),i=0,a=0,r=this.n,s=t/r,o=st.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=r;c++){let u=c/r,f=this.stiff?this.f*Xi*.985:Xi*.985*lt(Ut(this.f*1.7-.7*(1-u)))+l*u*u*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),a),e.normal.setXYZ(c*2+h,0,sa(f),-Sn(f));i+=Sn(f)*s,a+=sa(f)*s}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&st.top===this.i?1:0;t!==(this.l||0)&&(this.l=Gu(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-zn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-zn(-e*30)):Gu(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-zn(-e*7.5)),this.bend())}},vs=(n,e,t=.002)=>G(st.x+(n-.5)*st.w,st.y+.013+t,st.z-st.h/2+e*st.h),Hu,Ys,ww,_w,Il,gs,Ou,c0,Pl;function $4(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,a=(r,s,o,l,c=0)=>{e.beginPath(),e.ellipse(r,s,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let r of[0,1]){let s=64+r*128,o=r?-1:1;a(s+3*o,76,31,50,.06*o),e.fillRect(s-21,104,42,44),a(s,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let r of[0,1])for(let s=38;s<222;s+=15)(s<126||s>164)&&e.fillRect(r*128+26,s,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",a(322,96,25,40,.1),a(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([r,s,o])=>a(r,s,o,o*1.2));for(let r=0;r<60;r++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let r=0;r<500;r++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,a(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Qc(n){let e=[],t=[],i=[],a=[];n.forEach(([r,s,o,l,c=.3],u)=>{let f=r===3?.2:.125,h=sa(l),p=Sn(l);for(let[d,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let g=d*f,y=x*c;e.push(s-g*h+y*p,.003+u*2e-5,o+g*p+y*h),t.push(0,1,0),i.push((r+.5+d*.98)/4,.5+x)}a.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),Pl.geometry.dispose(),Pl.geometry=Qn(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(a)),Pl.visible=n.length>0}function j4(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(a,r,s,o)=>{let l=e.createRadialGradient(a,r,0,a,r,s);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new We(Wt(.78,1.05),new vl({map:new vo(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Xi/2,i.visible=!1,qe.add(i),i}function C1(){let n=new We(Wt(34,14),Pu(1));n.position.set(0,3,13),n.rotation.y=Xi,qe.add(n);let e=new We(Wt(150,40),Pu(-1));e.position.set(0,3,-7),qe.add(e),Pi("p_orders",Wi.p_orders(),[.35,.08,.4]),Pi("p_card",Wi.p_card(),[.25,.05,.4]),Pi("p_calendar",Wi.p_calendar(),[.3,.1,.4]),Pi("p_44",Wi.p_44(),[.05,.15,.4]),Pi("p_nameRavi",Wi.p_nameRavi(),[.12,.2,.4]),Pi("p_nameLee",Wi.p_nameLee(),[.12,.2,.4]),Pi("p_bunk1",Wi.p_bunk1(),[.05,.25,.4]),Pi("p_bunk2",Wi.p_bunk2(),[.05,.25,.4]),Pi("p_torch",Wi.p_torch(),[.2,.05,.4]),Pi("p_cig",Wi.p_cig(),[.02,.1,.2]),Pi("p_clock",ow(),[.6,.2,.5]),Pi("p_note",Wi.p_note(),[.1,.1,.2]),Pi("p_birthday",Wi.p_birthday(),[.02,.08,.15]),Pi("p_photo",pw(),[.1,.1,.2]),Ws.p_bag&&(Pi("p_bag",Wi.p_bag(),[.05,.15,.5]),ae.kitbag.attach(Yn.p_bag),Yn.p_bag.rotateZ(Xi),b.bagY=ae.kitbag.position.y);let t=(h,p,d)=>{let x=Wt(h,p);x.translate(0,p*.42,0);let g=new We(x,_n("void main(){o=vec4(grade(vec3(.004)),1.);}"));return g.position.set(.2,2.79,.0445+d),qe.add(g),g};ww=t(.01,.058,0),_w=t(.007,.086,6e-4);let i=(h,p,d,x)=>{ae[p].attach(h),h.position.set(d,x,-.0112),h.rotation.set(0,Xi,0)};i(Yn.p_note,"lockRavi",-.155,.47),i(Yn.p_photo,"lockRavi",-.125,.28),ae.lockRavi.attach(Yn.p_nameRavi),ae.lockLee.attach(Yn.p_nameLee),Yn.p_nameRavi.position.set(-.138,.63,.0092),Yn.p_nameLee.position.set(-.138,.63,.0092),ae.door.attach(ae.bolt),ae.door.attach(ae.handle),ae.door.attach(Yn.p_44),ae.torch.attach(Yn.p_torch),b.boltX=ae.bolt.position.x;let a=Pi("p_dial",uw(),[.2,.04,.4]);Hu=new We(Wt(.114,.114),vn({tex:ps(lw()),pic:!0,live:1,probe:[.2,.04,.4]})),Hu.position.z=.0022,a.add(Hu),Ou=new We(Wt(.03,.006),vn({tex:ps(fw()),pic:!0,live:1})),Ou.position.set(sa(-.24)*.048,Sn(-.24)*.048,.0034),Ou.rotation.z=-.24,a.add(Ou),Hu.visible=Ou.visible=!1,Ys=new We(nE(),_n("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Ys.frustumCulled=!1,qe.add(Ys);let r=new We(eE(st.w*1.04,.012,st.h*1.03),vn({tex:ps(dw()),pic:!0,live:1,probe:[.1,.02,.5]}));r.position.set(st.x,st.y+2e-4,st.z),qe.add(r),st.board=r,Il=new Vt;let s=new We(tE(),vn({vcol:!0,live:1}));Il.add(s),Il.visible=!1,qe.add(Il);let o=nt.mesh.geometry.clone(),l=nt.gripPose(),c=o.attributes.position.array,u=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],u[h]=-l.n[h],u[h+1]=l.n[h+1],u[h+2]=l.n[h+2];let f=o.index.array;for(let h=0;h<f.length;h+=3){let p=f[h];f[h]=f[h+1],f[h+1]=p}gs=new We(o,vn({vcol:!0,live:1,probe:[.11,.07,.24]})),gs.material.defines.HAND=1,gs.frustumCulled=!1,gs.visible=!1,qe.add(gs),b.leftHand=gs;for(let h of[42,43,44])for(let p of["p_out","p_str"]){let d=Pi(p+h,Wi[p+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+h==="p_out44"&&ae.door.attach(d)}Pl=new We(Wt(.01,.01),new vl({map:new vo($4()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Pl.frustumCulled=!1,Pl.visible=!1,qe.add(Pl),ae.strayboot.visible=!1,b.home={recv:{p:ae.receiver.position.clone(),q:ae.receiver.quaternion.clone()},torch:{p:ae.torch.position.clone(),q:ae.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])ae[h].visible=!1;Yn.p_birthday.visible=!1,c0=j4()}function Co(n){for(let e of st.sheets)qe.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();st.top=0,st.sheets=[new u0(sw(),0,!0),...n.map((e,t)=>new u0(e,t+1))],st.top=0}function Ll(n){let e=st,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function Q4(){for(let n of st.sheets)n.to=0;st.top=0}function eE(n,e,t){let i=Wt(1,1),a=[],r=[],s=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,u,f,h],p)=>{for(let[d,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])a.push(c[0]+u[0]*d+f[0]*x,c[1]+u[1]*d+f[1]*x,c[2]+u[2]*d+f[2]*x),r.push(...h),s.push(d+.5,x+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Qn(new Float32Array(a),new Float32Array(r),new Float32Array(s),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(o))}function tE(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],a=[],r=8;return n.forEach(([s,o,l],c)=>{for(let u=0;u<r;u++){let f=u/r*2*Xi;if(e.push(s*sa(f),o,s*Sn(f)),t.push(sa(f),0,Sn(f)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*r+u,p=(c-1)*r+(u+1)%r;a.push(h,h+r,p,p,h+r,p+r)}}}),Qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(a))}var Cl=300,ra=5;function nE(){let n=[];for(let e=0;e<Cl-1;e++)for(let t=0;t<ra;t++){let i=e*ra+t,a=e*ra+(t+1)%ra;n.push(i,i+ra,a,a,i+ra,a+ra)}return Qn(new Float32Array(Cl*ra*3),new Float32Array(Cl*ra*3),new Float32Array(Cl*ra*2),new Uint8Array(Cl*ra*4),new Uint16Array(n))}var a0=G(),r0=G(),Bu=G(),s0=G(),gw=G(),Vu=G(),o0=G(),l0=G(),R1=G(),Rl=G();function iE(){a0.set(1.625+.235*lt(b.recv),.778,.19+.05*b.recv),r0.set(-.098,-.03,0).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position);let n=a0.distanceTo(r0);Bu.addVectors(a0,r0).multiplyScalar(.5),Bu.y-=ir(.02,.42-n*.5),Bu.z-=.02,Bu.x-=.16-.26*b.recv;let e=Ys.geometry.attributes.position,t=Ys.geometry.attributes.normal,i=(s,o)=>o.set(0,0,0).addScaledVector(a0,(1-s)*(1-s)).addScaledVector(Bu,2*s*(1-s)).addScaledVector(r0,s*s),a=.0068,r=40;for(let s=0;s<Cl;s++){let o=s/(Cl-1);i(o,s0),i(Xs(1,o+.01),gw),o0.subVectors(gw,i(ir(0,o-.01),Vu)).normalize(),l0.set(0,0,1).cross(o0).normalize(),R1.crossVectors(o0,l0);let l=o*r*2*Xi,c=a*lt(o*14)*lt((1-o)*14);s0.y=ir(s0.y,.7725),Vu.copy(s0).addScaledVector(l0,sa(l)*c).addScaledVector(R1,Sn(l)*c);for(let u=0;u<ra;u++){let f=u/ra*2*Xi;Rl.set(0,0,0).addScaledVector(l0,sa(l)*sa(f)).addScaledVector(R1,Sn(l)*sa(f)).addScaledVector(o0,Sn(f)),e.setXYZ(s*ra+u,Vu.x+Rl.x*.0021,Vu.y+Rl.y*.0021,Vu.z+Rl.z*.0021),t.setXYZ(s*ra+u,Rl.x,Rl.y,Rl.z)}}e.needsUpdate=t.needsUpdate=!0}var Jc=new Ht,Nr=G(),bw=new Ct,ys=G(),kl=G(),$c=G(),yw=(n,e,t,i)=>(ys.copy(e).normalize(),kl.copy(t).addScaledVector(ys,-t.dot(ys)).normalize(),$c.crossVectors(ys,kl),n.setFromRotationMatrix(bw.makeBasis(ys,kl,$c))),re={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},qi=0,aE=n=>{qi+=n},ms={hold:0,k:0,tube:1};function rE(n){let e=b.flash||0;b.flash=e*zn(-n*7),ms.hold=ir(e,ms.hold*zn(-n*1.9));let t=Xs(ms.hold,1.4)*.34;return ms.k+=(t-ms.k)*(1-zn(-n*(t>ms.k?5:2))),ms.tube+=((b.tubeF??1)-ms.tube)*(1-zn(-n*3)),Me.flash.value=X.sway?e:ms.k}function I1(n,e){qi+=n,Me.time.value=qi;for(let T in b.L)b.L[T]+=(b.T[T]-b.L[T])*(1-zn(-n*(T==="spill"?9:5)));let t=b.L,i=1-.05*(Sn(qi*31)>.93?1:0)-.02*Sn(qi*7.3),a=b.flicker>0?X.sway?Sn(qi*43)+Sn(qi*71)>.1?1:.12:.6:1;b.flicker=ir(0,b.flicker-n),Me.lamp.value.set(...Fu.lamp).multiplyScalar(t.lamp*(1+.012*Sn(qi*13))*a),Me.corr.value.set(...Fu.corr).lerp(Nr.set(1,.8,.58),b.dawn).multiplyScalar(t.corr*i*(b.corrF??1)*(b.dip>0?.03:1)),b.dip=ir(0,(b.dip||0)-n);let r=rE(n);Me.moon.value.set(...Fu.moon).lerp(Nr.set(1,.93,.82),b.dawn).multiplyScalar(t.moon+r*(b.hut?.25:5)),Me.tube.value.set(...Fu.tube).multiplyScalar(t.tube*(X.sway?b.tubeF??1:ms.tube)),Me.spill.value.set(...Fu.spill).multiplyScalar(t.spill*i),Me.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Me.moon.value,.012),Me.dawn.value=b.dawn,Me.away.value.set(ir(0,t.corr)*i*(b.midF??1)*(b.dip>0?.03:1),ir(0,t.corr)*i*(b.farF??1)*(b.dip>0?.03:1),lt(Gu(b.door)/1.2)),Me.gap.value=t.corr*.95*i*(1-lt(b.door*3));let s=-Sn(ne.rotation.y)*sa(ne.rotation.x),o=-sa(ne.rotation.y)*sa(ne.rotation.x),l=1.35-ne.position.x,c=.25-ne.position.z,u=h0(l,c),f=lt(((s*l+o*c)/u-.35)/.5)*lt((3.2-u)/2)*Xs(1,t.lamp);f=ir(f,lt(-ne.rotation.x*1.4-.5)*(u<1?1:0),Xs(1,t.tube),Xs(1,t.spill*1.4)*(v.at==="open"?.85:.7),b.torch&&b.torchOn?.55:0),ne.position.z<-.1&&(f=.3+.55*Xs(1,ne.position.x>-3.6?b.corrF??1:ne.position.x>-9?b.midF??1:b.farF??1));let h=b.hut?b.hut*b.expo:b.expo*er(4.1,1,f)*(!b.torch&&["lockRavi","lockLee","low"].includes(v.at)?1.7:1);Me.expo.value+=(h-Me.expo.value)*(1-zn(-n*(h<Me.expo.value?4:1.3))),b.door+=(b.doorTo-b.door)*(1-zn(-n*3.4)),b.rattle*=zn(-n*7),ae.door.material?.uniforms&&(ae.door.material.uniforms.gain.value=er(1,.26,lt(Gu(b.door)/1.2))),ae.door.rotation.y=b.door+b.rattle*.012*Sn(qi*58),ae.bolt.position.x=b.boltX+b.bolt*.083+b.rattle*.002*Sn(qi*77),ae.bolt.rotation.x=-b.boltTurn||0,ae.handle.rotation.z=-b.handle*.62-b.rattle*.03*Sn(qi*49);for(let T of["lockRavi","lockLee"])b[T]+=(b[T+"To"]-b[T])*(1-zn(-n*5)),ae[T].rotation.y=b[T];b.fanV+=(b.fan-b.fanV)*(1-zn(-n*.7)),b.fanA=(b.fanA||0)+n*4.4*b.fanV,ae.fan0.rotation.y=b.fanA,ae.fan1.rotation.y=-b.fanA*.93+1;let p=b.home.recv,d=ae.receiver;b.recv+=((b.held?1:0)-b.recv)*(1-zn(-n*7));let x=lt(b.recv),g=ne.aspect>1;b.outK=(b.outK||0)+((b.held&&b.out?1:0)-(b.outK||0))*(1-zn(-n*5));let y=lt(b.outK),S=v.at==="dial"?.022:0;if(Nr.set(((g?.13:.081)+S)*(1-y)+.035*y,(-.061-S)*(1-y)-.135*y,-.128*(1-y)-.4*y).applyMatrix4(ne.matrixWorld),yw(Jc,ys.set(-.2,-.62,-.74).transformDirection(ne.matrixWorld).clone(),kl.set(.85,-.42,.1).transformDirection(ne.matrixWorld).clone()),d.position.lerpVectors(p.p,Nr,x),d.position.y+=Sn(x*Xi)*.05,d.quaternion.slerpQuaternions(p.q,Jc,x),b.ring&&!b.held&&(d.position.y+=Gu(Sn(qi*95))*.0016*b.ring,d.rotation.z+=Sn(qi*88)*.006*b.ring),d.material.uniforms.live.value=x,d.material.uniforms.probe.value.set(.15,.08,.3),b.lent&&!b.held&&(x=lt(b.lent),d.position.lerpVectors(p.p,b.lentAt.p,x),d.position.y+=Sn(x*Xi)*.05,d.quaternion.slerpQuaternions(p.q,yw(Jc,b.lentAt.m,b.lentAt.o),x),d.material.uniforms.live.value=x),b.held){let T=Nr.set(0,0,-1).transformDirection(ne.matrixWorld);Ys.visible=(1.72-ne.position.x)*T.x+(.87-ne.position.y)*T.y+(.26-ne.position.z)*T.z>.62*h0(1.72-ne.position.x,.87-ne.position.y,.26-ne.position.z)}else Ys.visible=!0;(x>.002||b.ring||!Ys.done)&&(iE(),Ys.done=x<=.002&&!b.ring),Yn.p_dial.material.uniforms.live.value=1,Hu.rotation.z=-b.dial;for(let T of st.sheets)T.step(n);_w.rotation.z=-b.minutes/60*2*Xi,ww.rotation.z=-b.minutes/720*2*Xi;let C=ae.torch,M=b.home.torch;b.torchK=(b.torchK||0)+((b.torch?1:0)-(b.torchK||0))*(1-zn(-n*6));let _=lt(b.torchK);b.low=(b.low||0)+((["desk","book","dial","gap"].includes(v.at)||b.stow?1:0)-(b.low||0))*(1-zn(-n*5)),Nr.set((g?-.21:-.098)-.06*b.low,-.158-.17*b.low+.01*Sn(qi*1.4),-.335).applyMatrix4(ne.matrixWorld);let E=kl.set(.02,.1,-1).transformDirection(ne.matrixWorld).clone();if(b.pointK=(b.pointK||0)+((b.point?1:0)-(b.pointK||0))*(1-zn(-n*3)),b.point&&(b.pointAt||=b.point.clone()).lerp(b.point,1-zn(-n*5)),b.pointK>.002&&b.pointAt){let T=b.pointAt.clone().sub(Nr).normalize();E.lerp(T,b.pointK*lt((E.dot(T)-.55)/.3)).normalize()}if(b.aim||=E.clone(),b.aim.lerp(E,1-zn(-n*9)).normalize(),$c.copy(b.aim),ys.set(0,1,0).cross($c).normalize(),kl.crossVectors($c,ys),Jc.setFromRotationMatrix(bw.makeBasis(ys,kl,$c)),_>.001){let T=b.torchFix||=oE();Jc.multiply(T),C.position.lerpVectors(M.p,Nr,_),C.quaternion.slerpQuaternions(M.q,Jc,_)}if(C.material.uniforms.live.value=_,C.material.uniforms.probe.value.set(.04,.03,.12),Me.torch.value+=((b.torch&&b.torchOn?1.25*(1-.75*b.low):0)*(b.torchF??1)-Me.torch.value)*(1-zn(-n*22)),b.torchSelf&&!b.torch)Me.torch.value+=(.9*(b.torchF??1)-Me.torch.value)*(1-zn(-n*30)),Me.torchAt.value.set(1.93,.83,.6),Me.torchTo.value.set(-.02,-.015,1).normalize();else if(b.beam){let T=b.beam;T.now=(T.now||0)+(T.k-(T.now||0))*(1-zn(-n*16)),Me.torch.value=T.now*(.95+.05*Sn(qi*23)),(T.cur||=T.to.clone()).lerp(T.to,1-zn(-n*(T.speed||5))),Me.torchAt.value.copy(T.at),Me.torchTo.value.copy(T.cur).sub(T.at).normalize()}else{Me.torchTo.value.copy(b.aim);let T=b.pointK>.002?b.pointK*Math.max(b.near||0,lt((.62-b.pointAt.distanceTo(ne.position))/.16)):0;Me.torchAt.value.copy(Nr.set(-.1-.05*T,-.09+.16*T,-.34+.36*T).applyMatrix4(ne.matrixWorld)),T>.01&&(Me.torch.value*=1-.5*T,Me.torchTo.value.copy(b.pointAt).sub(Me.torchAt.value).normalize())}gs.visible=_>.5,gs.visible&&(gs.position.set((g?-.245:-.128)-.06*b.low,-.222-.17*b.low+.01*Sn(qi*1.4),-.215).applyMatrix4(ne.matrixWorld),gs.quaternion.copy(ne.quaternion).multiply(sE));let w=re.it.on?re.it:re.ravi.on?re.ravi:null;!w&&b.sgt?.on&&(w=b.sgt),c0.visible=!!w&&w.z>-2,w&&(c0.position.set(w.x+(w===b.sgt?.25*Sn(w.yaw):0),.006,w.z+(w===b.sgt?.25*sa(w.yaw):b.foot??.27)),c0.rotation.z=w===b.sgt?w.yaw:0);for(let T in re){let U=re[T],D=ae["fig_"+T];D.visible=U.on,U.on&&(D.position.set(U.x,U.y||0,U.z),D.rotation.set(U.rx||0,U.yaw,U.rz||0),D.material.uniforms.probe.value.set(U.lit??1.1,.06,U.warm||0),D.material.uniforms.gain.value=U.gain??(T==="it"?.07:.5))}}var sE=new Ht().setFromAxisAngle(G(1,0,0),.38).multiply(new Ht().setFromAxisAngle(G(0,0,1),.95)).multiply(new Ht().setFromAxisAngle(G(0,1,0),-.22));function oE(){return new Ht().setFromAxisAngle(G(0,1,0),34*Xi/180).multiply(new Ht().setFromAxisAngle(G(1,0,0),Xi/2)).invert()}function Dl(n,e,t=!0){Il.visible=t,n&&(Il.position.copy(n),Il.quaternion.setFromUnitVectors(Nr.set(0,1,0),ys.copy(e).normalize()))}var vw=new fu,xw=new Dt,a8=G();function Da(n,e){return xw.set(n/innerWidth*2-1,1-e/innerHeight*2),vw.setFromCamera(xw,ne),vw.ray}function Nl(n,e,t){let i="xyz"[e],a=(t-n.origin[i])/n.direction[i];return a>0?n.at(a,G()):null}function si(n,[e,t,i,a,r,s]){let o=0,l=99;for(let[c,u,f,h]of[[n.origin.x,n.direction.x,e,a],[n.origin.y,n.direction.y,t,r],[n.origin.z,n.direction.z,i,s]]){let p=1/(u||1e-9),d=(f-h/2-c)*p,x=(f+h/2-c)*p;if(d>x&&([d,x]=[x,d]),o=ir(o,d),l=Xs(l,x),o>l)return null}return o}function Zs(n){let e=n.clone().project(ne);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Wu=(n,e)=>e*innerHeight/(2*Math.tan(ne.fov*Xi/360)*ir(.05,n.distanceTo(ne.position)));function qu(n,e,t){let i=t.map(Zs),a=1/0;for(let r=0;r<i.length;r++){let s=i[r],o=i[r+1]||s,l=o.x-s.x,c=o.y-s.y,u=l*l+c*c,f=u?ir(0,Xs(1,((n-s.x)*l+(e-s.y)*c)/u)):0;s.front&&o.front&&(a=Xs(a,h0(n-s.x-l*f,e-s.y-c*f)))}return a}function Xu(n,e,t=Da(n,e)){let i=Yn.p_dial,a=G(0,0,1).applyQuaternion(i.quaternion),r=Nr.copy(i.position).sub(t.origin).dot(a)/t.direction.dot(a),s=t.at(r,G()),o=s.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:K4(o.y,o.x),r:h0(o.x,o.y),p:s}}var P1=(n,e)=>{let t=Al(n)-e;return G(sa(t)*.0383,Sn(t)*.0383,.004).applyQuaternion(Yn.p_dial.quaternion).add(Yn.p_dial.position)};var eh=[],q={now:0},R=n=>new Promise(e=>eh.push({at:q.now+n,ok:e})),Ve=(n,e=1/0)=>new Promise(t=>eh.push({test:n,at:q.now+e,ok:t}));function Sw(n){q.now+=n;let e=eh;eh=[];for(let t of e)t.test?.()?t.ok(!0):q.now>=t.at?t.ok(!1):eh.push(t)}var Mw=()=>{eh=[]};var L1={h_light:[0,.1,2.118],y_phone:[0,2.378,1.832],h_phone:[0,4.371,6.511],y_gun:[0,11.041,2.314],h_stupid:[0,13.515,1.555],h_thanks:[0,15.229,.997],h_sunday:[0,16.386,4.71],h_door:[0,21.256,2.275],y_dont:[0,23.691,.999],h_last:[0,24.851,7.133],y_then:[0,32.143,1.262],h_found:[0,33.565,7.683],h_face:[0,41.408,8.007],y_third:[0,49.576,1.803],h_third:[0,51.539,3.918],y_shut:[0,55.617,1.548],y_people:[0,57.325,1.857],h_where:[0,59.342,1.944],y_plank:[0,61.446,4.29],h_twenty:[0,65.896,5.302],y_first:[0,71.358,2.113],h_first:[0,73.631,1.2],y_you:[0,74.991,.677],h_draw:[0,75.829,4.679],h_lucky:[0,80.668,2.538],s_run:[0,83.366,2.586],h_lee1:[0,86.112,.612],h_lee2:[0,86.883,.812],s_count:[0,87.855,1.434],s_here:[0,89.449,2.113],y_here:[0,91.722,1.413],s_eight:[0,93.295,1.673],s_tan:[0,95.128,.619],s_lim:[0,95.907,.624],s_wee:[0,96.691,.503],s_hafiz:[0,97.354,.735],s_kumar:[0,98.25,.752],s_goh:[0,99.162,.622],s_lee:[0,99.943,.62],s_ravi:[0,100.724,.641],r_tan:[0,101.525,.869],r_lim:[0,102.554,.96],r_wee:[0,103.674,.777],r_hafiz:[0,104.611,.755],r_kumar:[0,105.526,1.077],r_goh:[0,106.762,1.403],present:[0,108.326,1.291],r_ravi:[0,109.777,1.048],s_correct:[0,110.985,.95],s_watch:[0,112.095,3.724],y_heard:[0,115.979,4.188],i_relax:[0,120.327,1.324],y_scold:[0,121.811,1.245],i_thanks:[0,123.216,2.919],i_looking:[0,126.295,1.322],i_keep:[0,127.777,1.706],y_tart:[0,129.643,2.128],i_tart:[0,131.932,2.439],y_shoulder:[0,134.53,1.712],i_pain:[0,136.403,1.776],i_eyes:[0,138.339,.966],i_fell:[0,139.465,1.905],i_touch:[0,141.53,1.155],i_take:[0,142.845,2.111],i_every:[0,145.115,4.165],y_whowas:[0,149.441,1.058],i_wrong:[0,150.658,.902],i_wrong2:[0,151.72,2.376],y_bunk:[0,154.256,1.353],p_lee:[0,155.769,3.663],p_leg:[0,159.592,4.961],i_who:[0,164.713,.861],y_hes:[0,165.734,1.445],i_dont:[0,167.339,1.305],y_why:[0,168.804,.668],i_forgot:[0,169.632,3.956],p_who:[0,173.749,1.179],p_voice:[0,175.088,1.891],p_notme:[0,177.139,2.283],i_good:[0,179.582,2.581],q_sun:[0,182.323,1.723],p_sun:[0,184.206,2.641],i_sun:[0,187.007,2.71],q_gun:[0,189.877,2.19],p_gun:[0,192.226,2.075],i_gun:[0,194.461,2.182],q_plank:[0,196.803,1.727],p_plank:[0,198.69,4.014],i_plank:[0,202.864,3.618],q_sho:[0,206.642,1.707],p_sho:[0,208.51,.901],i_sho:[0,209.57,1.023],y_sho:[0,210.753,1.776],i_sho2:[0,212.69,2.76],q_tart:[0,215.61,2.779],p_tart:[0,218.548,2.386],i_tart2:[0,221.095,1.1],y_tart2:[0,222.354,1.594],i_tart3:[0,224.108,2.042],q_match:[0,226.31,1.647],i_match:[0,228.118,2.669],p_match:[0,230.947,1.113],p_long:[0,232.22,1.616],y_cannot:[0,233.996,2.503],p_both:[0,236.659,4.032],y_both:[0,240.851,2.076],i_how:[0,243.087,1.515],y_how:[0,244.762,2.924],i_please:[0,247.846,3.806],p_nomore:[0,251.812,4.019],p_listen:[0,255.991,1.285],i_listen:[0,257.436,1.347],p_down:[0,258.944,.918],i_down:[0,260.022,1.016],p_still:[0,261.198,1.748],p_say:[0,263.105,1.725],i_sleep:[0,264.99,1.828],p_weak:[0,266.978,2.225],p_weak2:[0,269.363,3.919],p_weak3:[0,273.442,3.23],q_track:[0,276.832,1.928],p_track:[0,278.92,2.228],i_track:[0,281.308,1.927],y_lie3:[0,283.395,2.762],p_let1:[0,286.318,4.808],p_let2:[0,291.286,4.221],y_wake:[0,295.667,6.328],t_who:[0,302.155,1.616],t_that:[0,303.931,2.052],p_tell:[0,306.143,2.99],y_said:[0,309.293,6.218],y_coming:[0,315.671,2.564],p_lee3:[0,318.395,.74],p_story:[0,319.296,2.128],p_rahim:[0,321.584,1.014],p_never:[0,322.758,2.724],y_ravi:[0,325.642,1.178],s_medic:[0,326.98,2.078],s_who:[0,329.219,1.346],i_nobody:[0,330.725,2.76],s_first:[0,333.645,5.198],s_phone:[0,339.003,2.322],s_isit:[0,341.485,1.695],p_sgt:[0,343.34,3.221],i_sgt:[0,346.721,1.272],b_dont:[0,348.153,1.785],s_both:[0,350.098,1.962],y_said2:[0,352.219,3.69],y_lie2:[0,356.069,2.422],s_again:[0,358.651,4.335],y_nothere:[0,363.146,3.413],a_came:[0,366.718,2.851],a_out:[0,369.73,3.487],a_nobody:[0,373.377,1.725],s_rahim:[0,375.262,.919],s_know:[0,376.341,2.82],s_wait:[0,379.321,1.655],s_stay:[0,381.137,3.955],m_eat:[0,385.252,2.361],y_wash:[0,387.773,2.214],m_wah:[0,390.147,1.851],y_promise:[0,392.157,1.515],m_quiet:[0,393.833,3.397],m_nice:[0,397.39,1.467],i_cooking:[0,399.017,2.423],s_opened:[0,401.6,5.643],s_died:[0,407.403,2.804],s_counted:[0,410.367,3.422],s_go:[0,413.95,3.37],z_talk:[0,417.479,1.729],z_stay:[0,419.368,1.723],z_late:[0,421.252,1.672],s_back:[0,423.084,2.457],y_call:[0,425.701,.714],r_slow:[0,426.575,1.463],y_sorry:[0,428.198,4.101],r_later:[0,432.459,1.804],s_there:[0,434.423,2.051],y_sunday:[0,436.634,1.936],y_broke:[0,438.73,1.52],r_carry:[0,440.411,5.8],d_hold:[0,446.371,1.972],d_lift:[0,448.503,2.361],r_plates:[0,451.024,2.839],s_together:[0,454.023,2.559],y_hosp:[0,456.742,1.872],s_seven:[0,458.775,3.726],s_rec:[0,462.661,1.342],s_rec2:[0,464.163,1.544],a_here:[0,465.868,1.681],s_nine:[0,467.709,5.996],s_bed:[0,473.865,5.062],s_batch:[0,479.087,3.937],s_sorry:[0,483.184,1.914],a_home:[0,485.259,1.756],s_can:[0,487.174,1.731],s_shout:[0,489.066,4.408],y_sorry2:[0,493.634,3.28],r_stupid:[0,497.074,1.075],r_wait:[0,498.309,1.907],a_cold:[0,371.911,1.306],jeep:[0,500.376,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6],wet0:[2,.1,.62],wet1:[2,.88,.62],wet2:[2,1.66,.62],wet3:[2,2.44,.62],my0:[2,3.22,.4],my1:[2,3.78,.4],my2:[2,4.34,.4],my3:[2,4.9,.4],inhale:[2,5.46,1.649],lid_off:[2,7.269,.62],lid_on:[2,8.049,.8],handle:[2,9.009,1.1],third:[2,10.269,3.4],sag:[2,13.829,1.4],water:[2,15.389,10.94],drip0:[2,26.489,.304],drip1:[2,26.953,.304],drip2:[2,27.418,.304],drip3:[2,27.882,.304]};var Oe,zr,Zu,d0,p0,th,m0,Ks,Fl,nh,D1,oa={},Ku={},f0=new Set,pn={ready:!1,vol:1,muffle:0,inside:0},N1={},lE=["voice","fx","lift"],Tw=["voice","fx","lift","rain","air","night","fan","dread","zinc","rooms"],cE={rain(){Io("rain",.19,{at:[0,2,9]}),Io("rain",.11,{via:m0,at:[0,1.5,-2.4],rate:.93})},night(){Io("night",.1,{at:[0,1.5,10]})},zinc(){Io("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Io("air",.1,{})},fan(){Io("fan",.07,{at:[0,2.7,2.6]})},lift(){let[,n,e]=L1.water,t=oa.lift,i=t.sampleRate,a=e*i|0,r=Oe.createBuffer(1,a,i);r.copyToChannel(t.getChannelData(0).subarray(n*i|0,(n*i|0)+a),0),oa.water=r,Io("water",.3,{at:[4.2,-.2,-2.4]},"water")},rooms(){F1(z1,!0)},dread(){Io("dread",0,{},"dread")}},hE={bunk:[.1,1.25],hut:[1.45,.42]},z1="bunk",Aw;function F1(n,e){if(z1===n&&!e||(z1=n,!Oe||!oa.rooms))return;let t=oa.rooms,i=t.sampleRate,[a,r]=hE[n],s=r*i|0,o=Oe.createBuffer(2,s,i);for(let l=0;l<2;l++)o.copyToChannel(t.getChannelData(uE(l,t.numberOfChannels-1)).subarray(a*i|0,(a*i|0)+s),l);th.buffer=o,Aw.gain.value=n==="hut"?.5:.55}var{min:uE}=Math,Ew=n=>Promise.all(Tw.map(e=>ja(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{N1[e]=t,n?.(),Rw(e)}).catch(()=>{e!=="rooms"&&(pn.missing=!0)})));async function Rw(n){let e=N1[n];!Oe||!e||(N1[n]=null,await new Promise(t=>{Oe.decodeAudioData(e,a=>{oa[n]=a,t()},t)?.catch?.(t)}),oa[n]?cE[n]?.():n!=="rooms"&&(pn.missing=!0))}var Cw=()=>!!(Oe&&oa.voice&&oa.fx&&(Oe.state==="running"||Oe.asked)),O1=()=>!Oe||!!(oa.voice&&oa.fx)||pn.missing;async function g0(){if(Oe){Oe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Oe=new(window.AudioContext||window.webkitAudioContext),pn.ctx=Oe,Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,zr=Oe.createGain(),zr.gain.value=0,zr.gain.linearRampToValueAtTime(1,Oe.currentTime+1.2),zr.connect(n);let e=Oe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Oe.destination),pn.out=n,Zu=Oe.createGain(),Zu.connect(zr),d0=Oe.createGain(),d0.connect(Zu),p0=Oe.createGain(),th=Oe.createConvolver(),th.buffer=fE(1.25,3.1,3600);let t=Oe.createGain();t.gain.value=.55,Aw=t,th.connect(t),t.connect(zr),Ks=Oe.createBiquadFilter(),Ks.type="lowpass",Ks.frequency.value=900,Ks.Q.value=.3,Fl=Oe.createGain(),Fl.gain.value=.8,m0=Ks,Ks.connect(Fl),Fl.connect(Zu),p0.connect(Ks);let i=Oe.createGain();i.gain.value=.5,Fl.connect(i),i.connect(th),nh=Oe.createBiquadFilter(),nh.type="highpass",nh.frequency.value=240;let a=Oe.createBiquadFilter();a.type="lowpass",a.frequency.value=4e3;let r=Oe.createBiquadFilter();r.type="peaking",r.frequency.value=1500,r.gain.value=2;let s=Oe.createWaveShaper();s.curve=Float32Array.from({length:1024},(c,u)=>Math.tanh((u/512-1)*1.45)*.94),D1=Oe.createGain();let o=Oe.createStereoPanner?Oe.createStereoPanner():Oe.createGain();o.pan&&(o.pan.value=.54),nh.connect(a),a.connect(r),r.connect(s),s.connect(D1),D1.connect(o),o.connect(zr);let l=!1;Oe.onstatechange=()=>{Oe.state==="running"?l=!0:l&&!Oe.asked&&pn.lost?.()},Tw.forEach(Rw),pn.ready=!0}function fE(n,e,t){let i=Oe.sampleRate*n|0,a=Oe.createBuffer(2,i,Oe.sampleRate);for(let r=0;r<2;r++){let s=a.getChannelData(r),o=0;for(let l=0;l<i;l++){let c=l/i,u=Math.exp(-2*Math.PI*(t*(1-.75*c))/Oe.sampleRate);o=o*u+(Math.random()*2-1)*(1-u),s[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])s[l*(1+r*.13)*Oe.sampleRate|0]+=.22}return a}function Iw(n,e=1.1,t=1.15){let i=Oe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,B1(i,n),i}var B1=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function dE(n,e){let t=Oe.currentTime+n;for(let i of[d0.gain,p0.gain])i.cancelScheduledValues(t),i.setTargetAtTime(.28,t,.07),i.setTargetAtTime(1,t+e,.45)}var pE={step:[["wet0","wet1","wet2","wet3"],.6,"step0"],drip:[["drip0","drip1","drip2","drip3"],.8,"drip"],mine:[["my0","my1","my2","my3"],.5,"sandal",.3],inhale:[["inhale"],.8,"gasp"],lid_off:[["lid_off"],.6,"tap"],lid_on:[["lid_on"],.6,"tap"],handle:[["handle"],.9,"rattle"],third:[["third"],1,"doorold"],sag:[["sag"],1.2,"bed2"]},mE=0;function N(n,e={}){let t=pE[n==="step0"||n==="step1"?"step":n];t&&(oa.lift?(n=t[0][mE++%t[0].length],e={...e,g:(e.g??1)*t[1]}):(n=t[2],e={...e,g:(e.g??1)*(t[3]||1)}));let i=L1[n],a=i&&oa[lE[i[0]]],r=i?i[2]/(e.rate||1):0,s={len:r,stop(){},move(){},gain(){}};if(!Oe||!a||pn.hush)return s;let o=!i[0]&&n!=="jeep",l=Oe.createBufferSource(),c=Oe.createGain(),u=c,f,h=Oe.currentTime+(e.delay||0)+.003;if(l.buffer=a,l.playbackRate.value=e.rate||1,c.gain.value=e.g??1,l.connect(c),e.lp){let d=Oe.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,c.connect(d),u=d}else if(o&&e.via!=="phone"){let d=Oe.createBiquadFilter();d.type="peaking",d.frequency.value=2400,d.Q.value=.7,d.gain.value=3.5,c.connect(d),u=d}if(e.at&&(f=Iw(e.at,e.ref,e.roll),u.connect(f),u=f),e.via==="phone")u.connect(nh);else if(e.via==="out")u.connect(m0);else{u.connect(Zu);let d=(e.wet??(e.via==="head"?0:.5))*(o?.6:1);if(d){let x=Oe.createGain();x.gain.value=d,(e.at?f:u).connect(x),x.connect(th)}}i[0]||(o&&ku("voice"),e.faint||dE(e.delay||0,r)),l.start(h,i[1],i[2]+.03);let p={len:r,stop(d=.08){try{c.gain.setTargetAtTime(0,Oe.currentTime,d/3),l.stop(Oe.currentTime+d)}catch{}},move(d){f&&B1(f,d)},gain(d,x=.1){c.gain.setTargetAtTime(d,Oe.currentTime,x)}};if(o&&(pn.said=p),(o||e.face)&&l.buffer.copyFromChannel){let d=new Float32Array(960),x=l.buffer;p.energy=()=>{let g=Oe.currentTime-h;if(g<0||g>=r||!f0.has(p))return 0;let y=Math.floor((i[1]+g)*x.sampleRate);if(y+d.length>x.length)return 0;x.copyFromChannel(d,0,y);let S=0,C=0;for(let M=0;M<d.length;M+=4)S+=d[M]**2;for(let M=1;M<d.length;M++)d[M]*d[M-1]<0&&C++;return p.hiss=Math.min(1,Math.max(0,C/d.length*5-.5)),Math.min(1,Math.sqrt(S/(d.length/4))*7)}}return f0.add(p),l.onended=()=>{f0.delete(p),l.disconnect(),c.disconnect(),f?.disconnect()},p}function Io(n,e,t,i){if(!oa[n])return;let a=Oe.createBufferSource(),r=Oe.createGain(),s=r;if(a.buffer=oa[n],a.loop=!0,a.playbackRate.value=t.rate||1,r.gain.value=e,a.connect(r),t.at){let l=Iw(t.at,3,.8);r.connect(l),s=l}s.connect(t.via===m0?p0:d0),a.start(0,Math.random()*oa[n].duration);let o=i||n+(t.via?"Out":"");U1[o]!=null&&(r.gain.value=e*U1[o]),Ku[o]={v:r,g:e,s:a,panner:t.at?s:null}}var U1={zinc:0,water:0},be=(n,e,t=.8)=>{U1[n]=e;let i=Ku[n];i&&i.v.gain.setTargetAtTime(e*i.g,Oe.currentTime,t)},pt=(n,e=1.6)=>{let t=Ku.dread;t&&t.v.gain.setTargetAtTime(n,Oe.currentTime,e)};function He(n=0,e=.25,t=0){if(!Oe)return;let i=Oe.currentTime;for(let a of["rain","rainOut","night","air","fan"]){let r=Ku[a];r&&(r.v.gain.cancelScheduledValues(i),r.v.gain.setTargetAtTime(r.g*n,i,e),t&&r.v.gain.setTargetAtTime(r.g,i+t,1.2))}}var Yu;function ti(n){if(!Oe)return;if(Yu){let c=Yu;Yu=null,c.g.gain.setTargetAtTime(0,Oe.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Oe.createGain(),t=Oe.createOscillator();t.frequency.value=425;let i=Oe.currentTime,a=Oe.createGain();if(a.gain.value=n==="open"?0:.055,t.connect(a),a.connect(e),e.gain.value=1,e.connect(nh),n==="ring"){a.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[u,f]of[[0,.4],[.6,1]])a.gain.setValueAtTime(.055,i+.5+c*3+u),a.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)a.gain.setValueAtTime(.055,i+c*1.5),a.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Yu={g:e,o:t};let r=Oe.createBufferSource(),s=Oe.sampleRate*2,o=Oe.createBuffer(1,s,Oe.sampleRate),l=o.getChannelData(0);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));r.buffer=o,r.loop=!0,r.connect(e),r.start(),Yu.n=r}var zl=new H,Ul=new H;function Pw(n){if(!Oe)return;let e=Oe.listener,t=ne.position;zl.set(0,0,-1).applyQuaternion(ne.quaternion),Ul.set(0,1,0).applyQuaternion(ne.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=zl.x,e.forwardY.value=zl.y,e.forwardZ.value=zl.z,e.upX.value=Ul.x,e.upY.value=Ul.y,e.upZ.value=Ul.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(zl.x,zl.y,zl.z,Ul.x,Ul.y,Ul.z));let i=Ku.zinc,a=t.x>55;i?.panner&&i.riding!==a&&(B1(i.panner,a?[60,2.1,-.4]:[0,2.6,-.3]),i.riding=a);let r=850+1700*pn.muffle+9e3*pn.inside,s=1-Math.exp(-n*8);Ks.frequency.value+=(r-Ks.frequency.value)*s,Fl.gain.value+=(.8+.55*pn.muffle+.3*pn.inside-Fl.gain.value)*s}var ih=n=>{Oe&&(Oe.asked=n,n?Oe.suspend():Oe.resume())},kw=()=>{for(let n of f0)n.stop(.05);ti(null)},y0=n=>{pn.vol=n,zr&&zr.gain.setTargetAtTime(pn.hush?0:n,Oe.currentTime,.1)},v0=n=>{pn.hush=n,n&&(pn.said?.stop(.05),pn.said=null),zr&&zr.gain.setTargetAtTime(n?0:pn.vol??1,Oe.currentTime,n?.03:.12)};var Zn=n=>document.querySelector(n),Yi=Zn("#cap"),za=Zn("#hint"),Ju=Zn("#card"),ko=Zn("#mark"),rh=Zn("#form"),x0=0,w0=0,_0=null,Dw=()=>Cw()&&X.sound?X.captions:2,gE=n=>{let e=n.indexOf(", ");return e>0?[n.slice(0,e),n.slice(e+2)]:/^(On|In|Next|Behind|Below) /.test(n)?["",n]:[n,""]};function $e(n,e="",t=2.6,i=1){if(vE(n),Dw()<i)return;if(Yi.style.transition="",Yi.innerHTML="",e){let[r,s]=gE(e),o=document.createElement("b");for(let[l,c]of[[r,"who"],[s,"where"]])if(l){let u=document.createElement("i");u.className=c,u.textContent=l,o.append(u)}Yi.append(o)}let a=document.createElement("span");a.textContent=n,a.className=i===2?"snd":e?"":"vo",Yi.append(a),Yi.className="on",x0=q.now+t}async function oe(n,e=4,t=!1){$e(n,"",e-.25,0),t?await zw(e):await R(e)}var Nw=-9;addEventListener("pointerup",()=>{Nw=q.now},!0);var zw=n=>{let e=q.now;return Jp()?Ve(()=>Nw>e+.35,n):R(n)},Js={on:!1},Bl=Zn("#skip"),yE=n=>{let e=5381;for(let t of n)e=(Math.imul(e,33)^t.charCodeAt(0))>>>0;return(e%1679616).toString(36)},Uw=new Set(X.read),Fw=0;function vE(n){let e=yE(n),t=Uw.has(e);!t&&!X.read.includes(e)&&X.read.push(e),t?(Bl.hidden=!1,Fw=q.now):oh()}function oh(){Bl.hidden=!0,Js.on&&(Js.on=!1,Bl.classList.remove("on"),v0(!1))}Bl.onclick=()=>{if(Js.on){Js.on=!1,Bl.classList.remove("on"),v0(!1);return}Js.on=!0,Bl.classList.add("on"),v0(!0),_0?.(8)};var xE=()=>{Uw=new Set(X.read),oh()},wE=()=>{x0=0,Yi.className=""},Ow=Zn("#white"),G1=n=>{Ow.style.opacity=n*(X.sway?.97:.7)},Bw=n=>{v.quick=/^(Turn around|Drag to look b|Somebody is breathing)/.test(n)?2.5:1};function ki(n,e=6){oh(),oi=null,Bw(n),Ol.hidden=!0,za.textContent=n,za.className="on",w0=q.now+e}var Ol=Zn("#glint"),oi=null;function jt(n,e,{first:t=.5,words:i=2.4,secs:a=1/0,act:r=null}={}){oh(),it(),Bw(n),oi={text:n,at:e,glintAt:q.now+t,wordsAt:q.now+i,end:q.now+a,act:r}}za.onclick=()=>{let n=oi?.act;n&&(_0?.(10),n())};var Vw=()=>oi?.text||za.className&&za.textContent||null;function W1(){oi&&(oi.glintAt=oi.wordsAt=q.now)}var it=()=>{w0=0,v.quick=1,za.className="",oi=null,Ol.hidden=!0};function _E(){if(!oi)return;if(q.now>oi.end){it();return}if(q.now>=oi.wordsAt&&!za.className&&(za.textContent=oi.text,za.className=oi.act?"on act":"on",w0=1/0,Ao("hint",{text:oi.text})),q.now<oi.glintAt)return;let n=typeof oi.at=="function"?oi.at():oi.at;if(!n){Ol.hidden=!0;return}let e=n.clone().project(ne),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,a=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;Ol.hidden=!a,a&&(Ol.style.left=t+"px",Ol.style.top=i+"px")}async function Mi(n,e,t=4.2){Ju.innerHTML="";for(let[i,a]of[[n,"h"],[e,"s"]]){let r=document.createElement("div");r.className=a,r.textContent=i,Ju.append(r)}Ju.className="on",await zw(t),Ju.className="",await R(1.1)}var ma=null;function Qe(n,e=1.2){return ma={a:Me.shut.value,b:n,t:0,d:e},R(e)}function Po(n){let e=innerWidth>innerHeight,t=v.at==="cradle"||v.at==="dial"?"phone":v.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(v.at)||["edge","bedside"].includes(v.at)&&e?"top":"";t!==Po.place&&(Po.place=t,za.toggleAttribute("data-phone",t==="phone"),za.dataset.place=Yi.dataset.place=t);let i=innerHeight<510&&e&&(v.at==="book"||v.at==="orders");i!==Po.reading&&(Po.reading=i,Yi.style.top=i?"env(safe-area-inset-top, 0px)":"",Yi.style.bottom=i?"auto":"",Yi.style.left=Yi.style.right=i?"max(58px, env(safe-area-inset-right))":""),q.now>x0&&(Yi.className=""),!Bl.hidden&&q.now>Fw+(Js.on?9:6)&&oh(),_E();let a=Yi.className?Yi.offsetHeight:0;if(a!==Po.tall&&(Po.tall=a,document.documentElement.style.setProperty("--cap",a+"px")),ah&&sh&&(ah.i.style.transform=`scaleX(${Math.max(0,1-(q.now-ah.t0)/ah.secs)})`),q.now>w0&&(za.className="",oi||(v.quick=1)),ma){ma.t=Math.min(1,ma.t+n/ma.d);let r=ma.t*ma.t*(3-2*ma.t);Me.shut.value=ma.a+(ma.b-ma.a)*r,ma.t===1&&(ma=null)}}var Hw=()=>{xE(),sh=null,Zn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),Ol.hidden=!0,oi=null,Yi.className=za.className=Ju.className="",ma=null,Ow.style.opacity=0},Na=Zn("#say"),sh=null,ah=null,$u=document.createElement("div");$u.id="hold";$u.hidden=!0;document.body.append($u);var q1=n=>{$u.hidden=n==null,n!=null&&$u.style.setProperty("--k",Math.min(1,n))};function ni(n,e=0){oh(),x0-q.now<1.2&&(Yi.style.transition="none",wE()),li(null),Na.innerHTML="",Na.classList.toggle("long",n.length>4);for(let i of n){let a=document.createElement("button");a.type="button",a.textContent=i.t,a.className=i.act?"act":"",a.dataset.id=i.id,a.onclick=()=>{Na.dataset.live&&(_0?.(10),li(i.id))},Na.append(a)}if(ah=null,e){let i=document.createElement("i");Na.append(i),ah={i,t0:q.now,secs:e}}Na.hidden=!1,delete Na.dataset.live,X1();let t=q.now;return Ve(()=>q.now-t>.35).then(()=>{Na.dataset.live=1}),new Promise(i=>{sh=i})}function li(n){let e=sh;sh=null,e&&Ao("choice",{id:n,of:[...Na.children].map(t=>t.dataset.id)}),Na.hidden=!0,X1(),e?.(n)}var X1=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!Na.hidden&&n),e.style.setProperty("--say",Na.hidden||n?"0px":Na.offsetHeight+"px")};addEventListener("resize",()=>X1());var ju=()=>!!sh,Gw=n=>{_0=n},Lw=0,Ww=n=>{clearTimeout(Lw),ko.classList.remove("rest"),Lw=setTimeout(()=>ko.classList.add("rest"),n)},Gl=n=>{ko.hidden=!n,n&&(Zn("#chapters").hidden=!0,Ww(9e3))};addEventListener("pointerdown",n=>{!ko.hidden&&n.clientY<innerHeight*.16&&Ww(4e3)},!0);var Vl={on:!1},ci={again(){},release(){},face(){}},bE=[["Captions",()=>Dw()>X.captions?"on while there\u2019s no sound":["off","voices","voices and sounds"][X.captions],()=>{X.captions=(X.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((X.bright-.75)/.25)]||"normal",()=>{X.bright=X.bright>=1.5?.75:X.bright+.25}],["Sound",()=>["off","half","full"][Math.round(X.sound*2)],()=>{X.sound=X.sound>=1?0:X.sound+.5,y0(X.sound)}],["Movement and flashes",()=>X.sway?"full":"gentle",()=>{X.sway=X.sway?0:1}],["Touch",()=>X.assist?"easier":"normal",()=>{X.assist=X.assist?0:1}]];function qw(){Zn("#task").textContent=ci.task?.()||"Listen to Ravi.",Zn("#where").hidden=!ci.where?.();let n=rh.querySelector("ul");n.innerHTML="";for(let[e,t,i]of bE){let a=document.createElement("li"),r=document.createElement("button");r.type="button",r.innerHTML=`<i>${e}</i><em>${t()}</em>`,r.onclick=()=>{i(),ei(),qw()},a.append(r),n.append(a)}Zn("#leaveChapter").hidden=!Rr,Zn("#found").textContent=Rr?"Chapter replay":"Endings found \xB7 "+X.found.length+" of "+Eo.length}function $s(n){Vl.on!==n&&(n&&ci.release(),Vl.on=n,rh.hidden=!n,ih(n),n&&qw())}var Hl=Zn("#contents"),H1=Zn("#chapters");function b0(n){Hl.hidden=!n,H1.hidden=n;let e=Zn("#noticed");e.hidden=!X.clues.length,e.querySelector("ul").innerHTML=X.clues.map(t=>`<li>${qc[t]}</li>`).join(""),n?Hl.querySelector("button").focus():H1.focus()}H1.onclick=()=>b0(!0);Zn("#closeContents").onclick=()=>b0(!1);Hl.onclick=n=>{n.target===Hl&&b0(!1)};for(let n of Hl.querySelectorAll("[data-start]"))n.onclick=()=>{Hl.hidden=!0,ci.chapter(n.dataset.start)};Zn("#leaveChapter").onclick=()=>{$s(!1),ci.chapter(null)};ko.onclick=()=>$s(!0);rh.querySelector("#back").onclick=()=>$s(!1);Zn("#where").onclick=()=>{$s(!1),ci.face()};rh.querySelector("#again").onclick=()=>{$s(!1),ci.again()};rh.addEventListener("click",n=>{n.target===rh&&$s(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!ko.hidden?$s(!0):document.hidden?ih(!0):Vl.on||ih(!1)});var Xw=()=>{!ko.hidden&&!document.hidden&&$s(!0)};addEventListener("blur",()=>ci.release());addEventListener("keydown",n=>{n.key==="Escape"&&(Hl.hidden?ko.hidden||$s(!Vl.on):b0(!1))});var V1=/[?&]fps/.test(location.search)?Zn("#fps"):null;V1&&(V1.hidden=!1,setInterval(()=>{V1.textContent=`${Math.round(It.fps)} fps  ${It.ms.toFixed(1)} ms  x${It.scale.toFixed(2)}${It.half?"  steady 30":""}`},400));var my={};kv(my,{FOOT:()=>ay,SLEEPERS:()=>mh,TARGETS:()=>zo,addTargets:()=>Fo,bookPoint:()=>Xl,boxAt:()=>to,buzz:()=>ye,cancel:()=>Oo,choiceAt:()=>R0,coverAt:()=>No,down:()=>uy,drawRoll:()=>Uo,frameRow:()=>oy,hand5:()=>h_,hangUp:()=>Ss,holeMax:()=>rf,inspect:()=>ql,keepTargets:()=>hy,lean:()=>CE,lift:()=>ar,move:()=>fy,newRoll:()=>cy,on:()=>vt,pen:()=>ot,penHold:()=>I0,penRest:()=>sf,pencilAt:()=>f_,pick:()=>v_,putBack:()=>of,putDown:()=>C0,quadHit:()=>Do,reframe:()=>ly,resetTouch:()=>k0,rollPage:()=>Fa,stepTouch:()=>py,touch:()=>hi,up:()=>dy,walk:()=>Di,writeTick:()=>LE});var{PI:Jw,cos:Qu,sin:hh,exp:SE}=Math,eo=(n,e,t)=>new H(n,e,t);function tn([n,e],t,i,a=6){let r=[],s=[],o=[],l=[];for(let[c,u]of[[n[1],0],[e[1],a]])for(let f=0;f<a;f++){let h=f/a*2*Jw;if(r.push(Qu(h)*t,c,hh(h)*t),s.push(Qu(h),0,hh(h)),o.push(...i.map(p=>(p/255)**2*255),255),!u){let p=(f+1)%a;l.push(f,f+a,p,p,f+a,p+a)}}return new We(Qn(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(o),new Uint16Array(l)),vn({vcol:!0,live:1}))}var ii=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function S0(){let n=tn([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=tn([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Y1=n=>(n.layers.enable(1),n.frustumCulled=!1,n),se={on:!1,at:eo(0,0,0),arm:eo(0,0,-1),up:eo(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1,along:null,pinch:!1,lone:null,head:eo(0,0,0)},wi,j1,Wl,$w,jw,Q1,Ua,ey,js=[],ef=[];function ME(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],a=[],r=32;n.forEach(([o,l,c],u)=>{for(let f=0;f<r;f++){let h=f*2*Jw/r,p=Qu(h),d=hh(h),x=hh(5*h+14*o)*.003+Qu(8*h-6*o)*.001;e.push(.009+.16*(o-.09)+p*(l+x),-.007-.06*(o-.09)+d*(l+x),o+.003*hh(3*h)),t.push(p,d,u<2?-.9:0);let g=c*(.94+x*40);if(i.push(20*g,24*g,14*g,255),u){let y=u*r+f,S=u*r+(f+1)%r;a.push(y-r,S-r,y,S-r,S,y)}}});let s=Qn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(a));return new We(s,vn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function Qw(){let{P:n,N:e}=nt.poses(),t=nt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),a=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Z1[0],i[o+1]*=Z1[1],i[o+2]*=Z1[2];for(let o=0;o<a.length;o+=3){let l=a[o];a[o]=a[o+1],a[o+1]=l}let r=(o,l)=>{o=o.slice();let c=0,u=0,f=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-K1+.006)<.006&&(c-=o[h],u+=o[h+1],f++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>K1){let p=o[h]-c/f,d=o[h+1]-u/f,x=Math.min(1,.02/Math.hypot(p,d));o[h+2]=K1,o[h]=c/f+p*x,o[h+1]=u/f+d*x}return o},s=o=>{o=r(o);let l=nt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};Wl=[r(n.fist,!0),r(e.fist),s(n.fist)],$w=[r(n.relax,!0),r(e.relax),s(n.relax)],jw=[r(n.pinch,!0),r(e.pinch),s(n.pinch)],Q1=nt.tips.pinch.i.slice(),Q1[0]*=-1,t.attributes.position.array.set(Wl[0]),t.attributes.normal.array.set(Wl[1]),ey=vn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Ua=vn({vcol:!0,live:1}),ii(Ua),jn(Ua),jn(ey),wi=Y1(new We(t,Ua)),wi.visible=!1,qe.add(wi),j1=ME(),wi.add(j1);for(let o=0;o<2;o++){let l=Y1(S0());Y1(l.head),l.visible=!1,qe.add(l),js.push(l)}for(let o=0;o<2;o++){let l=S0();l.visible=!1,l.frustumCulled=!1,qe.add(l),ef.push(l)}}var Yw=-1,Z1=[.37,.335,.32],K1=.045,Zw=eo(),J1=eo(),lh=eo(),Kw=new Ct,Qs=eo(),ch=eo(0,1,0),TE=[[.04,-.026,-.047],[.04,-.012,-.05]],$1=[.018,-.033,-.062];function e_(n){let e=se.bare||se.whole;j1.visible=!!se.bare,wi.visible=se.on||se.k>.02,se.k+=((se.on?1:0)-se.k)*(1-SE(-n*5));for(let a of js)a.visible=!1;if(se.lone&&!wi.visible){let a=js[0];if(a.visible=!0,a.material=a.head.material=Ua,jn(Ua,.62,.62,.62),a.position.copy(se.lone.at),a.quaternion.setFromUnitVectors(ch,se.lone.along),se.lone.beside){let r=js[1];r.visible=!0,r.material=r.head.material=Ua,r.position.copy(se.lone.at).add(se.lone.beside),r.quaternion.copy(a.quaternion)}}if(!wi.visible)return;wi.material=Me.bare.value?Ua:ey,Ua.uniforms.gain.value=se.pinch?.82:1,se.cold?jn(Ua,.62,.66,.74,.75):se.dim?jn(Ua,.46,.5,.66):se.pinch?jn(Ua,.74,.7,.68):jn(Ua);for(let a of js)a.material=a.head.material=wi.material;se.hold?.();let t=se.pinch?jw:$w,i=se.open+(e?2:0)+(se.pinch?4:0);if(i!==Yw){Yw=i;let a=e?2:0,r=wi.geometry.attributes.position,s=wi.geometry.attributes.normal,o=se.open*se.open*(3-2*se.open);for(let l=0;l<r.array.length;l++)r.array[l]=Wl[a][l]+(t[a][l]-Wl[a][l])*o,s.array[l]=Wl[1][l]+(t[1][l]-Wl[1][l])*o;r.needsUpdate=s.needsUpdate=!0}lh.copy(se.arm).normalize(),J1.copy(se.up).addScaledVector(lh,-se.up.dot(lh)).normalize(),Zw.crossVectors(J1,lh),Kw.makeBasis(Zw,J1,lh),wi.quaternion.setFromRotationMatrix(Kw),wi.position.copy(se.at).addScaledVector(lh,se.hold?0:(1-se.k)*.3),wi.updateMatrixWorld(),js.forEach((a,r)=>{if(!se.show[r])return;if(a.visible=!0,se.open>.5){if(a.position.copy(Qs.set($1[0],$1[1]-.002,$1[2]+(r?-.0125:.001))).applyMatrix4(wi.matrixWorld),se.pinch){a.position.copy(Qs.set(...Q1)).applyMatrix4(wi.matrixWorld),a.quaternion.setFromUnitVectors(ch,se.along),a.position.addScaledVector(se.along,-.004),se.head.copy(a.position).addScaledVector(se.along,.0455);return}a.quaternion.setFromUnitVectors(ch,Qs.set(-.9,0,-.42).normalize().transformDirection(wi.matrixWorld));return}let s=Qs.set(1,(se.hold?.48:.1)*(r?1:-1),-.12).normalize().transformDirection(wi.matrixWorld).clone();a.quaternion.setFromUnitVectors(ch,s),a.position.copy(Qs.set(...TE[r])).applyMatrix4(wi.matrixWorld).addScaledVector(s,-.03+.016+(se.hold&&!r?.009:0)+.034*se.pull[r])})}var t_=n=>js[n].position.clone(),n_=n=>Qs.set(0,1,0).applyQuaternion(js[n].quaternion).clone(),xs=n=>js[n].head.localToWorld(Qs.set(0,.042,0)).clone(),uh=[1.585,.7735,.545],i_=(n,e,t,i,a)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(ch,Qs.set(hh(a),0,Qu(a)))};function ga(n){for(let e of ef)e.visible=!1;n==="desk"&&i_(ef[0],...uh,2.2)}function a_(n,e){let t=ef[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(ch,Qs.copy(e).normalize())}function M0(n,e,t,i,a=0){for(let r=0;r<2;r++){let s=ef[r];s.visible=r<n,r<n&&i_(s,-.022+(n>1?r?.02:-.018:0),.0016,e+(t-e)*i,1.35+(r?.3:-.16)*(n>1?1:.3)+a*i)}}var{abs:cn,min:Fr,max:Or,exp:dh,hypot:Yl,PI:ph,floor:z8}=Math,vt={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},ye=n=>{try{navigator.vibrate?.(n)}catch{}},ry=G(0,1,0),sy={sx:.2,sy:-.42,sz:-.3},Ki=0;function hi(n,e,t,i=.55,a=ry){Tn(()=>({at:n,up:a}),e,t),Ki=q.now+i}var la=(n=.12)=>{Ki=q.now+n};async function Di(n){m.hunt&&n==="d42"&&v.at!=="d43"&&(n="d43");let e=ut[v.at].out,t=ut[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(v.at)&&!await Di("d44")||n!=="open"&&!await Di("open"))||t&&!e&&!["door","open"].includes(v.at)&&!await Di("open"))return!1;b.held&&!["desk","dial"].includes(n)&&Ss(),m.lifted&&of(),v.at!==n&&((ut[n].stand||ut[v.at].stand)&&N("cloth",{g:.25}),bn(),vt.look(n));let i=await ft(n);return i&&e&&n==="open"&&v.at==="open"&&m.phase==="night"&&vt.returned(),i&&n==="book"&&v.at==="book"&&m.phase==="night"&&vt.page(st.top),i}var AE=n=>!n.at||n.at.includes(v.at)&&v.t>.8;function ar(){b.held||(b.held=!0,b.liftedAt=q.now,b.hangAsk=0,b.ring=0,N("pick",{at:[1.72,.9,.25],g:.8}),ye(12),Tn(()=>({at:G(.012,.012,.022).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position),up:G(1,.3,.55).transformDirection(ne.matrixWorld)}),"grip","m"),Ki=1/0,vt.lift())}function Ss(){b.held&&(b.held=!1,ti(null),N("clack",{at:[1.72,.85,.25],g:.7}),la(.4),vt.hang())}function C0(){return!b.held||q.now-b.liftedAt<2.4?!1:m.talking&&!(q.now<b.hangAsk)?(b.hangAsk=q.now+3.2,ki("Tap once more to hang up",3),!1):(it(),Ss(),!0)}var _s=null,rf=n=>Al(n)+.24;function EE(n,e){return _s={i:n,turn:0,full:!1,back:!1,last:0},Ki=1/0,Tn(()=>({at:P1(n,b.dial),up:G(0,1,.3),...sy}),"point","i"),{move(t,i){let{a,r}=Xu(t,i);if(r<.014){e=null;return}if(e!==null){let s=Math.atan2(Math.sin(e-a),Math.cos(e-a));c_(Ut(_s.turn+s,0,rf(n)))}e=a},up(t){if(t.cancelled)_s.full=!1;else if(!t.moved){_s.auto=!0;return}_s.back=!0,la(.2)}}}function c_(n){let e=_s;e.turn=n,b.dial=n,cn(n-e.last)>.13&&(e.last=n,N("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>rf(e.i)-.07&&(e.full=!0,N("tap",{at:[1.71,.85,.33],g:.9}),ye(10))}function RE(n){let e=_s;if(e&&(e.auto&&(c_(Fr(rf(e.i),e.turn+n*7)),e.full&&e.turn>=rf(e.i)-.001&&(e.auto=!1,e.back=!0,la(.1))),e.back&&(e.turn=Or(0,e.turn-n*5.6),b.dial=e.turn,cn(e.turn-e.last)>.24&&(e.last=e.turn,N("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;_s=null,e.full&&vt.digit(t)}}var Ur=M1[0],bs=M1[1],to=n=>({x:650,y:qs(n)-12}),Xl=n=>{let e=Nl(n,1,st.y+.015);return e&&{u:(e.x-st.x)/st.w+.5,v:(e.z-st.z)/st.h+.5,p:e}},Fa={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},h_=()=>X.stroke||{tilt:0,hold:.3},tf=628,nf=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function oy(){let n=innerWidth>innerHeight,e=Math.tan(y1()*ph/360),t=st.w/Ur,i,a,r,s;if(n)i=.54,s=0,a=Fr(Or(innerWidth*.32,150+nf("l")),innerWidth-748*i-nf("r")),r=innerHeight-24-nf("b"),document.documentElement.style.setProperty("--margin",a+"px");else{let p=62+nf("t"),d=innerHeight-88-nf("b");i=Fr(innerWidth/668,(d-p)/850),s=384,a=innerWidth/2,r=d-.35*Or(0,d-p-860*i)}let o=1.351,l=G(0,-Math.sin(o),-Math.cos(o)),c=G(0,Math.cos(o),-Math.sin(o)),u=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(G(1,0,0),(a/innerWidth*2-1)*e*ne.aspect).addScaledVector(c,(1-2*r/innerHeight)*e),h=vs(s/Ur,898/bs).addScaledVector(f,-u);ut.decide={p:h.toArray(),at:h.clone().add(l).toArray(),look:[.05,.06,.05]}}var CE=(n=1.2)=>(oy(),ft("decide",n));function ly(){v.at==="decide"&&(oy(),v.p.set(...ut.decide.p),v.ox=v.oy=0,v.from&&v.from.b.copy(v.p))}function R0(n,e,t=0){let i=Xl(Da(n,e));if(!i)return"";let a=(c,u)=>Zs(vs(c/Ur,u/bs)),r=(c,u,f)=>Yl(c.x-u.x,c.y-u.y)/f,s=r(a(600,tf),a(700,tf),100),o=r(a(650,tf-50),a(650,tf+50),100),l=i.u*Ur;return cn(i.v*bs-tf)*o>Fr(24,62*o*.72)+t?"":l>650-Or(34,23/s)-t/s&&l<Ur+6?"box":l>44&&l<482+t/s?"name":""}var Lo={on:""};function ty(n){if(Lo.on!==n)if(Lo.on=n,Uo(),n){let e=n==="box"?[654,624]:[470,634];I0(),ot.tu=e[0]/Ur,ot.tv=e[1]/bs,ot.tup=.004}else sf()}var u_=()=>m.deciding&&!m.verdict||m.paradeChoice&&!m.morningAnswer;function IE(n){let e=R0(n.x0,n.y0),t=!!e;return t&&(ty(e),ye(8),N("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,a){t&&R0(i,a,9)!==e&&(t=!1,ty(""))},up(i){if(ty(""),!(!t||i?.cancelled||!u_())){if(m.paradeChoice)m.morningAnswer=e==="name"?"ask":"tick";else{m.verdict=e==="name"?"missing":"present";let a=to(5),r=Zs(vs(a.x/Ur,a.y/bs));X.stroke={tilt:+Ut((i.x-r.x)/60,-.3,.3).toFixed(3),hold:+Ut(q.now-n.t0,.12,1.1).toFixed(2)}}ye(18)}}}}var PE=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function cy(n,e=!1){let t=Fa;return t.base=rw([],e),t.total=n.every(i=>i),t.page=PE(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],Uo(),t.page}function Uo(n=-1,e=1){let t=Fa,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(m.deciding||m.paradeChoice)&&(i.save(),i.fillStyle=Lo.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),Lo.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),Lo.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=Lo.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=Lo.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),m.secondMark&&Kc(i,578,to(5).y,m.secondMark,"#342b26"),m.phase==="roll"&&m.verdict==="missing"&&bt(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((r,s)=>{if(r||s===n){let o=to(s);Kc(i,o.x,o.y,s===n?e:1,void 0,1,s===5&&m.phase!=="last"?h_().tilt:0)}}),t.thumb&&iw(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let r=to(5);Kc(i,r.x,r.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let s=0;s<16;s++)i.save(),i.translate(r.x+s*37%60-30,r.y+s*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let s=0;s<9;s++)i.save(),i.translate(r.x+s*29%70-35,r.y+s*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Kc(i,r.x,r.y)}t.total&&(bt(i,"8",440,904,54,"lee","#1b2450"),t.seven||bt(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&nw(i,432,886,44,"#3a3836",5),bt(i,"7",486,904,54,"lee","#3a3836"),bt(i,"1",658,904,50,"lee","#3a3836"));for(let[r,s,o]of t.drops||[]){let l=i.createRadialGradient(r,s,1,r,s,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(r,s,o*1.5,o*1.35,.3,0,7),i.fill()}let a=st.sheets.find(r=>r.canvas===t.page);a&&(a.tex.needsUpdate=!0)}var E0=G(.8,.46,.6).normalize();function f_(n,e,t=.002,i=!1){let a=vs(n,e,t);return i?Dl(a.clone().addScaledVector(E0,.1695),E0.clone().negate()):Dl(a,E0),a}var ot={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function I0(n=!0){ot.on=n,n?(ot.lay=!1,Tn(()=>({at:ot.p.clone().addScaledVector(E0,ot.rub?.07:.06),up:G(-.45,1,.25),...sy}),"pinch","i"),Ki=1/0):la(0)}function sf(){ot.on=!1,ot.lay=!0,la(0)}var af=null;function kE(){let n=m.phase==="night"&&!m.busy&&!m.corrected&&v.at==="book"&&v.t>=1&&st.top===1&&st.sheets[1]?.f<.05&&(m.reveal||m.read?.has("faizal"))&&!Zi?.h&&!Li;if(n&&!ot.on){let e=to(5);ot.offer=ot.rub=!0,ot.tu=e.x/Ur+.02,ot.tv=e.y/bs+.03,ot.tup=.012,I0()}else!n&&ot.offer&&(ot.offer=!1,Zi?.h?m.rubbing||(ot.on=ot.rub=!1,ot.lay=!0):(ot.rub=!1,sf()))}function LE(n){af={i:n,k:0},N("tick",{at:[1.46,.78,.45],g:.8})}function DE(n){Li?.alone&&(v.at==="book"&&st.top===1?p_(n):P0()),kE();let e=1-dh(-n*13);if(ot.u+=(ot.tu-ot.u)*e,ot.v+=(ot.tv-ot.v)*e,ot.up+=(ot.tup-ot.up)*e,af){let t=af;t.k=Fr(1,t.k+n*2.6);let i=to(t.i),a=Fr(1,t.k*2.6),r=Or(0,(t.k-.38)/.62),s=i.x-20+15*a+(r?33*r:0),o=i.y-2+20*a-46*r;ot.u=ot.tu=s/Ur,ot.v=ot.tv=o/bs,ot.up=6e-4,ot.tup=6e-4,Uo(t.i,t.k),t.k===1&&(Fa.ticks[t.i]=1,Uo(),af=null,ot.tup=.018)}if(ot.on)ot.p=f_(ot.u,ot.v,ot.up,ot.rub);else if(ot.lay){let t=st.sheets[st.top];t&&t.canvas===Fa.page&&t.f<.05?Dl(vs(v.at==="decide"?.915:.93,.86,.005),G(-.04,.012,-1)):Dl(vs(1.1,.86,-.012),G(.06,.01,-1))}else Dl(null,ry,!1)}var Li=null;function NE(n){let e=n.x0,t=n.y0,i=q.now,a=0,r=null,s=to(5),o={u:s.x/Ur,v:s.y/bs};return ot.offer=!1,Li={at:{...o},home:o,begun:!1,sound:0,alone:!1},m.rubbing=ot.rub=!0,I0(),ot.tup=.001,ot.tu=o.u,ot.tv=o.v,{step(l){!r&&(Li?.begun||q.now-i>.4)&&p_(l)},move(l,c){if(r)return r.move(l,c);if(!Li)return;let u=Xl(Da(l,c)),f=Yl(l-e,c-t);if(e=l,t=c,a+=f,!u)return;let h=cn(u.u-o.u)>.15||cn(u.v-o.v)>.075;if(h&&!Li.begun)return Li=null,m.rubbing=ot.rub=!1,sf(),r=m_(n),r.move(l,c);Li.at.u=Ut(u.u,o.u-.05,o.u+.05),Li.at.v=Ut(u.v,o.v-.03,o.v+.03),!h&&(Li.begun||a+(m.scrubs||0)>(cn(l-n.x0)>cn(c-n.y0)?12:42))&&d_(Fr(f,40)/700)},up(l){if(r)return r.up(l);Li&&(Li.begun||(m.scrubs=(m.scrubs||0)+a,N("tap",{at:[1.46,.78,.47],g:.3}),vt.dab()),m.rub>.5&&!m.corrected&&!l?.cancelled?Li.alone=!0:P0())}}}function P0(){Li=null,m.rubbing=ot.rub=!1,m.corrected||sf()}function d_(n){if(m.corrected||m.busy||m.phase!=="night")return;let e=Li;e.begun||(e.begun=!0,vt.pull("rub")),m.rub=Fr(m.rubMax??1,m.rub+n),Fa.ticks[5]=0,Fa.smudge=Or(.1,m.rub),Uo(),q.now>e.sound&&(e.sound=q.now+.17,N("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),m.rub>=1&&(m.corrected=!0,P0(),vt.rubbed())}function p_(n){let e=Li;if(!e)return;if(m.busy||m.phase!=="night"){P0();return}let t=q.now*15;ot.tu=e.at.u+.03*Math.sin(t),ot.tv=e.at.v+.012*Math.sin(t+.5),d_(n*(e.alone?.36:.27))}function m_(n){let e=st,t=e.sheets.length-1,i=0,a=null,r=!1,s=n.y0,o=Xl(Da(n.x0,n.y0));return{step(){r||i||!o||e.top<2||m.phase!=="night"||v.at!=="book"||v.t<1||q.now-n.t0<.3||(r=!0,ye(8),it(),r_(o.v),ft("reading",.45))},move(l,c){if(r){ut.reading.v=Ut(ut.reading.v-(c-s)/innerHeight*.8,.16,.86),s=c,r_(ut.reading.v),v.at==="reading"&&v.t>=1?v.p.set(...ut.reading.p):v.from&&v.from.b.set(...ut.reading.p);return}let u=(n.y0-c)/(innerHeight*.34);if(!i&&cn(u)>.03){if(i=u>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}a=i>0?e.sheets[e.top]:e.sheets[e.top-1],a.held=!0,N("page",{at:[1.4,.78,.45],g:.55,rate:.95}),Tn(()=>({at:vs(.8,Ut(.97-a.f*1.5,-.3,.97),.012+.1*Math.sin(ph*Ut(a.f))),up:G(-.2,1,.2),...sy}),"pinch","i"),Ki=1/0}a&&(a.to=i>0?Ut(u):Ut(1+u))},up(l){if(r){ft("book",.45);return}if(a){a.held=!1;let c=i>0?a.to:1-a.to;!l.cancelled&&c>.22?(Ll(i),vt.page(e.top)):a.to=i>0?0:1,la(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=Xl(Da(l.x,l.y));c&&c.v>.55&&e.top<t?(Ll(1),N("page",{at:[1.4,.78,.45],g:.55}),vt.page(e.top)):c&&c.v<.2&&e.top>1&&(Ll(-1),N("page",{at:[1.4,.78,.45],g:.55}),vt.page(e.top))}}}}function r_(n){let e=Math.tan(y1()*ph/360),t=st.w*(ne.aspect>1?1.06:.86),i=Or(.13,t/(2*e*ne.aspect)),a=vs(ne.aspect>1?.5:.46,n);ut.reading.v=n,ut.reading.p=[a.x,a.y+i,a.z+.012],ut.reading.at=a.toArray()}var Rt=null,iy=new H,s_=new Ht;function ql(n){let e=Yn[n];if(Rt)return;Rt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},qe.attach(e),Rt.p1=e.position.clone(),Rt.q1=e.quaternion.clone(),m.lifted=n,N("page",{g:.35,rate:1.25});let t=Ws[n].w,i=Ws[n].h,a=Math.tan(ne.fov*ph/360);Rt.d=Or(t/(2*a*ne.aspect*.74),i/(2*a*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),Tn(()=>({at:G(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:G(.5,.45,.7).transformDirection(ne.matrixWorld)}),"pinch","t"),Ki=1/0,vt.find(n)}function of(){!Rt||!Rt.to||(Rt.to=0,la(.05),N("page",{g:.25,rate:1.1}))}function zE(n){if(!Rt)return;Rt.k+=(Rt.to-Rt.k)*(1-dh(-n*8));let e=lt(Rt.k),t=Rt.m;iy.set(0,.012+.002*Math.sin(q.now*1.3),-Rt.d).applyMatrix4(ne.matrixWorld),s_.copy(ne.quaternion),Rt.to||(Rt.parent.updateWorldMatrix(!0,!1),Rt.p1.copy(Rt.p0).applyMatrix4(Rt.parent.matrixWorld),Rt.parent.getWorldQuaternion(Rt.q1),Rt.q1.multiply(Rt.q0)),t.position.lerpVectors(Rt.p1,iy,e),t.quaternion.slerpQuaternions(Rt.q1,s_,e),!Rt.to&&Rt.k<.02&&(Rt.parent.add(t),t.position.copy(Rt.p0),t.quaternion.copy(Rt.q0),t.material.uniforms.probe.value.copy(Rt.pr),Rt=null,m.lifted=null)}var UE=(n,e)=>{let t=Nl(Da(n,e),2,.006);return t?G(Ut(t.x,-.4,.42),Ut(t.y,.5,1.95),.004):G(0,1.3,.004)};function FE(n){let e=UE(n.x0,n.y0),t=q.now,i=!1,a=!1;return Tn(()=>({at:e,up:ry,sx:.22,sy:-.34}),"fist","k"),Ki=1/0,{step(){if(!i&&!a&&q.now-t>.34){i=!0,m.pressing=!0,ut.press.p[0]=Ut(e.x+.14,-.26,.3),ut.press.at[0]=Ut(e.x-.12,-.45,.3);let r=G(Ut(e.x,-.36,.3),Ut(e.y,1.12,1.42),.032);Tn(()=>({at:r,up:G(0,.25,1),arm:G(.42,-.75,.55)}),"palm","p"),N("cloth",{g:.3}),ft("press",.7),vt.press(!0)}},move(r,s,o,l){if(i)g1(o*.5,l*.5);else if(Yl(r-n.x0,s-n.y0)>22&&q.now-t<.3)return a=!0,bn(),"look"},up(r){a=!0,i?(m.pressing=!1,vt.press(!1),la(.05),v.at==="press"&&(m.choiceReady&&!m.opened&&!m.corrected?ft("choice",1.35):ft("door",.6))):v.at==="door"&&!r.cancelled&&(nt.tap=1,N("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),b.rattle=Or(b.rattle,.12),ye(14),la(.5),vt.knock(q.now))}}}var OE=()=>G(-.385+b.bolt*.083,1.15,.058),fh={at:[-.38,1.15,.05]};function BE(n){let e=Nl(Da(n.x0,n.y0),2,.05)?.x??0,t=b.bolt,i=b.bolt,a=b.bolt,r=0,s=b.bolt,o=q.now;m.bolting=!0,Tn(()=>({at:OE(),up:G(.1,1,.25)}),"pinch","i"),Ki=1/0,N("bolt_move",{...fh,g:.35,rate:1.2});let l=u=>{let f=b.bolt;b.bolt=u,cn(u-a)>.16&&(a=u,N("bolt_move",{...fh,g:.7,rate:.92+Math.random()*.16}),ye(8)),(u===0&&f>0||u===1&&f<1)&&(N("bolt_clack",{...fh,g:1}),ye(22))},c=!1;return{step(u){if(c||!m.siege||!b.bolt||i>.97||q.now-o<.15)return;let f=Or(0,b.bolt-.42*u);t-=b.bolt-f,l(f),s=f},move(u){cn(u-n.x0)>6&&(c=!0);let f=Nl(Da(u,n.y0),2,.05);if(!f||!c)return;let h=t+(f.x-e)/.083*.82;!m.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=Ut(h,0,m.allowBolt?1:Or(.46,i)),r*(h-s)>0?s=h:cn(h-s)>.07&&(r=Math.sign(h-s),s=h),l(h)},up(u){if(m.bolting=!1,la(.15),!c&&!u?.cancelled&&m.checkDoor&&!m.doorKnows&&!m.reveal&&q.now-o<.34){N("knock_me",{...fh,g:1}),ye(14),b.rattle=.12,vt.knock(q.now);return}!m.allowBolt&&c&&b.bolt>i&&!u?.cancelled&&(N("rattle",{...fh,g:.6}),vt.locked("bolt"));let f=b.bolt,h=!m.allowBolt||u?.cancelled?f>.95&&m.allowBolt?1:0:f>.97?1:f<.1||r<=0?0:f>.4?1:0;h!==f&&(N("bolt_clack",{...fh,g:.9}),ye(18)),b.bolt=h,h||(b.creep=0),h===1&&i<.97&&vt.unbolt()}}}function VE(n){let e=0,t=!1,i=()=>{t||(t=!0,la(.25),ye(10),vt.push())},a=()=>{M0(1,.3,.16,e)};return a(),Tn(()=>({at:G(-.022,.012,.335-.14*e),up:G(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),Ki=1/0,N("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||a()},move(r,s){t||(e=Ut((n.y0-s)/(innerHeight*.16)),e>=1&&i())},up(r){!t&&!r?.cancelled&&i()}}}function HE(){let n=q.now,e=b.bolt>.9&&m.allowBolt,t=!1,i=0;Tn(()=>({at:G(-.33,.995-.03*b.handle,.05),up:G(0,.5,1)}),"grip","m"),Ki=1/0;let a=()=>{t||(t=!0,vt.open())};return{step(){t||(b.handle=Fr(1,b.handle+.2),e?q.now-n>.3&&a():q.now>i&&(i=q.now+1.1,b.rattle=.7,N("rattle",{at:[-.35,1,.04],g:.7}),ye([10,40,10]),vt.locked()))},move(){},up(r){la(.3),e&&!r.cancelled&&a()}}}var ws=null,ay=.98;function No(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=ay+(t-ay)*n.scale.x,n.scale.y=1+.1*Math.sin(e*ph),n===ae.ravicover&&GE(n.visible,e)}function GE(n,e){let t=ae.kitbag;t.position.y=b.bagY-(n?.1*(1-lt(Ut(e*1.3))):0),n&&(t.visible=e>.08)}function WE(n){ws=null;let e=ae.ravishape.visible?ae.ravishape:ae.ravicover,t=0,i=!1;Tn(()=>({at:G(2.38-1.2*t,.9-.12*t,2.42),up:G(0,1,0)}),"grip","m"),Ki=1/0;let a=0,r=Fr(170,innerHeight*.24);function s(){i=!0,la(.1),No(e,0),vt.pull(e===ae.ravishape?"shape":"cover")}return{move(o,l){i||(t=Ut(Yl(o-n.x0,l-n.y0)/r),cn(t-a)>.3&&(a=t,N("blanket",{at:[1.7,.8,2.5],g:.6})),No(e,lt(t)*.9),t>=1&&s())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return s();o?.cancelled||(vt.tug?.(),t<.3&&(t=.45,N("blanket",{at:[1.7,.8,2.5],g:.55}),No(e,lt(t)*.9),ye(9))),la(.1),ws={o:e,k:lt(t)*.9}}}}}var Kn=(...n)=>e=>si(e,n),ny=new Ht,T0=new H,A0=new H,Do=(n,e=.012)=>t=>{let i=Yn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(ny).invert(),T0.copy(t.origin).sub(iy.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(ny),A0.copy(t.direction).applyQuaternion(ny);let a=-T0.z/A0.z;if(!(a>0))return null;let r=T0.x+A0.x*a,s=T0.y+A0.y*a;return cn(r)>=Ws[n].w/2+e||cn(s)>=Ws[n].h/2+e?null:n.startsWith("p_str")?a-.05:.01+a*.001},mh=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],a)=>({n:i,i:a,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),qE=()=>m.phase==="night",Ft=()=>qE()&&!m.busy,g_=()=>Ft()&&b.door<.15,o_=()=>g_()||m.morning===1&&b.door<.15,y_=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function XE(n,e,t){let i=n>=4,a="padlock"+n;if(ut[a]||(ut[a]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await Di(a)||!Ft())return;hi(G(e,.99,t),"pinch","i",.54),N("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),ye(14),vt.find("padlock"+n);let r=m.triedLocks||=new Set;if(r.add(n),r.size!==2||m.lockEcho||(m.lockEcho=!0,await R(1.3),!Ft()||v.at!==a||m.ringing||m.siege))return;let[s,o]=y_[[...r][0]];N("rattle",{at:[s,1,o],g:1.4,ref:3,rate:.87}),$e("(The first padlock rattles again.)","",2.5,2)}async function YE(){if(!(!await Di("drawer")||!Ft())&&(hi(G(1.72,.655,.69),"grip","m",.6),N("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),ye([15,65,18]),vt.find("drawer"),v.shake=.12,$e("(The drawer sticks.)","",1.6,2),await R(.82),!(!Ft()||v.at!=="drawer"||m.ringing||m.siege)&&!m.drawerEcho)){m.drawerEcho=!0;for(let n=0;n<2;n++)N("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await R(.4);$e("(Two knocks from inside the drawer.)","",2.8,2)}}function ZE(n){if(m.watch!=="drop")return null;let e=!1;return{move(){},step(){if(m.watch!=="drop"||n.moved||m.reported)return;let t=q.now-n.t0;t>.32&&!e&&(e=!0,ye(9),ki("Keep holding to report Ravi missing",1/0)),t>=.85&&(m.reported=!0,ye(24))},up(){m.watch!=="drop"||m.reported||(n.cancelled||n.moved||q.now-n.t0>.32?vt.retryCall():Ss())}}}var KE=()=>[.125,.055,-.05].map(n=>se.at.clone().addScaledVector(se.arm,-n)),JE=(n,e)=>{let t=KE();return qu(n,e,t)<Ut(Wu(t[1],.062),38,88)};function $E(){Ki=1/0,Tn(()=>({at:se.at.clone().addScaledVector(se.arm,-.1).addScaledVector(se.up,.01),up:G(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var zo=[{id:"drawer",when:Ft,hit:Kn(1.72,.65,.675,.43,.13,.055),tap:YE},...y_.map(([n,e],t)=>({id:"padlock"+t,when:Ft,hit:Kn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>XE(t,n,e)})),{id:"checkHand",exact:!0,when:()=>m.checkHand,hit:(n,e,t)=>X.assist||JE(e,t)?.001:null,grab:()=>(m.openingHand=!0,$E(),ye(9),{move(){},up(n){X.assist&&!n.cancelled||(m.openingHand=!1,la(.2))}})},{id:"offHand",when:()=>m.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>m.answerNow,hit:()=>0,tap:()=>{m.triedAnswer=!0,m.answerNow=!1,ye(12)}},{id:"watchPhone",when:()=>m.watch==="lift"||m.watch==="drop",hit:Kn(1.72,.87,.26,.36,.28,.34),grab:ZE,tap:()=>{m.watch==="lift"&&ar()}},{id:"tapping",when:()=>m.tapping&&b.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&m.tapping&&m.taps.length<3&&b.held&&q.now-n.t0>=.8&&(e=!0,ye(18),Ss())},up(t){e||t.cancelled||t.moved||!m.tapping||!b.held||m.taps.length>=3||(nt.tap=.8,N("tap",{via:"phone",g:1.6,rate:.8}),ye(12),vt.tapped(q.now),ki(["","Two more taps","One more tap","Listen"][m.taps.length],1/0))}}}},{id:"match",when:()=>Ft()&&m.phase==="night"&&m.match==="desk"&&(m.tested||["desk","book","dial"].includes(v.at)),hit:n=>si(n,[uh[0],uh[1],uh[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(v.at)&&!await Di("desk")||m.opened||m.reveal||m.match!=="desk"||(hi(G(...uh),"pinch","i",.5,G(.3,1,.2)),vt.take())}},{id:"push",when:()=>Ft()&&m.match==="pocket",at:["gap"],hit:()=>.001,grab:VE},{id:"title",when:()=>m.phase==="title",hit:()=>0,tap:()=>vt.title()},{id:"putback",when:()=>Rt&&Rt.to,hit:()=>0,tap:of},{id:"decision",exact:!0,when:u_,at:["decide"],hit:(n,e,t)=>R0(e,t)?.001:null,grab:IE},{id:"tick",when:()=>m.phase==="roll"||m.phase==="last"&&v.at==="book",at:["book"],hit:n=>{let e=Xl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*bs+12-qs(0))/62);return t<0||t>7||e.v<.26?null:(zo.row=t,.01)},tap:()=>vt.tick(zo.row)},{id:"rub",when:()=>m.phase==="night"&&Ft()&&!m.corrected&&st.sheets[st.top]?.canvas===Fa.page&&st.sheets[st.top].f<.05,at:["book"],hit:n=>{let e=Xl(n),t=to(5);return e&&cn(e.u-t.x/Ur)<.12&&cn(e.v-t.y/bs)<.052?.01:null},grab:NE},{id:"page",when:()=>Ft()&&m.phase!=="last",at:["book"],hit:Kn(1.4,.78,.475,.26,.04,.36),grab:m_},{id:"book",when:()=>Ft()&&v.at!=="book",hit:n=>v.at==="choice"?si(n,[1.39,.78,.48,.62,.36,.52]):si(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Ft()||m.watch==="dial")&&!_s&&!(m.ringing&&!b.held),at:["dial"],hit:n=>{let{r:e}=Xu(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Xu(n.x0,n.y0),t=-1,i=.3;for(let a=0;a<10;a++){let r=cn(e.a-Al(a));r=Fr(r,cn(r-2*ph)),r<i&&(i=r,t=a)}return t<0||e.r>.064?null:(b.held||ar(),EE(t,e.a))}},{id:"phone",when:Ft,hit:Kn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(b.held){C0();return}if(ye(8),v.at==="dial"||m.ringing&&v.at==="desk")ar();else{let n=m.ringing;await Di(n?"desk":"dial")&&(n||m.ringing)&&ar()}}},{id:"torch",when:()=>Ft()&&!b.torch,hit:Kn(1.94,.77,.48,.17,.12,.22),tap:async()=>{v.at!=="desk"&&v.at!=="dial"&&!await Di("desk")||(b.torch=!0,b.torchOn=!0,N("torch",{g:.7}),N("cloth",{g:.3}),ye(12),vt.find("torch"))}},{id:"leaf",when:()=>Ft()&&b.doorTo>.5&&b.door>.7,at:["open","door"],hit:Kn(.43,1.03,.45,.12,2.02,.92),tap:()=>{hi(G(.4,1,.8),"palm","p",.5),vt.shut()}},{id:"follow",at:["hall"],when:()=>Ft()&&m.hunt?.state==="lure",hit:n=>si(n,[m.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Ft()&&b.door>.7,at:["open","door"],hit:Kn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Ft()&&b.door>.7&&ut[v.at].out,hit:Kn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Ft,at:["d"+n],hit:Do("p_str"+n,.02),tap:()=>{let e=Yn["p_str"+n].position;hi(G(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),N("tap",{at:[e.x,e.y,e.z],g:.4}),vt.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Ft()&&ut[v.at].out,hit:Kn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(v.at!=="d"+n){Di("d"+n);return}let e=ut[v.at].at[0]+.5;hi(G(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)N("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});vt.other(n)}})),{id:"bolt",when:o_,at:["door"],hit:n=>{let e=si(n,[-.385+b.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:BE},{id:"handle",when:o_,at:["door"],hit:n=>{let e=si(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:HE},{id:"switch",when:Ft,at:["door","lockRavi","orders"],hit:Kn(-.66,1.32,.02,.13,.17,.06),tap:()=>{hi(G(-.65,1.32,.035),"point","i",.5),N("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),vt.switch()}},{id:"gap",when:g_,at:["door"],hit:Kn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Ft,at:["door"],hit:n=>b.door<.1?si(n,[0,1.15,0,.92,1.8,.03]):null,grab:FE},{id:"knockout",when:()=>m.shutOut,hit:n=>si(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=G(Ut(Da(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);hi(e,"fist","k",.5),N("knock_me",{at:[e.x,1.3,-.1],g:1}),b.rattle=.12,ye(14),vt.knock(q.now)}},{id:"door",when:()=>Ft()&&v.at!=="door"&&!ut[v.at].out&&b.door<.7,hit:Kn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Ft()&&!["door","open"].includes(v.at)&&!ut[v.at].out&&b.door>.7,hit:Kn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Ft()&&!b.held,at:["desk","dial"],hit:Do("p_card",.012),tap:()=>ql("p_card")},{id:"lever",when:Ft,at:["desk","dial"],hit:Kn(1.575,1.66,.02,.12,.26,.08),tap:()=>{N("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),ye(8),vt.lever()}},{id:"orders",when:Ft,hit:Kn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_photo"].map(n=>({id:n,when:()=>Ft()&&cn(b.lockRavi)>1,at:["lockRavi"],hit:Do(n,.026),tap:()=>ql(n)})),{id:"p_birthday",when:()=>Ft()&&cn(b.lockRavi)>1,at:["lockRavi"],hit:Do("p_birthday",.03),tap:()=>ql("p_birthday")},{id:"p_cig",when:()=>Ft()&&cn(b.lockLee)>1,at:["lockLee"],hit:Do("p_cig",.03),tap:()=>ql("p_cig")},{id:"boots",when:()=>Ft()&&cn(b.lockLee)>1,at:["lockLee","low"],hit:Kn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{v.at!=="low"&&!await Di("low")||(hi(G(-1.52,.2,.46),"point","i",.9),N("drip",{at:[-1.5,.2,.4],g:.8}),vt.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Ft,hit:Kn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(v.at!==n){let t=!["lockRavi","lockLee","low"].includes(v.at);if(!await Di(n))return;if(cn(b[n+"To"])>1||t&&m.found.size<1){n==="lockRavi"&&cn(b.lockRaviTo)>1&&Te(-.76,1.27,.5,.9);return}}cn(b[n+"To"])<1?jE(n,e):n==="lockRavi"&&(N("page",{g:.25}),Te(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Ft()&&!m.bare,at:["bed"],hit:Kn(1.95,.68,2.55,1.95,.6,1),grab:WE},{id:"bedRavi",when:Ft,hit:Kn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...mh.map(n=>({id:"sleep",when:Ft,hit:Kn(...n.box),tap:async()=>{Yl(ne.position.x-n.at[0],ne.position.z-n.at[2])>2.9?await Di(n.at[2]>4?"aisle":"bed")&&Te(...n.at):vt.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Ft,hit:Kn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Fo=n=>zo.unshift(...n),hy=n=>{let e=new Set(n);for(let t=zo.length;t--;)e.has(zo[t].id)||zo.splice(t,1)};function jE(n,e){let t=cn(b[n+"To"])<1;b[n+"To"]=t?2.6*(b.lockSign||1):0,hi(G(e+.22,1.15,.56),"pinch","i",.5),N(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),vt.noise?.([e,1.2,.5]),ye(12),t&&(vt.find(n),n==="lockRavi"&&Te(-.76,1.27,.5,.9))}var QE=["door","lockRavi","third","him","aisle","window","desk"];function eR(n,e){let t=Nl(Da(n,e),1,0);if(t&&ut[v.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||cn(t.x)>2.9)return null;let i=null,a=9;for(let r of QE){let s=Yl(ut[r].p[0]-t.x,ut[r].p[2]-t.z);s<a&&(a=s,i=r)}return i}var tR=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function v_(n,e){let t=null,i=1/0;for(let[a,r,s]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Da(n+a,e+r);for(let l of zo){if(l.exact&&(a||r)||m.phase==="night"&&ut[v.at].out&&!tR.has(l.id)||l.when&&!l.when()||l.at&&!AE(l))continue;let c=l.hit(o,n+a,e+r);c==null||c!==c||c+s<i&&(i=c+s,t=l)}if(t&&!a&&!r)break}return t}function l_(n){b.held&&!C0()||Di(n)}var Zi=null;function uy(n,e,t,i){if(vt.any(),Zi){if(!i)return;Oo(Zi.id)}let a={id:n,x:e,y:t,x0:e,y0:t,t0:q.now,moved:!1,h:null,target:null,trip:v.trip};if(Zi=a,b.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(v.at)){a.target={tap(){b.torchOn=!b.torchOn,N("torch",{g:.6,rate:b.torchOn?1:.92}),ye(8)}};return}a.target=v_(e,t),Ao("tap",{scene:m.phase,at:[+(e/innerWidth).toFixed(2),+(t/innerHeight).toFixed(2)],hit:a.target?.id||null,meant:Vw()}),a.target?.grab&&(a.h=a.target.grab(a),a.h?.down?.(e,t))}function fy(n,e,t){let i=Zi;if(!i||i.id!==n)return;let a=e-i.x,r=t-i.y;i.x=e,i.y=t,Yl(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,a,r)==="look"&&(i.h=null,i.target=null):i.moved&&m.phase!=="title"&&(v.grab=!0,g1(a,r))}function dy(n){let e=Zi;if(!e||e.id!==n)return;if(Zi=null,v.grab=!1,!e.moved&&!e.h&&!m.opened&&["d42","d43"].includes(v.at)&&(m.hunt?.calls||m.hunt?.state==="retreat"||q.now<m.backBy)&&!e.target?.id?.startsWith("count")){Di("open");return}if(e.h){e.h.up(e);return}if(e.trip!==v.trip)return;if(e.moved){let i=ut[v.at].up;i&&v.t>=1&&Ft()&&cn(e.x-e.x0)>innerWidth*.3&&cn(e.x-e.x0)>cn(e.y-e.y0)*1.3&&l_(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==v.at&&Di(t.go);else if(Ft()){let i=eR(e.x,e.y),a=ut[v.at].up;a?l_(a):b.held?C0():i&&i!==v.at&&Di(i)}}}var Oo=n=>{if(Zi&&(n==null||n===Zi.id)){let e=Zi;Zi=null,v.grab=!1,e.cancelled=!0,e.h?.up(e)}};function py(n){Zi?.h&&Zi.trip!==v.trip&&Oo(),Zi?.h?.step?.(n),RE(n),DE(n),zE(n),b.handle>.01&&(b.handle*=dh(-n*5)),ws&&(ws.k*=dh(-n*7),No(ws.o,ws.k),ws.k<.01&&(No(ws.o,0),ws=null)),b.boltTurn=(b.boltTurn||0)+((m.bolting?.5:0)-(b.boltTurn||0))*(1-dh(-n*12)),pn.muffle+=((m.pressing?1:v.at==="gap"?.7:v.at==="door"?.25:0)-pn.muffle)*(1-dh(-n*6)),pn.inside=lt(cn(b.door)/1.2),q.now>Ki&&(bn(),Ki=1/0)}function k0(){Zi=null,Lo.on="",_s=null,af=null,ws=null,Ki=0,ga(""),ot.on=ot.lay=ot.rub=ot.offer=!1,Li=null,b.dial=0,Rt&&(Rt.m.material.uniforms.probe.value.copy(Rt.pr),Rt.parent.add(Rt.m),Rt.m.position.copy(Rt.p0),Rt.m.quaternion.copy(Rt.q0),Rt=null),m.lifted=null,bn(),b.held=!1}var Jn=(...n)=>new H(...n),L0={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},D0={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function vy([n,e,t,i]){let a=Jn(...t).normalize(),r=Jn(...i).cross(a).normalize(),s=a.clone().cross(r);return{origin:Jn(...n),pivot:Jn(...e),axes:new At().set(a.x,r.x,s.x,a.y,r.y,s.y,a.z,r.z,s.z)}}var ca=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function nR(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),a=new Map,r=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);a.has(c)||a.set(c,l),i[l]=a.get(c)}for(let l=0;l<t.length;l+=3){let c=r(t[l]);i[r(t[l+1])]=c,i[r(t[l+2])]=c}let s=new Map;for(let l=0;l<e.count;l++){let c=r(l);s.has(c)||s.set(c,{count:0,at:Jn()});let u=s.get(c);u.count++,u.at.add(Jn().fromBufferAttribute(e,l))}for(let l of s.values())l.at.divideScalar(l.count);let o=[...s.values()].sort((l,c)=>c.count-l.count);return{at:l=>s.get(r(l)),cloth:o[0],head:o[1]}}var x_={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},gy=Jn(0,1,0);function iR(n,e){let[t,i,a]=x_[e],r=Jn(...t),s=i*Math.PI/180,o=d=>d.clone().sub(r).applyAxisAngle(gy,-s);if(e==="slump")return o;let l=[],c=[],u=[],f=[];for(let d of[-1,1]){let x=l.length/3;for(let g=0;g<=6;g++)for(let y=0;y<=6;y++){let S=g/6,C=y/6,M=d*(.01+.049*S+C*(.052-.018*S)),_=.032*S-.062*C*(1-S)-.018*C*S,E=a-.076*S*S+.011*Math.sin(C*Math.PI)-.014*C*S+.002,w=Jn(M,_,E).applyAxisAngle(gy,s).add(r);if(l.push(...w.toArray()),c.push(C,S),f.push(M,_,E,4),g&&y){let T=x+g*7+y;u.push(T-8,T-7,T,T-8,T,T-1)}}}let h=new yi;h.setAttribute("position",new $t(new Float32Array(l),3)),h.setAttribute("uv",new $t(new Float32Array(c),2)),h.setAttribute("prop",new $t(new Float32Array(l.length/3*4),4)),h.setAttribute("anatomy",new $t(new Float32Array(f),4)),h.setIndex(u),h.computeVertexNormals();let p=new We(h,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var aR=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:Jn(...n),x:Jn(...e),y:Jn(...t),z:Jn(...e).cross(Jn(...t)).normalize()}));function rR(n,e,t){let{c:i,x:a,y:r,z:s}=aR[e],o=n.clone().sub(i),l=o.dot(r),c=ca(-.006,.075,o.dot(a)),u=t*c*(e?1:.16+.84*ca(.012,.043,l));n.addScaledVector(s,-.034*u).addScaledVector(a,-.021*u).addScaledVector(r,-.26*l*c);let f=(1-ca(-.061,-.034,l))*(1-ca(-.01,.013,o.dot(a)));n.addScaledVector(r,.023*f*t).addScaledVector(a,.012*f*t)}var yy=new WeakMap;function xy(n,e,t,i){let{geometry:a,material:r}=n,s=a.attributes.position;if(yy.has(a))throw Error("Use makeRecruit for a second character");yy.set(a,{pose:e,positions:s.array.slice()});let{origin:o,axes:l}=vy(D0[e]),c=l.clone().transpose(),u=iR(n,e),f=nR(a),h=new Float32Array(s.count*4),p=Jn(),d=Jn(),x=Jn();for(let g=0;g<s.count;g++){p.fromBufferAttribute(s,g),d.copy(p).sub(o).applyMatrix3(c);let{x:y,y:S,z:C}=d,M=Math.abs(y),_=f.at(g),E=0;if(_===f.head){E=1;let w=ca(.04,.096,-S),T=ca(-.068,.008,C),U=1-ca(.009,.023,M),D=w*(1-ca(.012,.048,M)),B=(t.jaw-1)*w+(t.cheek-1)*(1-ca(.015,.062,Math.abs(S+.033)));x.set(y*B,-t.chin*D,t.chin*D+(t.nose-1)*Math.max(0,C-.018)*U*(1-ca(.03,.05,Math.abs(S+.032)))+t.brow*(1-ca(.006,.021,Math.abs(S-.02)))),p.addScaledVector(x.applyMatrix3(l),T*ca(-.142,-.112,S))}else if(_===f.cloth){E=2,d.copy(u(p));let w=(1-ca(.12,.22,Math.abs(d.y+.09)))*(1-ca(.16,.25,Math.abs(d.x)))*(1-ca(.13,.21,d.z)),T=.0028*Math.sin(162*d.y+19*d.x+1.5*Math.sin(44*d.x));x.set(d.x*(t.build-1),0,T),p.addScaledVector(x.applyAxisAngle(gy,x_[e][1]*Math.PI/180),w)}else e==="sit"&&_.count>550&&_.at.z>.32?(E=5,rR(p,_.at.y<.3?1:0,t.fingerCurl)):_.count>500&&_.count<1300&&e!=="slump"?E=5:_.count<100&&Math.abs(S)<.042&&M<.068&&C>-.02&&(E=3,x.copy(_.at).sub(o).applyMatrix3(c).y>.014&&p.addScaledVector(x.set(0,0,-.022).applyMatrix3(l),1));s.setXYZ(g,p.x,p.y,p.z),h.set([d.x,d.y,d.z,E],4*g)}s.needsUpdate=!0,a.computeBoundingSphere(),a.setAttribute("anatomy",new $t(h,4)),r.defines.RECRUIT=1,Object.assign(r.uniforms,{portrait:{value:i},eyeMap:{value:Jn(...t.eyes)},mouthMap:{value:Jn(...t.mouth)},complexion:{value:Jn(...t.skin)},crop:{value:Jn(...t.hair)},hairline:{value:t.hairline},fabric:{value:Jn(...t.shirt)}}),r.needsUpdate=!0}function w_(n,e={},t=n.material.uniforms.portrait?.value){let i=yy.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let a=n.geometry.clone();a.attributes.position.array.set(i.positions),a.setDrawRange(0,a.index.count);let r=n.material,s=new r.constructor({glslVersion:r.glslVersion,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,defines:{...r.defines},side:r.side,uniforms:{...r.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])s.uniforms[l]&&(s.uniforms[l]={value:new Float32Array(s.uniforms[l].value.length)});s.uniforms.probe={value:r.uniforms.probe.value.clone()},s.uniforms.gain={value:r.uniforms.gain.value};let o=new We(a,s);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),xy(o,i.pose,{...L0,...e},t),o}var no=(n=0,e=0,t=0)=>new H(n,e,t),N0=()=>new Ht;function __(n){let e=n.map(L=>L[0]),t=Object.fromEntries(e.map((L,V)=>[L,V])),i=n.map(L=>L[1]),a=n.map(L=>no(L[2],L[3],L[4])),r=e.map(N0),s=a.map(L=>L.clone()),o=new Float32Array(e.length*16),l=no(),c=no(),u=no(),f=no(),h=N0(),p=N0(),d=new Ct,x=new Ka,g=(L,V)=>a[t[L]].distanceTo(a[t[V]]),y={},S={L:!1,R:!1};for(let L of"LR"){let V=a[t["hand"+L]],K=a[t["idxa"+L]],ee=a[t["fina"+L]],$=K.clone().add(ee).multiplyScalar(.5).sub(V).normalize(),ce=K.clone().sub(ee);ce.addScaledVector($,-ce.dot($)).normalize();let J=no().crossVectors($,ce),he=a[t["thub"+L]].clone().sub(V);J.dot(he)<0&&J.negate();let Ce=no().crossVectors($,J).normalize();y[L]={curl:Ce,x:Ce,f:$,n:J,inv:new Ct().makeBasis(Ce,$,J).transpose()}}let C=L=>{let V=t[L],K=i[V];return K<0?s[V]:s[V].copy(a[V]).sub(a[K]).applyQuaternion(r[K]).add(s[K])},M=(L,V)=>(r[t[L]].copy(V),C(L)),_=L=>M(L,r[i[t[L]]]),E=(L,V,K,ee)=>{u.copy(K).applyQuaternion(V),p.setFromUnitVectors(u,ee),L.multiplyQuaternions(p,V)};function w(L,V,K,ee,$,ce){l.copy(ee).sub(L);let J=l.length(),he=(V+K)*.998;J>he&&(J=he),J<.05&&(J=.05),l.normalize();let Ce=(V*V-K*K+J*J)/(2*J),Fe=Math.sqrt(Math.max(0,V*V-Ce*Ce));return c.copy($).addScaledVector(l,-$.dot(l)).normalize(),ce.copy(L).addScaledVector(l,Ce).addScaledVector(c,Fe),f.copy(L).addScaledVector(l,J)}let T={};for(let L of"LR")for(let[V,K]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])T[V+L]=a[t[K+L]].clone().sub(a[t[V+L]]).normalize();let U=no(),D=no(),B=[g("thighL","shinL"),g("shinL","footL")],Y=[g("armL","foreL"),g("foreL","handL")];return{I:t,W:r,P:s,rest:a,out:o,away:S,place:C,set:M,follow:_,legs:B,arms:Y,turn:(L=0,V=0,K=0,ee="YXZ")=>N0().setFromEuler(x.set(L,V,K,ee)),leg(L,V,K,ee){let $=C("thigh"+L);D.copy(w($,B[0],B[1],V,ee,U)),h.copy(r[t.hips]).slerp(K,.5),E(r[t["thigh"+L]],h,T["thigh"+L],l.copy(U).sub($).normalize()),C("shin"+L),E(r[t["shin"+L]],h,T["shin"+L],l.copy(D).sub(s[t["shin"+L]]).normalize()),M("foot"+L,K),_("toe"+L)},arm(L,V,K){let ee=C("arm"+L);D.copy(w(ee,Y[0],Y[1],V,K,U)),h.copy(r[t["clav"+L]]),E(r[t["arm"+L]],h,T["arm"+L],l.copy(U).sub(ee).normalize()),C("fore"+L),E(r[t["fore"+L]],r[t["arm"+L]],T["fore"+L],l.copy(D).sub(s[t["fore"+L]]).normalize()),r[t["twist"+L]].copy(r[t["fore"+L]]),C("twist"+L),r[t["hand"+L]].copy(r[t["fore"+L]]),C("hand"+L)},axes:L=>y[L],palm(L,V,K){let ee=l.copy(V).normalize(),$=c.copy(K).addScaledVector(ee,-K.dot(ee)).normalize();d.makeBasis(u.crossVectors(ee,$),ee,$).multiply(y[L].inv),r[t["hand"+L]].setFromRotationMatrix(d);let ce=r[t["fore"+L]],J=u.copy(T["fore"+L]).applyQuaternion(ce);h.copy(r[t["hand"+L]]).multiply(p.copy(ce).invert());let he=h.x*J.x+h.y*J.y+h.z*J.z;p.set(J.x*he,J.y*he,J.z*he,h.w).normalize(),r[t["twist"+L]].copy(h.identity().slerp(p,.55)).multiply(ce),C("hand"+L)},fingers(L,V,K,ee=V,$=.2){let ce=y[L].curl,J=(he,Ce,Fe)=>{h.setFromAxisAngle(ce,Fe),r[t[he+L]].multiplyQuaternions(r[t[Ce+L]],h),C(he+L)};J("idxa","hand",ee),J("idxb","idxa",ee===V?K:ee*.7),J("fina","hand",V),J("finb","fina",K),J("thua","hand",$*.5),J("thub","thua",$)},commit(){for(let L=0;L<e.length;L++){let V=a[L];d.makeRotationFromQuaternion(r[L]);let K=d.elements;l.copy(V).applyQuaternion(r[L]),K[12]=s[L].x-l.x,K[13]=s[L].y-l.y,K[14]=s[L].z-l.z,o.set(K,L*16)}for(let L of"LR")if(S[L]){for(let V of e)if(V.endsWith(L)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(V)){let K=t[V],ee=V==="fore"+L||V==="twist"+L,$=a[t["fore"+L]],ce=a[t["hand"+L]],J=l.copy(ce).sub($).normalize(),he=ee?.25:0,Ce=d.fromArray(o,(ee?K:t["hand"+L])*16).elements,Fe=Ce.slice(),St=ee?$:ce,le=[0,1,2].map(Ge=>{let Ae=[0,0,0];Ae[Ge]=he;let gt=[J.x,J.y,J.z][Ge]*(ee?1-he:0);return[Ae[0]+J.x*gt,Ae[1]+J.y*gt,Ae[2]+J.z*gt]});for(let Ge=0;Ge<3;Ge++)for(let Ae=0;Ae<3;Ae++)o[K*16+Ge*4+Ae]=Fe[Ae]*le[Ge][0]+Fe[4+Ae]*le[Ge][1]+Fe[8+Ae]*le[Ge][2];let Ie=[St.x,St.y,St.z],Je=[0,1,2].map(Ge=>Ie[Ge]-(le[0][Ge]*Ie[0]+le[1][Ge]*Ie[1]+le[2][Ge]*Ie[2]));for(let Ge=0;Ge<3;Ge++)o[K*16+12+Ge]=Fe[Ge]*Je[0]+Fe[4+Ge]*Je[1]+Fe[8+Ge]*Je[2]+Fe[12+Ge]}}return o}}}var{max:b_,min:sR,exp:oR,random:wy,sin:lR}=Math,_y=(n,e,t)=>b_(e,sR(t,n)),ya=()=>({open:0,wide:0,live:0,beat:0,hand:0,n:0,fast:0,slow:0,was:0,shape:0,size:1,rest:0,t:0});function Br(n,e,t,i=0){let a=c=>t?1-oR(-t*c):1,r=e?.energy?.()||0,s=e?.hiss||0;n.t+=t,n.rest=r>.06?0:n.rest+t,r>.16&&n.was<=.16&&(n.shape=wy()*1.3-.6,n.size=.75+.45*wy()),n.was=r;let o=_y(r*n.size*(1-.75*s),0,1);return n.open+=(o-n.open)*a(o>n.open?34:17),n.wide+=((r>.05?_y(n.shape+.9*s,-.7,.9):0)-n.wide)*a(13),n.fast+=(r-n.fast)*a(14),n.slow+=(r-n.slow)*a(1.8),_y((n.fast-n.slow-.05)*4,0,1)>.35&&n.t>(n.next||0)&&(n.next=n.t+.42+.5*wy(),n.n++,n.hit=1),n.hit=b_(0,(n.hit||0)-t*3.2),n.beat+=((n.hit>0?lR(n.hit*Math.PI):0)-n.beat)*a(15),n.live+=((n.rest<.55&&e?1:0)-n.live)*a(n.rest<.55?4:2.2),n.hand+=((1-i)*n.live*(n.n?1:0)-n.hand)*a(2.6),n.live<.02&&(n.n=0),n}var{sin:mn,cos:My,max:ha,min:F0,abs:O0,exp:va,PI:ua,atan2:B0,hypot:Ey,random:Zl}=Math,pe=(n=0,e=0,t=0)=>new H(n,e,t),cR={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},ct={get belt(){return Hr},ok:!1,ready:null,ravi:null,boy:null,sgt:null,men:[]},Bo=()=>ct.ready||=(async()=>{let n=()=>{},[e,t,i,a,r,s,o]=await Promise.all([ja("assets/folk.bin.gz").then(M=>M.arrayBuffer()),...["ravi_h","boy_h","sgt_h","folk_hn","folk_b","folk_bn"].map(M=>Sl(`assets/${M}.webp`,n))]),l=L2(new Uint8Array(e)),c=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength),u=new DataView(c).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,u))),h={};for(let M in f.arrays){let _=f.arrays[M];_.length===3&&typeof _[0]=="string"&&(h[M]=new cR[_[0]](c,4+u+_[1],_[2]))}let p=M=>{let _=h[M],E=f.arrays[M+"_lo"],w=f.arrays[M+"_hi"],T=new Float32Array(_.length);for(let U=0;U<_.length;U++)T[U]=E[U%3]+_[U]/65535*(w[U%3]-E[U%3]);return new $t(T,3)},d=(M,_,E,w)=>{let T=new yi;return T.setAttribute("position",p(M)),T.setAttribute("normal",new $t(h[_],4,!0)),T.setAttribute("uv",new $t(h[E],2,!0)),T.setAttribute("ao",new $t(h[w+"_ao"],2,!0)),T.setAttribute("skinIndex",new $t(h[w+"_si"],4)),T.setAttribute("skinWeight",new $t(h[w+"_sw"],4)),T.setIndex(new $t(h[w+"_i"],1)),T},x=M=>{let _=d(M+"_p",M+"_n","h_uv","h");_.setAttribute("eyes",new $t(h.h_eye,4,!0));for(let E of["blink","open","brows","smile"])_.setAttribute(E,new $t(h[M+"_"+E],4,!0));return _};ct.ravi=z0(f,x("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:r,body:s,bn:o},{tone:pe(.47,.325,.235),size:1}),ct.boy=z0(f,x("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:r,body:s,bn:o},{tone:pe(.655,.52,.425),size:.945});let g=h.b_uv3=h.b_uv.slice();for(let M=0;M<g.length;M+=2)g[M]>.84*65535&&g[M]<.955*65535&&g[M+1]>.545*65535&&g[M+1]<.7*65535&&(g[M]+=.063*65535,g[M+1]+=.158*65535);ct.sgt=z0(f,x("sgt"),d("b_p","b_n","b_uv3","b"),{head:a,hn:r,body:s,bn:o},{tone:pe(.545,.4,.29),size:1.035,more:d("c_p","c_n","c_uv","c")});let y=h.b_uv4=h.b_uv.slice();for(let M=0;M<y.length;M+=2)y[M]>.84*65535&&y[M]<.955*65535&&y[M+1]>.545*65535&&y[M+1]<.7*65535&&(y[M]=.874*65535,y[M+1]=.575*65535);let S=d("b_p","b_n","b_uv4","b"),C={ravi:ct.ravi.meshes.head.geometry,boy:ct.boy.meshes.head.geometry};ct.men=[["boy",[.62,.47,.35],1],["ravi",[.4,.27,.19],.97],["boy",[.6,.45,.34],.955],["ravi",[.47,.32,.23],1.02],["ravi",[.55,.38,.27],.96],["boy",[.58,.43,.32],1.025]].map(([M,_,E])=>z0(f,C[M],S,{head:M==="boy"?i:t,hn:r,body:s,bn:o},{tone:pe(..._),size:E,fur:3})),ct.men.forEach((M,_)=>M.each(E=>{E.shorn.value=pe(.026,.021,.018),[0,2,5].includes(_)&&(E.tan_.value=pe(.8,.62,.47))})),ct.men.forEach((M,_)=>{if([0,2,5].includes(_))for(let E of M.mats.body)E.uniforms.tan_.value=pe(.92,.86,.78)}),ct.boy.root.traverse(M=>{M.renderOrder=3});for(let M of[t,i,a,r,s,o])$n.initTexture(M);for(let M of[!0,!1])ct.ravi.place(M),ct.boy.place(M),ct.sgt.place(M),$n.compile(qe,ne);return ct.ok=!0})().catch(n=>(console.warn("folk",n),ct.ready=null,!1));function z0(n,e,t,i,{tone:a,size:r,more:s,fur:o=s?5:9}){let l=__(n.bones),c=new Vt,u=pe(),f={},h={};for(let[_,E,w,T]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn],...s?[["more",s,i.body,i.bn]]:[]]){f[_]=[!1,!0].map(D=>P2({tex:w,nor:T,head:_==="head",hut:D,bones:l.out,tone:a,look:u}));let U=h[_]=new We(E,f[_][0]);U.frustumCulled=!1,c.add(U)}let p=e.attributes.position,d=e.index.array,x=[],g=_=>p.getY(_)>1.6&&(p.getY(_)>1.7||p.getZ(_)<.105)&&(!s||p.getY(_)<1.75);for(let _=0;_<d.length;_+=3)(g(d[_])||g(d[_+1])||g(d[_+2]))&&x.push(d[_],d[_+1],d[_+2]);let y=new yi;for(let _ in e.attributes)y.setAttribute(_,e.attributes[_]);y.setIndex(x);let S=Array.from({length:o},(_,E)=>{let w=(E+1)/10,T=new We(y,null);return T.frustumCulled=!1,T.mats=f.head.map(U=>k2(U,w)),T.material=T.mats[0],c.add(T),T}),C=new We(new cu(1,12,8),_n("void main(){o=vec4(.008,.004,.004,1.);}"));C.scale.set(.03,.021,.03),C.frustumCulled=!1,c.add(C),c.scale.setScalar(r),c.visible=!1,qe.add(c);let M={root:c,b:l,look:u,size:r,meshes:h,mats:f,aim:f.head[0].uniforms.aim.value,hut:!1,each(_){for(let E in f)for(let w of f[E])_(w.uniforms)},place(_){M.hut=_;for(let E in f)h[E].material=f[E][+_],h[E].layers.set(_?1:0);for(let E of S)E.material=E.mats[+_],E.layers.set(_?1:0);C.layers.set(_?1:0),c.layers.set(_?1:0)},pose(_){_(l),l.commit();let E=l.W[l.I.head];C.quaternion.copy(E),C.position.set(0,.006,.066).applyQuaternion(E).add(l.P[l.I.head])}};return f.head[1].uniforms.aim.value=M.aim,M}var vh=(n,e=0)=>Math.tanh(2.8*mn(n*(.19+.03*mn(e*5))+e*2.4));function rr(n={}){return e=>{let{P:t,rest:i,I:a,turn:r,set:s,follow:o}=e,l=n.bow||0,c=n.lean||0,u=n.sway||0,f=n.go||0,h=(n.w||0)*(1-f),p=n.slouch||0,d=n.br||0,x=(n.feet||0)*(1-f),g=n.phase||0,y=f*.13*mn(g);t[a.hips].copy(i[a.hips]).add(pe(u*.012+.036*h,-.012-.012*O0(h)-.02*l-f*(.022+.016*O0(mn(g))),-.02*l)),s("hips",r(.02,.1*h-y,u*.012+.06*h)),s("spine",r(.05+.1*l+c*.4+.05*p,.04*h,-u*.012-.01*h)),s("chest",r(.02+.22*l+c+.13*p-.012*d,(n.turn||0)*.12-.04*h+y,-u*.03-.045*h)),s("neck",r(.1+.42*l+c+.26*p+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4-.01*h)),s("head",r(.02+.85*l+c+.04*p+(n.nod||0),n.turn||0,(n.tilt||0)+.035*h)),o("eyeL"),o("eyeR");for(let[S,C]of[["L",1],["R",-1]]){e.W[a["clav"+S]].copy(e.W[a.chest]).multiply(r(0,-C*(.05+.24*p),C*(.022*d-.03-.1*p))),e.place("clav"+S);let M=e.place("arm"+S).clone(),_=n.droop||0,E=n["arm"+S],w=E?Oa(n["hold"+S]??1):0,T=g+(C<0?ua:0),U=f*mn(T),D=f*ha(0,My(T)),B=C*(n.feet||.4),Y=M.clone().add(pe(C*(.046+.01*f),-.487+.045*f*ha(0,-U)+.012*B+.006*d,.072+.03*p+.022*B+.05*l-.17*U)),L=pe(C*.2,-.1,-1),V=pe(-C*.1,-1,.2+.1*l+.1*p-.5*ha(0,-U)),K=pe(-C*.95,0,-.34+.2*p),ee=[.44+_+.06*B,.62,.3+.08*B,.36];if(w>.002){let $=e.W[a.chest],ce=t[a.hips],J=E==="behind"?{at:pe(-C*.015,ce.y+.1+(C<0?.03:0),ce.z-.165),pole:pe(C*1,.1,-.75),f:pe(-C,-.3,.05),n:pe(0,.1,-1),c:[.5,.6,.4,.3],by:pe(C*.17,0,-.05)}:{at:pe(-C*.108,.165-C*.026,.17).applyQuaternion($).add(t[a.chest]),pole:pe(C*.8,-1,.1),f:pe(-C,.06-C*.1,-.62),n:pe(-C*.5,.05,-1),c:[.62,.7,.45,.3],by:pe(C*.03,0,.13)};Y.lerp(J.at,w).addScaledVector(J.by,4*w*(1-w)),L.lerp(J.pole,w),V.normalize().lerp(J.f.normalize(),w),K.normalize().lerp(J.n.normalize(),w);for(let he=0;he<4;he++)ee[he]+=(J.c[he]-ee[he])*w}e.arm(S,Y,L),e.palm(S,V,K),e.fingers(S,...ee),e.leg(S,pe(C*(.108-.022*f)+0,i[a.footL].y+.085*D,C*.015*(1-f)+.055*C*x+.25*U-.03*f),r(.55*D-.28*ha(0,U)+.5*f*ha(0,-mn(T))*(1-ha(0,My(T))),C*(.17+.1*ha(0,C*x))*(1-.7*f),0),pe(C*(.12+.25*ha(0,-C*h)),0,1))}}}var Ry=n=>(n%=2*ua,n>ua?n-2*ua:n<-ua?n+2*ua:n),Ti=(n,e,t)=>ha(e,F0(t,n)),Oa=n=>(n=Ti(n,0,1),n*n*(3-2*n)),Ty=new Ht,Kl=pe(),cf=pe(),T_=pe();function hR(n,e,t,i){if(i<.002)return;let a=e==="L"?1:-1,r=n.P[n.I["arm"+e]],s=n.P[n.I["hand"+e]].clone().sub(r),o=Kl.copy(t).normalize(),l=Oa(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),u=s.clone().normalize().lerp(o,l).normalize().multiplyScalar(s.length()*(1-l)+c*l).add(r);n.arm(e,u,pe(a*.5,-1,-.25));let f=u.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,cf.copy(f).addScaledVector(o,l*.8).normalize().clone(),pe(-a*(1-l)-a*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function lf(n,e,t,i,a,r){if(t<.01)return;let{P:s,I:o,W:l}=n,c=e==="L"?1:-1,u=e==="L"?"R":"L",f=Oa(t),h=l[o.chest],p=mn(i*5.2)*.014,d=pe(c*.055,.075+p,.085+.5*p).applyQuaternion(h).add(s[o["arm"+u]]);d.lerp(s[o["hand"+e]],1-f),d.addScaledVector(pe(0,0,1).applyQuaternion(h),.16*f*(1-f)),n.arm(e,d,pe(c*.6,-1,.35*f-.3)),n.palm(e,a.clone().normalize().lerp(pe(-c*.86,.12,-.42).applyQuaternion(h),f),r.clone().normalize().lerp(pe(-c*.3,-.62,-.72).applyQuaternion(h),f)),n.fingers(e,.28+.32*f+p*6,.42+.1*f,.2+.35*f,.2)}function uR(n,e){if(e<.01)return;let{P:t,I:i}=n,a=n.W[i.head],r=Oa(e),s=pe(-.155,-.045,.085).applyQuaternion(a).add(t[i.head]);s.lerp(t[i.handR],1-r),n.arm("R",s,pe(-.9,-.7,.1)),n.palm("R",pe(.16,.86,-.3).applyQuaternion(a),pe(.93,-.1,-.3).applyQuaternion(a)),n.fingers("R",.25+.65*r,.4+.6*r,.2+.6*r,.4);let o=pe(.22,-.66,.7).applyQuaternion(a).normalize(),l=pe(-.96,-.08,.26).applyQuaternion(a);l.addScaledVector(o,-l.dot(o)).normalize(),b.lentAt={p:pe(-.118,.018,.058).applyQuaternion(a).add(t[i.head]),m:o,o:l}}function gh(n={}){return e=>{let{P:t,rest:i,I:a,turn:r,set:s,follow:o}=e,l=n.h??.1,c=n.slump||0,u=n.foot??.52;t[a.hips].set(0,l,0),s("hips",r(-.2-.1*c,0,0));let f=n.fold||0;s("spine",r(.12+.25*c+.3*f,0,0)),s("chest",r(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),s("neck",r(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),s("head",r(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[h,p]of[["L",1],["R",-1]]){let d=(n.spread||[.2,.24])[p<0?1:0],x=u+(p<0?.06:0),g=i[a.footL].y+(n.floor||0);n.hurt&&p<0?e.leg(h,pe(-.21,g-.015,.875),r(-1,-.42,0),pe(-.45,1,.1)):e.leg(h,pe(p*d,g,x),r(0,p*.3,0),pe(p*(n.knee||[.42,.42])[p<0?1:0],1,.5));let y=t[a["shin"+h]].clone();e.W[a["clav"+h]].copy(e.W[a.chest]),e.place("clav"+h),e.place("arm"+h);let S={at:y.clone().add(pe(-p*.06,.06,.16)),f:pe(-p*.35,-.45,.8),n:pe(-p*.2,-.8,-.4),curl:.5},C=n["arm"+h],M=(typeof C=="function"?C(S,e):C)||S;e.arm(h,M.at,M.pole||pe(p*.9,-.35,-.3)),e.palm(h,M.f,M.n),e.fingers(h,M.curl??.4,(M.curl??.4)+.15,M.idx??(M.curl??.4)*.8,M.thumb??.25)}}}function Cy(n,e,t,i={},a=1){let r=T_.copy(e),s=r.x-n.root.position.x,o=r.z-n.root.position.z,l=Ry(B0(s,o)-n.root.rotation.y),c=B0(n.root.position.y+t-r.y,Ey(s,o));return i.turn=(i.turn||0)+(Ti(l,-1.05,1.05)-(i.turn||0))*a,i.nod=(i.nod||0)+(Ti(c,-.45,.5)-(i.nod||0))*a,i.ex=Ti(l-i.turn,-.5,.5),i.ey=Ti(c-i.nod,-.3,.3),i}function S_(n,e){return t=>{let i=n>0;return t.at.add(pe(.015*n,i?.065:.098,i?-.245:-.255)),t.pole=pe(n*.43,-.56,-.85),t.f=pe(i?-.37:.55,-.13,1),t.n=pe(-n*.27,-1,-.13),t.curl=(i?.6:.69)+.085*e,t.idx=i?.49:.54,t.thumb=i?.31:.23,t}}var fR=[["idxa","idxb"],["fina","finb"],["thua","thub"]];function dR({I:n,P:e,out:t}){for(let i of"LR")for(let a of fR){let r=e[n[a[0]+i]],s=a[0]==="thua"?.93:.84;for(let o of a){let l=16*n[o+i];for(let c=0;c<15;c++)t[l+c]*=s;t[l+12]+=(1-s)*r.x,t[l+13]+=(1-s)*r.y,t[l+14]+=(1-s)*r.z}}}var mt={cant:0,cantTo:0,stoop:0,stoopK:0,loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function A_(n,e,t,i,a){if(!ct.ok||!mt.on){ct.ok&&(ct.ravi.root.visible=ct.boy.root.visible=!1);return}mt.t+=n;let r=mt.t;b.foot=0,mt.cant+=(mt.cantTo-mt.cant)*(1-va(-n*1.6)),mt.stoopK+=(mt.stoop-mt.stoopK)*(1-va(-n*1.2)),mt.ravi.ear=(mt.ravi.ear||0)+((i.ear?1:0)-(mt.ravi.ear||0))*(1-va(-n*5)),mt.ravi.rub=(mt.ravi.rub||0)+((i.rub?1:0)-(mt.ravi.rub||0))*(1-va(-n*4)),b.stay&&Br(i.say||=ya(),i.voice,n,1);for(let[s,o]of[["ravi",ct.ravi],["it",ct.boy]]){if(s==="ravi"){if(Iy(!1),Hr&&(Hr.visible=!1),A.on&&A.pose){t.fig_ravi.visible=!1,yR(n,t);continue}o.b.away.L=!1}let l=e[s],c=t["fig_"+s],u=mt[s],f=s==="ravi"&&!ne.layers.test(U0);if(o.each(U=>{U.dead.value=f?i.dead??i.mood.dead:s==="it"&&l.x>55?.16:l.dead||0,U.bump.value=s==="it"?1-.85*F0(1,2*ha(0,(l.dead||0)-.5)):1,U.shine.value=f?i.shine??i.mood.shine:l.x<55&&l.shine||0}),c.visible=!1,s==="ravi"&&!ne.layers.test(U0)){if(o.meshes.body.visible=!mt.nobody,i.state==="sit"){mR(n,i,!0);continue}if(i.state==="lie"){SR(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){u.turn=u.nod=u.go=0,u.x=u.z=void 0;continue}let h=ne.layers.test(U0);(o.hut!==h||!o.set)&&(o.place(h),o.set=!0);let p=n?Ey(l.x-(u.x??l.x),l.z-(u.z??l.z)):0,d=p<.25&&n?F0(1,p/n/.45):0;u.x=l.x,u.z=l.z,u.go=(u.go||0)+(d-(u.go||0))*(1-va(-n*7)),u.phase=(u.phase||0)+p*6.2,o.root.position.set(l.x,u.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let x=i.state==="stand",g=x&&i.follow||l.sees,y=x&&i.stare&&s==="ravi"?.2:0,S=g?Cy(o,ne.position,1.6*o.size,u,n?1-va(-n*(l.sees?1.4:i.stare?6:2.4)):1):Object.assign(u,{turn:0,nod:0,ex:0,ey:0}),C=s==="it"?Br(u.say||=ya(),a.voice||(i.boy?i.voice:null),n,1):i.say||ya();u.grin=(u.grin||0)+((x&&i.smile||0)-(u.grin||0))*(n?1-va(-n*1.1):1),u.hug=(u.hug||0)+((s==="it"?a.hug:0)-(u.hug||0))*(n?1-va(-n*1.3):1),u.loom=(u.loom||0)+((y?mt.loom:0)-(u.loom||0))*(n?1-va(-n*2.2):1);let M=s==="it"?a.bow:u.loom+(x?mt.stoopK:0),_=mn(r*1.5),E=s==="it"&&l.x>55;if(E){let U=Oa((l.yaw-.9)/.7),D=Oa(U*6)-Oa(U*1.25),B=mn(r*2.1)*.012+mn(r*3.7)*.006;o.root.position.y=.11,o.root.rotation.set(0,.29,0),S.ex=.04+.23*D+.11*U,S.ey=.17*(1-U)+.012*_,o.pose(gh({h:.696,floor:.14,foot:.39,spread:[.16,.18],turn:.54+.54*U,tilt:-.048+B,nod:.046-.122*U+.012*_,slump:.3+.022*_+B,armL:S_(1,U),armR:S_(-1,U)})),dR(o.b)}else o.pose(U=>{rr({bow:M,turn:S.turn,nod:S.nod+y+.008*_+.05*C.beat,tilt:s==="it"?.17*(l.dead||0):.05*(l.ease||0)+(x?mt.cant:0),lean:.006*_,sway:.35*mn(r*.53),go:u.go,phase:u.phase,droop:s==="it"?-.12:0,br:_,w:s==="it"?-.35:(l.ease||.25)*vh(r,1.3),slouch:s==="it"?.55:.12,feet:s==="it"?.15:-.5,...s==="it"&&u.hug>.01&&{armL:"hug",armR:"hug",holdL:u.hug*(a.side==="L"?1-a.arm:1),holdR:u.hug*(a.side==="R"?1-a.arm:1)}})(U),s==="it"?(hR(U,a.side,a.aim,a.arm),a.grip&&U.fingers(a.side,1.3,1.25,1.15,.55)):(b.stay?lf(U,"L",u.rub,r,pe(.06,-1,.1),pe(-.9,0,-.25)):lf(U,"R",u.rub,r,pe(-.06,-1,.1),pe(.9,0,-.25)),uR(U,u.ear||0))});s==="ravi"&&(b.lent=u.ear>.02?u.ear:0,b.lent&&(o.root.updateMatrixWorld(),b.lentAt.p.applyMatrix4(o.root.matrixWorld),b.lentAt.m.transformDirection(o.root.matrixWorld),b.lentAt.o.transformDirection(o.root.matrixWorld))),r>mt.blinkAt+.18&&(mt.blinkAt=r+2.2+Zl()*3.4);let w=i.stare||s==="it"?0:r>mt.blinkAt&&r<mt.blinkAt+.18?mn((r-mt.blinkAt)/.18*ua):0,T=E?.19+.48*S.ey+.025*_:ha(w,s==="it"?M*.55:0);o.look.set(T,E?.034+.018*_:ha((x||b.stay)&&s!=="it"?C.open*.9:0,s==="it"?ha(C.open*.85,.24*ha(0,(l.dead||0)-.5)*2):0),E?-.11:s==="it"?(u.ache||0)+.3*C.beat:.35*C.beat),u.ache=(u.ache||0)+((s==="it"?a.sad:0)-(u.ache||0))*(n?1-va(-n*1.4):1),o.each(U=>{U.grin.value=.4*C.wide-.55*u.ache+u.grin}),o.aim.set(S.ex,-(S.ey-y-(s==="it"?0:.8*u.loom))),o.each(U=>{U.gain.value=(l.gain??.5)*(h?yh.hut:yh.bunk)[s],U.probe.value.set(l.lit??1.1,.06,l.warm||.3),U.soaked.value=s==="it"?1:.8})}}var pR=(n,e,t)=>(n.turn=(n.turn||0)+(Ti(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=Ti(e-n.turn,-.4,.4),n.ey=0,n);function mR(n,e,t){let i=ct.ravi,a=mt.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-ua/2,0);let r=e.follow?Cy(i,e.mark||ne.position,1.24,a,n?1-va(-n*(e.ease||(e.stare?7:2.6))):1):pR(a,Ry((e.glance||0)+(e.face??-ua/2)+ua/2),n?1-va(-n*3):1),s=e.stare&&e.follow?.16:0,o=mn(mt.t*1.4),l=mt.t,c=a.still=(a.still||0)+((e.stare?1:0)-(a.still||0))*(1-va(-n*1.5)),u=(1-.8*c)*(mn(l*.37)+.5*mn(l*.83+1)),f=Oa(1.6*mn(l*.55)-.5),h=Oa(1.8*mn(l*.23+2)-.6),p=y=>({at:pe((y>0?.088:-.158)+.006*u,.672+.004*o,(y>0?.205:.245)-(y>0?.035*h:0)),f:pe(-y*.3-(y>0?.12*h:0),-.16,1),n:pe(-y*.12,-1,-.12),curl:y>0?.46+.1*h:.34+.24*f,idx:y>0?.28:.24+.3*f*O0(mn(l*2.3)),thumb:y>0?.32:.3+.22*f*mn(l*2.3),pole:pe(y*.55,-.3,-1)});i.pose(y=>{gh({h:.575,foot:.4,turn:r.turn+.02*u,nod:r.nod+s-.1+.008*o+.012*u+.045*(e.say?.beat||0),tilt:.035*u-.05*c,slump:.25+.03*o+.05*u,spread:[.02,.2],knee:[.1,.46],armL:p(1),armR:p(-1)})(y),lf(y,"R",mt.ravi.rub,mt.t,p(-1).f,p(-1).n)});let d=e.lids||0,x=mt.t;x>mt.blinkAt+.18&&(mt.blinkAt=x+2.2+Zl()*3.4);let g=e.stare?0:x>mt.blinkAt&&x<mt.blinkAt+.18?mn((x-mt.blinkAt)/.18*ua):0;i.look.set(ha(d,g),e.mouth*.9,0),i.aim.set(r.ex,-(r.ey-s)),i.each(y=>{y.grin.value=.4*(e.say?.wide||0),y.gain.value=yh.bunk.ravi*.4,y.probe.value.set(1,.06,.3),y.soaked.value=.8})}var yh={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},U0=new ts;U0.set(1);var io={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,look:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,twist:0,unfold:0,rub:0,face:{}},V0={at:pe(),arm:pe()},J8=new Ct,gR=pe(.435,.475,.267),Vr=null;function Iy(n){Vr&&(Vr.visible=n),n||(A.tip=null)}function M_(n,e,t){if(!Vr){Vr=tn([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let a=tn([[0,.021,0],[0,.074,0]],.004,[226,222,210]),r=tn([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);Vr.add(a,r),Vr.traverse(s=>{s.layers.set(1),s.frustumCulled=!1,ii(s.material)}),qe.add(Vr)}n.root.updateMatrixWorld(),Vr.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=T_.copy(t).transformDirection(n.root.matrixWorld);Vr.quaternion.setFromUnitVectors(cf.set(0,1,0),i),Vr.visible=!0,(A.tip||=pe()).copy(Vr.position).addScaledVector(i,.08),A.follow?.()}var by=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||pe(0,-1,-.3)).clone().lerp(e.pole||pe(0,-1,-.3),t)});function Py(n){let e=io,t=e.was!==A.pose;e.t+=n,t&&(e.twist=e.unfold=0,e.was=A.pose,e.face={},e.out=0,e.shut=!1);let i=o=>n&&!t?1-va(-n*o):t?1:0,a=(o,l,c)=>{e[o]+=(l-e[o])*i(c)},r=Br(e.say||=ya(),A.voice,n);e.open=r.open,a("rub",A.rub||0,4),a("brow",A.brow+.1*r.live,4.6),a("smile",A.smile,4.6),a("glance",A.glance+.02*mn(e.t*1.6),4.6),a("bow",A.nod+.017*mn(e.t*2.3),4.6),a("tilt",A.tilt*1.4+.012*mn(e.t*1.23)+(r.n%2?.05:-.03)*r.live,4.6),a("up",Ti((A.arm+.62)/.46,0,1)+.06*mn(e.t*1.9)+.12*r.live,3.2),e.t>e.next&&(e.next=e.t+.55+Zl()*1.8,e.dart=(Zl()-.5)*.1);let s=e.wink||.17;(e.t>e.blinkAt+s||!e.blinkAt)&&(e.blinkAt=e.t+(Zl()<.16?.12:1.3+4.6*Zl()**1.7),e.wink=.13+.13*Zl()**2),A.gaze&&e.t>e.blinkAt-.05&&e.t<e.blinkAt&&(e.blinkAt=e.t+.5),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+s?mn(((e.t-e.blinkAt)/s)**.8*ua):0,a("look",A.gaze?1:0,14),A.gaze&&(e.gaze||=pe()).copy(A.gaze)}function yR(n,e){Me.gash.value.w=0;let t=ct.ravi,i=io,a=A.pose,r=e["ravi_"+a];if(a==="carried")return xR(n,t,e);for(let h of["lean","sit","fallen","slump"])e["ravi_"+h].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),Py(n),t.root.visible=!0;let s=!!r.userData.turn;a==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,ua-.1,0)):(t.root.position.set(r.position.x,s?0:r.position.y,r.position.z),t.root.rotation.set(0,.814+(r.userData.turn||0),0)),A.moved&&(s||a==="slump")&&(A.moved(t.root.position),t.root.rotation.y+=A.moved.turn),ky(t);let o=a==="slump",l=Ti(i.ey,0,.42),u=(a==="lean"?.21:.045+.075*Ti(i.smile,0,1))+.28*l,f=i.say||ya();t.look.set(o?1:u+(1-u)*i.blink,i.open*.95,i.brow*.7+.5*f.beat),t.aim.set(i.ex,-i.ey),t.each(h=>{h.grin.value=o?0:Ti(i.smile,0,1)*.75+.45*f.wide,h.gain.value=1.25,h.soaked.value=o||s?1:.35,h.dead.value=A.cold?.46:0,h.probe.value.set(.5,.3,.3)})}function vR(n,e,t){let i=e.x-n.root.position.x,a=e.z-n.root.position.z,r=Ey(i,a);return[Ti(Ry(B0(i,a)-n.root.rotation.y)-t.turn,-.42,.42),Ti(B0(n.root.position.y+.8-e.y,r)-t.nod*.6,-.3,.42)]}function ky(n){let e=io,t=A.pose,i=.01*mn(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(_R()),Ay(n),Sy(n);let a=n.root,r=a.position.y===0,s=Cy(n,ne.position,.8,e.face,.08),o=1-F0(1,O0(e.glance)*2.2);if(e.turn=Ti(s.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=s.nod*o*.7,e.ex=Ti(s.ex*o+e.dart+Ti(e.glance*.25,-.12,.12),-.5,.5),e.ey=Ti(s.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,e.look>.01){let g=vR(n,e.gaze,e);e.ex+=(g[0]-e.ex)*e.look,e.ey+=(g[1]-e.ey)*e.look}if(t==="lean"){e.ex=0,e.ey=.42;let g=_=>pe(0,.008,.105).applyQuaternion(_.W[_.I.head]).add(_.P[_.I.head]),y=_=>(E,w)=>{let T=g(w),U=pe(0,-.18,1).applyQuaternion(w.W[w.I.head]);return{at:T.clone().addScaledVector(U,.055).add(pe(_*.085,-.125,-.02)),f:pe(-_*.42,.78,.42),n:pe(-_*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:pe(_,-.8,-.1)}};n.pose(gh({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.05,.24],knee:[.14,.5],turn:.1,nod:-.18,armL:y(1),armR:y(-1)}));let S=n.b,C=g(S),M=S.W[S.I.head];return M_(n,C.addScaledVector(pe(0,-.2,1).applyQuaternion(M).normalize(),-.012),pe(.1,-.16,1).applyQuaternion(M).normalize()),Sy(n)}let l=e.say||ya(),c=Ti(e.up+.16*l.beat,0,1.12),u={at:pe(-.13,.115+.2,.4),f:pe(.25,-.25,1),n:pe(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:pe(-.9,-.5,-.3)},f={at:pe(-.175,.115+.4,.34),f:pe(.36,.8,.28),n:pe(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:pe(-.75,-.9,-.1)},h=r?(g,y)=>R_(y,.06,.07):by(u,f,Oa(c)),p=gR,d={at:pe(.205,.385+.055*l.beat,.425),f:pe(-.22-.2*l.beat,.34,1),n:pe(-.55,.78,-.3),curl:.42-.16*l.beat,idx:.2,thumb:.05,pole:pe(.9,-.9,-.3)},x=g=>{let y=!r&&l.hand>.01?by(g,d,Oa(l.hand)):g;if(e.out<.002)return y;let S=A.offerAt?n.root.worldToLocal(Kl.copy(A.offerAt)).clone():n.root.worldToLocal(pe(p.x,p.y,p.z).applyQuaternion(Ty.setFromAxisAngle(Kl.set(0,1,0),a.rotation.y-.814)).add(cf.set(a.position.x,r?-.04:a.position.y,a.position.z)));return by(y,{at:S,f:pe(-.12,.35,1),n:pe(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:pe(.7,-1,-.2)},Oa(e.out))};if(n.root.updateMatrixWorld(),n.pose(g=>{gh({hurt:r,h:r?.095:.115,foot:r?.44:.5,floor:r?0:-.402,slump:(r?.55:.3)+i,fold:r?0:.16,spread:r?[.17,.25]:[.05,.24],knee:r?null:[.14,.5],turn:e.turn,nod:e.nod+e.bow+.085*l.beat-(r?.32:.22),tilt:e.tilt,armL:x,armR:h})(g),e.rub>.01&&lf(g,"L",e.rub,e.t,pe(-.35,-.45,.8),pe(-.2,-.8,-.4))}),r&&Ay(n),!r&&!A.nosmoke){let g=n.b,y=g.P[g.I.idxbR].clone().lerp(g.P[g.I.finbR],.5),S=y.clone().sub(g.P[g.I.handR]).normalize(),C=pe(.62,-.1,-.72).applyQuaternion(Ty.identity()),M=pe().crossVectors(g.P[g.I.idxaR].clone().sub(g.P[g.I.finaR]).normalize(),S).normalize();M.dot(Kl.set(0,.2,1))<0&&M.negate(),M_(n,y.addScaledVector(S,.012).addScaledVector(M,-.022),M.addScaledVector(S,.25).normalize())}else Iy(!1);Sy(n)}function xR(n,e,t){let i=io,a=A.litter;for(let r of["lean","sit","fallen","slump"])t["ravi_"+r].visible=!1;(!e.hut||!e.set)&&(e.place(!0),e.set=!0),Py(n),e.b.away.L=!1,Iy(!1),e.pose(r=>{rr({nod:.12+.02*mn(i.t*1.1),turn:.22,droop:.2})(r);let s=r.P[r.I.chest];r.arm("R",s.clone().add(pe(-.02,-.1,.17)),pe(-1,-.4,.2)),r.palm("R",pe(.9,.1,.25),pe(.1,-.1,-1)),r.fingers("R",.35,.5,.3,.2)}),e.root.visible=!0,e.root.rotation.set(-ua/2,0,a.yaw,"YXZ"),e.root.quaternion.setFromAxisAngle(Kl.set(0,1,0),a.yaw).multiply(Ty.setFromAxisAngle(cf.set(1,0,0),-ua/2)),e.root.position.set(a.x-mn(a.yaw)*-.86,a.y+.135,a.z-My(a.yaw)*-.86),Ay(e),e.look.set(.3+.7*i.blink,0,.3),e.aim.set(.1,-.05),e.each(r=>{r.grin.value=.15,r.gain.value=1.25,r.soaked.value=1,r.probe.value.set(.5,.3,.3)})}function E_(n={}){return e=>{let{P:t,rest:i,I:a,turn:r,set:s,follow:o}=e,l=mn((n.t||0)*2.3),c=n.work||pe(0,.34,.5);t[a.hips].set(0,.5+.006*l,-.06),s("hips",r(.22,0,0)),s("spine",r(.42,0,0)),s("chest",r(.7,0,.03*l)),s("neck",r(.74+(n.nod||0)*.4,(n.turn||0)*.5,0)),s("head",r(.86+(n.nod||0),n.turn||0,0)),o("eyeL"),o("eyeR"),e.leg("R",pe(-.13,i[a.footL].y+.03,-.36),r(1.05,-.1,0),pe(-.1,-.5,1)),e.leg("L",pe(.17,i[a.footL].y,.34),r(0,.2,0),pe(.2,.6,1));for(let[u,f]of[["L",1],["R",-1]])e.W[a["clav"+u]].copy(e.W[a.chest]),e.place("clav"+u),e.place("arm"+u),e.arm(u,c.clone().add(pe(f*.085,.05+f*.016*l,f*.02*l)),pe(f*.9,-.3,-.3)),e.palm(u,pe(-f*.45,-.55,.7),pe(-f*.5,-.8,-.2)),e.fingers(u,.55+.1*f*l,.6,.45,.3)}}var wR=n=>n.P[n.I.thighR].clone().lerp(n.P[n.I.shinR],.66),R_=(n,e=0,t=0)=>{let i=n.P[n.I.shinR].clone().sub(n.P[n.I.thighR]).normalize();return{at:wR(n).addScaledVector(i,-.115-t).add(pe(-.015+t*.3,.125+e,0)),f:i.clone().add(pe(.1,-.42,0)),n:pe(.1,-1,-.15),curl:.62,idx:.55,thumb:.5,pole:pe(-1,.1,-.5)}},Hr=null;function Ay(n){if(!Hr){Hr=new Vt;let o=tn([[0,-.024,0],[0,.024,0]],.108,[104,88,58],20),l=tn([[0,-.017,0],[0,.017,0]],.015,[168,158,120],8);l.position.set(0,0,.11);let c=tn([[0,0,0],[0,-.12,0]],.01,[104,88,58],6);c.position.set(.03,.01,.112),c.rotation.set(-.35,0,.5),Hr.add(o,l,c),Hr.traverse(u=>{u.layers.set(1),u.frustumCulled=!1,u.material&&(ii(u.material),u.material.uniforms.gain.value=1.15)}),qe.add(Hr)}n.root.updateMatrixWorld();let e=n.b,t=e.P[e.I.thighR].clone().applyMatrix4(n.root.matrixWorld),i=e.P[e.I.shinR].clone().applyMatrix4(n.root.matrixWorld),a=i.sub(t),r=e.P[e.I.footR].clone().applyMatrix4(n.root.matrixWorld),s=t.clone().addScaledVector(a,1).lerp(r,.12);Me.gash.value.set(s.x,s.y,s.z,A.cold?.46:.01),Hr.position.copy(t).addScaledVector(a,.66).add(Kl.set(0,-.006,0)),Hr.quaternion.setFromUnitVectors(cf.set(0,1,0),a.normalize()),Hr.visible=!0}function Sy(n){let e=n.b;n.root.updateMatrixWorld(),V0.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),V0.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function C_(n,e){io.twist=n,io.unfold=e,ct.ravi.root.visible&&A.pose&&ky(ct.ravi);let t=ct.ravi.b,i=ct.ravi.root.matrixWorld,a=t.W[t.I.handL],r=t.P[t.I.handL],s=f=>f.clone().applyMatrix4(i),o=t.axes("L"),l=o.f.clone().applyQuaternion(a),c=o.n.clone().applyQuaternion(a),u=o.x.clone().applyQuaternion(a);return{at:s(r),palm:s(r.clone().addScaledVector(l,.078).addScaledVector(c,.021)),along:u.clone().addScaledVector(l,.55).normalize().transformDirection(i),up:c.clone().transformDirection(i),arm:V0.arm.clone()}}function I_(n,e){let t=io;return t.was!==A.pose&&Py(0),t.out=n,t.shut=e,ct.ravi.root.visible&&A.pose&&ky(ct.ravi),V0}function _R(){return n=>{let{P:e,rest:t,I:i,turn:a,set:r,follow:s}=n;e[i.hips].set(0,.095,0),r("hips",a(-.3,0,.03)),r("spine",a(.02,0,.05)),r("chest",a(.2,.04,.11)),r("neck",a(.3,.14,.24)),r("head",a(.34,.3,.42)),s("eyeL"),s("eyeR"),n.leg("R",pe(-.19,t[i.footL].y-.015,.885),a(-1.05,-.42,0),pe(-.5,1,.1)),n.leg("L",pe(.15,t[i.footL].y-.01,.5),a(-.55,.95,.1),pe(1,.3,.35));let o=Oa(io.twist),l=io.unfold,c=pe(-.3,-.16+.1*o,1).normalize(),u=pe(-.25,-.95,.1).applyAxisAngle(c,2.72*o),f=1.42-1.2*l,h=R_(n),p={R:[h.at,h.f,h.n,h.curl,h.idx,h.thumb,h.pole],L:[pe(.2-.045*o,.155-.04*o,.205-.005*o),c,u,f,1.36-1.22*l,.95-.85*l,pe(1,-.35-.5*o,-.3)]};for(let[d,x]of[["L",1],["R",-1]]){let g=p[d];n.W[i["clav"+d]].copy(n.W[i.chest]),n.place("clav"+d),n.place("arm"+d),n.arm(d,g[0],g[6]||pe(x*.9,.1,-.5)),n.palm(d,g[1],g[2]),n.fingers(d,g[3],g[3]+.2,g[4],g[5])}}}var bR=rr({nod:-.05});function SR(n){let e=ct.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(a=>{bR(a),lf(a,"R",mt.ravi.rub,mt.t,pe(-.06,-1,.1),pe(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=Kl.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(a=>{a.grin.value=.4*(n.say?.wide||0),a.gain.value=yh.bunk.ravi*.42,a.probe.value.set(1,.06,.3),a.soaked.value=.8})}var{sin:Pn,cos:MR,exp:sr,random:Ts,max:TR,min:cD,PI:Ho,abs:hD}=Math,ui=(n,e,t)=>new H(n,e,t),P_=["lean","sit","fallen","slump"],A={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ui(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ui(4.42,-1.22,-1.46),beamAim:ui(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:ui(0,0,0),moveTo:ui(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:ui(5.6,1.1,-1.5),medicAim:ui(4.3,.07,-2.25),jump:0},uf={lean:ui(),sit:ui()},An={},G0=[];async function q0(n,e={}){if(!D0[n])throw Error("Unknown recruit pose");if(!await _h())throw Error("Character assets unavailable");let t=ae[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Sl(e.texture,()=>{}):void 0;return w_(t,e,i)}var _h=()=>A.ready||=Promise.all([z2(),Sl(L0.texture,()=>{}).catch(()=>null),Bo()]).then(([n,e])=>(G0=n,AR(e),A.ok=!0,!0)).catch(n=>(console.warn("hut",n),A.ready=null,!1));function Ms(n,e){return n.layers.set(1),n.frustumCulled=!1,qe.add(n),An[e]=n,n}var xh=(n,e)=>_n(n,e,{transparent:!0,depthWrite:!1,blending:as});function AR(n){for(let o of G0)ae[o].layers.set(1),ae[o].visible=!0;nt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-Ho/2],[-24,0,Ho/2],[0,26,Ho]]){let u=new We(Wt(90,40),Pu(-2));u.position.set(o,6,l),u.rotation.y=c,Ms(u,"sky"+c)}let e=`uniform float dense,fine,drip;float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}   // no sine, and the rows come round again: after a few minutes the numbers got so big that the rain went out
void main(){float a=0.,s=P.x+P.z;for(int i=0;i<2;i++){float g=float(i),x=(s+P.y*(.035+.03*g))*fine*(1.+.37*g)+g*3.7,c=floor(x),q=h(c+g*71.),v=6.5+3.*q,y=P.y*(.85+.5*q)+time*v+q*19.,r=mod(floor(y),61.),f=fract(y),w=max(fwidth(x),.001);
a+=step(dense,h(c*1.7+r*13.+g*5.))*smoothstep(.5,.0,abs(fract(x)-.5)/max(.42,min(w,1.)))*smoothstep(0.,.12,f)*smoothstep(.9,.35,f)*(.25+.5*q)*min(1.,.8/w);}
vec3 c=(moon*.15+vec3(1.,.82,.56)*tube.g*.030+vec3(1.,.58,.25)*spill.g*.05+lamp*.004+vec3(.6,.7,1.)*flash*.09)*a;
if(drip>.5){float x=P.x/.076,k=floor(x),t=fract(time*(1.1+.7*h(k))+h(k+5.)),y0=2.70-4.9*t*t*.9,b=smoothstep(.055,.02,abs(fract(x)-.5)*max(1.,.02/max(fwidth(x),.001)))*smoothstep(.012+.13*t,.0,abs(P.y-y0))*step(.25,h(k*3.3+mod(floor(time*(1.1+.7*h(k))+h(k+5.)),61.)));c+=b*(moon*.5+vec3(1.,.82,.56)*tube.g*.16+lamp*.05+vec3(.6,.7,1.)*flash*.3);}
o=vec4(c*expo*.55,1.);}`;for(let[o,l,c,u,f]of[[-1.92,.93,5,62,1],[-3.4,.9,16,44,0],[-6.2,.86,26,30,0]]){let h=new We(Wt(c,7),xh(e,{dense:{value:l},fine:{value:u},drip:{value:f}}));h.position.set(0,2.6,o),Ms(h,"rain"+o)}let t=new We(Wt(9,7),xh(e,{dense:{value:.9},fine:{value:40},drip:{value:0}}));t.rotation.y=Ho/2,t.position.set(7.5,2.4,-2),Ms(t,"rainside");let i=S0();ii(i.material),ii(i.head.material),Ms(i,"stick"),i.head.layers.set(1),Ms(new We(Wt(.13,.17),xh("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),Ms(new We(Wt(.05,.05),xh("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let a=new We(NR(.053,.015,.036),vn({tex:ps(DR()),pic:!0,live:1,probe:[.1,.1,.3]}));a.material.defines.HUT=1,Ms(a,"box");let r=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,u]of r){let f=new We(Wt(2.6*u,2.6*u),xh("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),Ms(f,"camp"+o).face=!0}Ms(CR(),"beads").visible=!1;let s=new We(Wt(.07,.07),xh("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));s.position.set(-.35,.578,.52),s.rotation.x=-Ho/2,Ms(s,"lens");for(let o of["lean","sit"]){let l=ae["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}ae.extra.userData.far=ae.extra.position.clone(),ae.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(D0)){let c=ae[o==="door"?"fig_ravi":"ravi_"+o];if(n&&xy(c,o,L0,n),o==="slump"||o==="door")continue;let u=c.material;u.defines.RAVI=u.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:h,axes:p}=vy(l);Object.assign(u.uniforms,{eyeMid:{value:f},neck:{value:h},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(ae).filter(o=>o.material===ae.ravi_slump.material).length>1&&(ae.ravi_slump.material=ae.ravi_slump.material.clone()),ae.ravi_slump.material.defines.SOAKED=1,ae.ravi_slump.material.needsUpdate=!0,PR(ae.ravi_sit.geometry,L_(ae.ravi_sit.geometry,[.432,.15,.44])),L_(ae.ravi_slump.geometry,[-.346,-.048,-.21]),uf.lean.set(...N_.lean),uf.sit.set(...N_.sit),A.follow=()=>{An.ember.position.copy(A.tip),An.ember.visible=A.ember>.02}}var ER=.07,k_=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var RR=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(k_[0],-1)+e(k_[1],1))/2},wh=64,W0=[],ff=[[0,1,0],[0,-1,0]],hf=8;for(let n=0;n<hf;n++)ff.push([Math.cos(n*Ho*2/hf),0,Math.sin(n*Ho*2/hf)]);function CR(){let n=ff.length,e=new Float32Array(wh*n*3),t=new Float32Array(wh*n*3),i=new Uint8Array(wh*n*4),a=[];for(let s=0;s<wh;s++){let o=3.72+1.12*((s+Ts()*.8)/wh),l=s%2?1:-1,c=.0032+Ts()*.0042,u=s%3?[112,126,136]:[84,72,55];W0.push({x:o,z:RR(o)+l*(.03+Ts()*Ts()*.1),r:c,long:.85+Ts()*.5,v:.45+Ts()*.75,y:0,dy:0}),ff.forEach((f,h)=>{t.set(h>1?[f[0]*.8,.6,f[2]*.8]:f,(s*n+h)*3),i.set([...u.map(p=>p*(h?.58:1)),255],(s*n+h)*4)});for(let f=0;f<hf;f++){let h=s*n+2+f,p=s*n+2+(f+1)%hf;a.push(h,s*n,p,p,s*n+1,h)}}let r=new We(Qn(e,t,new Float32Array(wh*n*2),i,new Uint16Array(a)),vn({vcol:!0,live:1}));return ii(r.material),U_(r),r}function U_(n){let e=n.geometry.attributes.position,t=ff.length;W0.forEach((i,a)=>ff.forEach((r,s)=>e.setXYZ(a*t+s,i.x+r[0]*i.r*i.long,ER+i.r*.5+i.y+r[1]*i.r*(i.y>.004?1.5:.6),i.z+r[2]*i.r))),e.needsUpdate=!0}function IR(n){let e=An.beads;if(!e?.visible)return;if(A.jump){for(let i of W0){let a=Math.abs(i.x-4.36);i.dy=TR(i.dy,i.v*A.jump*sr(-a*1.7))}A.jump=0}let t=!1;for(let i of W0)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&U_(e)}var F_={sit:!0,lean:!0,fallen:!0};function L_(n,e){let t=n.attributes.position.array,i=n.index.array,a=t.length/3,r=new Int32Array(a),s=new Map,o=[];for(let p=0;p<a;p++){let d=[0,1,2].map(x=>Math.round(t[p*3+x]*2e3)).join();s.has(d)||(s.set(d,o.length),o.push(o.length)),r[p]=s.get(d)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let d=l(r[i[p]]);o[l(r[i[p+1]])]=d,o[l(r[i[p+2]])]=d}let c=1,u=0;for(let p=0;p<a;p++){let d=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);d<c&&(c=d,u=l(r[p]))}let f=[],h=[];for(let p=0;p<i.length;p+=3)(l(r[i[p]])===u?h:f).push(i[p],i[p+1],i[p+2]);return i.set([...f,...h]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:a,id:r,par:o,rest:f}}function PR(n,{p:e,n:t,id:i,par:a,rest:r}){let s=[],o=new Map,l=new Float32Array(a.length).fill(9);for(let d=0;d<t;d++)s[i[d]]=ui(e[d*3],e[d*3+1],e[d*3+2]);let c=new Map;for(let d=0;d<r.length;d+=3)for(let x=0;x<3;x++){let g=i[r[d+x]],y=i[r[d+(x+1)%3]],S=Math.min(g,y)*65536+Math.max(g,y);c.set(S,(c.get(S)||0)+1),o.has(g)||o.set(g,[]),o.has(y)||o.set(y,[]),o.get(g).push(y),o.get(y).push(g)}let u=[],f=ui(.43,.24,.305);for(let[d,x]of c)if(x===1)for(let g of[d%65536,d/65536|0])s[g].distanceTo(f)<.075&&l[g]&&(l[g]=0,u.push(g));for(;u.length;){let d=u.shift();for(let x of o.get(d)){let g=l[d]+s[d].distanceTo(s[x]);g<l[x]-1e-6&&g<.34&&(l[x]=g,u.push(x))}}let h=n.attributes.prop,p=h.array;for(let d=0;d<t;d++)p[d*4+3]=255*lt((.3-l[i[d]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(d=>!d).length}var kR=ui(.35,.32,.07),Ly=ui(.314,-.275,.909),O_=ui(.32,.585,.74).normalize(),H0=Ly.clone().cross(O_).normalize(),D_=Math.acos(Ly.clone().normalize().dot(O_)),LR=(n,e)=>{let t=ae["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},df=(n,e)=>mt.on&&ct.ok?C_(n,e):null;function Wo(n,e){if(mt.on&&ct.ok){se.whole=!0;let r=I_(n,e);return{at:r.at.clone(),arm:r.arm.clone()}}se.whole=!1;let t=ae.ravi_sit,i=t.material.uniforms.offer.value;i[0]=H0.x,i[1]=H0.y,i[2]=H0.z,i[3]=D_*n,LR("sit",e);let a=Ly.clone().normalize().applyAxisAngle(H0,D_*n);return t.updateMatrixWorld(),{at:kR.clone().addScaledVector(a,.262).applyMatrix4(t.matrixWorld),arm:a.negate().transformDirection(t.matrixWorld)}}var N_={lean:[.31,.895,.23],sit:[.3,.99,.31]};function DR(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function NR(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],a=[],r=[],s=[],o=[];return i.forEach(([l,c,u,f,h,p,d,x,g],y)=>{let S=ui(f,h,p).cross(ui(d,x,g)).normalize(),C=y===2||y===3;for(let[M,_]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])a.push(l+f*M+d*_,c+h*M+x*_,u+p*M+g*_),r.push(S.x,S.y,S.z),s.push(C?M+.5:.5+M*.02,C?_+.5:.06);o.push(y*4,y*4+1,y*4+2,y*4,y*4+2,y*4+3)}),Qn(new Float32Array(a),new Float32Array(r),new Float32Array(s),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(o))}function qo(n){A.on=n,n||_1(),F1(n?"hut":"bunk"),n||be("water",0,.3),b.hut=n?A.expo:0,ne.layers.set(n?1:0),ne.far=60,Me.bare.value=n?1:0,Me.lampAt.value.set(1.162,1.07,.292),nt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(re.it.on=re.ravi.on=!1,Me.gap.value=0)}function On(n){if(A.pose=n,A.voice=A.gaze=null,A.glance=A.nod=A.tilt=A.brow=A.smile=A.clasp=0,A.arm=-.12,A.rub=0,A.blinkAt=gn+1.35,A.shiftAt=gn+.6,A.eyeX=A.eyeY=0,A.curl=A.curlTo=A.lift=A.liftTo=0,A.seek=!1,A.move.set(0,0,0),A.moveTo.set(0,0,0),F_[n]){let e=ae["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&Wo(0)}}function zR(n){let e=ae["ravi_"+A.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,a=e.gesture.value,r=e.focus.value,s=A.pose==="fallen",o=A.pose==="sit",l=gn-A.blinkAt;i[0]=lt(l/.065)*(1-lt((l-.075)/.115)),l>.19&&(A.blinkAt=gn+(s?1.2:2.4)+Ts()*2.6),gn>=A.shiftAt&&(A.shiftAt=gn+.55+Ts()*1.8,A.eyeX=(Ts()-.5)*.003,A.eyeY=(Ts()-.7)*.002);let c=1-sr(-n*4.6),u=1-sr(-n*21),f=A.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-sr(-n*(f>i[1]?32:16))),i[2]+=(A.brow+.32*f-i[2])*c,i[3]+=(A.smile-i[3])*c,r[0]+=(A.eyeX+Ut(A.glance-t[0],-.4,.4)*.007-r[0])*u,r[1]+=(A.eyeY-.008*A.nod-r[1])*u,t[0]+=(A.glance+.02*Pn(gn*1.6)-t[0])*c,t[1]+=(A.nod+.017*Pn(gn*2.3)+.044*i[1]-t[1])*c,a[0]+=(A.arm+.035*Pn(gn*1.9)-a[0])*(1-sr(-n*3.2)),a[1]+=((A.clasp?.05:.52+.27*Pn(gn*4.3))-a[1])*c,a[2]+=(A.tilt+(s?.013:.009)*Pn(gn*1.23)-a[2])*c,s){let h=e.offer.value,p=1-sr(-n*(A.curlTo>A.curl?15:7));A.curl+=(A.curlTo-A.curl)*p,A.move.lerp(A.moveTo,1-sr(-n*7)),h[0]=A.curl,h[1]=A.move.x+(A.seek?.022*Pn(gn*3.1):0),h[2]=A.move.y+(A.seek?.02+.016*Pn(gn*4.7+1):0),h[3]=A.move.z+(A.seek?.052*Pn(gn*2.3):0),A.lift+=(A.liftTo-A.lift)*(1-sr(-n*5))}if(o){let h=MR(a[0]),p=Pn(a[0]);uf.sit.set(.04+h*.297-p*.261,.36+p*.297+h*.261,.432),uf.sit.applyQuaternion(ae.ravi_sit.quaternion).add(ae.ravi_sit.position)}}var UR=ui(0,1,0),B_=ui(),z_=ui(),FR=new Ht,gn=0,Go=(n,e,t)=>B_.set(n,e,t).applyMatrix4(ne.matrixWorld).clone(),Vo=null;function OR(n,e){if(!Vo){if(!n)return;Vo=new Vt;let t=tn([[0,0,0],[0,-.4,0]],.0045,[34,33,31],6),i=new We(ae.hutphone.geometry,ae.hutphone.material);i.position.set(0,-.49,0),i.rotation.set(Ho,.6,0),t.traverse(a=>{a.material&&ii(a.material)}),Vo.add(t,i),Vo.traverse(a=>{a.layers.set(1),a.frustumCulled=!1}),Vo.position.set(.838,1.42,1.545),qe.add(Vo)}Vo.visible=!!n,Vo.rotation.set(.018*Pn(e*1.7),.5*Pn(e*.43),.03*Pn(e*1.9+.6))}function V_(n){if(!A.on)return;gn+=n;for(let i of P_){let a=ae["ravi_"+i];if(a.visible=A.pose===i,a.visible&&a.userData.q){let r=.006*Pn(gn*1.3)+.003*Pn(gn*.53);a.rotation.set(r,a.userData.turn||0,.5*r),a.position.y=a.userData.y+.002*Pn(gn*1.3)}if(i==="fallen"&&a.visible){let r=.01*Pn(gn*2.1)+.006*Pn(gn*5.3);a.rotation.set(r,.5*r,r),a.position.y=(a.userData.y0??=a.position.y)+A.lift}}F_[A.pose]&&zR(n),A.mid?ae.extra.position.set(...A.mid):A.near?ae.extra.position.set(-.35,-.46,-3.3):ae.extra.position.copy(ae.extra.userData.far),ae.extra.visible=A.extra,ae.hutphone.visible=A.handset,ae.morningphone.visible=!1,OR(!A.handset,gn),ae.huttorch.visible=A.torch,An.lens.visible=A.torch;for(let i in An)i.startsWith("rain")&&(An[i].visible=A.rain>.02);for(let i in An)An[i].face&&(An[i].quaternion.copy(ne.quaternion),An[i].visible=!A.morning&&An[i].position.distanceTo(ne.position)>9);A.flame+=(A.flameTo-A.flame)*(1-sr(-n*(A.flameTo>A.flame?16:9)));let e=A.flame*(.9+.07*Pn(gn*19)+.05*Pn(gn*31+1)+.03*Pn(gn*47));b.L.lamp=b.T.lamp=0,Me.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Me.lampAt.value.copy(A.at).add(B_.set(.002*Pn(gn*23),.022,.002*Pn(gn*17))),An.stick.visible=A.stick>0,An.stick.visible&&(An.stick.position.copy(A.base||=ui(1,1,.5)),An.stick.quaternion.setFromUnitVectors(UR,z_.copy(A.at).sub(A.base).normalize())),An.flame.visible=A.flame>.02,An.flame.position.copy(A.at).y+=.021,An.flame.quaternion.copy(ne.quaternion),An.box.visible=A.box,_1(A.box?Go(-.086,-.15-.2*(1-lt(A.boxK??1)),-.437):null,"pinch","i",.5),A.box&&(An.box.position.copy(Go(-.068,-.145-.2*(1-lt(A.boxK??1)),-.44)),An.box.quaternion.copy(ne.quaternion).multiply(FR.setFromAxisAngle(z_.set(1,.25,.1).normalize(),.75)));let t=mt.on&&ct.ok?A.tip:uf[A.pose];A.ember+=(A.emberTo-A.ember)*(1-sr(-n*2.4)),An.ember.visible=!!t&&A.ember>.02,t&&(An.ember.position.copy(t),An.ember.quaternion.copy(ne.quaternion),An.ember.material.uniforms.k.value=A.ember*(.8+.2*Pn(gn*9))),A.beam+=(A.beamTo-A.beam)*(1-sr(-n*6)),Me.torch.value=(A.pose==="fallen"?.52:1)*A.beam*(.94+.06*Pn(gn*27)),Me.own.value=A.own?1:0,A.own||(Me.torchAt.value.copy(A.beamAt),Me.torchTo.value.copy(A.beamAim).sub(A.beamAt).normalize()),A.medic+=(A.medicOn-A.medic)*(1-sr(-n*4)),Me.medic.value=A.medic*(.96+.04*Pn(gn*21)),Me.medicAt.value.copy(A.medicAt),Me.medicTo.value.copy(A.medicAim).sub(A.medicAt).normalize(),IR(n);for(let i of P_)ae["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Me.amb.value.multiplyScalar(1.4),b.hut=A.expo,Me.gap.value=0}var pf=()=>{let n=ne.layers.mask,e={};ne.layers.set(1);for(let t of G0)e[t]=ae[t].visible,ae[t].visible=!0;$n.compile(qe,ne),$n.render(qe,ne);for(let t of G0)ae[t].visible=e[t];ne.layers.mask=n};var{sin:H_,cos:G_,PI:Xo,exp:W_,abs:yD,min:BR,max:vD}=Math,Se={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},X0=(n,e)=>vn({tex:ps(n),pic:!0,live:1,probe:e});function q_(n,e,t,i){let a=new Vt,r=.86,s=2.03,o=n*2.985,l=[.05,.16,.3],c=new We(Wt(r+.16,s+.09),X0(i,l));c.position.set(o,(s+.09)/2,e),c.rotation.y=-n*Xo/2,qe.add(c);let u=new We(Wt(r,s),X0(t,l));return u.position.set(-r/2,s/2,0),a.add(u),a.position.set(o-n*.012,0,e-n*r/2*-1),a.rotation.y=-n*Xo/2,qe.add(a),a.leaf=u,a.jamb=c,a.base=a.rotation.y,a}var VR=`float hr(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function X_(n,e,t,i,a){let s=[],o=[],l=[],c=[];for(let h=0;h<=28;h++){let p=h/28*2*Xo;for(let d of[0,e])s.push(H_(p)*n,d,G_(p)*n),o.push(H_(p),0,G_(p)),l.push(h/28,d/e);if(h){let d=h*2;c.push(d-2,d,d-1,d-1,d,d+1)}}let u=h=>new Float32Array(h),f=new We(Qn(u(s),u(o),u(l),new Uint8Array(s.length/3*4).fill(255),new Uint16Array(c)),X0(t,i));if(a){let h=new We(Wt(n*2,n*2),X0(a,i));h.rotation.x=-Xo/2,h.position.y=e*.84,f.add(h),f.top=h}return f}function Y_(){Se.third=q_(-1,1.36,T1(!0),A1()),q_(1,1.46,T1(!1),A1());let n=new We(Wt(.86,2.03),_n(VR));n.position.set(-2.976,1.015,1.36),n.rotation.y=Xo/2,n.visible=!1,qe.add(n),Se.out=n;let e=Se.hole=new We(Wt(.86,2.03),_n("void main(){o=vec4(0.);gl_FragDepth=.99999;}",null,{colorWrite:!1,depthFunc:Mc}));e.position.copy(n.position),e.rotation.copy(n.rotation),e.renderOrder=2,e.visible=!1,qe.add(e),Se.sun=new We(Wt(2.3,1.5),_n("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:as})),Se.sun.rotation.x=-Xo/2,Se.sun.position.set(-1.8,.012,1.36),Se.sun.renderOrder=2,Se.sun.visible=!1,qe.add(Se.sun);let t=Se.tin=X_(.068,.15,cw(),[.1,.1,.35],hw());t.position.set(-.93,1.553,.42),t.rotation.y=-.95,qe.add(t);let i=Se.lidMesh=X_(.07,.014,E1(),[.12,.1,.35],E1(!0));t.add(i),i.position.y=.148,Se.boots=new Vt;for(let[s,o]of[[0,.12],[.15,-.05]]){let l=new We(ae.strayboot.geometry,vn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));l.position.set(s,0,0),l.rotation.y=1.45+o,Se.boots.add(l)}Se.boots.position.set(1.18,0,1.8),qe.add(Se.boots),Se.boots.visible=!1,Se.stain=new We(Wt(1.55,.66),_n(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),Se.stain.rotation.x=-Xo/2,Se.stain.position.set(2.02,.578,2.52),Se.stain.renderOrder=2,Se.stain.visible=!1,qe.add(Se.stain);let a=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];Se.wire=new Vt;for(let s=1;s<a.length;s++){let o=G(...a[s-1]),l=G(...a[s]),c=l.clone().sub(o),u=tn([[0,0,0],[0,c.length(),0]],.0052,[70,66,60]);u.position.copy(o),u.quaternion.setFromUnitVectors(G(0,1,0),c.normalize()),Se.wire.add(u)}qe.add(Se.wire);let r=[[1.79,.785,.15],[1.66,.782,.2],[1.55,.782,.33],[1.57,.782,.43],[1.63,.783,.47]];Se.torn=new Vt;for(let s=1;s<r.length;s++){let o=G(...r[s-1]),l=G(...r[s]),c=l.clone().sub(o),u=tn([[0,0,0],[0,c.length()+.003,0]],s===r.length-1?.0028:.0055,s===r.length-1?[214,138,84]:[84,78,70]);u.position.copy(o),u.quaternion.setFromUnitVectors(G(0,1,0),c.normalize()),Se.torn.add(u)}Se.torn.visible=!1,qe.add(Se.torn),Se.shade=new We(Wt(1.7,2.05),_n("uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}",{k:{value:0}},{transparent:!0,depthWrite:!1})),Se.shade.position.set(-2.955,1.03,1.3),Se.shade.rotation.y=Xo/2,Se.shade.visible=!1,qe.add(Se.shade),Se.drop=new We(Wt(.006,.02),_n("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:as})),Se.drop.visible=!1,qe.add(Se.drop)}function Dy(){Object.assign(Se,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),Se.third.rotation.y=Se.third.base,Se.third.k=0,Se.out.visible=!1,Se.wire.visible=!0,Se.torn.visible=!1,Se.drop.visible=!1,Se.shade.on=!1,Se.boots.visible=!1,Se.tin.visible=!0,Se.stain.visible=!1}var Z_=(n,e,t)=>{Se.falling={at:n.clone(),v:0,y:e,done:t}};function K_(n,e){if(!Se.third)return;let t=Se.third;t.k=(t.k||0)+(Se.thirdTo-(t.k||0))*(1-W_(-n*2.2)),t.rotation.y=t.base+t.k*1.75,Se.out.visible=t.k>.01,Se.hole.visible=t.k>.5&&!!Se.passing;let i=Me.dawn.value>.95?t.k:0;Se.sun.visible=i>.02,Se.sun.material.uniforms.k.value=i,Se.lid+=(Se.lidTo-Se.lid)*(1-W_(-n*7)),Se.lidMesh.position.set(.1*Se.lid,.143+.1*Se.lid,.1*Se.lid),Se.lidMesh.rotation.z=-.9*Se.lid,Se.lidMesh.visible=Se.lid<.8;let a=BR(1,Me.flash.value*(X.sway?2.2:3.6));Se.shade.visible=!!Se.shade.on&&a>.02,Se.shade.material.uniforms.k.value=a*.76;let r=Se.falling;r&&(r.v+=9.8*n,r.at.y-=r.v*n,Se.drop.visible=!0,Se.drop.position.copy(r.at),Se.drop.quaternion.copy(e.quaternion),r.at.y<=r.y&&(Se.falling=null,Se.drop.visible=!1,r.done?.()))}var{atan2:Jl,hypot:K0,max:$0,min:j0,abs:Q0,exp:Yo,sin:mf,PI:ao,random:HR}=Math,J_=(n,e,t)=>$0(e,j0(t,n)),Z0=n=>(n%=2*ao,n>ao?n-2*ao:n<-ao?n+2*ao:n),k={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:G(0,0,0)},ro,Zo,bh=k.mood={dead:0,shine:0},J0=()=>mt.on&&ct.ok,gf=G(.21935,.70285,.2398),zy=Jl(.727,.687);async function $_(){let n=await q0("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,qe.add(n),n}async function $l(){if(k.ok)return!0;await Bo(),ro=await $_(),Zo=await $_();let n=Zo.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let a=0;a<t.length;a+=3){let r=(e.getY(t[a])+e.getY(t[a+1])+e.getY(t[a+2]))/3,s=K0(e.getX(t[a])-.17,e.getY(t[a])-.7,e.getZ(t[a])-.19);r>.585&&s<.25&&i.push(t[a],t[a+1],t[a+2])}return n.setIndex(GR(e,i)),Zo.children.forEach(a=>{a.visible=!1}),k.ok=!0}function GR(n,e){let t=new Map,i=[],a=u=>{let f=[n.getX(u),n.getY(u),n.getZ(u)].map(h=>Math.round(h*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},r=u=>{for(;i[u]!==u;)u=i[u]=i[i[u]];return u},s=e.map(a);for(let u=0;u<s.length;u+=3)i[r(s[u])]=r(s[u+1]),i[r(s[u+1])]=r(s[u+2]);let o=0,l=9;for(let u=0;u<e.length;u++){let f=K0(n.getX(e[u])-gf.x,n.getY(e[u])-gf.y,n.getZ(e[u])-gf.z);f<l&&(l=f,o=r(s[u]))}let c=[];for(let u=0;u<e.length;u+=3)r(s[u])===o&&c.push(e[u],e[u+1],e[u+2]);return c}var WR=new Ct,qR=new Ct,XR=new Ct,YR=G(2.6,.775,2.49);function ZR(n){let e=G(.684,.092,-.724).normalize(),t=G(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),a=G(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),r=G(1,.2,0),s=r.cross(a).normalize(),o=a.clone().cross(s).normalize();k.pillow={m:XR.makeBasis(s,o,a),at:YR},Zo.quaternion.setFromRotationMatrix(qR.makeBasis(s,o,a).multiply(WR.makeBasis(e,t,i).invert())),Zo.position.set(2.6,.775,2.49).sub(gf.clone().applyQuaternion(Zo.quaternion))}function KR(n){if(n.userData.smooth)return;n.userData.smooth=!0;let e=n.geometry.attributes.position,t=Se.stain.position.y+.012,i=a=>j0(1,$0(0,(.455-Q0(a-2.55))/.03));for(let a=0;a<e.count;a++){let r=n.position.y+n.scale.y*e.getY(a),s=i(n.position.z+e.getZ(a));s>0&&r<t&&r>t-.14&&e.setY(a,e.getY(a)+s*(t-r)/n.scale.y)}e.needsUpdate=!0}function JR(){let n=k.state,e=ae.ravishape;ae.ravicover.visible=ae.kitbag.visible=!1,e.visible=n==="lie",ae.ravioff.visible=n!=="lie",Se.stain.visible=n!=="lie",n==="lie"&&(No(e,.235),e.scale.y=.8,e.position.y=.51,KR(e))}function Gt(n,e={}){Object.assign(k,{state:n,mark:null,ease:0,air:null,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,ear:0,smile:0,gain:.5,bright:0,dead:null,shine:null},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),k.lids=1-k.eyes,k.turn=k.turned,k.ok&&(JR(),n==="sit"&&(ro.rotation.y=k.yaw=Jl(ne.position.x-k.x,ne.position.z-k.z)-zy,k.face=k.yaw+zy),n==="stand"&&e.yaw==null&&(k.yaw=Uy())),Se.boots.visible=n==="lie",k.unseen=0,em(0)}var RD=G(0,0,0),Ji={k:0,was:-1};function $R(n){let e=ae.ravishape,t=e.geometry,i=t.attributes.position;if(!Ji.i){Ji.i=[],e.updateMatrixWorld();let u=G(0,0,0);for(let f=0;f<i.count;f++){u.fromBufferAttribute(i,f).applyMatrix4(e.matrixWorld);let h=(u.x-2.18)/.26,p=(u.z-2.52)/.24,d=Yo(-(h*h+p*p))*j0(1,$0(0,(u.y-.56)/.1));d>.03&&Ji.i.push([f,i.getX(f),i.getY(f),i.getZ(f),d])}}let a=k.air==null?null:k.time-k.air,r=5.3,s=a==null?0:a%r/r,o=a==null?Ji.hold??.35:s<.38?.5-.5*Math.cos(s/.38*ao):.5+.5*Math.cos((s-.38)/.62*ao);if(Ji.k+=(o-Ji.k)*(1-Yo(-n*(a==null?7:9))),a!=null&&(Ji.hold=Ji.k),Q0(Ji.k-Ji.was)<.002)return;Ji.was=Ji.k;let l=t.attributes.normal,c=.034*Ji.k;for(let[u,f,h,p,d]of Ji.i)i.setXYZ(u,f,h+c*d,p);i.needsUpdate=!0,e.rotation.z=.0016*(Ji.k-.5)}var Uy=()=>Jl(ne.position.x-k.x,ne.position.z-k.z);k.breathK=()=>Ji.k;var Bn=()=>k.state==="stand"?G(k.x+mf(k.yaw)*.1,k.boy?1.5:J0()?1.56:1.45,k.z+Math.cos(k.yaw)*.1):k.state==="sit"&&J0()?G(k.x-.1,1.235,k.z):k.state==="sit"?(ro.updateMatrixWorld(),gf.clone().applyMatrix4(ro.matrixWorld)):G(2.6,.82,2.49),Ny=new H,Y0=new H;function zt(n=1.12){if(k.state==="gone")return!1;Ny.set(0,0,-1).applyQuaternion(ne.quaternion);let e=Bn();Y0.copy(e).sub(ne.position);let t=Y0.length(),i=Math.atan(.42/t),a=Math.atan(Math.tan(ne.fov*ao/360)*ne.aspect);return Q0(Z0(Jl(Y0.x,Y0.z)-Jl(Ny.x,Ny.z)))<a*n+i}function em(n){if(!k.ok||b.stay)return;let e=k.state;k.unseen=zt()?0:k.unseen+n,k.time=(k.time||0)+n,ro.visible=e==="sit"&&!J0(),Zo.visible=e==="lie"&&!J0(),re.ravi.on=e==="stand"&&!k.boy,re.it.on=e==="stand"&&k.boy,!k.stare&&k.eyes&&k.time>(k.blinkAt||0)&&(k.blinkAt=k.time+2.4+HR()*3.5);let t=k.stare?9:k.time-(k.blinkAt||0)+.2,i=t>0&&t<.2?mf(t/.2*ao):0;if(e==="lie"&&$R(n),k.lids+=(1-k.eyes-k.lids)*(1-Yo(-n*9)),k.mouth=Br(k.say||=ya(),k.voice,n,1).open,e==="sit"||e==="lie"){let a=(e==="sit"?ro:Zo).material.uniforms,r=a.expression.value;if(r[0]=k.lidsNow=$0(k.lids,i),r[1]=k.mouth,r[2]=.12*k.mouth,r[3]=0,e==="sit"){ro.position.set(k.x,.565,k.z);let s=k.follow?Z0(Uy()-zy-ro.rotation.y):0;Q0(s)>.75&&(ro.rotation.y+=(s-Math.sign(s)*.75)*(1-Yo(-n*1.2)));let o=Bn(),l=Jl(ne.position.y-o.y,K0(ne.position.x-o.x,ne.position.z-o.z)),c=a.gaze.value,u=n?1-Yo(-n*(k.stare?7:2.6)):1;c[0]+=(J_(k.follow?s:k.glance||0,-.8,.8)-c[0])*u,c[1]+=(J_(k.follow?-l*.8:.22,-.4,.4)+.05*k.mouth-c[1])*u,a.gesture.value[0]=-.62+.02*mf(k.time*1.3),a.gesture.value[2]=.02*mf(k.time*.9)}else k.turn+=(k.turned-k.turn)*(1-Yo(-n*2)),ZR(k.turn)}if(e==="stand"){if(Se.passing=!!k.to&&k.x<-1.6,k.to){let r=k.to[0]-k.x,s=k.to[1]-k.z,o=K0(r,s),l=j0(o,n*(k.speed||.55));o>.01?(k.x+=r/o*l,k.z+=s/o*l,k.stride=(k.stride||0)+l,k.yaw+=Z0(Jl(r,s)-k.yaw)*(1-Yo(-n*6)),k.stride>.42&&(k.stride=0,k.onStep?.())):(k.to=null,k.arrived?.())}else k.follow&&(k.yaw+=Z0(Uy()-k.yaw)*(1-Yo(-n*(k.stare?5:1.6))));let a=k.boy?re.it:re.ravi;Object.assign(a,{x:k.x,z:k.z,yaw:k.yaw,y:k.y||0,lit:1,warm:0,rx:(k.stoop||0)*Math.cos(k.yaw),rz:-(k.stoop||0)*mf(k.yaw),gain:k.boy?k.bright||.24:k.gain||.5}),k.boy&&Object.assign(a,{dead:k.dead??0,shine:k.shine??bh.shine})}}function Ko(){Object.assign(k,{state:"gone",mark:null,ease:0,to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),k.ok&&em(0)}var jl=(n,e,t=.55)=>new Promise(i=>{k.speed=t,k.to=[n,e],k.arrived=()=>{k.arrived=null,i()}});var Ba;function tm(){Ba?.canvas.remove(),Ba=null}function j_(){tm();let n=document.createElement("canvas");n.style.pointerEvents="none",n.setAttribute("aria-hidden","true");let e=n.getContext("2d");if(!e)return;let t=Ba={canvas:n,c:e,start:1/0,cut:1/0,hits:[]};fetch("assets/sunday.webp?v=6490c9113b").then(i=>i.blob()).then(async i=>{if(Ba!==t)return;let a=new Image,r=URL.createObjectURL(i);try{if(a.src=r,await a.decode(),Ba!==t)return;t.img=a,document.querySelector("#white").before(n)}finally{URL.revokeObjectURL(r)}}).catch(()=>{})}function Q_(){Ba&&(Ba.start=q.now)}function eb(){Ba&&(Ba.cut=q.now)}function tb(){Ba?.hits.push(q.now)}function nb(){if(!Ba?.img||q.now<Ba.start)return;let{canvas:n,c:e,img:t,start:i,cut:a,hits:r}=Ba,s=n.clientWidth,o=n.clientHeight;if(!s||!o)return;let l=Math.min(devicePixelRatio,1.75,1600/Math.max(s,o));n.width!==Math.round(s*l)&&(n.width=Math.round(s*l)),n.height!==Math.round(o*l)&&(n.height=Math.round(o*l));let c=q.now-i,u=q.now>=a,f=Math.max(s,o),h=(s-f)/2,p=u?Math.max(o-f,.52*o-.7*f):(o-f)*.46;e.setTransform(l,0,0,l,0,0),e.fillStyle="#000",e.fillRect(0,0,s,o),e.globalAlpha=Math.min(1,c*1.6);let d=t.width;if(e.drawImage(t,1,u?d+1:1,d-2,d-2,h,p,f,f),e.globalAlpha=1,e.save(),e.translate(h,p),e.scale(f/1e3,f/1e3),u){let g=q.now-(r[r.length-1]??a),S=1-((r.length?1.05-r.length*.1:.44)-g)/.32;r.length<5&&S>=0&&S<1&&(e.fillStyle="rgba(246,229,191,.85)",e.beginPath(),e.ellipse(550,152+551*S*S,2.1,3+13*S,0,0,Math.PI*2),e.fill());for(let C of r)for(let M=0;M<3;M++){let _=(q.now-C-M*.095)/.82;if(_<0||_>1)continue;let E=4+112*Math.sqrt(_);for(let w of[0,1])e.beginPath(),e.ellipse(550,703+w*2,E,.24*E,0,0,Math.PI*2),e.strokeStyle=w?"#ffe6b8":"#160c04",e.globalAlpha=(1-_)*.76,e.lineWidth=1.7,e.stroke()}}else for(let g=0;g<5;g++){let y=(c*.26+g*.2)%1;for(let S=0;S<9;S++){let C=y+S*.018;if(C>1)break;let M=412+39*g+18*Math.sin(C*6+c+g),_=465-210*C,E=e.createRadialGradient(M,_,0,M,_,18+C*36);E.addColorStop(0,"rgba(255,235,198,"+.034*Math.sin(C*Math.PI)+")"),E.addColorStop(1,"rgba(255,235,198,0)"),e.fillStyle=E,e.fillRect(M-55,_-55,110,110)}}e.restore();let x=e.createLinearGradient(0,o*.66,0,o);x.addColorStop(0,"transparent"),x.addColorStop(1,"rgba(0,0,0,.92)"),e.fillStyle=x,e.fillRect(0,0,s,o)}var lr=(n,e,t)=>new H(n,e,t),jR=n=>Math.max(0,Math.min(1,n)),Th=n=>(n=jR(n),n*n*(3-2*n)),{hypot:DD}=Math,ge={bow:0,arm:0,aim:lr(1,0,0),bowTo:0,armTo:0,voice:null,hug:0,sad:0,side:"L"},jo=lr(.178,1.325,.005),Ql=lr(.205,1.03,.015),im=lr(.185,.84,.235),ib=lr(0,1.425,.025),or=null,nm=[-1,-1,9];function sb(){let n=ae.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,a=e.length/3,r=new Int32Array(a),s=new Map,o=[],l=x=>{for(;o[x]!==x;)x=o[x]=o[o[x]];return x};for(let x=0;x<a;x++){let g=[0,1,2].map(y=>Math.round(e[x*3+y]*1e4)).join();s.has(g)||(s.set(g,o.length),o.push(o.length)),r[x]=s.get(g)}let c=1.195;for(let x=0;x<i.length;x+=3){let g=[i[x],i[x+1],i[x+2]];g.some(y=>e[y*3+1]>c)||(o[l(r[g[0]])]=l(r[g[1]]),o[l(r[g[1]])]=l(r[g[2]]))}let u=new Set;for(let x=0;x<a;x++)(e[x*3]>.1&&e[x*3+2]>.24&&e[x*3+1]>.7&&e[x*3+1]<.95||e[x*3]>.206&&e[x*3+1]<1.1)&&u.add(l(r[x]));for(let x of[...u])for(let g=0;g<a;g++)if(l(r[g])===x&&e[g*3]<0){u.delete(x);break}let f=new Float32Array(a),h=new Float32Array(a),p=new Float32Array(a),d=0;for(let x=0;x<a;x++){let g=e[x*3],y=e[x*3+1],S=e[x*3+2];if(y<=c+.001){if(u.has(l(r[x]))){f[x]=1,d++;let C=(g-Ql.x)*(im.x-jo.x)+(y-Ql.y)*(im.y-jo.y)+(S-Ql.z)*(im.z-jo.z);h[x]=Th(C/.33/.16+.5)}}else y<1.42&&g>.08&&(f[x]=Th((g-.112)/.055)*Th((1.415-y)/.11));p[x]=Th((y-1.395)/.075)*Th((.135-Math.abs(g))/.03)}or={p:e.slice(),n:t.slice(),a:f,f:h,b:p,c:a,count:d,stride:n.attributes.normal.itemSize}}var Sh=new Ht,yf=new Ht,QR=new Ht,ab=new Ht,Jo=lr(),$o=lr(),Mh=lr(),rb=lr();function am(n){or||sb();let e=ge.aim.x+ge.aim.y*3+ge.aim.z*7;if(!n&&Math.abs(ge.bow-nm[0])<.001&&Math.abs(ge.arm-nm[1])<.001&&(Math.abs(e-nm[2])<.001||ge.arm<.001))return;nm=[ge.bow,ge.arm,e];let t=ae.fig_it.geometry,i=t.attributes.position,a=t.attributes.normal,r=i.array,s=a.array,{a:o,f:l,b:c,c:u,stride:f}=or,h=ge.aim.clone().normalize(),p=Th(ge.arm);Sh.setFromUnitVectors(Ql.clone().sub(jo).normalize(),h),Sh.slerpQuaternions(ab,Sh.clone(),p),yf.setFromUnitVectors(im.clone().sub(Ql).normalize(),h),yf.slerpQuaternions(ab,yf.clone(),p),rb.copy(Ql).sub(jo).applyQuaternion(Sh).add(jo),QR.setFromAxisAngle(lr(1,0,0),.78*ge.bow);for(let d=0;d<u;d++){let x=d*3,g=d*f;if(!o[d]&&!c[d])continue;if(Jo.set(or.p[x],or.p[x+1],or.p[x+2]),$o.set(or.n[g],or.n[g+1],or.n[g+2]),o[d]){let S=Jo.clone(),C=$o.clone();Mh.copy(S).sub(jo).applyQuaternion(Sh).add(jo);let M=C.clone().applyQuaternion(Sh);l[d]&&(Mh.lerp(S.clone().sub(Ql).applyQuaternion(yf).add(rb),l[d]),M.lerp(C.clone().applyQuaternion(yf),l[d])),Jo.lerp(Mh,o[d]),$o.lerp(M,o[d])}c[d]&&(Mh.copy(Jo).sub(ib).applyAxisAngle(lr(1,0,0),.78*ge.bow*c[d]).add(ib),Mh.z+=.012*ge.bow*c[d],Jo.copy(Mh),$o.applyAxisAngle(lr(1,0,0),.78*ge.bow*c[d])),r[x]=Jo.x,r[x+1]=Jo.y,r[x+2]=Jo.z;let y=127/($o.length()||1);s[g]=$o.x*y,s[g+1]=$o.y*y,s[g+2]=$o.z*y}i.needsUpdate=a.needsUpdate=!0}function ob(n){ge.bow+=(ge.bowTo-ge.bow)*(1-Math.exp(-n*1.6)),ge.arm+=Math.max(-n*.6,Math.min(n*.34,ge.armTo-ge.arm)),ae.fig_it.visible&&am()}function Gr(){ge.bow=ge.bowTo=ge.arm=ge.armTo=ge.hug=ge.sad=0,ge.side="L",ge.voice=null,or&&am(!0)}var lb=()=>(or||sb(),or.count);var cb={h_light:"Eh, Tan. Got light or not?",y_phone:"Eh, this phone still works?",h_phone:"Can lah. Tonight we\u2019re the ones using the range, so it rings in our bunk. Who\u2019s on phone duty? You and me.",y_gun:"Your SAW damn heavy, you know.",h_stupid:"Who ask you to carry? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday you come to my house, okay? My mum\u2019s cooking. But you wash the plates.",h_door:"Eh, you know why our bunk has three doors?",y_dont:"Don\u2019t start.",h_last:"Nine years ago got one recruit, Rahim. Went missing on this same march. But when they counted, somebody shouted, he\u2019s here!",y_then:"Then what happened?",h_found:"So nobody went to look for him. Next morning they found him dead, in that drain we crossed. Until now, nobody knows who shouted.",h_face:"At night you can still hear him calling for help. But don\u2019t go out there alone. You won\u2019t come back. He will. With your face, and your voice.",y_third:"So what\u2019s the third door for?",h_third:"For him lah. If he follows us back, he needs a way out.",y_shut:"Can shut up or not?",y_people:"Eh, got somebody outside.",h_where:"Where? You need glasses lah.",y_plank:"The planks over the drain nearly broke just now. Take the road lah.",h_twenty:"The road is twenty minutes. Sergeant\u2019s counting us in five. One by one, should be okay lah.",y_first:"Then you go first, before it breaks.",h_first:"No, you go first.",y_you:"You lah.",h_draw:"Okay, okay, we draw lots. I break one match. Long one goes first.",h_lucky:"Wah, lucky you. Mine is the short one.",s_run:"Lightning! Everybody, fall in! Faster!",h_lee1:"Tan!",h_lee2:"TAN!",s_count:"Five. Six. Seven.",s_here:"Tan! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Ong.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Tan.",s_ravi:"Ravi.",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Tan, Ravi. Phone duty tonight. If it rings, you answer.",y_heard:"I heard you shouting just now. Sorry. I should have waited for you.",i_relax:"Relax lah.",y_scold:"You not angry?",i_thanks:"Why should I be angry? I\u2019m here, right?",i_looking:"What are you looking for?",i_keep:"Why do you keep looking at me?",y_tart:"Last pineapple tart. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Your shoulder still pain?",i_pain:"Yeah. Still pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in the drain, that\u2019s why.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I\u2019ll get it.",i_every:"Bunk 44. No, nobody\u2019s missing. Everybody\u2019s here.",y_whowas:"Who was that?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Go to sleep.",y_bunk:"Bunk 44.",p_lee:"Tan? Tan! It\u2019s Ravi! I\u2019m still at the hut! Get the medic, quick!",p_leg:"The planks broke. My leg was stuck. I just got out. So much blood, Tan.",i_who:"Who\u2019s that?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"It\u2019s Rahim lah. You go out there, the one who comes back won\u2019t be you.",p_who:"Who\u2019s that talking?",p_voice:"Tan. That\u2019s my voice.",p_notme:"Tan, that\u2019s not me! I\u2019m at the hut!",i_good:"See? He sounds exactly like me.",q_sun:"What are we doing on Sunday?",p_sun:"You\u2019re coming to my house! My mum\u2019s cooking!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried your SAW today?",p_gun:"You lah! Because of my shoulder!",i_gun:"You did. You carried it for me.",q_plank:"What happened at the drain?",p_plank:"The planks broke, I fell in. I shouted for you! Two times!",i_plank:"I fell in, and I climbed out. You didn\u2019t even wait for me.",q_sho:"Which shoulder did you hurt?",p_sho:"The right one!",i_sho:"The left one.",y_sho:"I thought it was the right one?",i_sho2:"Both lah. Today carry so many things.",q_tart:"If there\u2019s one pineapple tart left, who gets it?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You can have it.",y_tart2:"You always fight me for it.",i_tart3:"Today my stomach pain, that\u2019s all.",q_match:"Where\u2019s the match you kept?",i_match:"The short one? I dropped it in the drain.",p_match:"In my pocket.",p_long:"Mine also long, bro.",y_cannot:"Cannot be. I got the long one.",p_both:"Both long lah. I never broke any. I wanted you to go first.",y_both:"He says both matches were long.",i_how:"How does he know that?",y_how:"Because he\u2019s Ravi. So who are you?",i_please:"Please don\u2019t tell Sergeant. I don\u2019t want to go outside again.",p_nomore:"Tan, stop asking. Please. I cannot tahan already.",p_listen:"Tan, listen to me.",i_listen:"Tan, listen to me.",p_down:"Don\u2019t hang up.",i_down:"Hang up.",p_still:"Tan? You still there?",p_say:"Tan! Say something!",i_sleep:"Good. Go to sleep.",p_weak:"Tan. I think I fainted.",p_weak2:"You don\u2019t believe me, never mind. Just don\u2019t hang up, can?",p_weak3:"Never mind already. Just don\u2019t hang up, can?",q_track:"At the track, did you see me look back?",p_track:"What track? I never reached the track!",i_track:"Yeah. I waved at you.",y_lie3:"He\u2019s here, Sergeant. That\u2019s Ravi.",p_let1:"Tan? It\u2019s Ravi. I\u2019m at the range hut. I\u2019m bleeding, bro.",p_let2:"Just now who answered? That wasn\u2019t me. Please don\u2019t hang up.",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here.",t_that:"Eh! Who\u2019s that? Where\u2019s Ravi?",p_tell:"Tan. How come nobody came to look for me?",y_said:"Because of me. I told Sergeant you were with us. I heard you shout. I didn\u2019t go back.",y_coming:"Hold on, okay? They\u2019re coming.",p_lee3:"Tan.",p_story:"You told Sergeant I was back, right?",p_rahim:"You heard me?",p_never:"Never mind. Just come. Faster.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, get the Land Rover! Now!",s_who:"Who\u2019s at the range hut?",i_nobody:"Nobody, Sergeant. Tan had a nightmare.",s_first:"Tan, you\u2019re his buddy. At the track, did you see his face? Or you anyhow say?",s_phone:"Hold out the phone. Let me hear him.",s_isit:"Ravi? Is that you?",p_sgt:"Sergeant! I\u2019m at the range hut! Please come!",i_sgt:"I\u2019m here, Sergeant.",b_dont:"Don\u2019t listen to him, Sergeant!",s_both:"Both of them sound like Ravi.",y_said2:"I never saw his face, Sergeant. I anyhow say.",y_lie2:"Yes, Sergeant. I saw him.",s_again:"Tan. Last time I\u2019m asking. This is Ravi or not?",y_nothere:"This one\u2019s not Ravi. Ravi\u2019s at the range hut.",a_came:"You said Ravi was here. So I came.",a_out:"Please don\u2019t make me go outside again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to come back for you.",s_wait:"Rahim! Wait, wait!",s_stay:"Hafiz, stay on the phone and keep Ravi awake! Tan, follow me!",m_eat:"Tan, eat some more. So skinny.",y_wash:"Auntie, later I\u2019ll wash the plates.",m_wah:"Wah, since when so hardworking?",y_promise:"I promised Ravi.",m_quiet:"This boy, ah. So quiet since he came home yesterday.",m_nice:"Boy, nice or not?",i_cooking:"Of course. My mum\u2019s cooking.",s_opened:"They opened the range this morning. They found Ravi in the hut. He was still holding the phone.",s_died:"The doctor says he died early Saturday morning.",s_counted:"But I counted him on Friday night. I saw his face.",s_go:"Tan, you know where he is! Run! We\u2019re right behind you!",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi, answer me! They\u2019re coming!",z_late:"Ravi? Ravi, can you hear me?",s_back:"Rahim. I came back for you.",y_call:"Ravi!",r_slow:"You all damn slow.",y_sorry:"Sorry, bro. I heard you shouting. I should have gone back.",r_later:"I\u2019ll scold you later.",s_there:"Tan! Your buddy there or not?",y_sunday:"Sunday still on or not?",y_broke:"You said you broke one.",r_carry:"You carried my SAW the whole day. If I say you go first, you sure say no.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_together:"Come. This time, we go back together.",y_hosp:"He\u2019s in hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, my sergeant asked me, your buddy here or not? I said yes. I never checked.",s_bed:"Then I saw your bed was empty. I was scared. I didn\u2019t tell anybody.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"I\u2019m sorry, Rahim.",a_home:"Can I go home now?",s_can:"Can. Go home.",s_shout:"Rahim. I was the one who said you were here. I\u2019m sorry.",y_sorry2:"Sorry, bro. I should have gone back for you.",r_stupid:"Stupid.",r_wait:"I waited for you, you know."};var ke={hand:null,on:!1,x:.1,y:1.45,z:-.7,k:0},_i,hb=new H;function ub(n){if(_i||(_i=new We(Wt(3.4,3.4),_n("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.046,.0,d)*1.7+exp(-d*d*60.)*.55+exp(-d*d*7.)*.08*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:as})),_i.frustumCulled=!1,_i.visible=!1,_i.layers.enable(1),qe.add(_i)),ke.k+=((ke.on?1:0)-ke.k)*(1-Math.exp(-n*9)),_i.visible=ke.k>.01,!_i.visible)return;ke.hand?_i.position.copy(ke.hand):_i.position.set(ke.x,ke.y,ke.z),_i.quaternion.copy(ne.quaternion),_i.scale.setScalar(Math.min(1,_i.position.distanceTo(ne.position)/1.7)),ke.hand&&_i.position.addScaledVector(hb.copy(ne.position).sub(_i.position).normalize(),.08);let e=ke.hand&&ke.dir?ke.dir.dot(hb.copy(ne.position).sub(_i.position).normalize()):1;_i.material.uniforms.k.value=ke.k*(.22+.78*Math.max(0,e)**1.5)*(.93+.07*Math.sin(q.now*23))}var fb=()=>{ke.on=!1,ke.hand=null,ke.k=0,_i&&(_i.visible=!1)};var{sin:Qo,cos:pb,max:By,min:sm,abs:eC,exp:tC,PI:ec,atan2:xf,hypot:Fy,random:nC}=Math,hn=(n=0,e=0,t=0)=>new H(n,e,t),rm=n=>xf(Qo(n),pb(n)),vf=(n,e,t)=>By(e,sm(t,n)),mb=new ts;mb.set(1);var ve={on:!1,x:0,z:0,y:0,yaw:0,aim:hn(),face:null,book:!1,torch:!0,voice:null,path:[],pace:1.35,lit:1,bow:0,hurt:0,t:0,go:0,phase:0,turn:0,nod:0,mouth:0,blinkAt:0,up:1,onStep:null};function fa(n,e,t={}){Bo(),Object.assign(ve,{on:!0,x:n,z:e,y:0,face:null,book:!1,torch:!0,path:[],pace:1.35,lit:1,bow:0,hurt:0,go:0,up:1,chase:!1,wet:!1,low:!1,carry:0},t),t.yaw==null&&(ve.yaw=xf(ve.aim.x-n,ve.aim.z-e)),ve.turn=ve.nod=0}function fi(){ve.on=!1,ve.voice=null,ve.path=[],ct.sgt&&(ct.sgt.root.visible=!1);for(let n in As)As[n].root.visible=!1}var di=(...n)=>{ve.path=n.map(e=>hn(e[0],0,e[1]))};var As={};function iC(n){let e=n?"hut":"bunk";if(As[e])return As[e];let t=new Vt,i=new Vt,a=new Vt,r=[74,80,56],s=(o,l,c=0,u=0,f=0,h=0,p=0)=>(l.position.set(c,u,f),l.rotation.set(h,0,p),o.add(l),l);s(i,tn([[0,-.085,0],[0,.055,0]],.0165,r,10)),s(i,tn([[0,.038,0],[0,.062,0]],.0195,r,10)),s(i,tn([[0,0,0],[0,.04,0]],.0205,r,12),0,.046,-.004,ec/2),s(i,tn([[0,0,0],[0,.003,0]],.0185,[255,244,214],12),0,.046,.034,ec/2);for(let[o,l,c,u,f]of[[.15,.215,.004,[40,52,44],.008],[.15,.215,.004,[40,52,44],-.008],[.144,.207,.012,[214,206,186],0]]){let h=tn([[0,-l/2,0],[0,l/2,0]],Math.SQRT1_2,u,4),p=new Vt;h.rotation.y=ec/4,p.scale.set(o,1,c),p.position.z=f,p.add(h),a.add(p)}return t.add(i,a),t.traverse(o=>{o.frustumCulled=!1,o.layers.set(n?1:0),o.material&&(n?ii(o.material):o.material.uniforms.probe.value.set(.5,.3,.4))}),qe.add(t),As[e]={root:t,torch:i,book:a}}b.sgt=ve;var ZD=hn(0,1,0),aC=hn(),db=hn(),Ah=hn(),Oy=new Ht;function gb(n){let e=ve,t=ct.sgt;if(!t)return;if(!e.on){t.root.visible=!1;for(let D in As)As[D].root.visible=!1;ke.hand=null;return}e.t+=n;let i=ne.layers.test(mb),a=D=>n?1-tC(-n*D):1;(t.hut!==i||!t.set)&&(t.place(i),t.set=!0),e.chase&&Fy(ke.x-e.x,ke.z-e.z)>(e.go>.1?.06:.3)&&(e.path=[Ah.set(ke.x,0,ke.z).clone()]);let r=0,s=null,o=e.path[0];if(o&&n){let D=o.x-e.x,B=o.z-e.z,Y=Fy(D,B),L=sm(Y,e.pace*n*sm(1,.35+Y*2.4));Y<.03?e.path.shift():(e.x+=D/Y*L,e.z+=B/Y*L,r=L,s=xf(D,B))}let l=n?sm(1,r/n/.8):0;e.go+=(l-e.go)*a(8);let c=Math.floor(e.phase/ec);e.phase+=r*5,e.onStep&&r&&Math.floor(e.phase/ec)!==c&&e.onStep(e.x,e.z);let u=e.face||e.aim,f=xf(u.x-e.x,u.z-e.z),h=s!=null&&e.go>.3?s+vf(rm(f-s),-.5,.5):eC(rm(f-e.yaw))>.45||e.go>.2?f:e.yaw;e.yaw+=rm(h-e.yaw)*a(e.go>.2?7:3.4);let p=e.y+1.7,d=rm(f-e.yaw),x=xf(p-u.y,Fy(u.x-e.x,u.z-e.z));e.turn+=(vf(d,-1,1)-e.turn)*a(5),e.nod+=(vf(x,-.4,.55)-e.nod)*a(5);let g=Br(e.say||=ya(),e.voice,n);e.mouth=g.open,e.ache=(e.ache||0)+((e.hurt||0)-(e.ache||0))*a(1.6),e.up+=((e.torch?1:0)-e.up)*a(5),e.bend=(e.bend||0)+(e.bow-(e.bend||0))*a(2.2),t.root.visible=!0,t.root.position.set(e.x,e.y,e.z),t.root.rotation.set(0,e.yaw,0);let y=Qo(e.t*1.45),S=pb(e.yaw),C=Qo(e.yaw),M=aC.copy(e.aim).sub(db.set(e.x,e.y+1.4,e.z)).normalize(),_=hn(M.x*S-M.z*C,M.y,M.x*C+M.z*S),E=null,w=null;t.pose(D=>{if(e.ease=(e.ease||0)+((!o&&!e.carry&&!e.wet?1:0)-(e.ease||0))*a(1.8),rr({bow:e.bend,turn:e.turn,nod:e.nod*.9+.008*y+.085*g.beat,tilt:.03*Qo(e.t*.9)*g.live+.05*e.ache,lean:.005*y,sway:.28*Qo(e.t*.47),go:e.go,phase:e.phase,br:y,w:.75*vh(e.t,.4),feet:.45,slouch:-.1,armL:e.book?null:"behind",holdL:e.ease*(1-g.hand),armR:"behind",holdR:e.ease*(1-e.up)})(D),e.up>.01){let Y=e.up*e.up*(3-2*e.up),L=D.P[D.I.handR].clone(),V=hn(-.215,1.255+.006*y,.3).addScaledVector(hn(_.x,0,_.z),.05);V.y+=.02*Qo(e.phase*2)*e.go,e.lowK=(e.lowK||0)+((e.low?1:0)-(e.lowK||0))*a(4),V.lerp(Ah.set(-.26,1.06,.16),e.lowK);let K=L.lerp(V,Y);D.arm("R",K,hn(-.55,-1,-.25));let ee=hn(_.x*.25+.3,.05,.85).normalize(),$=hn(1,-.05,-.35).normalize();D.palm("R",hn(-.06,-1,.1).lerp(ee,Y),hn(.9,0,-.25).lerp($,Y)),D.fingers("R",.28+.95*Y,.42+.75*Y,.2+.8*Y,.22+.25*Y),E=D.P[D.I.handR].clone().addScaledVector(ee,.085).addScaledVector($,.035)}if(e.carry)for(let[Y,L]of[["L",1],["R",-1]])D.arm(Y,hn(L*.285,.8+.012*Qo(e.phase*2)*e.go,e.carry*.12),hn(L*.8,-.3,-.6)),D.palm(Y,hn(-L*.1,-.5,e.carry),hn(-L,-.1,0)),D.fingers(Y,1.2,1.3,1.1,.7);let B=e.book||e.carry?0:g.hand*g.hand*(3-2*g.hand)*(1-.55*e.ache);if(B>.01){let Y=D.P[D.I.handL].clone(),L=hn(.215,1.185-.075*g.beat-.16*e.ache,.335+.045*g.beat);L.lerp(Y,1-B),D.arm("L",L,hn(.75,-1,-.25)),D.palm("L",hn(.06,-1,.1).lerp(hn(-.2,.16-.5*g.beat,1),B).normalize(),hn(-.9,0,-.25).lerp(hn(-.92,.3+.5*e.ache,-.1),B).normalize()),D.fingers("L",.44-.3*B,.62-.46*B,.3-.2*B,.36-.1*B)}if(e.book){let Y=hn(.225,1.12+.004*y,.235);D.arm("L",Y,hn(.6,-1,-.4)),D.palm("L",hn(-.55,.12,.8),hn(-.55,.8,-.15)),D.fingers("L",.35,.35,.3,.5),w=D.P[D.I.handL].clone().add(hn(-.05,.055,.075))}}),t.root.updateMatrixWorld();let T=iC(i);for(let D in As)As[D].root.visible=As[D]===T;T.torch.visible=!!E&&e.up>.5,T.book.visible=!!w,E?(E.applyMatrix4(t.root.matrixWorld),T.torch.position.copy(E),Oy.setFromUnitVectors(db.set(0,0,1),Ah.copy(_).transformDirection(t.root.matrixWorld)),T.torch.quaternion.copy(Oy),Ah.set(0,.046,.036).multiplyScalar(1).applyQuaternion(Oy).add(E),(ke.hand||=hn()).copy(Ah),(ke.dir||=hn()).copy(_).transformDirection(t.root.matrixWorld),b.beam?.his&&b.beam.at.copy(Ah)):ke.hand=null,w&&(T.book.position.copy(w.applyMatrix4(t.root.matrixWorld)),T.book.rotation.set(-.95,e.yaw+ec-.15,.12,"YXZ")),e.t>e.blinkAt+.17&&(e.blinkAt=e.t+1.8+nC()*3.6);let U=e.t>e.blinkAt&&e.t<e.blinkAt+.17?Qo((e.t-e.blinkAt)/.17*ec):0;t.look.set(By(U,.16+.4*By(0,e.bend)),e.mouth*.95,-.55+1.35*e.ache+.45*g.beat),t.aim.set(vf(d-e.turn,-.45,.45),-vf(x-e.nod,-.3,.3)),t.each(D=>{D.grin.value=.4*g.wide-.12-.5*e.ache,D.gain.value=(i?1.25:1.5)*.3*e.lit,D.probe.value.set(1.15,.1,.42),D.soaked.value=i||e.wet?.38:.25})}var cr=[1.95,.75,2.55],$i=[1.72,.88,.24],om=0,Wr=()=>q.now>=om,yb=()=>{om=0};async function Vn(n,e,t,i=.3){for(;!Wr();)await Ve(Wr);let a=N(n,t),r=a.len||1.5;return om=q.now+r+i,$e(cb[n],e,r+.7),a}var nn=async(n,e=.3)=>{let t=await Vn(n,"You",{via:"head",g:1,wet:.35},e);await R(t.len+e)},xt=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let a=await Vn(n,"Sergeant",{at:ve.on?[ve.x,ve.y+1.62,ve.z]:e,g:2.3,wet:.8,...i},t);ve.voice=a,await R(a.len+t),ve.voice===a&&(ve.voice=null)};async function wf(n,e=.5,t={}){if(!b.held)return!1;let i=await Vn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!b.held)return i.stop(),!1;let a=await Ve(()=>!b.held,i.len+e);return a&&(i.stop(),om=q.now),!a}async function vb(n,e,t){for(await R(Math.random()*3);;)if(t()){let i=N("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});m.breaths.push(i),await R(i.len+.3+Math.random()*1.4)}else await R(.4)}var xb=()=>{for(let n of m.breaths)n.stop(.25);m.breaths=[]},rn=async(n,e)=>{await R(n),e()};var _f=new H;function hr(n,e,t,i,a,r){let s=2*Math.PI*a/4,o=Math.max(r-2*a,0),l=Math.PI/4;_f.copy(e),_f[i]=0,_f.normalize();let c=.5*s/(s+o),u=1-_f.angleTo(n)/l;return Math.sign(_f[t])===1?u*c:o/(s+o)+c+c*(1-u)}var lm=class n extends xo{constructor(e=1,t=1,i=1,a=2,r=.1){let s=a*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:a,radius:r},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,u=new H(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,x=new H,g=.5/s;for(let y=0,S=0;y<f.length;y+=3,S+=2)switch(l.fromArray(f,y),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[y+0]=u.x*Math.sign(l.x)+c.x*r,f[y+1]=u.y*Math.sign(l.y)+c.y*r,f[y+2]=u.z*Math.sign(l.z)+c.z*r,h[y+0]=c.x,h[y+1]=c.y,h[y+2]=c.z,Math.floor(y/d)){case 0:x.set(1,0,0),p[S+0]=hr(x,c,"z","y",r,i),p[S+1]=1-hr(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),p[S+0]=1-hr(x,c,"z","y",r,i),p[S+1]=1-hr(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),p[S+0]=1-hr(x,c,"x","z",r,e),p[S+1]=hr(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[S+0]=1-hr(x,c,"x","z",r,e),p[S+1]=1-hr(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[S+0]=1-hr(x,c,"x","y",r,e),p[S+1]=1-hr(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),p[S+0]=hr(x,c,"x","y",r,e),p[S+1]=1-hr(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function _b(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),r={},s={},o=n[0].morphTargetsRelative,l=new yi;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!a.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.morphAttributes[d]),p++}if(p!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let h=0;h<n.length;++h){let p=n[h].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=wb(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in s){let f=s[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let x=0;x<s[u].length;++x)p.push(s[u][x][h]);let d=wb(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function wb(n){let e,t,i,a=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?da:u.gpuType;if(a===-1&&(a=f),a!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let s=new e(r),o=new $t(s,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,p=u.count;h<p;h++)for(let d=0;d<t;d++){let x=u.getComponent(h,d);o.setComponent(h+f,d,x)}}else s.set(u.array,l);l+=u.count*t}return a!==void 0&&(o.gpuType=a),o}var rC=new Float64Array(1),cN=new Int32Array(rC.buffer);var{sin:Es,cos:Vy,max:sC,min:hm,abs:gN,PI:tc,SQRT1_2:oC,hypot:bb,atan2:cm}=Math,ur=(n=0,e=0,t=0)=>new H(n,e,t),Sb=ur(),sn={mode:"",x:0,z:0,yaw:0,work:ur(0,.34,.5),lit:1,go:0,phase:0,t:0,talk:0,voice:null,was:null},lC=new Ct,el=null,bf=null,Hy=()=>ct.men[2];function cC(){let n=new Vt,e=tn([[0,-.04,0],[0,.04,0]],.0665,[226,222,210],18);n.add(e);for(let[t,i]of[[.046,0],[.046,1]]){let a=tn([[0,-t/2,0],[0,t/2,0]],.0085,[176,30,26],4);a.rotation.z=i?tc/2:0,a.position.set(0,0,.0655),n.add(a)}return n.traverse(t=>{t.layers.set(1),t.frustumCulled=!1,t.material&&(ii(t.material),t.material.uniforms.gain.value=1.1)}),qe.add(n),n}function hC(){let n=new Vt,e=r=>{let s=tn([[0,-1.16,0],[0,1.16,0]],.0185,[150,118,76],10);s.rotation.x=tc/2,s.position.x=r,n.add(s)};e(-.285),e(.285);let t=new Vt,i=new Vt,a=tn([[0,-.93,0],[0,.93,0]],oC,[104,110,78],4);a.rotation.y=tc/4,t.scale.set(.56,1,.018),t.add(a),i.rotation.x=tc/2,i.add(t),n.add(i);for(let r of[-.72,.72])for(let s of[-.285,.285]){let o=tn([[0,-.1,0],[0,0,0]],.01,[60,62,64],8);o.position.set(s,0,r),n.add(o)}return n.traverse(r=>{r.layers.set(1),r.frustumCulled=!1,r.material&&ii(r.material)}),qe.add(n),n}function uC(n){let e=new Vt,t=a=>{for(let r=0;r<14;r++){let s=r/14*2*tc,o=tn([[0,-.0056,0],[0,.0056,0]],.0013,[22,20,18],5);o.position.set(a+.0235*Vy(s),.0195*Es(s),0),o.rotation.z=s,e.add(o)}};t(-.032),t(.032);let i=(a,r,s,o=0,l=0)=>{let c=new Vt,u=tn([[0,-r/2,0],[0,r/2,0]],.0013,[22,20,18],5);u.rotation.z=tc/2,c.add(u),c.position.set(a,.004,l),c.rotation.y=o,e.add(c)};i(0,.018,0);for(let a of[-1,1])i(a*.062,.11,0,tc/2,-.052);return e.traverse(a=>{a.layers.set(n?1:0),a.frustumCulled=!1,a.material&&(n?ii(a.material):a.material.uniforms.probe.value.set(.3,.2,.3))}),qe.add(e),e}var Sf=new Map;function Mb(n,e){let t=n.root.uuid+e;Sf.has(t)||Sf.set(t,uC(e));let i=Sf.get(t),a=n.b,r=a.W[a.I.head],s=ur().copy(a.P[a.I.eyeL]).add(a.P[a.I.eyeR]).multiplyScalar(.5).add(Sb.set(0,-.002,.034).applyQuaternion(r));i.visible=!0,n.root.updateMatrixWorld(),i.position.copy(s).applyMatrix4(n.root.matrixWorld),i.quaternion.copy(n.root.quaternion).multiply(r),i.scale.setScalar(n.size)}var Rs=[];function Gy(n){Eh(),Rs=n.map(e=>({go:0,phase:0,t:e.i*2.1,yaw:0,pace:1.1,lit:1,bow:.1,...e,p:ct.men[e.i]})).filter(e=>e.p)}function Eh(){for(let n of Rs)n.p.root.visible=!1;for(let n of Sf.values())n.visible=!1;Rs=[]}function fC(n){for(let e of Rs){let t=e.p;t.hut&&t.place(!1),e.t+=n;let i=u=>n?1-Math.exp(-n*u):1,a=0,r=null;if(e.to&&n){let u=e.to[0]-e.x,f=e.to[1]-e.z,h=bb(u,f),p=hm(h,e.pace*n);h<.04?e.to=null:(e.x+=u/h*p,e.z+=f/h*p,a=p,r=e.back?null:cm(u,f))}e.go+=((a&&n?hm(1,a/n/.8):0)-e.go)*i(8),e.phase+=a*5.4;let s=e.face?cm(e.face.x-e.x,e.face.z-e.z):e.yaw,o=r??s;e.yaw+=cm(Es(o-e.yaw),Vy(o-e.yaw))*i(r==null?4:7);let l=Br(e.say||=ya(),e.voice,n);t.root.visible=!0,t.root.position.set(e.x,0,e.z),t.root.rotation.set(0,e.yaw,0);let c=cm(Es(s-e.yaw),Vy(s-e.yaw));t.pose(u=>{if(rr({bow:e.bow,turn:sC(-1,hm(1,c)),nod:.05+.09*l.beat,tilt:.05*Es(e.i*2.3),lean:.01*Es(e.t*1.4),sway:.4*Es(e.t*.6),go:e.go,phase:e.phase,br:Es(e.t*1.4),w:vh(e.t,e.i*1.7),feet:[-.7,.6,.9,-.4,.5][e.i],slouch:[.45,.2,.3,.5,.15][e.i],...e.hug&&{armL:"hug",armR:"hug",holdL:1-e.go,holdR:1-e.go}})(u),e.hands)for(let[f,h]of[["L",1],["R",-1]])u.arm(f,ur(h*.13,1.24,.26),ur(h,-.8,-.1)),u.palm(f,ur(-h*.2,.8,.3),ur(0,.1,1)),u.fingers(f,.2,.3,.1,.3)}),t.look.set(e.wide?0:.22,e.wide?.7:l.open*.9,e.wide?.6:.5*l.beat),t.aim.set(0,0),t.each(u=>{u.grin.value=.4*l.wide,u.gain.value=.4*e.lit,u.probe.value.set(1,.1,.4),u.soaked.value=e.wet||0,u.dead.value=0,u.shine.value=0}),e.specs&&Mb(t,!1)}}function Rh(n){!n&&!bf||(bf||=hC(),bf.visible=!!n,n&&(bf.position.set(n.x,n.y,n.z),bf.rotation.set(n.pitch||0,n.yaw,0,"YXZ")))}function Mf(){sn.mode="";for(let n of Sf.values())n.visible=!1;sn.voice=null,Hy()&&(Hy().root.visible=!1),el&&(el.visible=!1),Rh(null)}function Tb(n){Rs.length&&fC(n);let e=sn,t=Hy();if(!t)return;if(!e.mode){el?.visible&&Mf();return}e.t+=n,t.hut||t.place(!0);let i=p=>n?1-Math.exp(-n*p):1,a=e.was&&n?bb(e.x-e.was[0],e.z-e.was[1]):0;e.was=[e.x,e.z],e.go+=((a&&n?hm(1,a/n/.7):0)-e.go)*i(7),e.phase+=a*5.4;let r=Br(e.say||=ya(),e.voice,n);t.root.visible=!0,t.root.position.set(e.x,0,e.z),t.root.rotation.set(0,e.yaw,0),t.pose(p=>{if(e.mode==="kneel")return E_({t:e.t,work:e.work,nod:-.12+(e.up||0)+.05*r.beat,turn:e.turn||0})(p);if(rr({bow:.1,lean:.05*e.go,sway:.3*Es(e.t*.6),go:e.go,phase:e.phase,br:Es(e.t*1.6),w:vh(e.t,2),feet:.5,slouch:.2})(p),e.mode==="carry")for(let[d,x]of[["L",1],["R",-1]])p.arm(d,ur(x*.285,.8+.012*Es(e.phase*2)*e.go,-.12),ur(x*.8,-.3,-.6)),p.palm(d,ur(-x*.1,-.6,-.5),ur(-x,-.1,0)),p.fingers(d,1.2,1.3,1.1,.7)}),t.root.updateMatrixWorld(),t.look.set(.16,r.open*.9,.5*r.beat),t.aim.set(0,0),t.each(p=>{p.grin.value=.4*r.wide,p.gain.value=.42*e.lit,p.probe.value.set(.9,.12,.36),p.soaked.value=.9}),Mb(t,!0),el||=cC(),el.visible=!0;let s=t.b.P[t.b.I.armL].clone(),o=t.b.P[t.b.I.foreL].clone(),l=o.sub(s);el.position.copy(s).addScaledVector(l,.46).applyMatrix4(t.root.matrixWorld),l.normalize().transformDirection(t.root.matrixWorld);let c=Sb.set(1,.15,.35).transformDirection(t.root.matrixWorld),u=l,f=c.addScaledVector(u,-c.dot(u)).normalize(),h=ur().crossVectors(u,f);el.matrixAutoUpdate=!0,el.quaternion.setFromRotationMatrix(lC.makeBasis(h,u,f))}var{random:Cf,hypot:Ef,atan2:dr,sin:Yt,cos:En,max:ac,min:Hn,abs:pm,PI:xa}=Math,F={walk:!1,hold:!1,held:!1,step:0,on:!1},Wy=[-.35,-3.3],Xt=G(.43,.4,.97),kb=G(.47,.24,.98),qy=["road0","road1","road2","road3","road4","road5"];Object.assign(ut,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.43,.54,1],look:[.5,.4,.4],hut:1},asks:{p:[.56,.92,.3],at:[.74,1.34,-1.7],look:[.6,.4,.4],hut:1},palm:{p:[.55,.8,.4],at:[.548,.572,.64],look:[.3,.3,.3],hut:1,fov:44},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},drain:{p:[3.36,.92,-2.5],at:[4.2,-.72,-1.86],look:[.8,.35,.5],hut:1,mid:[-.6,1.5,-4.6]},inside:{p:[.62,1.5,-.3],at:[.45,.78,1.35],look:[9,1,1],hut:1,mid:[-.2,1.5,-2.6]},sure:{p:[0,1,0],at:[0,1,1],look:[9,1,1],hut:1},lost:{p:[-1.05,1.5,-4.25],at:[.9,1.2,-3.2],look:[9,1,1],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},ridePalm:{p:[60,1.18,0],at:[60.005,1.056,-.3],look:[.17,.15,.16],hut:1,fov:45},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var Ab=[.42,1.25],Eb=[-1.4,-2.38],$y=n=>{let e=n.x-Ab[0],t=n.z-Ab[1];return n.x=Eb[0]-t,n.z=Eb[1]+e,n};$y.turn=-xa/2;var yn=(n,e,t)=>{let i=G(n,e,t);return m.late?i:$y(i)},Xy={},dC={kneel:{p:[.5,1.02,-.28],at:[.62,.46,.92]},face:{p:[.4,.95,-.12],at:[.56,.55,1]}};for(let n of["within","kneel","face","asks","palm"])Xy[n]={...ut[n]};function Lb(){let n=e=>e&&yn(...e).toArray();for(let e in Xy){let t={...Xy[e],...m.late?{}:dC[e]};Object.assign(ut[e],{p:n(t.p),at:n(t.at),mid:n(t.mid)})}A.moved=m.late?null:$y,Xt.copy(yn(.43,.4,.97)),kb.copy(yn(.47,.24,.98))}var pC=()=>A.on&&N("mud"+(F.foot=((F.foot||0)+1)%3),{at:[v.p.x,.05,v.p.z],g:.9}),oo=async(n,e=.35)=>{let t=await Vn(n,"You",{via:"head",g:1},e);await R(t.len+e)},il=(n,e=!0)=>{b.flash=n,R(.1).then(()=>{b.flash=n*.7}),R(.22).then(()=>{b.flash=ac(b.flash,n*.9)}),e&&N("thunder"+(Cf()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-Hn(1,n)*.5,ref:6})},Ph=(n,e,t=.9)=>{let i=v.yaw+v.ox;return En(i-dr(-(n-v.p.x),-(e-v.p.z)))>t},tl=null;function Pf(n){let e=ae.staticE.geometry,t=e.attributes.position,i=e.attributes.prop;if(!tl){tl={p:t.array.slice(),i:[]};for(let a=0;a<t.count;a++){let r=t.getX(a),s=t.getY(a),o=t.getZ(a);r>3.2&&r<5.1&&s>.012&&s<.085&&i.getZ(a)>.55&&i.getZ(a)<.65&&o>-2.56&&o<-1.94&&tl.i.push(a)}}for(let a of tl.i){let r=tl.p[a*3],s=tl.p[a*3+1],o=tl.p[a*3+2];if(!n)t.setXYZ(a,r,s,o);else if(o>-2.255)t.setXYZ(a,4.9,-.6,-2.2);else{let c=r-4.98,u=s-.05;t.setXYZ(a,4.98+c*En(.62)-u*Yt(.62),.05+c*Yt(.62)+u*En(.62),o+.1*c)}}t.needsUpdate=!0}var pr=n=>{b.torch=b.torchOn=n,A.own=n,A.beamTo=n?1.75:0;for(let e of[ae.torch,...ae.torch.children])n?e.layers.enable(1):e.layers.disable(1);b.leftHand?.layers[n?"enable":"disable"](1)},Cs=n=>{Object.assign(b.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(b.L,b.T)},Ch=null;function rc(n){if(!Ch){if(!n)return;Ch=new Vt;for(let[e,t,i,a]of[[-.27,.07,.02,.06],[.25,.07,-.03,-.12],[-.01,.2,0,.22],[.05,.07,.29,1.5]]){let o=[],l=[],c=[],u=[],f=[];for(let p=0;p<=10;p++)for(let d=0;d<=18;d++){let x=d/18*2*xa,g=(p/10-.5)*xa,y=M=>Math.sign(M)*pm(M)**.62,S=1+.05*Yt(x*3+e*9);o.push(y(En(g))*y(En(x))*.27*S,y(Yt(g))*.07,y(En(g))*y(Yt(x))*.15*S);let C=G(En(g)*En(x)/.235,Yt(g)/.088,En(g)*Yt(x)/.135).normalize();if(l.push(C.x,C.y,C.z),c.push(d/18,p/10),u.push(40,35,25,255),d<18&&p<10){let M=p*19+d;f.push(M,M+18+1,M+1,M+1,M+18+1,M+18+2)}}let h=new We(Qn(new Float32Array(o),new Float32Array(l),new Float32Array(c),new Uint8Array(u),new Uint16Array(f)),vn({vcol:!0,live:1}));ii(h.material),h.position.set(e,t,i),h.rotation.set(0,a,0),h.frustumCulled=!1,h.layers.set(1),Ch.add(h)}qe.add(Ch)}Ch.visible=!!n,n&&Ch.position.set(Xt.x,0,Xt.z)}function Va(n,e,t,i={}){Object.assign(re.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,dead:.8,shine:.7,...i}),ae.fig_it.layers.enable(1)}async function mC(n,e){let t=re.it.dead,i=re.it.shine;for(let a=0;a<e&&re.it.on;a+=.05){let r=lt(Hn(1,a/e));re.it.dead=t+(n-t)*r,re.it.shine=i*(1-.8*r),await R(.05)}}var al=()=>dr(v.p.x-re.it.x,v.p.z-re.it.z);async function Yy(n,e){let t=re.it.yaw,i=Math.atan2(Yt(n-t),En(n-t));for(let a=0;a<e;a+=.03)re.it.yaw=t+i*lt(a/e),await R(.03);re.it.yaw=t+i}function Db(n){let e=n.clone().sub(G(re.it.x,1.3,re.it.z)).normalize(),t=En(re.it.yaw),i=Yt(re.it.yaw);ge.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var nl=()=>[.06,0,-.1].map(n=>se.at.clone().addScaledVector(se.arm,-n)),so=()=>{let n=ct.ravi;if(!n?.root.visible)return kb;let e=t=>n.b.P[n.b.I[t]].clone().applyMatrix4(n.root.matrixWorld);return e("handL").lerp(e("finaL"),.8)},Tf=(n,e,t,i=80)=>X.assist||qu(e,t,n)<ac(i,Hn(140,Wu(n[0],.1)))?.001:null;Fo([{id:"onward",when:()=>A.on&&(F.walk||F.going),hit:n=>{let e=n.direction,t=re.it.x-v.p.x,i=re.it.z-v.p.z;return(e.x*t+e.z*i)/(Ef(e.x,e.z)*Ef(t,i)||1)>.3?.5:null},tap:()=>{F.walk?F.tapped=!0:F.early=!0}},{id:"toRavi",when:()=>A.on&&F.see,hit:n=>si(n,[Xt.x,.35,Xt.z,1.3,1.2,1.3]),tap:()=>{F.tapped=!0}},{id:"takeHand",exact:!0,when:()=>A.on&&F.take,hit:(n,e,t)=>Tf([so()],e,t),tap:()=>{F.tapped=!0}},{id:"listen",when:()=>A.on&&F.listen,hit:()=>.5,tap:(...n)=>{F.tapped=!0}},{id:"feel",when:()=>A.on&&F.feel,hit:()=>.5,tap:()=>{F.tapped=!0}},{id:"tear",when:()=>A.on&&!!F.tear,hit:()=>0,grab:n=>{let e=F.tear,t=!1,i=a=>{t&&a===1||F.tear!==e||q.now-e.start<.4||(a===1&&(t=!0),e.hits+=a,e.slip=Hn(1.4,e.slip+.9*a),N("cloth",{via:"head",g:.8+.3*a,rate:1.2}),ye(a===1?30:12),X.sway&&(v.jolt=.3*a))};return{move(a,r){Ef(a-n.x0,r-n.y0)>60&&i(1)},up(a){!t&&!a.moved&&i(X.assist?.5:.34)}}}},{id:"calm",when:()=>A.on&&q.now<F.calm,hit:(n,e,t)=>F.keep&&Tf([so()],e,t,130)?null:0,grab:()=>({move(){},up(){}})},{id:"keepHand",exact:!0,when:()=>A.on&&F.keep,hit:(n,e,t)=>Tf([so()],e,t,130),grab:()=>(F.held=X.assist?!F.held:!0,{move(){},up(){X.assist||(F.held=!1)}})},{id:"holdHand",exact:!0,when:()=>A.on&&F.hold,hit:(n,e,t)=>Tf(nl(),e,t),grab:()=>(F.held=X.assist?!F.held:!0,{move(){},up(){X.assist||(F.held=!1)}})},{id:"openHand",exact:!0,when:()=>A.on&&F.open,hit:(n,e,t)=>Tf(nl(),e,t),tap:()=>{F.tapped=!0}},{id:"offHand",when:()=>A.on&&(F.take||F.open||(F.hold||F.keep)&&!F.held),hit:()=>.9,tap:()=>{ye(6),W1()}}]);async function gC(){let n=0;for(;F.on&&!F.found;){let e=m.late?"z_late":n%3===1?"z_stay":"z_talk";if(!F.quiet){let t=Ef(v.p.x-.45,v.p.z-1),i=t<7.5;N(e,{at:[.45,.3,.95],g:n<2?2.2:1.3,ref:1.1,roll:.75,lp:2600,wet:.2}),i&&n<2&&$e(m.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi, answer me! They\u2019re coming!":"Ravi. Ravi, talk to me.",t<6.5?"Hafiz, from the telephone":"Hafiz, from the telephone in the hut",2.6,1),i&&n++}await R((n<2?6.5:10)+Cf()*3)}}async function yC(){for(;F.on&&!F.beside&&!F.alone;){ve.aim.set(v.p.x+2.5,.7,v.p.z+.6);let n=G(v.p.x+1,0,v.p.z-.3).sub(G(-.5,0,-3)).normalize(),e=v.p.clone().add(G(-3.1,0,-.55));ke.x+=(e.x-ke.x)*.03,ke.z+=(e.z-ke.z)*.03,ke.y=1.42+.05*Yt(q.now*5),!F.looked&&F.step>0&&Ph(ke.x,ke.z,.82)&&(F.looked=!0,oe("This time I looked behind me. Sergeant was really there.",3)),await R(.03)}}async function Nb(n=0){for(let t in F)delete F[t];Object.assign(F,{step:0,on:!0}),m.phase="rescue",m.busy=!0,Me.shut.value<.9&&await Qe(1,.6),He(.35,.4),be("fan",0,.2);let e=null;if(_h().then(t=>{e=t?"yes":"no"}),n==="jeep"?await Mi("","The Land Rover",1.2):(Lb(),zC(2),await Mi(m.late?"0035":"0005",m.late?"The Land Rover got us to the range. A tree was lying across the road, so we ran the rest. Hafiz was still calling Ravi\u2019s name.":"The Land Rover got us to the range. A tree was lying across the road, so we ran the rest. Hafiz was still talking to Ravi on the phone.",4.6)),await Ve(()=>e,14),e!=="yes"){F.on=!1,await oe(m.late?"We found Ravi under the phone. We were too late.":"We found Ravi under the phone. He was still breathing.",4);return}if(A.cold=!!m.late,jn(nt.mesh.material),pf(),qo(!0),Object.assign(A,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),On("slump"),Cs(),Pf(!0),Gr(),b.stay=!0,n==="jeep"){F.step=n,be("rain",1.7,.8),be("night",.7,1),await dm(),F.on&&(F.on=!1,Zy());return}qt(qy[n]||qy[0]),F.step=n,Va(...Wy,.25),ge.bow=ge.bowTo=1,n||(re.it.on=!1),!m.late&&!n&&(On(""),rc(!0)),pr(!0),v.onStep=pC,be("zinc",.12,.6),be("water",1.2,.8),be("rain",1.7,.8),be("rainOut",1.2,.8),be("night",.7,1),Object.assign(ke,{on:!0,x:v.p.x-3,y:1.45,z:v.p.z-.6}),N("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await Qe(0,1.4),(n===0||!n)&&fa(ke.x,ke.z,{aim:G(v.p.x+2,.9,v.p.z),wet:!0,chase:!0,pace:2.2,lit:1.15,onStep:(t,i)=>N("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[t,.05,i],g:.7})}),n||await xt("s_go",[ke.x,1.55,ke.z],.2,{g:2.4,ref:2.4}),gC(),yC(),n==="under"?(qt("road5"),F.beside=!0,await Cb()):n==="match"?(b.point=yn(.43,.5,1.05),qt("face"),kh(!0),On("sit"),A.brow=-.4,A.tilt=-.1,A.arm=-.5,F.beside=F.found=!0,ke.on=!1,A.medicOn=.32,A.beamTo=.55,await Bb(),await Jy(),await dm(!0)):n==="face"?(b.point=yn(.43,.5,1.05),qt("kneel"),F.beside=F.found=!0,ke.on=!1,A.beamTo=.6):n==="outside"?(F.beside=F.found=!0,On("")):n==="dark"?await Rb():(await vC(),m.late?(F.on&&await wC(),F.on&&await IC(),F.on&&await Cb()):F.on&&await Rb()),n==="outside"?(await Jy(),await dm()):n!=="match"&&(m.late?await UC():await kC()),F.on&&(F.on=!1,Zy())}var Zy=()=>{se.lone=null,Me.wade.value.w=0,Zc(null),Me.sunk.value=0,v.lock=!1,ym(!1),gm(!1),Xn(0),m.gag=null,v.extra.set(0,0,0),v.rollTo=0,A.cold=se.cold=se.dim=!1,rc(!1),jn(nt.mesh.material),Rf&&ae.ravi_sit.userData.turn&&kh(!1),A.offerAt=null,b.point=null,b.near=0,se.along=null,se.pinch=!1,A.offerAt=null,se.hold=null,se.on=!1,se.k=0,pr(!1),Mf(),A.moved=null,Pf(!1),Gr(),ae.fig_it.layers.disable(1),re.it.on=!1,b.stay=!1,ke.on=!1,ke.k=0,fi(),A.medicOn=A.medic=0,A.own=!1,bn(),vm()},zb=()=>F.found?Xt.clone():G(Wy[0],1.2,Wy[1]),Ub=()=>{fi(),Mf(),A.moved=null,F.on&&(F.on=!1,Zy()),tl&&Pf(!1),Rf&&ae.ravi_sit?.userData.turn&&kh(!1)};async function vC(){let n=(i=.6)=>{v.grab||Te(.15,1.25,-.2,i)},e=async(i,a,r)=>{F.walk=!0,F.going=!1,F.tapped=!!F.early,F.early=!1;let s=q.now;R(.7).then(()=>{F.walk&&!F.tapped&&jt(i,G(.45,1.25,.2),{first:0,words:.6})}),Ve(()=>F.tapped||!F.on,6).then(o=>{!o&&F.walk&&q.now-s>5.6&&(jt(i,G(.45,1.25,.2),{first:0,words:0}),n(.9))}),r&&r(()=>F.tapped||!F.on||!F.walk),await Ve(()=>F.tapped||!F.on,a),F.walk=!1,F.going=!0,it()},t=async i=>{F.step++;let a=ft(qy[F.step],i);R(.1).then(()=>n(i*.8)),await a};if(F.step<1){let i=!1;if(await e("Tap the hut to run to it",X.sway?17:24,async a=>{if(!X.sway)return;let r=async s=>(await Ve(a,s),a());await r(5)||(nc(.9,2.6),!await r(2.6)&&(nc(1.2,1.3),oe("I couldn\u2019t move. Ravi was bleeding in there.",3),!await r(4)&&(N("inhale",{at:[v.p.x-.5,1.5,v.p.z+.3],g:1,ref:.5}),ye([20,300,20]),!await r(3.6)&&(i=!0))))}),!F.on||i&&(If("run"),await oe("By the time I ran, a whole minute had gone.",2.4),F.lost)||(v.breath=1.8,await t(1.25),!F.on))return;re.it.on=!0,il(1.1),ye(18),oe("Somebody was standing beside the hut.",2.4),await R(.55)}if(F.step<2){if(await t(1.35),!F.on)return;F.alone=!0;let i=ke.x;(async()=>{for(let a=0;a<20;a++)ke.x=i-a*.12,await R(.03);fi(),ke.on=!1,ke.k=0})(),await R(.7),re.it.on=!1,nc(),await R(.35),il(1.1),ye(18),oe("He wasn\u2019t there any more.",2)}if(F.step<3){if(await t(1.3),!F.on)return;if(m.late)He(.5,1),await R(.5),nc(.9),await R(.6),await oe("Sergeant said they were right behind me. I couldn\u2019t see their torches.",3),Ph(-9,-5.3,.7)&&($e("(Nobody.)","",2,2),await R(1));else if(await oe("I looked back. Nobody was behind me.",2.3),await xC())return}if(F.on){if(F.step<4){if(await t(1.3),!F.on)return;be("night",.1,1),await R(.3),nc(1.2,1.2),await R(.5),nc(1.2,.9),N("inhale",{at:[v.p.x-.9,1.5,v.p.z-.2],g:.7,ref:.6,delay:.5}),ye([14,400,14]),await R(.9)}await e("Tap the hut to go in",18),F.on&&(v.breath=2.2,pt(.22,1.5),await t(2),F.going=!1)}}async function xC(){let n=[4,.2,-2.3];F.quiet=!0,He(.4,.8),await R(.5);let e=async(_,E)=>{let w=await Vn(_,"Ravi, from the drain",{at:n,g:3,ref:3.4,wet:.6},.3);await R(w.len+E)};await e("h_lee1",.5),await e("h_lee2",.6),ye([20,60,20]),N("z_talk",{at:[.45,.3,.95],g:2.6,ref:1.6,roll:.7,lp:2600,wet:.2}),$e("Ravi. Ravi, talk to me.","Hafiz, from the telephone in the hut",2.4,1),await R(2.3);let t=F.grab={},i=()=>F.grab===t;X.sway&&(R(5).then(()=>{i()&&N("h_lee2",{at:n,g:3,ref:3.4,wet:.6})}),R(X.assist?15:9).then(()=>{i()&&li("voice")}));let a=await ni([{t:"Go to his voice, at the drain",id:"voice",act:!0},{t:"Go to the telephone in the hut",id:"hut",act:!0}],X.sway?X.assist?15:9:0);if(F.grab=null,F.quiet=!1,a==="hut")return await oe("Those were the two shouts from when Ravi fell, exactly the same. That wasn\u2019t Ravi.",4),!1;m.slow=m.drain=!0,F.quiet=!0,be("water",2,1.4),be("rain",1,1),await ft("drain",2.8),v.breath=2.2,Ph(4.05,-2.35,.8)===!1&&Te(4.05,-.35,-2.35,.8),await R(.4),await oo("y_ravi",.5),He(.1,.6);let r=[3.98,-1.98],s=v.p.clone(),o=async(_,E,w)=>{for(let T=0;T<w&&F.on;T+=.03){let U=_+(E-_)*lt(T/w);v.extra.set((r[0]-s.x)*.34*U,-.92*U,(r[1]-s.z)*.34*U),await R(.03)}};Va(...r,0,{y:-2.98,dead:1,shine:1,gain:.17,lit:.3}),re.it.yaw=al(),Me.wade.value.set(r[0]+.12*Yt(re.it.yaw),r[1]+.12*En(re.it.yaw),re.it.yaw,0),ge.bow=ge.bowTo=.9,v.grab||Te(r[0],-1.15,r[1],1.1),o(0,1,2.6);let l=async(_,E,w,T)=>{for(let U=0;U<w;U+=.03){if(T)Me.wade.value.w=lt(U/w*1.6-.6);else{let D=lt(U/w);re.it.gain=.17+.09*D,Me.wade.value.x=r[0]+.12*(1-D)*Yt(re.it.yaw),Me.wade.value.y=r[1]+.12*(1-D)*En(re.it.yaw)}re.it.y=_+(E-_)*lt(U/w),await R(.03)}};await l(-3.1,-2.92,1.8,1),await R(1.1),ye([10,40,20]),ge.bow=ge.bowTo=-1.05,N("inhale",{via:"head",g:.9}),pt(.5,.1),N("heart",{via:"head",g:.8}),await l(-2.972,-2.985,.5),N("grip",{via:"head",g:1.4}),ye([80,40,200]),v.jolt=X.sway?1:.2,v.lock=!0;let c=v.extra.clone(),u=G(r[0]-s.x-.1,-1.92-s.y,r[1]-s.z-.1);for(let _=0;_<.42;_+=.03){let E=lt(_/.42);Xn(.35+.65*E,0,q.now),v.extra.lerpVectors(c,u,E*E),await R(.03)}Me.sunk.value=1,Me.wade.value.w=0,pr(!1),N("mud1",{via:"head",g:1.4,rate:.6}),N("drag",{via:"head",g:1,rate:.7}),be("rain",.05,.05),be("water",2.6,.05),He(.05,.05),Xn(0);let f=s.clone().add(u),h=v.yaw+v.ox;v.oy=0;let p=ne.aspect>1,d=p?.47:.4,x=p?1.585:1.5,g=f.x-Yt(h-.13)*d,y=f.z-En(h-.13)*d;Va(g,y,0,{y:f.y-x,dead:1,shine:0,gain:1.25,lit:1.3}),re.it.yaw=dr(f.x-g,f.z-y),ge.bow=ge.bowTo=0,v.glance=null,v.yaw=h,v.pitch=-.04,v.ox=v.oy=0;let S=F.tear={hits:0,need:4,slip:0,start:q.now},C=X.assist?14:11;jt(X.assist?"Tap again and again to get out":"Swipe up, again and again, to get out",null,{words:.9}),R(1.9).then(()=>{F.tear===S&&(ge.voice=N("a_cold",{via:"head",g:1.2,lp:900}),$e("It\u2019s so cold.","Under the water",2.2,0))});for(let _=0;_<C;_+=1.1-.04*_)R(_).then(()=>{F.tear===S&&(N("heart",{via:"head",g:.5+.04*_}),_>1&&N("drip",{via:"head",g:.5,rate:.5}))});await Ve(()=>{let _=(q.now-S.start)/C;return S.slip*=.93,v.extra.copy(u),v.extra.y+=.26*Hn(1,S.hits/S.need)+.1*S.slip-.05*_,X.sway&&(v.rollTo=.1*Yt(q.now*1.7),v.extra.x+=.015*Yt(q.now*2.1)),re.it.y=f.y-x+.05*Yt(q.now*1.3)+.25*Hn(1,S.hits/S.need),X.sway&&(Me.shut.value=.46*_*_),S.hits>=S.need||X.sway&&_>1||_>3||!F.on});let M=S.hits>=S.need;return F.tear=null,v.lock=!1,v.rollTo=0,it(),Me.shut.value=1,Me.sunk.value=0,Xn(0),v.extra.set(0,0,0),re.it.on=!1,F.on&&(N("gasp",{via:"head",g:1.2}),await Qe(1,.02),be("water",2.4,.1),He(.25,.2),pt(.1,1),await oe("Those were the two shouts from when Ravi fell, exactly the same. It was Rahim.",4),await oe(M?"I pulled myself out by the broken planks. I don\u2019t know how long it took.":"I don\u2019t remember getting out. I don\u2019t know how long I was in there.",3.6),F.step=5,F.going=!1,qt("lost"),pr(!1),Cs(Ih),be("water",1.1,1),v.breath=1.8,He(.5,1),await Qe(0,1),await oe("My torch was gone. He didn\u2019t want me to find Ravi.",4)),!0}function nc(n=.6,e=2.2){N("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[v.p.x-e,.05,v.p.z-.25],g:n,ref:1.6})}async function wC(){F.beside=!0,He(.35,.8),F.quiet=!0;let n=[Yt(v.yaw+v.ox),En(v.yaw+v.ox)],e=(l,c=0)=>[v.p.x-n[0]*l+n[1]*c,v.p.z-n[1]*l-n[0]*c];nc(1,.7),await R(.55),A.beamTo=.16,He(0,.1),be("water",.1,.2),N("grip",{at:[...e(.3)].toSpliced(1,0,1.2),g:1.1}),ye([40,30,90]),v.jolt=X.sway?.6:.15,v.breath=2.8,$e("(Something wet has hold of your torch.)","",2.6,0);let[t,i]=e(.6,.03);Va(t,i,0,{dead:1,shine:1,gain:.22,lit:.95}),re.it.yaw=al();let a=_C();v.grab||(v.ox*=.2,Te(t,1.47,i,.3)),ge.bow=ge.bowTo=.05,b.stay=!0,N("inhale",{via:"head",g:1}),await R(1.7),CC(),await R(1.5);let r=F.grab={},s=()=>F.grab===r;X.sway&&R(7).then(()=>{s()&&li("still")});let o=await ni([{t:"Pull the torch away",id:"pull",act:!0},{t:"Don\u2019t move",id:"still",act:!0}]);if(F.grab=null,o==="pull"){v.jolt=.7,N("cloth",{via:"head",g:1.2,rate:1.3}),A.beamTo=A.beam=1.1,re.it.gain=.34,pt(.5,.05),N("heart",{via:"head",g:.8}),ye([60,40,140]),X.sway&&(v.shake=.4),v.grab||Te(re.it.x,1.46,re.it.z,.2),await R(.7),v.lock=!0;let l=F.tear={hits:0,need:4,slip:0,start:q.now},c=X.assist?9:11;jt(X.assist?"Tap again and again to get your torch back":"Swipe hard, again and again, to get your torch back",null,{words:.2}),await Ve(()=>(l.slip*=.94,A.beamTo=.08+.5*Hn(1,l.slip),X.sway&&(v.rollTo=.05*Yt(q.now*5)*Hn(1,l.slip)),l.hits>=l.need||q.now-l.start>c||!F.on));let u=l.hits>=l.need;if(F.tear=null,v.lock=!1,v.rollTo=0,it(),!F.on)return;u?(N("cloth",{via:"head",g:1.3,rate:1.5}),A.beamTo=1,re.it.gain=.5,N("gasp",{via:"head",g:.9}),await R(.5),await oe("I got it back. He didn\u2019t go away.",2.2),A.beamTo=.3):(A.beamTo=.05,N("grip",{via:"head",g:.9}),re.it.gain=.22,await oe("He only held on harder.",2.2)),pt(.12,.6)}else N("drip",{via:"head",g:.9}),await R(1.2),$e("(His hand is shaking.)","",2.6,2),F.shakes=!0,pt(.1,1),await R(2.4),F.shakes=!1;a()}var um=new Ja;function _C(){let n=!0;return ge.side="R",ge.arm=ge.armTo=1,(async()=>{for(;n&&F.on;){let e=Me.torchAt.value,t=Me.torchTo.value,i=G(.1,.85,.55).transformDirection(ne.matrixWorld),a=t.clone().negate(),r=i.addScaledVector(a,-i.dot(a)).normalize(),s=G(0,0,0).crossVectors(r,a),o=q.now,l=(F.shakes?.004:F.tear?.003:8e-4)*Yt(o*(F.shakes?31:21));um.quaternion.setFromRotationMatrix(new Ct().makeBasis(s,r,a)),um.position.copy(e).addScaledVector(t,-.035).addScaledVector(r,.034+l).addScaledVector(s,l).addScaledVector(G(0,1,0).transformDirection(ne.matrixWorld),-.04).addScaledVector(G(1,0,0).transformDirection(ne.matrixWorld),.016),um.updateMatrixWorld();let c=re.it.yaw,u=[-En(c),Yt(c)],f=G(re.it.x+u[0]*.16-Yt(c)*.02,1.2,re.it.z+u[1]*.16-En(c)*.02),h=e.clone().sub(G(re.it.x,1.32,re.it.z));ge.aim.set(h.x*En(c)-h.z*Yt(c),h.y,h.x*Yt(c)+h.z*En(c)).normalize(),Zc(f,F.tear?Hn(1,F.tear.slip):0,o,um),await R(.016)}})(),()=>{n=!1,Zc(null),ge.arm=ge.armTo=0,ge.side="L"}}var Ih={moon:.125,spill:.022,amb:.4},mm=.028,bC={inside:[[-.74,-2.97],[-.38,-2.26],[-.04,-1.59],[.23,-1.06]],lost:[[-.37,-1.33],[-.55,-2.11],[-.72,-2.84],[-.86,-3.42]]},Af=null;function gm(n){if(!Af){if(!n)return;Af=new Vt;let e=l=>{let c=Yt(l*127.1)*43758.5;return c-Math.floor(c)},t=[],i=[],a=[],r=[],s=[];for(let l=0;l<150;l++){let c=l%2?.09:-.09,u=e(l),f=Hn(1,u+.04+.1*e(l+40)),h=.002+.006*e(l+80)**2,p=c+.03*(e(l+120)-.5),d=t.length/3,x=4;for(let g=0;g<=x;g++){let y=u+(f-u)*g/x,S=h*Yt(xa*(g+.25)/(x+.5));for(let C of[-1,1])t.push(.46+(Xt.x+.25-.46)*y+.05*Yt(y*9)+p+C*S,.02+2e-4*l/9,.92+(Xt.z+.15-.92)*y),i.push(0,1,0),a.push(C,y),r.push(20-10*y,4+2*y,3+y,255);if(g<x){let C=d+g*2;s.push(C,C+1,C+2,C+1,C+3,C+2)}}}let o=new We(Qn(new Float32Array(t),new Float32Array(i),new Float32Array(a),new Uint8Array(r),new Uint16Array(s)),vn({vcol:!0,live:1}));ii(o.material),o.material.uniforms.gain.value=.5,o.frustumCulled=!1,o.layers.set(1),Af.add(o),qe.add(Af)}Af.visible=!!n}var fr=null;function ym(n){if(!fr){if(!n)return;fr=new Vt;let e=tn([[0,0,-.16],[0,0,0]],.017,[34,42,30],12),t=tn([[0,0,0],[0,0,.045]],.026,[30,36,28],14),i=new We(new Lc(.021,.021,.004,18).rotateX(xa/2).translate(0,0,.047),_n("void main(){o=vec4(1.,.93,.74,1.);}"));fr.add(e,t,i),fr.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,a.material&&a!==i&&ii(a.material)}),qe.add(fr)}fr.visible=!!n}async function Rb(){if(!m.slow){F.beside=!0,He(.35,.8),gm(!0),On(""),rc(!0),await ft("inside",2.3),await R(.3),await oe("The phone was hanging off the hook, but Ravi wasn\u2019t there.",3),await oo("y_ravi",.6),F.quiet=!0;let n=[.02,-1.02];Va(...n,0,{dead:1,shine:1,gain:.3,lit:1}),re.it.yaw=al(),ge.bow=ge.bowTo=.1,v.grab||Te(.34,.02,.55,1.3,!0),await R(.9),await oe("Somebody had been dragged out, into the mud.",2.4),He(.1,1),be("water",.2,1),v.grab||Te(n[0]+.02,.1,n[1]+.1,1.25,!0),await R(1.9),ye([14,300,14]),await R(.5);let e=G(n[0]-v.p.x,0,n[1]-v.p.z).normalize(),t=[v.p.x+e.x*.5,v.p.z+e.z*.5];Va(...t,0,{dead:1,shine:1,gain:.24,lit:.95}),re.it.yaw=al(),A.beamTo=.05,N("grip",{via:"head",g:1.3}),N("inhale",{via:"head",g:1}),He(0,.05),pt(.5,.05),N("heart",{via:"head",g:.8}),ye([40,30,90]),v.jolt=X.sway?.7:.15,v.breath=2.8,v.grab||(v.ox=v.ox%(2*xa),Te(t[0],1.47,t[1],2.2,!0)),$e("(Something wet has hold of your torch.)","",2.2,0),await R(2.2),N("torch",{via:"head",g:1}),pr(!1),A.beam=0,Cs(Ih),rc(!1),On("slump"),re.it.gain=mm,pt(.14,.6),await R(.5),N("thump",{via:"head",g:1}),N("cloth",{via:"head",g:1}),v.jolt=X.sway?.8:.1,ye([60,30,60]),await Qe(1,.12),re.it.on=!1,v.glance=null,v.ox=dr(-(1.5-v.p.x),-(.9-v.p.z))-v.yaw,v.oy=.05,await oe("Rahim had hidden Ravi. He didn\u2019t want anybody to find him.",4.4),await Qe(0,.5)}for(let n of[()=>SC(m.slow?"lost":"inside"),AC,EC,RC])F.on&&!F.lost&&await n();F.on&&F.lost&&await MC()}async function SC(n){let e=bC[n],t=X.assist?1.8:1,i=-1,a=q.now+1.6,r=0,s=null,o=0,l=q.now+(X.sway&&!X.assist?4.6:0);l>q.now&&oe("Somebody was breathing, close to the ground.",3),m.slow&&(rc(!1),On("slump")),He(.35,1),be("zinc",n==="inside"?.25:.1,.8),be("rain",1,.8),F.listen=!0,F.tapped=!1,v.breath=2;let c=()=>{let f=dr(-(Xt.x-v.p.x),-(Xt.z-v.p.z))-v.yaw-v.ox;return dr(Yt(f),En(f))},u={front:"Somebody is breathing, low down in front of you. Tap to crawl there",left:"Somebody is breathing, on your left. Turn to it",right:"Somebody is breathing, on your right. Turn to it",back:"Somebody is breathing, behind you. Turn round"};for(;F.on;){v.quick=2.5,await R(.04);let f=c(),h=pm(f)<(s==="front"?.42:.34)?"front":pm(f)>2.2?"back":f>0?"left":"right";if(q.now>r&&(r=q.now+(o?4:2.9),N("sleep1",{at:[Xt.x,.35,Xt.z],g:2.6,ref:1.2,roll:.8,rate:o?.98:1.25})),h!==s&&q.now>l&&(s=h,jt(u[h],h==="front"?G(Xt.x,.45,Xt.z):null,{first:.1,words:0}),h==="front"&&ye(12)),F.tapped){if(F.tapped=!1,h==="front")break;ye(6),W1()}if(q.now>a){let p=X.sway?4:2,d=i<p;if(d&&i++,i===4){if(o=1,await TC(n),!F.on||F.lost){v.quick=1;return}i=0,s=null,F.listen=!0,a=q.now+4,v.grab||Te(Xt.x,.6,Xt.z,.8,!0);continue}a=q.now+(i===0?4.2:3.6)*t;let[x,g]=e[Hn(i,3)];N("mud"+i%3,{at:[x,.05,g],g:1.2,ref:1.4}),Va(x,g,0,{dead:1,shine:1,gain:mm}),re.it.yaw=al(),ge.bow=ge.bowTo=.12,d&&!Ph(x,g,.5)&&$e(["(A wet step, behind you.)","(Another one. Nearer.)","(Nearer.)","(Right behind you.)"][Hn(3,i)],"",2,0),i>1&&X.sway&&(it(),s=null,l=q.now+1.5),R(.35).then(()=>{F.listen&&(re.it.gain=.46,il(1.5+.2*i),ye(18),pt(.1+.1*i,.4),R(.55).then(()=>{F.listen&&(re.it.gain=mm)}))})}}F.listen=!1,it(),v.quick=1}function If(n){return X.sway?(m.slow=!0,m.slowBy=n||"dark",F.fails=(F.fails||0)+1,F.lost=F.fails>1):!1}async function MC(){m.late=m.lost=!0,it(),F.listen=F.feel=F.keep=F.held=!1,F.tear=F.grab=m.gag=null,Xn(0),v.extra.set(0,0,0),v.rollTo=0,bn(),re.it.on=!1,b.stay=!1,fi(),ym(!1),gm(!1),rc(!1),On("slump"),Lb(),A.cold=!0,jn(nt.mesh.material),Cs(),pr(!0),A.beam=A.beamTo=0,F.found=F.beside=!0,F.quiet=!1,ke.on=!1,He(0,.2),pt(0,.5),be("zinc",.9,2),be("water",.4,1),be("rain",1,1),qt("within"),v.breath=1.2,b.point=yn(.42,.44,1.02),A.medicAt.copy(yn(1.6,1.7,-2.4)),A.medicAim.copy(yn(.42,.3,1)),await R(1.6),await oe("When I opened my eyes, they\u2019d carried Ravi in, out of the rain. My torch was back in my hand.",3.6),jy(),A.medicOn=.35,A.beamTo=.62,await Qe(0,1.4),He(.8,1),await R(1.2),await ft("kneel",1.7),await Fb()}async function TC(n){F.listen=!1,it();let e=If(),t=[Yt(v.yaw+v.ox),En(v.yaw+v.ox)],i=[v.p.x-t[0]*.46,v.p.z-t[1]*.46];Va(...i,0,{dead:1,shine:1,gain:.5}),re.it.yaw=al(),il(1.8),N("grip",{via:"head",g:1.4}),N("inhale",{via:"head",g:1}),pt(.5,.05),ye([80,40,200]),v.jolt=X.sway?1:.2,v.grab||Te(i[0],1.47,i[1],2.4,!0);for(let a=0;a<.9;a+=.03)Xn(Hn(1,a*2.4),0,q.now),await R(.03);await Qe(1,.35),Xn(0),re.it.on=!1,pt(.1,1),await oe(e?"I couldn\u2019t breathe.":"I couldn\u2019t breathe. I don\u2019t know how long I lay in the mud.",e?2:3.6),!e&&(await oe("Ravi was still breathing, but slower.",2.6),qt(n),await Qe(0,.9))}async function AC(){let n=[-.64,-2.28],e=G(-.24,.84,-2.24),t=()=>G(n[0]+.1,.98,n[1]+.34);if(re.it.on=!1,N("cloth",{via:"head",g:.8}),He(.3,.8),await ft("kneel",2.1),await R(.3),F.feel=!0,F.tapped=!1,jt("Tap to feel for his hand",null,{words:.2}),await Ve(()=>F.tapped||!F.on,14),F.feel=!1,it(),!F.on)return;let i=0,a=f=>Tn(()=>({at:e.clone().lerp(v.p,.3*i).add(G(0,.012*Yt(q.now*23)*(F.tear?1:0),0)),up:G(.35,1,.2),sx:.3,sy:-.44,sz:-.06}),f,"m");a("grip");let r=async()=>{for(;F.caught&&F.on;)Zc(t(),Hn(1,i),q.now),await R(.016);Zc(null)};await R(.5),N("grip",{via:"head",g:.5}),ye(20),He(.15,.8),be("rain",.5,.8),await oe("His hand was cold.",2.3),Va(...n,0,{y:-.62,dead:1,shine:1,gain:mm}),re.it.yaw=al(),ge.bow=ge.bowTo=.05;let s=e.clone().sub(G(n[0],.7,n[1])),o=En(re.it.yaw),l=Yt(re.it.yaw);ge.side="R",ge.aim.set(s.x*o-s.z*l,s.y+.1,s.x*l+s.z*o).normalize(),ge.arm=ge.armTo=1,F.caught=!0,a("relax"),r(),await R(.35),re.it.gain=.55,il(2.2);for(let f=1;f<9;f++)R(f*.62).then(()=>{(F.tear||f<4)&&(b.flash=ac(b.flash,.5+Cf()*.5))});Cs({...Ih,moon:.5}),N("inhale",{via:"head",g:1}),N("heart",{via:"head",g:.9}),pt(.5,.05),ye([80,40,200]),v.jolt=X.sway?.8:.2,v.grab||Te(n[0],.86,n[1],2.2,!0),await R(.9),ge.voice=N("a_came",{at:[n[0],.85,n[1]],g:1.6,ref:.7}),$e("You said Ravi was here. So I came.","Rahim",3,0),v.lock=!0;let c=F.tear={hits:0,need:3,slip:0,start:q.now},u=X.assist?9:14;if(jt(X.assist?"Tap again and again to get your hand back":"Swipe hard, again and again, to get your hand back",null,{words:.5}),await Ve(()=>(i=c.slip,c.slip*=.94,v.extra.set(-.1*Hn(1,(q.now-c.start)/6),0,0),c.hits>=c.need||q.now-c.start>u||!F.on)),v.lock=!1,F.on&&c.hits<c.need&&X.sway){if(F.tear=null,it(),If(),Xn(1,0,q.now),N("grip",{via:"head",g:1.4}),ye([80,40,200]),await Qe(1,.3),F.caught=!1,Xn(0),bn(),v.extra.set(0,0,0),re.it.on=!1,ge.arm=ge.armTo=0,ge.side="L",Cs(Ih),pt(.12,.6),be("rain",1,.6),await oe("He wouldn\u2019t let go.",2.2),F.lost)return;await oe("Ravi was still breathing, but slower.",2.6),await Qe(0,.6);return}F.tear=null,F.calm=q.now+1.9,it(),N("cloth",{via:"head",g:1.3,rate:1.5}),N("gasp",{via:"head",g:1}),ye(40),v.extra.set(0,0,0),i=1.5,await R(.18),F.caught=!1,bn(),pt(.12,.6),re.it.gain=.1,Cs(Ih),await R(.12),re.it.on=!1,ge.arm=ge.armTo=0,ge.side="L",be("rain",1,.6),await R(.9)}async function EC(){let e=X.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand",t=X.sway?1:.35;Cs({...Ih,moon:.4,amb:.7}),il(1),v.grab||Te(Xt.x,.5,Xt.z,1.4,!0),F.keep=!0,F.held=!1,jt(e,so,{first:.1,words:.5});let i=0,a=!1,r=0,s=0,o=0,l=q.now,c=q.now,u=0,f=!0,h=()=>Tn(()=>({at:so(),up:G(0,1,.3),sx:.3,sy:-.42,sz:-.06}),"grip","m"),p=()=>{let _=v.yaw+v.ox,E=[-Yt(_),-En(_)],w=[En(_),-Yt(_)],T=innerWidth>innerHeight?.24:.15;Va(v.p.x+E[0]*.5-w[0]*T,v.p.z+E[1]*.5-w[1]*T,0,{y:v.p.y-1.6,dead:1,shine:1,gain:.42}),re.it.yaw=al(),ge.bow=ge.bowTo=0,N("inhale",{via:"head",g:.9}),R(.62).then(()=>{re.it.on=!1})};for(;i<7.2&&F.on;){await R(.03);let _=q.now,E=Hn(.1,_-l);if(l=_,f&&X.sway&&_-c>(X.assist?16:9)&&(f=!1,r=.3),q1(i/7.2),F.held)a||(a=!0,h(),it(),ye(16),N("cloth",{via:"head",g:.5}),f&&(f=!1,await oe("This one was warm.",1.7),l=q.now,oo("y_call",.1))),i+=E,r=ac(.05*Hn(1,i),r-E*.3),i>[1.5,3.2,4.7,5.9][s]&&(s++,r=Hn(.42,r+.24),N("grip",{via:"head",g:1.2}),N("cloth",{via:"head",g:1.2}),N("heart",{via:"head",g:.9}),ye([50,30,90]),v.jolt=X.sway?.6:.1,X.sway&&(v.shake=.5),pt(.16+.07*s,.1),il(1.2),v.rollTo=X.sway?.05*(s%2?1:-.6):0,s===1?$e("(Somebody has you by the shoulder.)","",2.2,0):p()),i>3.6&&!o&&(o=1,ge.voice=N("a_nobody",{via:"head",g:1.1}),$e("Nobody came back for me.","Next to your ear",2.6,0));else{if(a&&(a=!1,bn(),ye(10),jt(X.assist?e:"Don\u2019t let go. Press and hold Ravi\u2019s hand",so,{first:0,words:0})),!f&&(r+=E*.42*t,_-u>5&&(u=_,$e("(He\u2019s dragging you away.)","",2.2,0),N("drag",{via:"head",g:1})),r>.95)){if(N("grip",{via:"head",g:1.3}),await Qe(1,.2),r=.1,i=ac(0,i-2),v.extra.set(0,0,0),Xn(0),F.drags=(F.drags||0)+1,F.drags%2===0&&(If("grip"),F.lost))break;await oe(F.drags===2?"I crawled back to him. He was breathing slower.":"I crawled back to him.",2),await Qe(0,.3),jt(e,so,{first:0,words:0}),l=q.now}!X.sway&&_-c>40&&(F.held=!0)}v.extra.set(r*t,.1*r*t,-.12*r*t),f||Xn(.56+.34*Hn(1,r*2),0,q.now)}if(q1(null),v.rollTo=0,!F.on||F.lost){Xn(0),v.extra.set(0,0,0);return}let d=[-5.6,1.5,-5.2];Object.assign(ke,{on:!0,x:d[0],y:1.45,z:d[2]}),ke.k=0,fa(d[0],d[2],{aim:G(-1,.8,-2.6),wet:!0,lit:1,pace:2.1,onStep:(_,E)=>N("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[_,.05,E],g:.8})}),F.held=!0;let x=.6,g=!1,y=!1;(async()=>{for(;!y;){if(x+=((g?1:.55)-x)*.06,Xn(x,0,q.now),m.gag){x=1;break}await R(.03)}})(),v.grab||Te(-2.4,1.1,-3.4,1.3,!0),await xt("s_there",d,.05,{g:3,ref:3}),F.keep=!1,it(),g=!0,N("inhale",{via:"head",g:1}),N("heart",{via:"head",g:.9});let S=F.grab={},C=X.sway?X.assist?11:5:0;C&&R(C).then(()=>{F.grab===S&&li("shut")});let M=await ni([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"sure",act:!0}],C);if(F.grab=null,M==="shut"){v.lock=!0;let _=m.gag={k:1,slip:0,hits:0,need:2,start:q.now,t:q.now,limit:30};N("grip",{via:"head",g:1.4}),ye([60,30,120]),$e("(His hand closes over your mouth.)","",2.4,0),jt(X.assist?"Tap again and again to pull it off":"Swipe hard, again and again, to pull it off",null,{words:.4}),await Ve(()=>_.hits>=_.need||q.now-_.start>(X.assist?20:13)||!F.on);let E=_.hits>=_.need;if(m.gag=null,v.lock=!1,it(),!E&&(If(),F.lost)){y=!0,await Qe(1,.4),await oe("I couldn\u2019t breathe.",2);return}N("gasp",{via:"head",g:1})}Object.assign(ut.sure,{p:ut.kneel.p,at:ut.kneel.at}),v.at="sure",y=!0;for(let _=x;_>.5;_-=.08)Xn(_,1,q.now),await R(.03);await oo("y_here",.15),di([-1.98,-3.42]),await oe("This time I was sure.",2.4)}async function RC(){let n=[-1.98,1.52,-3.42];v.grab||Te(ve.x,1.35,ve.z,1.2),await Ve(()=>Ef(ve.x-n[0],ve.z-n[2])<.25,3),ke.x=n[0],ke.z=n[2],ve.hurt=.7,await xt("s_back",n,.3,{g:1.9}),N("cloth",{via:"head",g:.8}),$e("(The hand lets go.)","",2,2),pt(0,2),He(.6,1.4);for(let l=.5;l>0;l-=.03)Xn(l,1,q.now),v.extra.multiplyScalar(.86),await R(.03);Xn(0),v.extra.set(0,0,0),await R(.5);let e=G(ve.x,1.6,ve.z),t=G(v.p.x-e.x,0,v.p.z-e.z).normalize();v.grab||Te(e.x,1.56,e.z,1.6,!0),ke.on=!1,N("clack",{at:n,g:.5}),A.beamAt.copy(e).addScaledVector(t,.52).setY(.88),A.beamAim.copy(e),A.beamTo=.9,ve.face=G(v.p.x,1.2,v.p.z),await oe("Sergeant shone his torch on his own face. It was really him.",3),await oe("He said he\u2019d been right behind me the whole way.",2.6),A.beamTo=0,bn(),ve.face=null,b.point=yn(.43,.5,1.05),A.medicAt.copy(yn(1.6,1.7,-2.4)),A.medicAim.copy(yn(.42,.3,1)),A.medicOn=.07,jy(),v.grab||Te(Xt.x-.1,.8,Xt.z-.05,1.5,!0),await R(2.4);let i=[-2.1,-2.66],a=yn(.6,.3,.66);Va(...i,0,{dead:.6,shine:.35,gain:.62}),re.it.yaw=dr(a.x-i[0],a.z-i[1]),ge.bow=ge.bowTo=.45,Db(a),ge.arm=ge.armTo=.8,ge.grip=!0,fi();let r=En(re.it.yaw),s=Yt(re.it.yaw),o=ge.aim.clone().multiplyScalar(.585).add(G(.185,1.345,.02));ym(!0),fr.position.set(i[0]+o.x*r+o.z*s,o.y,i[1]-o.x*s+o.z*r),fr.lookAt(a),A.beamAt.copy(fr.position).setY(.88),A.beamAim.copy(a);{let l=ge.aim,c=.07;Object.assign(ke,{on:!0,x:fr.position.x+c*(l.x*r+l.z*s),y:fr.position.y+c*l.y,z:fr.position.z+c*(l.z*r-l.x*s)})}N("torch",{at:[i[0],1.1,i[1]],g:1.2}),A.beam=.3,A.beamTo=1,ye(14),await R(1.7),await oe("Rahim was holding my torch for the medic.",3),sn.up=-.95,sn.turn=-.5,await oe("The medic looked at him once, then carried on.",1.5),sn.up=sn.turn=0,await R(1.5),F.found=!0,F.beside=!0}var CC=(n="Next to your ear")=>{N("a_cold",{via:"head",g:1.1}),$e("It\u2019s so cold.",n,2.4,0)};async function IC(){let n=[v.p.x+1.55,1.52,v.p.z-1.15],e=[re.it.x,re.it.z];Object.assign(ke,{on:!0,x:n[0]+2.2,y:1.45,z:n[2]-1.4}),ke.k=0,fa(n[0]+1.9,n[2]-1.2,{aim:G(e[0],1,e[1]),wet:!0,lit:1.15,pace:1.5,onStep:(t,i)=>N("mud"+(F.foot2=((F.foot2||0)+1)%3),{at:[t,.05,i],g:.8})}),di([n[0],n[2]]),ke.x=n[0],ke.z=n[2],ve.hurt=.7,await R(.9),await xt("s_back",n,.7,{g:1.9}),pt(0,2),A.beamTo=.62,re.it.gain=.24,re.it.shine=.2,N("cloth",{via:"head",g:.6}),mC(.42,2.8),ve.face=G(e[0],1.4,e[1]),v.grab||Te(e[0]+.35,1.44,e[1]-.15,1.2),Yy(dr(n[0]-e[0],n[2]-e[1]),1.8),(async()=>{for(let t=0;t<20;t++)re.it.x+=.022,re.it.z+=.012,await R(.05)})(),await R(1.6),v.grab||Te(n[0],1.55,n[2],1.2),await R(.7),await oe("I checked his face first. It was really Sergeant.",2.8),He(.6,1),On("slump"),rc(!1),ve.face=null,await Yy(dr(Xt.x-re.it.x,Xt.z-re.it.z)-(m.late?1.35:.35),1.4),ge.side=m.late?"R":"L",Db(Xt),ge.armTo=1,N("cloth",{at:[re.it.x,1.2,re.it.z],g:.9}),ye([12,60,24]),v.grab||Te(...m.late?[.1,1.05,-2.6]:[re.it.x-.1,1.22,re.it.z+.22],.7),await R(2.9),F.quiet=!1,jt("Shine the torch where he\u2019s pointing",null,{words:.8}),await ic(()=>Ph(Xt.x,Xt.z,.95)),Ph(Xt.x,Xt.z,.95)||Te(Xt.x,.62,Xt.z,1),await R(.8),it()}async function Cb(){F.see=!0,F.tapped=!1,v.breath=1.6,m.late||(await oo("y_call",.1),await oe("He\u2019d crawled out when he saw our lights, then blacked out. I\u2019d walked right past him.",3.8)),jt("Tap to go to him",G(Xt.x,.72,Xt.z),{words:1.2}),await ic(()=>F.tapped),F.see=!1,it(),ge.armTo=0,await R(.9),m.late&&await ft("within",1.5),He(.8,1),be("zinc",m.late?.9:.3,1),be("water",.4,1),F.found=!0,b.point=yn(.42,.44,1.02),Object.assign(ke,{on:!1}),fi(),A.medicAt.copy(yn(1.6,1.7,-2.4)),A.medicAim.copy(yn(.42,.3,1)),A.medicOn=.35,A.beamTo=.62,await ft("kneel",1.7),jy(),m.late&&await oe("Ravi was slumped under the phone. Rahim hadn\u2019t hidden him. He didn\u2019t need to any more.",4.2),await Fb()}var ic=n=>Ve(()=>n()||!F.on,60);async function Fb(){F.take=!0,F.tapped=!1,jt("Tap his hand to take it",so,{words:1.6}),await ic(()=>F.tapped),F.take=!1,it(),N("cloth",{via:"head",g:.5}),Tn(()=>({at:so(),up:G(0,1,.3),sx:.3,sy:-.42,sz:-.06}),"grip","m"),ye(16),await R(1)}async function jy(){let n=yn(1.06,0,1),e=yn(.6,.32,.66);Object.assign(sn,{mode:"kneel",x:n.x,z:n.z,yaw:dr(e.x-n.x,e.z-n.z),lit:1.1,up:0,turn:0}),N("mud1",{at:[n.x,.1,n.z],g:1}),N("clack",{at:[n.x,.2,n.z],g:.8,rate:.8}),N("cloth",{at:[e.x,.3,e.z],g:.9,delay:.5}),m.late||Rh({x:yn(-.52,0,.35).x,y:.11,z:yn(-.52,0,.35).z,yaw:xa/2}),m.late||$e("(The medic drops down beside his leg.)","",2.6,2)}var Ky=async(n,e=.5,t={})=>{let i=await Vn(n,"Ravi",{at:yn(.44,.62,1).toArray(),g:2,wet:.2,ref:1.2,face:!0,...t},e);A.voice=i,await R(i.len+e),A.voice=null},Rf=null;function PC(n){let e=ae.ravi_sit.geometry.attributes.position;if(!fm.cig){fm.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),a=e.getY(t),r=e.getZ(t);t>=Ib[0]&&t<=Ib[1]&&fm.cig.push([t,i,a,r])}}for(let[t,i,a,r]of fm.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,a,r);e.needsUpdate=!0}var fm={},Ib=[7448,7475];function kh(n){PC(n);let e=ae.ravi_sit;Rf||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(Rf.p),e.userData.y=Rf.y,e.userData.turn=0)}async function kC(){il(1.6),await R(.05),kh(!0),On("sit"),A.brow=-.4,A.tilt=-.1,A.arm=-.5,A.nod=.25,bn(),b.point=yn(.43,.55,1.08),ft("face",.7),A.medicAt.copy(yn(1.7,1.5,-1.2)),A.medicAim.copy(yn(.42,.55,1)),A.medicOn=.32,A.beamTo=.55,await R(1.4),A.nod=0,A.smile=.35,await Ky("r_slow",.7),await oo("y_sorry",.6),A.smile=.5,await Ky("r_later",.8),A.smile=.1,await Bb(!0),await Jy(),await dm(!0)}async function LC(){m.late||jn(nt.mesh.material,1.1,.93,.78),A.offerAt=yn(.425,.575,.7),Object.assign(se,{on:!0,k:1,open:0,bare:!1,pinch:!1,show:[!1,!1]});let n=0;se.hold=()=>{let e=Wo(n,!0);se.at.copy(e.at).addScaledVector(e.arm,-.018),se.arm.copy(e.arm),se.up.set(0,1,0)},b.point=se.at;for(let e=1;e<=24;e++)n=lt(e/24),await R(.03)}async function DC(){let n=G(60.062,1.04,-.31),e=re.it.on;re.it.on=!1,Object.assign(se,{on:!0,k:1,open:0,bare:!0,whole:!1,pinch:!1,pull:[-.9,-.9],show:[!1,!1]}),se.arm.set(.92,-.38,-.12).normalize(),se.up.set(.1,.75,.65),se.along=G(-1,.06,0).normalize(),se.at.copy(n),se.hold=null,b.point=se.at,A.beamTo=0,A.medicAt.set(59.95,2.05,.12),A.medicAim.copy(n).add(G(.09,-.04,-.01)),A.medicOn=.8,qt("ridePalm"),jn(nt.mesh.material,3.3,2.3,1.75),se.dim=!0,await Qe(0,.75),await oe("Ravi\u2019s leg was bandaged. He nudged me with his fist.",3.2),F.open=!0,F.tapped=!1,jt("Tap his hand to open it",()=>nl()[0],{words:1.6}),await ic(()=>F.tapped),F.open=!1,it(),se.show=[!0,!1];let t=se.arm.clone(),i=se.up.clone().addScaledVector(t,-se.up.dot(t)).normalize(),a=ne.position.clone().sub(n),r=a.addScaledVector(t,-a.dot(t)).normalize().negate(),s=dr(G(0,0,0).crossVectors(i,r).dot(t),i.dot(r));for(let o=1;o<=22;o++)se.up.copy(i).applyAxisAngle(t,s*lt(o/22)),await R(.03);for(let o=1;o<=26;o++)se.open=lt(o/26),await R(.03);if(ye(14),N("tap",{g:.4,rate:1.8}),await oe(m.knows?"It was his match. He\u2019d kept it.":"He told me his was the short one.",2.4),await Ob(()=>{let o=n_(0),l=t_(0),c=se.arm.clone();return{p:l.addScaledVector(c,-.0135),d:o}}),se.show=[!0,!0],bn(),await R(1.1),await oe(m.knows?"Just like he said. They were both long.":"They were both long. Whichever one I picked, I would have gone first.",2.7),!m.knows){await oo("y_broke",.3);let o=await Vn("r_carry","Ravi",{via:"head",wet:.15},.4);await R(o.len+.4)}await Qe(1,.65),se.show=[!1,!1],Object.assign(se,{on:!1,k:0,bare:!1,pinch:!1,hold:null,open:0}),b.point=null,A.medicOn=A.medic=0,A.beamTo=0,re.it.on=e,qt("jeep")}async function Ob(n){let e=1,t=()=>{let i=n(),a=G(0,1,0).transformDirection(ne.matrixWorld);return{p:i.p.addScaledVector(a,.05*e).addScaledVector(ne.position.clone().sub(i.p).normalize(),.012+.05*e),d:i.d}};A.stick=1,Tn(()=>{let i=t();return A.base=i.p.clone(),A.at.copy(i.p).addScaledVector(i.d,.046),{at:A.base.clone().addScaledVector(i.d,.01),up:G(.5,.5,.8).transformDirection(ne.matrixWorld),sx:.2,sy:-.46,sz:-.02}},"pinch","i"),await R(.55);for(let i=1;i<=20;i++)e=1-lt(i/20),await R(.03);A.stick=0,N("tap",{g:.5,rate:2}),ye(12)}async function Bb(n){await LC(),N("mud0",{at:yn(1.2,.1,-1).toArray(),g:1}),N("clack",{at:yn(1,.2,-.4).toArray(),g:.8,rate:.7,delay:.5}),A.medicOn=.7;let e=[sn.x,.9,sn.z],t=async(p,d=.3)=>{sn.up=-.5,sn.turn=.5;let x=sn.voice=await Vn(p,"Medic",{at:e,g:1.9,wet:.4,ref:1.4},d);await R(x.len+d),sn.voice=null,sn.up=sn.turn=0};b.near=.75,F.hold=!n,F.held=!!n;let i=()=>X.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";n||jt(i(),()=>nl()[0],{first:.2,words:.8});let a=0,r=0,s=q.now,o=!1,l=0,c=0,u=0,f=q.now,h=()=>Tn(()=>({at:se.at.clone().addScaledVector(se.arm,-.032).add(G(0,.02,0)),up:G(0,1,.2),...m.late?{sx:.34,sy:-.42,sz:-.1}:{sx:.36,sy:-.46,sz:-.04}}),"grip","m");for(;a<6.4&&F.on;){await R(.04);let p=q.now,d=p-s;s=p,F.held?(o||(o=!0,r=p,h(),it(),A.nod=0,A.brow=.3,ye(14),l=0),a+=d,a>1.2&&c<1&&(c=1,oo("y_sunday",.2).then(async()=>{A.smile=.6,await Ky("r_plates",.3),A.smile=.2})),a>2.4&&c<2&&(c=2,N("drag",{at:yn(.6,.1,.5).toArray(),g:1,rate:.9}),$e("(They push the stretcher in beside him.)","",2.4,2)),a>4.6&&c<3&&(c=3,N("drag",{at:yn(.6,.1,.5).toArray(),g:1,rate:.8}))):(o&&(o=!1,bn(),ye(10),p-r<.7&&!X.assist&&jt("Keep holding his hand",()=>nl()[0],{first:0,words:0})),l+=d,A.nod=Hn(.5,l*.22),A.brow=-.6,l>1.6&&p-u>6&&p-f>3&&(u=p,await t("d_hold",.1),s=q.now,jt(i(),()=>nl()[0],{first:0,words:0})),p-f>26&&(F.held=!0))}it(),await t("d_lift",.1),v.jolt=.5,N("grip",{at:yn(.5,.4,.8).toArray(),g:.8}),ye([20,40,60]),F.hold=!1,await Qe(1,.9),bn(),se.hold=null,se.on=!1,se.k=0,Wo(0),kh(!1),On("")}async function Jy(){let e=-2.45,t=()=>{let s=.8+.012*Yt(sn.phase*2)*sn.go;Object.assign(A.litter||={},{x:e,y:s,z:-4.55,yaw:-xa/2}),Rh(A.litter),sn.x=e-1.42,sn.z=-4.55,ve.x=e+1.42,ve.z=-4.55};Object.assign(ut.outside,{p:[-.75,1.55,-1.75],at:[-2.35,1.02,-4.55]}),A.medicOn=A.medic=0,kh(!1),On("carried"),qt("outside"),He(1,.8),be("zinc",.3,.6),be("water",.9,.8),ge.grip=!1,ym(!1),gm(!1),Va(-2.75,-4.55-.78,.35,{dead:.42,shine:.14}),ge.bow=ge.bowTo=1,ge.arm=ge.armTo=0,fa(e+1.42,-4.55,{aim:G(e-4,1.1,-4.55),wet:!0,lit:1.2,torch:!1,yaw:-xa/2,carry:1}),ve.up=0,Object.assign(sn,{mode:"carry",yaw:-xa/2,lit:1.1,was:null}),t(),Object.assign(ke,{on:!0,x:-9.6,y:1,z:-5.6}),ke.k=.8,Cs({moon:.5}),A.own=!0,A.beamTo=1.15,b.point=null,b.near=0;let i=async(s,o)=>{let l=0,c=q.now;for(let u=0;u<s/o;){await R(.016);let f=Hn(.1,q.now-c);c=q.now,u+=f,e-=f*o,t(),u>l&&(l+=.52,N("mud"+(F.foot=((F.foot||0)+1)%3),{at:[e+1.4,.05,-4.55],g:.8}))}};await Qe(0,1.2),await i(.75,.62),await R(.5),await oe("The medic was with Ravi. Nobody was with Rahim.",2.8);let a=[e+1.4,1.55,-4.55];v.grab||Te(-2.45,1.22,-4.55-.4,1.2),ve.face=G(re.it.x,1.4,re.it.z),ve.hurt=.6,await xt("s_rahim",a,1.1,{g:2,ref:2.2}),ge.bowTo=0,await R(1.9),await xt("s_together",a,1.1,{g:2,ref:2.2}),ve.face=null,v.grab||Te(-3.4,1.1,-4.55,2.4);let r=!1;(async()=>{await R(1.1);for(let s=q.now,o=0;!r;){await R(.016);let l=Hn(.1,q.now-s);s=q.now;let c=dr(Yt(-xa/2-re.it.yaw),En(-xa/2-re.it.yaw));re.it.yaw+=c*Hn(1,l*2.6),!(pm(c)>.9)&&(re.it.x-=l*.8,(o+=l)>.55&&(o=0,N("mud1",{at:[re.it.x,.1,re.it.z],g:.8})))}})(),R(3.4).then(()=>Qe(1,1.8)),await i(4.2,.78),r=!0,Mf(),On(""),A.own=!1,ve.carry=0,fi(),await R(.2)}var ji=null,Pb="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function NC(){ji=new Vt;let n=(d,x,g,y,S=0,C=0)=>(d.position.set(x,g,y),d.rotation.set(C,S,0),d.layers.set(1),d.frustumCulled=!1,ji.add(d),d);n(new We(Wt(7,2.2),_n(Pb+`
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
    }`,{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e={value:0},t={value:.5},i={value:0};ji.view=ji.children[0].material,ji.view.uniforms.pass=e,ji.view.uniforms.lx=t;let a=new Map;function r(d,x,g,y,S,C=0,M=0,_=0){d.index&&(d=d.toNonIndexed()),d.rotateX(C).rotateY(M).rotateZ(_).translate(g,y,S),a.has(x)||a.set(x,[]),a.get(x).push(d)}let s=(d,x,g,y,S,C,M,_=.005,E=0,w=0)=>r(new lm(S,C,M,2,_),d,x,g,y,E,0,w),o=(d,x,g,y,S,C=0,M=0)=>r(new Lc(y,y,S,12),"steel",d,x,g,C,0,M),l=Math.PI/2,c=Wt(3.8,2.4,40,16),u=c.attributes.position;for(let d=0;d<u.count;d++){let x=u.getX(d),g=u.getY(d);u.setZ(d,.048*Math.cos((x+.06)*5.8)+.008*Math.sin(33*x+3*g)-.064*g*g)}c.computeVertexNormals(),n(new We(c,_n(`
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
      }`,{pass:e,lx:t,wetk:i});d==="seat"&&(g.defines.SEAT=1),n(new We(_b(x),g),0,0,0)}let h=Wt(3.4,.62,54,24),p=h.attributes.position;for(let d=0;d<p.count;d++){let x=p.getX(d),g=p.getY(d);p.setZ(d,(1-(g/.31)**2)*(-.036+.006*Math.sin(51*x+4*g)))}n(new We(h,_n(Pb+`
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
    }`,{pass:e})),0,.6,-.5,0,-1.1),ji.wetk=i,ji.position.set(60,0,0),qe.add(ji)}async function zC(n){for(let e=0;e<n;e++)N("jeep",{via:"head",g:.8}),await R(3.7)}async function dm(n=!1){ji||NC(),ji.visible=!0,He(.5,.6),be("zinc",.4,.6),be("water",0,.6),pr(!1),A.beam=0,A.expo=2.6,Cs({moon:.2,spill:0,amb:.7}),ke.on=!1,ke.k=0,fi(),qt("jeep"),ge.bow=ge.bowTo=.15,Va(60.05,-1.44,.9,{y:-.4,gain:.59,lit:.5});let e=!0,t=!1,i=0;(async()=>{for(;e;)N("jeep",{via:"head",g:.85}),await R(3.6)})(),(async()=>{for(;e;)v.shake=ac(v.shake,.05+Cf()*.07),await R(.35+Cf()*.5)})();let a=s=>{ji.view.uniforms.pass.value=s},r=async(s=1)=>{for(let o=0;o<=1;o+=.022)i=s*Yt(o*xa)**2,a(i),ji.view.uniforms.lx.value=-.1+1.2*o,A.beamAt.set(58.7+2.7*o,1.75,-.55),A.beamAim.set(60.05,1.12,-1.42),A.beam=A.beamTo=i*.8,await R(.03);a(0),A.beam=A.beamTo=0};ji.wetk.value=0,n&&await DC(),await Qe(0,1.2),oe("Sergeant was driving. He kept looking in the mirror, at the seat across from me.",4),await r(),await R(1.2),Yy(1.6,3),await r(),await R(.6),await oe("We drove past our bunk, and the third door, to the medical centre.",2.8),re.it.on=!1,ji.wetk.value=1,N("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),N("drip",{at:[60,.6,-1.3],g:1}),await oe("When I looked back at Rahim, his seat was empty, and soaking wet.",3.6),await Qe(1,1.4),e=!1,ji.visible=!1,await R(.4)}async function UC(){se.cold=!0,await oe("His hand was cold.",2.2),be("night",.1,1),F.see=!0,F.tapped=!1,jt("Tap Ravi to wake him",G(Xt.x,.66,Xt.z),{words:.4}),await ic(()=>F.tapped),F.see=!1,it(),N("cloth",{at:[Xt.x,.6,Xt.z],g:1.1}),ye([18,60,18]),v.jolt=.12,oo("y_ravi",.6),await R(.5),N("cloth",{at:[Xt.x,.6,Xt.z],g:1.2,rate:.9}),ye([24,50,24]),v.jolt=.16,await R(1.7),sn.work=G(0,.42,.4),Te(sn.x,1.02,sn.z,1.1),sn.up=-.95,sn.turn=.55,await R(1.3);let n=!0;(async()=>{for(let i=0;n;i+=.03)sn.turn=.55+.3*Yt(i*4.2)*ac(0,1-i/2.4),await R(.03)})(),await oe("I looked at the medic. He shook his head.",3.4),n=!1,sn.up=-.1,sn.turn=0,ft("kneel",1.2),await R(1),bn();let e=df(0,0),t=ae.ravi_slump.geometry;if(e){Object.assign(ut.other,{p:[e.at.x-.17,.6,e.at.z-.3],at:[e.palm.x,e.palm.y,e.palm.z]});let i=(a,r)=>{let s=df(a,r);se.at.copy(s.at),se.arm.copy(s.arm),se.lone=r>.02||a>.9?{at:s.palm.clone().addScaledVector(s.along,-.023),along:s.along}:null};se.on=!1,se.k=0,i(0,0),A.beamTo=.62,b.point=se.at,ft("other",1.6),await oe("His other hand was closed around something.",2.6);for(let a=1;a<=26;a++)i(a/26,0),await R(.03);F.open=!0,F.tapped=!1,jt("Tap his hand to open it",()=>nl()[0],{words:1.6}),await ic(()=>F.tapped),F.open=!1,it();for(let a=1;a<=40;a++)i(1,lt(a/40)),await R(.03);ye(14),await R(.8)}else{let i=G(.117,.112,1.107),a=G(.62,.42,.62).normalize(),r=G(0,1,0);r.addScaledVector(a,-r.dot(a)).normalize();let s=xa*.94,o=l=>{se.arm.copy(a),se.at.copy(i).addScaledVector(a,-.018),se.up.copy(r).applyAxisAngle(a,l)};t.setDrawRange(0,t.parts[1]),Object.assign(se,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),o(0),A.beamTo=.5,ft("other",1.6),await oe("His other hand was closed around something.",2.6);for(let l=1;l<=26;l++)o(s*lt(l/26)),await R(.03);se.show=[!0,!1],F.open=!0,F.tapped=!1,jt("Tap his hand to open it",()=>nl()[0],{words:1.6}),await ic(()=>F.tapped),F.open=!1,it();for(let l=1;l<=34;l++)se.open=lt(l/34),await R(.03);ye(14),await R(.8)}if(e&&se.lone){let i=se.lone,a=G(0,0,0).crossVectors(i.along,df(1,1).up).normalize().multiplyScalar(.0125);a.dot(se.arm)<0&&a.negate(),await oe("It was his match.",1.9),await Ob(()=>({p:i.at.clone().add(a),d:i.along.clone()})),i.beside=a,bn(),await R(.7),await oe("It was as long as mine.",2.6)}else await oe("His match. It was as long as mine.",3.2);await oe("He never broke one. He just wanted me to go first.",4),await Qe(1,1.8),se.lone=null,se.on=!1,se.k=0,df(0,0),b.point=null,t.setDrawRange(0,t.parts[0])}var{random:Lf,max:Lh,min:oc,abs:Gb,PI:wm,sin:sc,cos:nv,atan2:kf,hypot:FC}=Math,Vb=G(0,1,0),rl=[.2,1,.15],Re={};async function Ni(n,e=.45,t={}){let i=await Vn(n,"Ravi",{at:Re.voice||rl,g:2.1,wet:.15,ref:1.2,face:!!A.pose,...t},e);A.voice=i,await R(i.len+e),A.voice=null}var qr=async(n,e=.35)=>{let t=await Vn(n,"You",{via:"head",g:1},e);await R(t.len+e)},Dh=(n,e=!0)=>{b.flash=n,R(.1).then(()=>{b.flash=n*.75}),R(.22).then(()=>{b.flash=Lh(b.flash,n*.9)}),e&&N("thunder"+(Lf()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Wb=n=>{Object.assign(b.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Qy=()=>Go(-.068+.03*Re.k,-.132+.007*Re.k,-.43);function OC(){let n=()=>(Re.lit?G(-.42,.9,-.05):G(-.92,.34,-.12)).normalize().transformDirection(ne.matrixWorld);A.stick=1,Tn(()=>{let e=A.at.clone().addScaledVector(n(),-.046);return A.base=e,{at:e,up:Re.lit?G(.75,.55,.35).transformDirection(ne.matrixWorld):G(-.3,1,.2),sx:Re.lit?.44:.3,sy:Re.lit?-.56:-.46,sz:Re.lit?-.12:-.02}},"pinch","i")}var BC=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,a=!1;return{move(r,s){t||!Re.strike||(i=Lh(i,Math.hypot(r-n.x0,s-n.y0)/e),Re.k=.8-1.65*Ut(i),!a&&i>.18&&(a=!0,N("strike",{at:[.95,.95,.45],g:1,rate:.95+Lf()*.1}),ye(10)),i>=1&&(t=!0,Re.struck=!0))},up(r){if(!(t||!Re.strike)){if(Re.k=.8,X.assist&&!r?.cancelled){t=!0,a||N("strike",{at:[.95,.95,.45],g:1}),Re.struck=!0;return}r?.cancelled||!a||(Re.tries++,A.flame=.95,ye(12),ki("Swipe farther across the box",1/0))}}}};Fo([{id:"strike",when:()=>A.on&&Re.strike,hit:()=>.001,grab:BC},{id:"draw",when:()=>A.on&&Re.draw,hit:()=>.001,grab:n=>{let e=r=>{let s=xs(r),o=Zs(s);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Re.pick>=0||t[i]>86)return Re.pick<0&&ki("Touch either red match head",1/0),{move(){},up(){}};Re.pick=i,qC(i),ye(8),it();let a=r=>{Re.pulled=Lh(Re.pulled,r),se.pull[i]=Re.pulled};return Re.pulled=0,se.pull[1-i]=0,{move(r,s){Re.draw&&a(Ut(FC(r-n.x0,s-n.y0)/oc(96,innerHeight*.13),0,.98))},async up(r){if(Re.draw){if(r.cancelled){se.pull[i]=Re.pulled=0,Re.pick=-1,bn(),ki("Touch either red match head",1/0);return}for(;Re.draw&&Re.pulled<1;)a(oc(1,Re.pulled+.08)),await R(.03)}}}}}]);async function _m(){for(let o in Re)delete Re[o];Object.assign(Re,{k:.8,tries:0}),m.phase="hut";let n=_h(),e=!1;if(await Mi("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ve(()=>e,14),e!=="yes")return;pf(),qo(!0),jn(nt.mesh.material,.46,.38,.33),Object.assign(A,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),On("lean"),Wb({moon:.3,spill:.22}),Object.assign(b.L,b.T),qt("hut"),be("fan",0,.1),be("zinc",1,1.2),be("water",.35,1.2),be("rain",.7,1),be("rainOut",0,.1),be("night",.8,1),v.onStep=()=>A.on&&N("mud"+(Re.step=((Re.step||0)+1)%3),{at:[v.p.x,.05,v.p.z],g:.9}),await Qe(0,1.5),await oe("My buddy Ravi and I told Sergeant we were going to pee. Then we went across the drain, to smoke in the range hut.",4.2),await Ni("h_light",.3),A.box=!0;for(let o=0;o<=12;o++)A.boxK=o/12,await R(.03);A.at.copy(Qy()),Re.lit=!1,OC(),Re.strike=!0;let t=q.now,i=!1;for(;!Re.struck;)A.at.copy(Qy()),!i&&q.now-t>.6&&!Re.tries&&(i=!0,jt("Swipe across the box",()=>A.at,{first:0,words:1})),await Ve(()=>Re.struck,.001);Re.strike=!1,it(),N("flare",{at:[.9,1,.45],g:1.1}),ye([10,20,30]),A.flame=1.6,A.flameTo=1,Re.lit=!0,A.expo=2;let a=Qy(),r=G(.375,.925,.285);await R(.45);for(let o=1;o<=40;o++)A.at.lerpVectors(a,r,lt(o/40)).y+=.05*sc(o/40*wm),o===8&&(A.box=!1),await R(.028);await R(.2),A.emberTo=1,N("puff",{at:rl,g:.5,rate:1.5}),await R(.7),A.emberTo=.5;let s=G(.6,1,.33);for(let o=1;o<=24;o++)A.at.lerpVectors(r,s,lt(o/24)),await R(.03);N("puff",{at:rl,g:.8}),await oe("One match, two cigarettes. Two matches left in the box.",3.2),A.flameTo=.55,await R(.25),A.flame=0,A.flameTo=0,N("fizz",{at:[.6,1,.3],g:.8}),A.stick=0,bn(),await R(.2),On(""),await R(.3),On("sit"),A.expo=2.5,N("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])b.tubeF=o,b.L.tube=b.T.tube=1,await R(.07);N("tap",{at:[-.3,.6,.5],g:.9}),await R(.3),b.tubeF=1,await R(.3),Jb(),Nh(...VC,{gain:.07,dead:.95}),Re.flash=!0,A.smile=.35,A.tilt=.035,A.arm=-.22,A.brow=.3,A.glance=.38,v.grab||Te(...ae.hutphone.position.toArray(),1.1),await R(.8),await qr("y_phone",.25),A.smile=.7,A.arm=-.5,await Ni("h_phone",.5),A.glance=0,YC(),await R(.4),A.smile=0,A.brow=.5,A.tilt=-.07,A.rub=0,await oe("Ravi\u2019s right shoulder was hurt. He hid it, so that he could go home tomorrow. I carried his gun for him.",4.8),await qr("y_gun",.25),A.smile=.8,A.brow=-.2,A.tilt=.05,await Ni("h_stupid",.7),A.smile=.35,A.brow=.5,A.nod=.1,await Ni("h_thanks",.8),A.nod=0,A.emberTo=1,N("puff",{at:rl,g:.5}),await R(1),A.emberTo=.45,A.smile=.85,A.arm=-.5,await Ni("h_sunday",.8),sl(),Re.flash=!1,await qb(),await Yb(),await Zb(),await Kb(),await $b()}async function qb(){A.smile=.3,A.brow=.4,A.arm=-.3,await Ni("h_door",.2),await qr("y_dont",.2),GC(),A.tilt=.05,await Ni("h_last",.3),ev(0),await qr("y_then",.2),A.smile=0,A.brow=.2,A.glance=.3,await Ni("h_found",.4),ev(1),A.glance=0,A.brow=.6,A.arm=-.6,A.tilt=-.06,be("zinc",.55,1),be("night",.3,1),HC(),await Ni("h_face",.6),ev(2),await qr("y_third",.3),A.smile=.1,A.brow=.1,A.glance=-.42,await Ni("h_third",.5),A.glance=0,await qr("y_shut",.3)}var VC=[-9.2,-12.2],Xb=[[-7,-9.4],[-4.8,-6.65],[-3.05,-4.3]];function Nh(n,e,t={}){Object.assign(re.it,{on:!0,x:n,z:e,yaw:Math.atan2(ne.position.x-n,ne.position.z-e),y:0,lit:.5,warm:0,gain:.1,rx:0,rz:0,dead:.9,shine:0,...t}),ae.fig_it.layers.enable(1),b.stay=!0}var sl=()=>{re.it.on=!1,b.stay=!1};async function ev(n){Re.near>n||re.it.on||(Re.near=n+1,Re.flash=!0,Nh(...Xb[n]),ge.bow=ge.bowTo=.9,await R(.05),Dh([.5,.6,.75][n],n>1),await R(.42),X.sway||await Ve(()=>Me.flash.value<.09,3),sl(),Re.flash=!1)}async function HC(){if(re.it.on)return;let[n,e]=[-2.55,-2.72],t=q.now,i=()=>nv(v.yaw+v.ox-kf(v.p.x-n,v.p.z-e));Re.flash=!0,Nh(n,e,{gain:.075,dead:.95,shine:.3}),ge.bow=ge.bowTo=.9,await R(4.6),ge.bowTo=0,pt(.14,1.2),ye([14,300,14]),await Ve(()=>!A.on||i()>.992||q.now-t>9),pt(0,.8),sl(),Re.flash=!1}async function GC(){Re.watch=!0,Re.near=0;let n=9,e=0,t=0,i=0;pr(!0),A.beamTo=1.35,N("torch",{via:"head",g:.7}),ye(8),R(.9).then(()=>{Re.watch&&jt("Drag to shine your torch outside",null,{words:.2,secs:6})});let a=(r,s,o)=>nv(v.yaw+v.ox-kf(v.p.x-r,v.p.z-s))>o;for(;Re.watch&&A.on;){if(await R(.05),Re.flash){n=0;continue}let[r,s]=Xb[oc(Re.near,2)],o=a(r,s,.84);if(re.it.on){if(a(r,s,.972)&&Gb(v.oy+v.pitch)<.45?(e+=.05,e>.12&&!t&&(t=1,it(),ye([12,50,20]),N("heart",{via:"head",g:.5}),pt(.16,.1))):!o&&e&&(e=9),e>(X.sway?.85:1.3)){Re.near++;for(let l of[.2,1.2,.1,0,0])A.beamTo=l,A.beam=l,await R(.05);sl(),N("torch",{via:"head",g:.4}),await R(.22),A.beamTo=1.35,pt(0,1.5),e=t=0,n=-1.2}}else{n=o?oc(n,0):n+.05,i=o?i+.05:0;let l=i>2&&Re.near<3;if(l){i=0;for(let c of[.3,1.1,.1,0,0,0])A.beamTo=c,A.beam=c,await R(.05);N("torch",{via:"head",g:.4})}(l||n>.7)&&Re.near<3&&Re.watch&&(Nh(r,s,{gain:.05,dead:.9}),ge.bow=ge.bowTo=.9,e=t=0),l&&(await R(.2),A.beamTo=1.35,v.grab||Te(r,1.1,s,.8))}}sl(),pt(0,.8)}async function Yb(){Re.watch=!1,it();for(let n of[.3,1.1,.1,.6,0])A.beamTo=A.beam=n,await R(.07);pr(!1),N("torch",{via:"head",g:.5,rate:.9}),Re.listening=!0,A.smile=.2,A.glance=-.42,be("zinc",.3,.5),be("rain",.25,.5),await ft("field",1),await R(.6),Nh(-.35,-3.3,{shine:.8}),ge.bow=ge.bowTo=1,Dh(1),ye(22),await R(.5),ge.bowTo=0,b.flash=.8,await R(.5),b.flash=.9,ye([14,60,30]),await R(.55),X.sway||await Ve(()=>Me.flash.value<.09,3),sl(),await R(.6),await qr("y_people",.1),pr(!0),A.beamTo=1.35,N("torch",{via:"head",g:.7}),v.grab||Te(-.35,.9,-3.3,1.2),A.glance=-.3,await Ni("h_where",.4),Dh(.8),await R(.9),pr(!1),N("torch",{via:"head",g:.5,rate:.9}),Gr(),ft("talk",.8),A.glance=0,be("zinc",1,.8),be("rain",.7,.8),Re.listening=!1,await R(.8)}async function Zb(){A.smile=0,A.brow=.4,await qr("y_plank",.3),A.glance=.6,await Ni("h_twenty",.4),A.glance=0,await oe("There were only two old planks over the drain. The rain was filling it up.",4),await qr("y_first",.2),A.brow=-.3,await Ni("h_first",.15),await qr("y_you",.15),A.brow=.6,A.smile=.4,await Ni("h_draw",.4),A.glance=-.8,A.arm=-.7,b.tubeF=.25,N("cloth",{at:rl,g:.6}),N("tap",{at:rl,g:.6,rate:1.9,delay:.7}),await oe("He turned away to break it.",2.4),b.tubeF=.7,A.glance=0}async function Kb(){let n=G(.62,.84,.16),e=0;A.glance=0,A.brow=.2,b.tubeF=.42,v.drawn=!1,ft("draw",1.5),Object.assign(se,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),se.hold=()=>{let r=Wo(e,!0);se.at.copy(r.at).addScaledVector(r.arm,-.018),se.arm.copy(r.arm),se.up.copy(r.arm).cross(Vb).normalize().lerp(Vb,1-e)},N("cloth",{at:rl,g:.5});for(let r=1;r<=24;r++)e=lt(r/24),await R(.03);WC(),await R(1.9),Re.draw=!0,Re.pick=-1,Re.pulled=0,R(.6).then(()=>{Re.draw&&Re.pick<0&&jt("Pull out one match",()=>xs(0).lerp(xs(1),.5),{first:0,words:1.2})}),await Ve(()=>Re.pulled>=1),Re.draw=!1,it(),A.gaze=se.at,v.drawn=!0;let t=Re.pick,i=xs(t);se.show[t]=!1,ye(16),N("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let a=Go(.015,-.024,-.38);A.at.copy(i),A.base=null,XC();for(let r=1;r<=20;r++)A.at.lerpVectors(i,a,lt(r/20)),await R(.03);se.pull[1-t]=-.9,await R(.5),N("cloth",{at:rl,g:.4});for(let r=23;r>=0;r--)e=lt(r/24),r===15&&(se.on=!1,se.k=0,se.hold=null,se.show=[!1,!1]),r<=15&&Wo(e,!1),await R(.03);A.gaze=null,await oe("I got the long one. So I went first.",2.2),await Ni("h_lucky",.3),A.gaze=G(.52,.3,.3),R(1).then(()=>{A.gaze=null}),await oe("He closed his hand over the other one. He didn\u2019t show me.",3.4);for(let r=1;r<=14;r++)A.at.lerpVectors(a,Go(.12,-.42,-.3),lt(r/14)),await R(.03);A.stick=0,bn(),N("cloth",{via:"head",g:.3}),se.show=[!1,!1],se.on=!1,se.k=0,se.hold=null,Wo(0),await ft("hut",1.2)}async function WC(){let n=()=>ne.position.clone(),e=G(3.6,1.3,-3.4),t=q.now,i=()=>!se.on||v.drawn||Re.pick>=0;A.gaze=se.at,await Ve(i,1.5);for(let a=0;!i()&&(A.gaze=n(),await Ve(i,a?1.6+Lf()*1.8:1.3),!i());a++)A.gaze=a%2?se.at:e,A.glance=a%2?0:.1,await Ve(i,a%2?.7:.55),A.glance=0;v.drawn||(A.gaze=se.at)}var qC=n=>Tn(()=>({at:xs(n).add(G(0,.001,0)),up:G(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),XC=()=>{A.stick=1,Tn(()=>{let n=G(-.3,.95,.05).normalize().transformDirection(ne.matrixWorld);return A.base=A.at.clone().addScaledVector(n,-.046),{at:A.base,up:G(1,.25,.35).transformDirection(ne.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},YC=()=>{v.grab||Te(.19,.99,.2,1.25)};async function Jb(){for(;A.on&&A.pose==="sit"&&b.T.tube&&(await R(5+Lf()*6),!!b.T.tube);)Re.listening||(b.tubeF=.25,await R(.07),b.tubeF=1,await R(.09),b.tubeF=.5,await R(.05),b.tubeF=1)}async function ZC(){for(let n=0;n<3.2&&A.on;n+=.03)G1(n<.3?n/.3:n<1.5?1:1-lt((n-1.5)/1.7)),await R(.03);G1(0)}async function $b(){N("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),$e("(A whistle, from the track.)","",2,2),A.smile=0,A.brow=-.6,A.glance=.65,await R(1.1),v.grab||Te(4,1.1,-5,1.6),await xt("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),b.T.tube=0,b.tubeF=0,N("torch",{at:[-.3,.6,.5],g:.9}),A.emberTo=A.ember=0,A.torch=!1,On(""),Re.phase="cross",v.breath=2.4,A.expo=3,await ft("hutout",1.1),be("zinc",.35,.6),be("rain",1.6,.4),be("water",1.1,.4),A.beamAt.set(3.6,1.35,-2.1),A.beamAim.set(4.3,.05,-2.3),A.beamTo=1.4,await oe("Ravi was right behind me.",2),await ft("plank",1.4),N("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await ft("across",1.5),Dh(1.2,!1),N("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let r of[3.2,2.4,2.9,1.7])b.flash=r,await R(.09);N("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),$e("(Behind you, wood snaps.)","",2.4,2),v.shake=.5,ye([30,40,60]),A.beamTo=0,Pf(!0),await R(1.1),Re.voice=[4.1,-.7,-1.9];let n=v.ox,e=()=>Gb(v.ox-n)>.2,t=()=>Math.cos(v.yaw+v.ox-Math.atan2(v.p.x-4.1,v.p.z+1.9))>.45,i=Ni("h_lee1",.6,{g:2.4,ref:1.8});i.then(()=>{!t()&&!e()&&jt("Drag to look back",null,{words:.1,secs:7})}),await Ve(()=>t()||e(),4.6),!t()&&e()&&(v.lock=!0,Te(4.1,-.35,-2.2,1.5,!0),v.glance.on=!0,await Ve(t,2.6),v.lock=!1),await i;let a=t();a&&(it(),ZC(),Te(4.1,-.35,-2.2,1.1),await oe("The lightning was so bright, I couldn\u2019t see anything.",1.9)),await Ni("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),it(),a&&(m.sawDrain=!0,Te(4.1,-.35,-2.2,.6),await oe("When I could see again, Ravi wasn\u2019t there.",2.8)),ft("flee",9),await oe("He shouted my name twice. I don\u2019t think anybody else heard.",3.4),await oe("I told myself he was telling me to run.",3.1),await oe("I was scared. So I ran.",2.4),pt(.2,.6),await $C()}function KC(){let n=new Vt,e=[26,26,27],t=(i,a,r,s,o,l=0,c=e,u=8)=>{let f=tn([[0,-a/2,0],[0,a/2,0]],i,c,u);f.position.set(r,s,o),f.rotation.x=l,n.add(f)};return t(.008,.24,0,.47,0),t(.024,.3,0,.22,0,0,[32,32,33],10),t(.026,.2,0,-.03,0,0,e,4),t(.008,.15,0,0,.055),t(.007,.05,0,.07,.035,wm/2),t(.007,.05,0,-.07,.035,wm/2),t(.017,.15,0,0,-.085,1.25,e,4),t(.015,.1,0,-.1,-.055,1,e,4),t(.024,.27,0,-.27,-.012,.06,[32,32,33],4),n.traverse(i=>{i.layers.set(1),i.frustumCulled=!1,i.material&&ii(i.material)}),qe.add(n),n}var xm,Hb=0;function tv(n){let e=++Hb;if(!n){xm?.forEach(s=>{s.p.root.visible=!1,s.gun.visible=!1});return}if(!ct.men.length)return;xm||=ct.men.slice(0,4).map(s=>({p:s,gun:KC()}));let t=G(ke.x-v.p.x,0,ke.z-v.p.z).normalize(),i=G(-t.z,0,t.x),a=v.p.clone(),r=q.now;xm.forEach((s,o)=>Object.assign(s,{d:[1.95,2.45,3.1,3.7][o],s:[-.68,.8,-.82,.98][o],off:[6.4,5.4,4.2,3.4][o],yaw:kf(t.x,t.z)+[1.9,-1.7,.5,-.6][o],n:Lf()*6})),(async()=>{let s=q.now;for(;e===Hb;){let o=q.now-r,l=q.now-s;s=q.now,xm.forEach((c,u)=>{let f=Lh(0,o-c.off),h=oc(1,f*1.6),p=a.clone().addScaledVector(t,c.d+f*2.1).addScaledVector(i,c.s+f*(c.s<0?-.35:.35)),d=c.p,x=h?0:Lh(0,sc(oc(1,Lh(0,(o-.3-u*.5)/1.1))*wm));d.hut||d.place(!0),d.root.visible=c.gun.visible=f<2.6,!(f>=2.6)&&(h&&(c.yaw+=Math.atan2(sc(kf(t.x,t.z)-c.yaw),nv(kf(t.x,t.z)-c.yaw))*oc(1,l*6)),d.root.position.set(p.x,0,p.z),d.root.rotation.set(0,c.yaw,0),c.phase=(c.phase||c.n)+l*9*h,d.pose(g=>{rr({bow:.1+.35*x,lean:.1*h+.008*sc(o*2+c.n),sway:.4*sc(o*.7+c.n),turn:h?0:.3*sc(o*.5+c.n),go:h,phase:c.phase})(g);let y=1.1-.3*x+.015*sc((c.phase||0)*2)*h;g.arm("R",G(-.13,y,.25),G(-.7,-1,-.2)),g.palm("R",G(.7,.3,.55),G(.4,-.2,.8)),g.fingers("R",.9,1,.9,.4),g.arm("L",G(.15,y+.17,.27),G(.8,-1,-.1)),g.palm("L",G(-.6,.5,.5),G(-.5,-.3,.8)),g.fingers("L",.9,1,.9,.4),c.y=y}),d.root.updateMatrixWorld(),c.gun.position.set(.01,c.y+.09,.315).applyMatrix4(d.root.matrixWorld),c.gun.quaternion.copy(d.root.quaternion).multiply(JC),d.look.set(.12,0,0),d.each(g=>{g.grin.value=0,g.gain.value=.36,g.probe.value.set(.9,.1,.3),g.soaked.value=.9}))}),await R(.016)}})()}var JC=new Ht().setFromEuler(new Ka(0,0,-1.02));async function $C(){for(let a=0;a<7;a++)N("mud"+a%3,{via:"head",g:.7,delay:a*.27});await Qe(1,.5),await R(1.5),Re.voice=null,qt("track"),ke.on=!0,Object.assign(ke,{x:v.p.x+4.4,y:1.62,z:v.p.z-.9}),ke.k=1,fa(v.p.x+3,v.p.z-.62,{aim:G(v.p.x+2,.9,v.p.z+.5),wet:!0,lit:1.25,pace:1.4}),b.beam=null,A.beamAt.set(v.p.x-1.5,1.75,v.p.z+.5),A.beamAim.set(v.p.x+2.4,1.35,v.p.z-.52),A.beamTo=.6,tv(!0);for(let a=0;a<4;a++)N("clack",{at:[v.p.x+1.4,.4,v.p.z+.5-a*.4],g:.5,delay:.3+a*.5,rate:.8});await Qe(0,.6),$e("(Back at the track. Everybody is grabbing a rifle. Goh has the machine gun.)","",2.4,2),await R(1.2);let n=[v.p.x+2.2,1.6,v.p.z-.5];ve.aim.set(v.p.x+2.4,1,v.p.z-1.2),await xt("s_count",n,.15,{ref:3}),ve.aim.set(v.p.x+1,.15,v.p.z-.1),ve.face=v.p.clone(),di([v.p.x+1.75,v.p.z-.38]),ye(12),v.grab||Te(v.p.x+1.75,1.5,v.p.z-.38,1.2),await xt("s_here",n,.1,{ref:3}),pt(0,1),await oe("I hadn\u2019t seen Ravi cross. If I told Sergeant that, he\u2019d know we\u2019d been smoking. Ravi had to be right behind me.",3.6);let e=!1;(async()=>{for(;!e;)await Ve(()=>e,6),e||await xt("s_here",n,.1,{ref:3})})(),await ni([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"},{t:"Look back for him first",id:"look",act:!0}])==="look"&&(e=!0,Te(v.p.x-2,1.3,v.p.z+.2,.7),await R(.9),$e("(Only rain. Nobody\u2019s there.)","",1.2,2),await R(1.6),Nh(v.p.x-3.1,v.p.z+.42,{gain:.07,dead:0}),ge.bow=ge.bowTo=1,ye(18),Dh(.75,!1),await R(.95),await oe("Somebody was behind me in the rain. I thought it must be Ravi.",2.8),sl(),Gr(),e=!1,await xt("s_here",n,.1,{ref:3}),Te(v.p.x+1.75,1.5,v.p.z-.38,.7),await R(.4),m.looked=!0,Qa("track")),e=!0,m.lied=!0,ye(20),await qr("y_here",.25),He(.35,.3),Object.assign(re.ravi,{on:!0,x:v.p.x-.7,z:v.p.z-.12,yaw:1.4,y:0,lit:.9,warm:0,gain:.16,rx:0,rz:0,dead:.25,shine:.9}),ae.fig_ravi.layers.enable(1),b.stay=!0,b.beam=null,N("mud1",{at:[v.p.x-.8,.1,v.p.z-.1],g:1}),be("rain",.5,.2),be("night",.1,.2),await R(.6),N("inhale",{at:[v.p.x-.35,1.55,v.p.z-.06],g:1.1,ref:.5}),N("drip",{via:"head",g:.7,delay:.7}),$e("(Somebody is breathing, right behind you.)","",2.8,2),await R(1.3),jt("Turn around",null,{words:.3});let i=()=>{let a=v.yaw+v.ox,r=Math.atan2(-(re.ravi.x-v.p.x),-(re.ravi.z-v.p.z));return Math.cos(a-r)>.86};await Ve(i,5)||Te(re.ravi.x,1.45,re.ravi.z,1.5),await Ve(i,4),it(),ye([14,60,14]),re.ravi.yaw=Math.atan2(v.p.x-re.ravi.x,v.p.z-re.ravi.z),N("heart",{via:"head",g:.6}),pt(.26,.1),await R(1.5),Dh(.5,!1),await R(.35),A.beamAt.set(v.p.x+.9,1.75,v.p.z-.5),A.beamAim.set(re.ravi.x,1.5,re.ravi.z),A.beamTo=.17,Object.assign(re.ravi,{gain:.44,lit:.85,dead:0,shine:0}),pt(0,.6),be("rain",1.6,.8),be("night",1,.8),await R(.9),$e("(Ravi. Soaking wet.)","",2.6,0),N("cloth",{at:[re.ravi.x,1,re.ravi.z],g:.8}),N("clack",{at:[v.p.x+.3,.6,v.p.z],g:.8,rate:.8,delay:1}),await R(2.9),await xt("s_eight",n,.2,{ref:3}),He(1,1),await Qe(1,.8),tv(!1),fi(),ae.fig_ravi.layers.disable(1),re.ravi.on=!1,b.stay=!1,ke.on=!1,ke.k=0;for(let a=0;a<8;a++)N("mud"+a%3,{via:"head",g:.6-a*.05,delay:a*.26});vm(),await R(.5),await oe("He picked up the last rifle and ran behind me. I never asked him how he got across.",3.8)}var jb=()=>{tv(!1),fi(),A.on&&vm()},Qb=()=>Re.strike?A.at.clone():Re.draw?xs(0).lerp(xs(1),.5):null;function vm(){jn(nt.mesh.material),sl(),Gr(),se.hold=null,se.on=!1,se.k=0,qo(!1),v.onStep=null,v.breath=1,ti(null),bn(),A.stick=0,A.box=!1,A.near=A.extra=!1,A.mid=null,A.beam=A.beamTo=0,b.tubeF=1,On(""),be("zinc",0,.4),be("rain",1,.6),be("rainOut",1,.4),be("night",1,.6),be("fan",1,.6),Object.assign(b.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(b.L,b.T)}async function e3(n){for(let t in Re)delete Re[t];Object.assign(Re,{k:.8,tries:0}),m.phase="hut",await _h(),pf(),qo(!0),jn(nt.mesh.material,.46,.38,.33),Object.assign(A,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),On("sit"),Wb({tube:1}),Object.assign(b.L,b.T),qt("hut"),be("fan",0,.1),Me.shut.value=0,Jb(),n==="tale"&&(await qb(),n=0);let e=[Yb,Zb,Kb,$b];for(let t of e.slice(n))await t()}var Xr=n=>document.querySelector(n),Df=()=>{},n3=n=>{Df=n},Sm={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said that was impossible. He\u2019d just been home for dinner. In our bunk, his bed was empty. It was soaking wet.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me twice, and he called me twice. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found Ravi. In our bunk, his bed was empty and soaking wet. That phone had one wire. It could never have been a wrong number.","You let him answer the phone, both times."],both:["Both of us","Sergeant went back for his buddy after nine years. I went back for mine after nearly three hours. We were both too late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]},jC={match:" By then you knew which one was Ravi, because of the match.",asked:" You\u2019d asked them both, and only one of them sounded like Ravi.",none:" You never asked them anything first."};function QC(n){let e=r=>X.ways.includes(r),t=r=>X.found.includes(r),i=m.askedBefore||m.asked?.size||m.caught,a={wrong:i?null:["I never asked either of them anything.","retry"],nobody:i||m.first==="let"?null:["I never asked either of them anything.","retry"],present:m.thrice?["He asked me three times. I could have told him the truth.","retry"]:["I was awake both times. I could have climbed down.","retry"],both:[m.first==="let"?"I was awake the first time it rang. I could have climbed down.":m.forcedDown?"The first time, he stopped me. I should have fought harder.":"I only believed him the second time he called.","retry"]}[n];return m.lost?["I was right next to him. I should have fought harder.","rangeAgain"]:a||[[!e("match"),"I still had my match. I never thought to ask about his.","retry"],[!e("tin"),"I never opened the tin in Ravi\u2019s locker.","bunkAgain"],[!e("third"),"There was one door I never tried.","bunkAgain"],[!t("present"),"He offered to answer the phone for me. I wonder what he would have said.","retry"],[!t("wrong")&&!t("nobody"),"I keep thinking about it. What if I\u2019d believed the one next to me?","retry"],[!t("both"),"If he\u2019d had to call me twice, would we still have made it?","retry"]].filter(r=>r[0]).map(r=>r.slice(1))[0]||["","retry"]}var t3={seven:"0% 0%",both:"100% 0%",present:"0% 100%",nobody:"100% 100%",wrong:"50% 100%"},bm=new Map;function e6(n,e){if(n.querySelector(".still")?.remove(),!t3[e])return;let i=document.createElement("div");i.className="still",i.setAttribute("aria-hidden","true"),i.style.backgroundPosition=t3[e];let a=e==="wrong"?"sunday":"epilogues";a==="sunday"&&(i.style.backgroundSize="100% auto"),n.querySelector("article").prepend(i),bm.has(a)||bm.set(a,fetch("assets/"+a+".webp?v=6490c9113b").then(r=>{if(!r.ok)throw Error(a);return r.blob()}).then(r=>URL.createObjectURL(r))),bm.get(a).then(r=>{i.style.backgroundImage="url("+r+")"}).catch(()=>{bm.delete(a),i.remove()})}function t6(){return m.waited?["I held on until I couldn\u2019t hear him breathing. I never called for anybody.","The second time, you stayed on the line and said nothing."]:m.first==="let"?["He called twice. The first time, I let someone else answer. The second time, I heard him beg me to stay.","You let him take the first call and hung up on the second."]:m.missedSecond?["I can still hear that phone ringing. I waited for it to stop.",m.forcedDown?"He ended the first call. You let the second one ring.":"You hung up once and let the second call ring."]:m.forcedDown?["The first time, he cut the line. The second time, I put the phone down myself.","He ended the first call. You ended the second."]:Sm.nobody.slice(1)}function zh(n){if(m.ended)return;m.ended=!0;let[e]=Sm[n],[t,i]=n==="present"&&m.thrice?["The medic went to the hut and found nobody. On Monday they found Ravi, hidden behind the sandbags. In our bunk, his bed was empty and soaking wet.","You told Sergeant three times that Ravi was here."]:n==="nobody"?t6():n==="both"&&m.lost?["Sergeant went back for his buddy after nine years. I went back the same night, but I was still too slow. We were both too late.","You got Sergeant the first time Ravi called. In the dark, Rahim stopped you twice, and Ravi ran out of time."]:n==="seven"&&(m.slow||m.again)?["Ravi was in hospital for two months. He still limps. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.",Sm.seven[2]+(m.drain?" At the range you followed the wrong voice, and he waited longer.":m.slow?m.slowBy==="grip"?" At the range you let go of his hand, and he waited longer.":m.slowBy==="run"?" At the range you stood still, and he waited longer.":" In the dark Rahim stopped you once, and Ravi waited longer.":m.again==="wait"?" But you took so long on the phone that he blacked out.":" But you told Sergeant he was here a second time, and he waited longer.")]:Sm[n].slice(1);X.nights++,Eo.includes(n)&&!X.found.includes(n)&&X.found.push(n),X.resume={at:"phone",tin:!!m.tin},ei();let a=X2(n);Gl(!1);let r=Xr("#outcome");e6(r,n),r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=i+(n==="seven"&&jC[m.how]||"");let s=Object.keys(qc).filter(c=>m.noticed?.has(c)),[o,l]=QC(n);Xr("#clues").hidden=!s.length,Xr("#clues ul").innerHTML=s.map(c=>`<li>${qc[c]}</li>`).join(""),Xr("#wonder").textContent=o,Xr("#rangeAgain").hidden=!m.lost;for(let c of r.querySelectorAll("button"))c.classList.toggle("next",c.id===l);Ao("end",{how:n,route:m.how,late:!!m.late,saw:s,ways:[...X.ways]}),Xr("#archive").textContent=Eo.includes(n)?"ENDING "+a+" OF "+Eo.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#"+l).focus({preventScroll:!0})}var Mm=n=>()=>{Xr("#outcome").hidden=!0,n()};Xr("#rangeAgain").onclick=Mm(()=>{X.resume={at:"range",late:!1,first:m.first,knows:!!m.knows,tin:!!m.tin,how:m.how||"none",forcedDown:!!m.forcedDown},ei(),Df(),Tm()});Xr("#retry").onclick=Mm(()=>{X.resume={at:"phone",tin:!0},ei(),Df(),Tm()});Xr("#bunkAgain").onclick=Mm(()=>{X.resume={at:"bunk"},ei(),Df(),Tm()});Xr("#full").onclick=Mm(()=>{Kp(),Df(),Tm()});var Tm=()=>ci.begin?.();var{random:mr,abs:zf,max:cc,min:lo,PI:Oh,atan2:lc,hypot:av,sin:lv,cos:o3}=Math;Gw(ye);var Yr=(...n)=>e=>si(e,n);async function l3(){for(;;){if(!m.ringing||b.held||!Wr()){b.ring=0,await R(.12);continue}N("ring",{at:$i,g:.85,wet:.6}),m.rung=(m.rung||0)+1,!(m.rung%4-1)&&$e(m.rung===1?"(The phone is ringing.)":"(It\u2019s still ringing.)","",2,2),b.ring=1;let n=()=>b.held||!m.ringing;await Ve(n,1.65),b.ring=0,await Ve(n,1.2)}}async function c3(){for(;;)await R(20),(m.phase==="night"||m.phase==="call")&&b.minutes++,m.breaths.length>20&&m.breaths.splice(0,10)}var h3=()=>m.phase==="night"&&!m.busy&&!m.hold&&Wr()&&q.now>m.listen;async function n6(){for(;;)await R(22+mr()*34),await Ve(h3,30)&&Ff(mr()<.5?.5:.9)}function Bh(n,e=.3){m.thunder?.gain(n*m.thunder.full,e);for(let t of m.breaths)t.gain(.5*n,e)}function Ff(n=1){b.flash=n,rn(.11,()=>{b.flash=n*.8}),m.thunder=N("thunder"+(mr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6}),m.thunder.full=.35+n*.4}var Fh=[{lamp:1.25,corr:.5,moon:.42,amb:.5,tube:0},{lamp:1.05,corr:.24,moon:.22,amb:.3,tube:0},{lamp:.92,corr:.13,moon:.12,amb:.18,tube:0}],cv=[{dead:0,shine:0},{dead:0,shine:.22},{dead:.3,shine:.62}];function Ha(n,e){Object.assign(b.T,Fh[n]),e&&Object.assign(b.L,b.T),Object.assign(bh,cv[n])}var Em=(n,e=0)=>{let t=lc(k.x-v.p.x,k.z-v.p.z)+e;return{x:v.p.x+lv(t)*n,z:v.p.z+o3(t)*n}},Uf=()=>G(-.17,-.02,.03).applyMatrix4(ne.matrixWorld).toArray(),ba=(n,e,t)=>{m.wet=1-(m.wet||0),N("step"+m.wet,{at:[n,.05,e],g:t})};function u3(){mt.cantTo=mt.stoop=0,jc("fri"),Eh(),kr(null),tm(),Ub(),jb(),Gr(),kw(),Mw(),Hw(),k0(),yb(),fb(),fi(),Ko(),Dy(),Object.assign(b,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(b.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(bh,cv[0]),Qc([]),ae.receiver.visible=!0,ae.ravicover.visible=ae.kitbag.visible=!0,ae.ravioff.visible=ae.ravishape.visible=!1,Me.sat.value=1,Me.shut.value=0,Me.hut.value=0,m.breaths=[],pt(0),He(1,.5),be("fan",1,.5)}var Gh=()=>cy([1,1,1,1,1,1,1,1]);function Wh(){u3(),$p(),m.breaths=[],m.phase="title",Gl(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,Co([Gh(),El()[0]]),qt("cover"),ki(X.atRoll?"Tap to begin \xB7 Bunk 44, 2230":X.resume?.at==="phone"?`Tap to resume \xB7 ${X.resume.late?"0020":"2350"}`:X.resume?.at==="sunday"?"Tap to replay \xB7 Sunday dinner":X.resume?.at==="ride"?"Tap to replay \xB7 The Land Rover":X.resume?.at==="range"?"Tap to resume \xB7 The range road":X.resume?.at==="dawn"?"Tap to resume \xB7 0700":X.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),$l()}n3(Wh);var Of=()=>{let n=st.sheets[0];n.f=n.to=1,n.bend(),st.top=1},hv=async()=>{},f3=n=>{hv=n};vt.title=async()=>{if(m.phase!=="title"||m.opening)return;m.opening=!0,it(),hv(),Ve(()=>pn.missing,40).then(t=>t&&ki("Some sounds could not load. Captions are on.",6)),N("cover",{at:[1.4,.78,.5],g:.9}),ye(14),Ll(1),Gl(!0),l3(),c3(),n6();let n=!1;$l().then(()=>{n=!0});let e=X.resume;if(await R(1),await Qe(1,.8),await Ve(()=>n&&O1(),2)||(ki("One moment",20),await Ve(()=>n&&O1(),13),it()),e?.at==="phone")return m.tin=!!e.tin,m.forcedDown=!!e.forcedDown,m.askedBefore=!!e.asked,e.truth?k6(e):e.late?Vf(e.late,!0):Bf(!0);if(e?.at==="sunday")return co("wrong");if(e?.at==="ride")return Cm("jeep");if(e?.at==="dawn")return Object.assign(m,{late:!!e.late,slow:!!e.slow,again:e.again||!1,drain:!!e.drain,lost:!!e.lost,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how,forcedDown:!!e.forcedDown}),Me.shut.value=1,S3();if(e?.at==="range")return Object.assign(m,{forcedDown:!!e.forcedDown,again:e.again||!1,late:!!e.late,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how}),Cm();e||X.atRoll?(delete X.atRoll,await i6()):(await _m(),X.resume={at:"bunk"},ei()),sv()};async function i6(){let n=Jp();n&&ki("Tap to move on",5),m.titled=!0,await Mi("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),n||(await oe("Ravi\u2019s right shoulder was hurt. I\u2019d carried the gun for him.",3.8),await oe("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await oe("Behind me, the planks broke. He shouted my name two times. I was scared. I ran.",4.4)),await oe("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6,n)}ci.chapter=n=>{h1(n),Wh(),n&&vt.title()};ci.begin=()=>vt.title();ci.again=()=>{Kp(),Wh()};ci.task=()=>m.phase==="hut"?Re.strike?"Swipe across the matchbox to light a match.":Re.draw?"Pull out one match.":"You\u2019re Tan. Listen to your buddy Ravi.":m.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":m.phase==="night"?"Look around for as long as you like. Tap your bed, above Ravi\u2019s, to go to sleep.":m.pressure?"Swipe his hand away, tap it, or shout for Hafiz.":m.phase==="call"?m.truth?"Tell them the truth.":m.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":m.ringing?"The phone is ringing. Only the range hut can call it.":"You\u2019re in your bed, above Ravi\u2019s. Listen.":m.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";ci.where=()=>m.phase==="hut"?Qb():m.phase==="night"?G(...ut.upper.at):m.phase==="call"&&!b.held&&!m.live&&!m.truth?G(...$i):m.phase==="rescue"?zb():null;ci.face=()=>{let n=ci.where();n&&Te(n.x,n.y,n.z,1,!0)};var Am=n=>mh.find(e=>e.n===n).at,rv={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},zi=(n,e,t=1.1,i=5)=>{ve.aim.set(...e),b.beam||={at:G(...n),to:G(...e),k:0},b.beam.at.set(...n),b.beam.to.set(...e),b.beam.k=t,b.beam.speed=i,b.beam.his=ve.on,Object.assign(ke,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function Vh(n,e,t,i={}){for(let a=0;a<n;a++){let r=a/cc(1,n-1);N("boot"+a%3,{at:e.map((s,o)=>s+(t[o]-s)*r),g:i.g??.75}),await R(i.gap??.42)}}var uv={tan:[0,.96,4.5,-1],wee:[1,.92,5.62,-1],hafiz:[3,-.95,4.72,1],lim:[2,-.9,5.8,1],kumar:[4,-.96,3.55,1],goh:[5,-.92,2.55,1]},a6=()=>Gy(Object.values(uv).map(([n,e,t,i])=>({i:n,x:e,z:t,yaw:i*Oh/2,face:G(0,1.4,t),lit:.9,wet:.75,specs:!n}))),i3=n=>Rs.find(e=>e.i===uv[n][0]);async function sv(){m.phase="roll",b.minutes=1350,b.T.lamp=b.L.lamp=0,b.T.tube=0,Co([Gh(),El()[0]]),Of(),st.sheets.forEach(a=>a.bend()),qt("parade"),ga(""),Gt("stand",{x:.7,z:2.66,follow:!1,gain:.8}),k.yaw=-2.1,k.glance=0,a6(),Me.sat.value=.94,He(.7,.5),fa(-.25,4.35,{aim:G(2.3,.8,5.5),book:!0,wet:!0}),zi([.45,1.55,5],[2.3,.8,5.5],1.1),k.eyes=1,!X.nights&&!m.titled&&await Mi("2230","Bunk 44. Lights out.",2.6),Te(.05,1.34,4.2,1.6),await Qe(0,1.4);let n=X.seen.roll;n||await oe("In the bunk, Sergeant always checked every face himself.",2.4);let e=n?["hafiz","goh"]:["tan","hafiz","kumar","goh"];for(let[a,r]of e.entries()){let s=uv[r],o=[s[1],1.52,s[2]],l=[s[1]>0?.22:-.22,s[2]-.62];v.grab||Te(l[0]+(o[0]-l[0])*.32,1.32,l[1]+(o[2]-l[1])*.32,a?.55:.8),zi([l[0]*1.6,1.42,l[1]+.1],[o[0],o[1]-.03,o[2]],.9,7),di(l),await R(a?.28:.6),xt("s_"+r,rv[r],.05),await R(.62);let c=await Vn("r_"+r,"",{at:o,g:1.7,wet:.7},.05);i3(r)&&(i3(r).voice=c),await R(c.len+(a<2?.4:.12)),a%2&&N("boot"+a%3,{at:[0,.1,rv[r][2]-.5],g:.7})}let t=[.06,1.58,2.16];di([-.05,2.6],[t[0],t[2]]),Vh(3,[.1,.1,3],[.1,.1,2.2]),zi(t,[v.p.x+.22,1.12,v.p.z],1,6),ve.face=G(v.p.x,1.52,v.p.z),v.grab||Te(...t,1.4),await R(.9),await xt("s_lee",t,.1),await R(.25),await nn("present",.3);let i=Bn();ve.face=G(i.x,1.5,i.z),zi([.22,1.36,2.02],i.toArray(),.85,4),v.grab||Te(i.x,i.y,i.z,1.3),await xt("s_ravi",[.1,1.58,2.1],.1),be("fan",.4,.8),He(.4,.8),k.stare=1,k.glance=0,k.yaw=lc(.1-k.x,2.1-k.z),await R(2.6),k.yaw=lc(v.p.x-k.x,v.p.z-k.z),await R(.9),k.voice=await Vn("r_ravi","Ravi",{at:i.toArray(),g:1.7,wet:.5,face:1},.1),await R(k.voice.len+1.5),k.voice=null,await xt("s_correct",[.1,1.58,2.1],.4),He(.8,1),zi([.75,1.5,1],[1.4,.78,.48],1,6),N("cover",{at:[1.4,.78,.5],g:.9}),ve.face=G(v.p.x,1.5,v.p.z),v.grab||Te(ve.x,1.5,ve.z,1),await R(.4),await xt("s_watch",[.4,1.6,.8],.2),ve.face=null,di([-.42,1.75],[-.4,.75],[.05,.05],[.35,-1.7]),zi([.1,1.5,.55],[0,1,-.6],1,6),N("latch",{at:[-.4,1,0],g:.9}),b.doorTo=1.15,b.T.spill=.55,N("door_open",{at:[0,1,0],g:.7,rate:1.1}),await Vh(4,[.2,.1,.5],[.3,.1,-1.6]),b.beam.k=0,ke.on=!1,fi(),Eh(),Gt("sit",{follow:!1}),b.doorTo=0,await R(.7),N("doorold",{at:[0,1,0],g:.6}),b.T.spill=0,await R(.6),b.beam=null,k.stare=0,k.follow=!1,k.glance=.25,b.T.lamp=1.2,N("tap",{at:[1.2,1,.3],g:.5}),await ft("him",1.6),await nn("y_heard",.6),await ea("i_relax",.9),await nn("y_scold",.8),k.follow=!0,await ea("i_thanks",.9),await oe("That wasn\u2019t like Ravi. He scolds me for everything.",2.6),await Qe(1,.7),Gt("lie",{eyes:0,turned:.4}),b.T.lamp=1.5,qt("desk"),ga("desk"),await oe("Two minutes later, everybody else was asleep, still in uniform. You\u2019d have to shout to wake them.",4.8),d3()}async function ea(n,e=.4,t="Ravi",i={}){m.phase==="night"&&(Bh(.3,.2),m.listen=cc(m.listen,q.now+5));let a=await Vn(n,t,{at:Bn().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);k.voice=a,await R(a.len+e),k.voice===a&&(k.voice=null),m.phase==="night"&&!m.hold&&Bh(1,1)}var Im=(n,...e)=>k.state==="gone"?null:ea(n,...e);async function d3(){m.phase="night",X.seen.roll=!0,ei(),m.found=new Set,m.busy=!1,b.torch=b.torchOn=!0,Ha(0),He(1,1.4),be("fan",1,1),mh.forEach((n,e)=>{e!==1&&e!==4&&vb(n.at,e%3,()=>m.phase==="night"&&!m.hold)}),v.onStep=o6,s6(),await Qe(0,1.2),r6(),c6(),ki("Drag to look. Tap things to check them.",6)}var Ps=n=>{m.found.has(n)||(m.found.add(n),m.foundAt=q.now)};async function r6(){let n=q.now;for(;m.phase==="night";){if(await R(.15),m.busy||m.hold)continue;let e=m.found.size;k.state==="lie"?(m.stage===0&&!k.eyes&&k.turned===1&&k.unseen>2&&q.now>m.listen&&(k.turned=.4,k.mark=null),m.stage===0&&k.unseen>1&&(e>=2||q.now-n>18)?(m.stage=1,k.eyes=1):m.stage===1&&k.unseen>1.6&&(e>=3||q.now-n>30)?(m.stage=2,k.turned=1,k.turn=1,k.stare=1,N("sag",{at:cr,g:.5})):m.stage===2&&k.unseen>1.6&&(e>=4||q.now-n>42)&&(m.stage=3,Rm())):k.state==="sit"&&zt(.7)&&!m.told&&q.now-(m.sat||0)>6&&e>=3?(m.told=!0,await R(.8),m.phase==="night"&&!m.busy&&Im("i_keep",.3)):k.state==="sit"&&!m.roamed&&k.unseen>2&&q.now-(m.sat||0)>7&&(e>=5||q.now-n>54)?(m.roamed=q.now,m.spotted=!1,N("sag",{at:cr,g:.7}),Gt("stand",{x:-.3,z:3.75,stare:1,gain:.26,shine:.9}),k.stare=1,He(.35,.6),ba(.5,2.9,.5),rn(.8,()=>{k.state==="stand"&&ba(-.3,3.7,.6)}),N("drip",{at:[-.3,.1,3.7],g:.7,delay:1.5})):k.state==="stand"&&m.roamed&&!m.spotted&&q.now-m.roamed<16?zt(.6)?(m.spotted=!0,ye([14,60,14]),N("heart",{via:"head",g:.5}),He(.1,.2)):!m.bare&&vv(1.9,2.3,.4)&&(m.bare=!0,$e("(His bed is empty.)","",2.4,0)):k.state==="stand"&&k.unseen>1.4&&(Rm(),He(1,1.5))}}function Rm(n={}){Gt("sit",{stare:1,...n}),k.stare=1,m.sat=q.now,N("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function s6(){let n=()=>m.phase!=="night"||k.state!=="lie"||m.hold||q.now<m.listen;for(;m.phase==="night";){if(n()){await R(.1);continue}let e=N("sleep1",{at:cr,g:.62,ref:.9,roll:1.2,rate:.92});k.air=k.time,await Ve(n,(e.len||5.3)+.02)&&(e.stop(.12),k.air=null)}k.air=null}function o6(){m.phase==="night"&&(N("mine",{at:[v.p.x,.05,v.p.z]}),k.state==="lie"&&av(v.p.x-cr[0],v.p.z-cr[2])<1.75&&(m.listen=cc(m.listen,q.now+1.1)))}function Pm(n){if(m.phase!=="night"||k.state==="gone")return .8;m.loud++;let e=Ml("hold"+m.loud,[2.6,3.2,4]),t=!m.heard&&k.state==="lie";return k.state==="stand"?.8:(rn(.18,()=>{m.listen=cc(m.listen,q.now+e)}),k.mark=G(...n),k.ease=0,l6(e),t&&(m.heard=!0,rn(.7,()=>{Wr()&&$e("(Ravi\u2019s breathing stops.)","",2.4,2)}),rn(e+.5,()=>{h3()&&k.state==="lie"&&$e("(It starts again.)","",2,2)})),t?2.6:.9)}async function l6(n){let e=m.look={},t=k.state;t==="lie"&&(k.eyes=1,k.turned=1);let i=()=>m.look!==e||k.state!==t,a=Ml("eyes"+m.loud,[.6,.85,1.2]),r=q.now+n+20,s=()=>t!=="lie"||ne.position.distanceTo(Bn())<2.1,o=0,l=q.now;for(;o<a&&q.now<r;){if(await R(.05),i())return;o=zt(.5)&&s()?o+q.now-l:0,l=q.now}t==="lie"?m.stage===0&&(k.eyes=0):(k.ease=1.5,k.mark=null,await R(3),m.look===e&&(k.ease=0))}vt.noise=Pm;async function c6(){if(await Ve(()=>m.phase!=="night"||m.found.size>=3||q.now-(m.foundAt||m.t0||q.now)>20,20),m.phase==="night"){for(let n=0;m.phase==="night"&&n<2;n++){if(await Ve(()=>!m.busy&&Wr()&&k.state!=="stand"||m.phase!=="night",60),m.phase!=="night")return;jt("Done looking? Climb up to your bed",G(...ut.upper.at),{words:.8,secs:11,act:u6}),n&&!v.grab&&Te(ut.upper.at[0],ut.upper.at[1]-.25,ut.upper.at[2],.7);let e=m.found.size;await R(n?11:13),m.found.size>e&&m.more!==4&&(m.more=(m.more||0)+1,n--)}await Ve(()=>!m.busy||m.phase!=="night",60),m.phase==="night"&&(m.busy=!0,await oe("I\u2019d been awake since five. I told myself I\u2019d just close my eyes for a while.",2.4),Bf(!1))}}var wa=()=>m.phase==="night"&&!m.busy,_a=n=>async e=>{if(wa()){m.busy=!0,it();try{await n(e)}finally{m.busy=!1}}},h6=[1.95,1.52,2.5,1.95,.86,1.12],u6=_a(async()=>{it(),Bf(!1)});Fo([{id:"myBunk",when:wa,hit:Yr(...h6),tap:_a(async()=>{if(it(),!m.sure){m.sure=!0,await oe(m.found.has("lockRavi")?"My bed. I could sleep now. Or look around first.":"My bed. I could sleep now. Or look in Ravi\u2019s locker first, next to the door.",3.6);return}Bf(!1)})},{id:"him",when:()=>wa()&&k.state!=="gone",hit:n=>{let e=Bn();return k.state==="stand"?si(n,[k.x,1,k.z,.6,1.7,.5]):k.state==="sit"?si(n,[k.x,.8,k.z,.8,1.1,.7]):si(n,[2,.72,2.5,1.9,.5,1])},tap:_a(m6)},{id:"tin",when:()=>wa()&&zf(b.lockRavi)>1,at:["lockRavi","tin"],hit:n=>si(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:_a(f6)},{id:"slip",when:()=>wa()&&zf(b.lockRavi)>1,at:["lockRavi","tin"],hit:Do("p_note",.026),tap:_a(async()=>{ql("p_note"),Ps("slip"),Qa("slip"),await R(1.1),await oe("His slip to go home for the weekend.",2.6),await oe("If the medic saw his shoulder, he wouldn\u2019t be allowed to go.",3.2),of(),await R(.6)})},{id:"third",when:wa,hit:Yr(-2.98,1.05,1.36,.1,2.1,.95),tap:_a(d6)},{id:"second",when:wa,hit:Yr(2.98,1.05,1.46,.1,2.1,.95),tap:_a(async()=>{v.at!=="desk"&&await ft("desk"),Te(2.9,1.2,1.4,1.2),Ps("second"),await oe("This was the way out. It was pouring outside.",2.6)})},{id:"first",when:wa,hit:Yr(0,1.05,0,.95,2.1,.08),tap:_a(async()=>{await ft("door"),Ps("first"),N("rattle",{at:[-.35,1,.04],g:.6}),await R(Pm([-.35,1,.04])),await oe("This was the way in. Sergeant had locked it for the night.",3)})},{id:"switch",when:wa,hit:Yr(-.66,1.32,.02,.13,.17,.06),tap:_a(async()=>{await ft("door"),hi(G(-.65,1.32,.035),"point","i",.6),N("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),await oe("Lights out. Sergeant switches them off from outside.",2.8)})},{id:"boots",when:()=>wa()&&Se.boots.visible,hit:Yr(1.26,.1,1.8,.5,.3,.5),tap:_a(async()=>{await ft("boots",1.1),Ps("boots"),N("drip",{at:[1.3,.1,1.8],g:.8}),hi(G(1.18,.115,1.8),"point","i",1),await oe("Ravi\u2019s boots. They were soaking wet.",2.6),await Im("i_fell",.4)})},{id:"phoneLook",when:wa,hit:Yr(1.72,.92,.24,.36,.4,.3),tap:_a(async()=>{await ft("cradle",1),Ps("phone"),hi(G(1.7,.9,.3),"palm","p",.8),await oe("The duty phone. One wire, straight from the range hut. Nobody else can call it, and it can\u2019t call out.",5.4)})},{id:"matchLook",when:()=>wa()&&["desk","cradle","cover"].includes(v.at),hit:Yr(1.585,.785,.545,.13,.06,.12),tap:_a(async()=>{Ps("match"),hi(G(1.585,.7735,.545),"pinch","i",1.1,G(.3,1,.2)),await oe("My match from the hut. The long one.",2.2),await oe("I never saw the short one. Ravi kept it.",2.2)})},{id:"bookLook",when:()=>wa()&&v.at!=="cover",hit:Yr(1.4,.78,.475,.27,.06,.37),tap:_a(async()=>{await ft("cover",1),Ps("book"),await oe("The roll call book. Eight names, and all eight are ticked.",3)})},{id:"sleepers",when:wa,hit:n=>{for(let e of mh){let t=si(n,e.box);if(t!=null)return m.who=e,t}return null},tap:_a(async()=>{let n=m.who;v.at!=="aisle"&&n.at[2]>4&&await ft("aisle"),Te(...n.at,1.2),await oe({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function f6(){if(await ft("tin",1),m.tin||(hi(G(-.95,1.73,.42),"grip","m",.8),N("lid_off",{at:[-.95,1.7,.4]}),Se.lidTo=1,await R(Pm([-.95,1.7,.4]))),m.tin){await oe("There was still one left.",1.8);return}m.tin=!0,Cr("tin"),Ps("tin"),m.hold=!0,await oe("Pineapple tarts from Ravi\u2019s mum. There was only one left.",3),await oe("Ravi and I always fight over the last one.",2.8),m.busy=!0,Bh(.15,.6),(k.state==="stand"||zt(1))&&await Ve(()=>!zt(1),3),await R(Ml("tin",[.1,.7,1.5])),Rm(),N("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),$e("(Behind you, wet cloth moves.)","",2.8,2),He(.45,.6),rn(1.4,()=>{zt(.8)||ki("Turn around",6)}),await Ve(()=>zt(.72),6)||(Te(...Bn().toArray(),1.5),await Ve(()=>zt(.72),3)),it(),ye([12,50,12]),await R(1.5),await Im("i_looking",.5),m.sat=q.now,He(1,1),m.hold=!1,Bh(1,1)}async function d6(){await ft("third",1.5),Ps("third"),N("handle",{at:[-2.9,.95,1.5],g:.8}),ye([10,40,10]),await R(Pm([-2.9,.95,1.5])),await oe("The third door. It was locked.",2),await oe("A long time ago, somebody scratched a name into the paint.",3),Qa("name"),Cr("third"),m.hold=!0,Bh(.1,.6),await Ve(()=>!zt(1.05),2),He(.2,.6),await R(Ml("third",[.3,.9,1.7]));let n=(t,i,a)=>{m.wet=1-(m.wet||0),N("step"+m.wet,{at:[t,.05,i],g:a})},e=Ml("steps",[.55,.7,.9]);zt(1.05)||(k.state!=="stand"&&(N("sag",{at:cr,g:.7}),await R(.8)),n(.7,1.9,.6),await R(e),n(.1,1.75,.7),await R(e)),zt(1.05)||(Gt("stand",{x:-.45,z:1.62,stare:1}),k.stare=1,n(-.4,1.6,.8)),await R(.7),Se.shade.on=!0,Ff(.9),rn(.24,()=>{b.flash=cc(b.flash,.85)}),rn(2.4,()=>{Se.shade.on=!1}),N("inhale",{at:[-.6,1.5,1.55],ref:.8}),await R(1.95),await Im("i_touch",.2),rn(.5,()=>{!zt(.75)&&m.hold&&jt("He\u2019s right behind you",null,{words:0,secs:6})}),rn(1.9,()=>{m.hold&&!v.grab&&!zt(.9)&&Te(k.x,1.45,k.z,1.5)}),await Ve(()=>zt(.7),7)?(it(),ye([14,60,14]),await R(1.8)):await p6(n,e),He(1,1),m.hold=!1,Bh(1,1)}async function p6(n,e){if(it(),k.state==="stand"){$e("(Wet steps, going back to his bed.)","",3.4,2);for(let[t,i,a]of[[.15,1.75,.7],[.75,1.9,.55]]){if(zt(.9)){ye([14,60,14]);return}Gt("stand",{x:t,z:i,stare:1}),k.stare=1,n(t,i,a),await R(e)}zt(.9)||(Rm(),N("sag",{at:cr,g:.8})),await R(1)}}async function m6(){for(k.state==="lie"?(k.turned=1,await ft("asleep",1.2)):k.state==="sit"?await ft("him",1.1):Te(...Bn().toArray()),Ps("him");;){let n=[];if(m.askedShoulder||n.push({t:"\u201CYour shoulder still pain?\u201D",id:"shoulder"}),m.tin&&!m.askedTart&&n.push({t:"\u201CLast pineapple tart. You want?\u201D",id:"tart"}),m.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await oe("He kept looking at me.",2.6);return}let e=await ni(n);if(e==="leave"||!e)return;if(bi(.7),await Ve(()=>zt(.55),1.4)||(v.ox=v.oy=0,bi(.5),await Ve(()=>zt(.55),1)),e==="shoulder"&&(m.askedShoulder=!0,await nn("y_shoulder",.5),k.eyes=1,await ea("i_pain",.5),k.rub=1,N("cloth",{at:Bn().toArray(),g:.6}),await oe("He rubbed it. The left one.",2.8),Qa("shoulder"),k.rub=0),e==="tart"&&(m.askedTart=!0,await nn("y_tart",.6),k.eyes=1,await ea("i_tart",.6),await oe("Ravi had never said no to a pineapple tart before.",2.6),Qa("tart")),e==="torch"){m.shone=!0;let t=Bn();N("torch",{g:.7}),b.beam={at:G(v.p.x-.1,v.p.y-.12,v.p.z),to:t.clone(),k:1.25,speed:40},ye(10),await R(.35),k.eyes=1,k.stare=1,k.shine=.5,He(.3,.4),await R(4.2),k.eyes=.28,await ea("i_eyes",.4),await oe("Everybody else was dry by now. His face was still wet.",2.8),Qa("face"),N("torch",{g:.6}),b.beam.k=0,await R(.5),b.beam=null,k.stare=0,k.eyes=1}}}async function g6(){let n=[-.95,1.6,.45],e=["lockRavi","lockLee"].filter(a=>zf(b[a+"To"])>1),t=(a,r,s)=>{m.wet=1-(m.wet||0),N("step"+m.wet,{at:[a,.05,r],g:s})},i=Ml("dark",[.5,.65,.85]);if(m.hold=!0,v.onStep=null,m.tin&&Se.lidTo&&(He(.3,.5),await R(.6+i),Se.lidTo=0,N("lid_on",{at:n,g:1.2}),$e("(The lid goes back on the tin.)","",3,2),await R(1.3)),e.length){He(.3,.5),await R(.4+i);for(let a of e)b[a+"To"]=0;N("locker_shut",{at:n,g:.6}),m.tin||$e("(A locker door closes.)","",3,2),await R(1.2)}e.length||m.tin?(t(-.2,1.3,.6),await R(i),t(.6,1.7,.55),await R(i+.2),N("sag",{at:cr,g:.7}),await R(1.1)):m.loud||(await R(.5+i),N("step0",{at:[1.15,.05,1.5],g:.35}),$e("(One wet step, next to your bed.)","",2.6,2),await R(2.8)),await y6(i),m.hold=!1,He(1,.6)}async function y6(n){He(.14,.8),be("fan",.12,.6),await R(.7),ba(1.5,1.5,.5),await R(n+.25),ba(2,1.72,.6),await R(.5);let e=r=>N("inhale",{at:[2.3,1.72,1.98],g:r,ref:.5});e(1),$e("(Somebody is breathing, next to your face.)","",3,2),await R(2),Ha(2,!0),qt("pillow"),Gt("stand",{x:2.19,z:1.9,stare:1,dead:.42,shine:.8,gain:.8}),k.stare=1;let t=m.over={},i=()=>m.over===t;(async()=>{for(let r=0;i();r++){if(await R(3.4),!i())return;e(.9),r===3&&X.sway&&li("keep")}})();let a=await ni([{t:"Open your eyes",id:"open",act:!0},{t:"Keep them shut",id:"keep",act:!0}]);m.over=null,m.slept=a!=="open",a==="open"?(await Qe(.5,.5),await R(.15),await Qe(0,.3),ye([20,40,70]),pt(.3,.2),N("heart",{via:"head",g:.6}),N("drip",{at:[2.25,1.6,2],g:.9,delay:.9}),await R(2.7),await Qe(1,.1),pt(0,.6),await R(.5),ba(1.9,1.7,.6),N("sag",{at:cr,g:1,delay:.6}),Gt("lie",{eyes:0}),await R(1.5),await Qe(0,.3),await R(1.1),await oe("When I looked again, he was back in bed. I told myself he only wanted to see if I was asleep.",4),await Qe(1,.8)):(await R(.6),N("drip",{via:"head",g:1}),ye(14),$e("(A drop of cold water lands on your cheek.)","",3,2),await R(2.4),e(1),await R(1.5),ba(1.9,1.7,.6),await R(n),ba(1.5,1.8,.5),await R(1.1),await oe("He thought I was asleep.",2.2),ba(1.5,1.4,.5),await R(.7),ba(1.4,1.1,.45),$e("(Wet steps. They don\u2019t go back to his bed.)","",3,2),await R(2.2)),be("fan",1,1)}async function Bf(n){if(m.phase==="call")return;m.phase="call",m.busy=!0,it(),b.torch=b.torchOn=!1,n?(Co([Gh(),El()[0]]),Of(),st.sheets.forEach(a=>a.bend()),ga("desk"),X.seen.call?await Mi("2350","Bunk 44",1.4):await Mi("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await ft("him",1),await Qe(1,.9),await g6(),X.resume={at:"phone",tin:!!m.tin},ei(),await Mi("2350","Bunk 44",2));let e=!n&&m.slept;b.minutes=1430,Ha(1),qt("top"),e?v6():Gt("lie",{eyes:1}),xb(),He(.8,1),m.ringing=!0,await Qe(0,1.1),await R(1.6),X.seen.call||($e("The label says RANGE HUT. The range is closed.","",3.4,0),await R(3.2)),await Ve(()=>!b.ring,2),e&&($e("(He\u2019s already standing at the phone.)","",2.6,2),await R(1.6),k.follow=!0,k.stare=1,ye([12,50,20]),N("heart",{via:"head",g:.5}),await R(1.5)),await ea("i_take",.3,e?"Ravi, at the phone":"Ravi, below you");let[t,i]=await p3(e);if(t==="let")return Cr("let"),y3(1,i);it(),await g3(i),await fv(),x3()}var v6=()=>Gt("stand",{x:1.34,z:1.04,yaw:Oh*.93,follow:!1});async function p3(n){let e=m.rise={up:n?2:0},t=()=>m.rise===e,i=X.assist?1.5:1,a=ni([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}],X.sway?(n?9:12.1)*i+2.3:0);(async()=>{if(n){X.sway&&(await R(9*i+2.2),t()&&li("let"));return}await R(4.5*i),t()&&(e.up=1,await m3(.44),t()&&(e.up=2,$e("(He\u2019s standing at the phone.)","",2.6,2),X.sway&&(await R(4.2*i),t()&&(k.follow=!0,k.stare=1,ye([12,50,20]),N("heart",{via:"head",g:.5}),await R(3.4*i),t()&&li("let")))))})();let r=await a;return m.rise=null,[r,e.up]}async function m3(n){N("sag",{at:cr,g:1}),Gt("stand",{x:.74,z:2.1,yaw:Oh,follow:!1}),k.onStep=()=>{N("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.8}),N("drip",{at:[k.x,.05,k.z],g:.6,delay:.12})},v.grab||Te(1.4,1.1,.8),await jl(1.34,1.04,n),k.follow=!1,k.yaw=Oh*.93}async function g3(n){if(!n)return ft("desk",2.2);m.upright=!0,k.to=k.arrived=null,await Qe(1,.4),N("blanket",{at:[1.9,1.5,2.3],g:.6}),await R(.5),Gt("stand",{x:.84,z:1.5,stare:1}),k.stare=1,qt("desk"),ba(.9,1.5,.6),await Qe(0,.4)}async function fv(){b.held||ar(),await R(.7),m.ringing=!1}async function y3(n,e=0){e?e===1&&(k.follow=!1,await jl(1.34,1.04,.5)):(await R(.3),await m3(.5)),k.follow=!1,k.stare=0,k.yaw=Oh*.93,await R(.4),m.ringing=!1,N("pick",{at:$i,g:.9}),k.ear=1,await R(.7);let t=N(n>1?"p_let1":"p_lee",{at:$i,g:.55,lp:1500});if($e(n>1?"(The voice is much weaker now.)":"(A small voice in the receiver. Too far to hear the words.)","",t.len,2),await R(t.len+.35),await ea("i_every",.5),k.ear=0,await R(.35),N("clack",{at:$i,g:.8}),await R(.9),await nn("y_whowas",.5),k.follow=!0,k.stare=1,await R(1.4),n===2&&await oe("He\u2019d answered that phone twice now. He never asked who was calling.",3.5),await ea(n>1?"i_wrong2":"i_wrong",.8),n>1)return co("present");await oe("Only the range hut could call that phone. But I was too tired to think about it.",3.4),await R(.4),await Qe(1,1),Vf("let")}async function Vf(n,e){if(m.late=!0,m.first=n,m.busy=!0,X.resume={at:"phone",tin:!!m.tin,late:n,forcedDown:!!m.forcedDown,asked:!!(m.askedBefore||m.asked?.size)},ei(),e?(m.phase="call",it(),Co([Gh(),El()[0]]),Of(),st.sheets.forEach(a=>a.bend()),ga("desk"),await Mi("0020",n==="let"?"The man in Ravi\u2019s bed said it was a wrong number.":"Ravi had called from the range hut. The line went dead.",3.6)):await Mi("0020","Half an hour later",2),b.minutes=1460,Ha(1),n==="down")return b6();qt("top"),Gt("lie",{eyes:0}),m.ringing=!0,await Qe(0,1),await R(1.8),await Ve(()=>!b.ring,2),await ea("i_take",.3,"Ravi, below you");let[t,i]=await p3();if(t==="let")return y3(2,i);await g3(i),await fv(),gv()}var Qi=[.74,.77];async function dv(){let n=v3;for(k.path=n;m.live&&!m.beside;){if(await Ve(()=>!m.live||m.beside||k.unseen>2.2&&!m.hold&&!m.scare&&Wr(),60),!m.live||m.beside)return;k.unseen<=2.2||(pv(),k.unseen=0,await R(3))}}var v3=[["stand",.7,2.34],["stand",.72,1.74],["stand",.78,1.24]];function pv(){let n=v3[m.near];if(!n||m.beside)return;let[e,t,i]=n;Gt(e,{x:t,z:i,stare:1}),k.stare=1,N("step0",{at:[t,.05,i],g:.35}),N("drip",{at:[t,.05,i],g:.5,delay:.3}),m.near++}var Uh=async(n,e)=>{qh(),await Rn(n,e),zt(1)||(pv(),k.unseen=0),bi(1.4),await R(.35)},Rn=(n,e=.4,t)=>wf(n,e,{who:"On the phone",...t}),Ai=(n,e=.4)=>(m.live&&x6(),ea)(n,e,m.beside?"Next to you":zt(.7)?"In front of you":"Behind you"),iv=1,x6=()=>{iv=-iv,mt.cantTo=iv*(.1+.035*lo(3,m.asked?.size||0)),mt.stoop=.04*lo(3,m.asked?.size||0)},bi=(n=1.1)=>{v.grab||Te(...Bn().toArray(),n)},qh=()=>{v.grab||Te(1.7,.95,.25,1)};async function x3(){ti("open"),await nn("y_bunk",.3),He(.55,1),await Rn("p_lee",.3),await Rn("p_leg",.35),m.upright||(N("sag",{at:cr,g:1.2}),Gt("sit",{stare:0})),await R(.5),m.live=!0,await Ai("i_who",.5),rn(.2,()=>{zt(.8)||ki("Drag to look behind you",5)}),await nn("y_hes",.7),bi(),await Ve(()=>zt(.7),1.6)||(v.ox=0,bi(1.6),await Ve(()=>zt(.7),1)),await oe("Ravi wasn\u2019t looking at me. He was looking at the phone.",3.2),await Ai("i_dont",.4),it(),await nn("y_why",.25),await Ai("i_forgot",.35),qh(),await Rn("p_who",.45),await Rn("p_voice",.35),await Rn("p_notme",.3),m.near=m.upright?2:0,zt(1)||pv(),bi(1.3),k.stare=1,be("fan",.16,.25),He(.16,.3),await R(1.05),await Ai("i_good",.3),be("fan",1,1),He(.55,.9),X.seen.call=!0,ei(),dv(),w3()}var a3={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await Uh("p_sun",.3),await Ai("i_sun",.4)}},gun:{t:"\u201CWho carried your SAW today?\u201D",ask:"q_gun",run:async()=>{await Uh("p_gun",.35),await Ai("i_gun",.4)}},track:{t:"\u201CDid you see me look back just now?\u201D",ask:"q_track",when:()=>m.looked,run:async()=>{await Uh("p_track",.4),await Ai("i_track",.5),await oe("Nobody had waved at me.",2.2)}},plank:{t:"\u201CWhat happened at the drain?\u201D",ask:"q_plank",run:async()=>{await Uh("p_plank",.4),await Ai("i_plank",.5),m.sawDrain&&(await oe("I\u2019d looked back at that drain. I never saw anybody climb out.",3.2),Qa("plank"))}},sho:{t:"\u201CWhich shoulder did you hurt?\u201D",ask:"q_sho",run:async()=>{await Uh("p_sho",.4),k.rub=1,await Ai("i_sho",.6),await nn("y_sho",.4),await Ai("i_sho2",.5),k.rub=0}},tart:{t:"\u201CWho gets the last pineapple tart?\u201D",ask:"q_tart",when:()=>m.tin,run:async()=>{await Uh("p_tart",.4),await Ai("i_tart2",.5),await nn("y_tart2",.4),await Ai("i_tart3",.5)}}};async function w3(){m.asked||=new Set;let n="top",e=()=>q.now-m.idle;for(m.idle=q.now,_6();m.live;){let t=Object.entries(a3).filter(([o,l])=>!m.asked.has(o)&&(!l.when||l.when())),i=t.length&&m.asked.size<3&&!m.faint;m.faint&&(n="top");let a=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})).slice(0,4),...m.found?.has("match")||m.asked.size>=2?[{t:"\u201CWhere\u2019s the match you kept?\u201D",id:"match"}]:[],{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0},{t:"Pull out the phone wire",id:"wire",act:!0}];if(m.want&&(m.want=!1,!m.faint))return s3();if(m.scare){await Ve(()=>!m.scare);continue}let r=await ni(a);if(!m.live)return;if(r==="wait"||!r){await Ve(()=>!m.scare);continue}if(r==="pressure"){n="top",await r3();continue}if(r==="ask"||r==="back"){n=r==="ask"?"ask":"top",m.idle=cc(m.idle,q.now-3);continue}if(r==="sergeant")return yv();if(r==="down")return ov();if(r==="wire")return R6();if(r==="match")return s3();n="top",m.talking=!0;let s=a3[r];m.asked.add(r),Cr("ask"),r==="sho"&&Qa("shoulder"),r==="tart"&&Qa("tart"),await nn(s.ask,.35),await s.run(),m.asked.size>=3&&await Rn("p_nomore",.5),m.talking=!1,m.idle=q.now,m.asked.size>=2&&!m.both&&await r3()}}async function w6(){m.faint=m.scare=!0,m.again||="wait",v.glance=null,He(.1,.4),be("fan",.1,.4),N("clack",{via:"phone",g:1.3,rate:.7}),N("drag",{via:"phone",g:.7,rate:.8}),ye([20,40,60]),$e("(The receiver hits a wall.)","",2.2,0),await R(2.4),m.live&&(await nn("y_ravi",.5),m.live&&($e("(Only rain.)","",2,2),bi(1.2),await R(1.2),m.live&&(k.smile=.55,pt(.3,.4),await R(1.5),k.smile=0,pt(.05,1.5),He(.5,1),be("fan",1,1.5),m.scare=!1,m.idle=q.now,li(""))))}async function _6(){let n=0;for(;m.live;){if(await R(.5),!m.live)return;if(m.talking||m.scare||!ju()){m.idle=q.now;continue}let e=q.now-m.idle;e>9&&!m.both&&n<1&&(n=1,Rn("p_still",.3)),e>15&&!m.both&&(li("pressure"),n=1),m.both&&!m.faint&&e>(n===2?9:7)&&(n!==2?(n=2,m.talking=!0,await Rn("p_say",.3),m.talking=!1,m.idle=q.now):X.sway&&await w6())}}async function r3(){if(m.both=m.scare=!0,!b.held){m.scare=!1;return}qh(),He(.15,.5),await R(.5),wf("p_listen",.2,{who:"On the phone"}),await R(.34),N("i_listen",{at:Bn().toArray(),g:1.6,wet:.4}),await R(1.7),k.state!=="gone"&&zt(1)&&await Ve(()=>!zt(1),2.2),k.y=-9,Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1}),k.y=-9,Ha(2),v.grab||Te(1.5,.9,2.3,1.3),await R(1.1),vv(1.9,2.3,.7)||$e("(His bed is empty.)","",2,0),await R(.9),await Rn("p_down",.35),v.glance=null,m.beside=!0,N("i_down",{at:Uf(),g:1.3,wet:0,ref:.5,lp:3600}),$e("Hang up.","In your other ear",2.4,0),ye([10,30,60]),await R(.9),k.y=0,Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1}),k.stare=1,await Ve(()=>zt(.6),1.6)||Te(...Bn().toArray(),1.6),await Ve(()=>zt(.6),2.6),pt(.35,.3),v.shake=.22,ye([30,40,80]),_3(),await R(1.7),await M6(),m.scare=!1,m.idle=q.now}async function _3(){for(Fa.drops=[];m.beside&&(m.live||m.truth)&&!k.boy;){let n=Bn();if(n.y-=.1,n.x+=.3,n.z-=.16,await R(1.3+mr()*1.6),!m.beside||k.boy)return;Z_(n,.782,()=>{N("drip",{at:[1.35,.78,.5],g:Wr()?.9:.3}),Fa.drops.push([650+(mr()-.5)*74,628+(mr()-.5)*60,12+mr()*20]),Fa.drops.length>14&&Fa.drops.shift(),Uo()})}}async function s3(){for(m.talking=!0,hi(G(1.585,.7735,.545),"pinch","i",1.2,G(.3,1,.2)),N("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),ga(""),ye(10),await R(.5),await nn("q_match",.4),await Ai("i_match",.6),await Rn("p_match",.9),await Rn("p_long",.6),await nn("y_cannot",.5),await Rn("p_both",.8),await oe("He was right. I never heard the match break.",2.4),Qa("match"),Cr("match"),Ha(2),m.beside||(m.beside=!0,Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1})),bi(1.3),await Ve(()=>zt(.7),2),m.stop=!0,He(.2,.5),await nn("y_both",.4),k.stare=1,He(0,.25),be("fan",0,.3),await R(2.2),await Ai("i_how",1.6),await nn("y_how",.4),await R(2.8),await Ai("i_please",.55),He(.5,1.2),be("fan",1,1.5),m.caught=!0,m.talking=!1,qh();;)if(await ni([{t:"Wake the bunk and get help",id:"sergeant",act:!0}])==="sergeant")return yv()}async function ov(){if(m.live=!1,Cr("down"),it(),Ss(),He(.8,1),await R(1),bi(),await Ve(()=>zt(.8),2),await Ai("i_sleep",.6),await oe(m.late?"He sounded so sure. I wanted to believe him.":"This Ravi was right in front of me. I wanted to believe him.",3.4),m.late)return co("nobody");await Qe(1,.9),Vf("down")}async function b6(){if(m.forcedDown)return S6();if(m.beside=!1,Gt("sit",{eyes:1}),qt("desk"),m.rung=0,m.ringing=!0,await Qe(0,.9),await R(1.4),jt("Tap the phone to answer",G(...$i),{words:1.8,secs:24}),m.canLift=!0,await Ve(()=>b.held||m.gaveUp,26),m.canLift=!1,it(),!b.held)return m.missedSecond=!0,m.ringing=!1,co("nobody");m.ringing=!1,await R(.6),gv()}async function S6(){m.beside=!1,m.ringing=!1,Ha(2,!0),qt("pillow"),Gt("stand",{x:2.19,z:1.9,stare:1,dead:.42,shine:.8,gain:.8}),k.stare=1,He(.3,.4),await Qe(0,.9),N("drip",{at:[2.25,1.6,2],g:.8}),await R(1),await oe("He hadn\u2019t moved. Each time I opened my eyes, he was looking at me.",3.6),m.ringing=!0,await R(1),k.follow=!1,k.stare=0,k.yaw=lc($i[0]-k.x,$i[2]-k.z),await R(1.2),await Ve(()=>!b.ring,2);let n=X.sway?X.assist?18:11:1/0,e=m.rise={};Ve(()=>m.rise!==e,n).then(i=>{!i&&m.rise===e&&li("still")});let t=await ni([{t:"Get to the phone before him",id:"down",act:!0},{t:"Keep still",id:"still",act:!0}],n<99?n:0);if(m.rise=null,t!=="down")return k.follow=!0,k.stare=1,await Ve(()=>!b.ring,3),m.ringing=!1,await R(1.6),await ea("i_sleep",.8,"Next to you"),m.missedSecond=!0,co("nobody");await Qe(1,.22),N("blanket",{at:[1.9,1.5,2.3],g:.9}),await oe("I jumped down the other side of the bed, and got to the phone before him.",2.4),Gt("stand",{x:.8,z:1.4,stare:1}),k.stare=1,m.upright=!0,qt("desk"),await Qe(0,.25),await fv(),gv()}async function M6(){await ft("cradle",.8);let n=G(1.34,1.02,.24),e=m.pressure={tipAt:n,start:q.now,limit:X.assist?14:9},t=()=>m.pressure===e;kr(n),N("cloth",{at:[1.25,1,.38],g:.85}),be("fan",.14,.35);let i=ni([{t:"Shout for Hafiz",id:"sergeant",act:!0}]);rn(.5,()=>{t()&&jt("Swipe or tap his hand away",()=>n,{first:0,words:.1})}),rn(1.45,()=>{t()&&Rn("p_still",.15)});for(let[r,s]of[[.4,.22],[3.8,.33],[5.1,.42],[6.2,.5],[7.1,.56],[7.9,.62]])rn(r,()=>{t()&&N("heart",{via:"head",g:s})});rn(4,()=>{t()&&(N("drip",{at:$i,g:.8}),ye(18))}),Ve(()=>!t()||X.sway&&q.now-e.start>=e.limit).then(()=>{t()&&li("cut")});let a=await i;if(m.pressure=null,it(),b.hangAsk=0,a==="cut"){m.live=!1,b3(n),await R(1.5),Ve(()=>m.pressed!==n,14).then(o=>{o||li("back")});let s=await ni([{t:"Shout for Hafiz",id:"sergeant",act:!0},{t:"Put the receiver back",id:"back",act:!0}]);return m.pressed=null,s==="back"?(m.forcedDown=!0,m.beside=m.scare=!1,Cr("down"),Ss(),kr(null),pt(.04,.6),await ft("desk",.62),He(.7,.6),bi(),await ea("i_sleep",.6,"Next to you"),await oe("He followed me back to my bed. Each time I tried to shout, he covered my mouth again.",4.8),await Qe(1,.8),Vf("down")):(m.both=!0,m.scare=!1,Hh(n))}if(await mv(n),be("fan",1,.8),pt(.04,.6),await ft("desk",.62),a==="sergeant")return m.scare=!1,yv();N("crackle",{via:"phone",g:.5}),await oe("He looked at the others, asleep. Then he looked at me.",3.2),T6()}function b3(n){m.pressed=n,n.y=.858,kr(n),N("tap",{at:$i,g:1}),ti(null),He(.2,.2),be("fan",0,.2),ye([30,45,80]),$e("(The line goes dead.)","",1.8,0)}async function mv(n){let e=n.x,t=n.y,i=q.now;m.pressed=null,N("cloth",{at:$i,g:1.2,rate:1.4}),ye(30),X.sway&&(v.jolt=.24),await Ve(()=>{let a=lo(1,(q.now-i)/.22);return n.x=e-.55*a*a,n.y=t+.14*a,kr(n),a>=1}),kr(null)}async function T6(){let n=()=>ju()&&!m.talking&&!m.scare&&Wr();for(let e=0;e<3&&m.live;e++){if(await R(e?9:6),await Ve(()=>!m.live||n(),60),!m.live)return;let t=i=>{b.T.lamp=i,X.sway&&(b.L.lamp=i)};if(X.sway)for(let i of[.3,.9,.12,.7,0])t(i),N("tap",{at:[1.5,1.1,.2],g:.12,rate:2.2}),await R(.07);else t(0),await R(.8);if(He(.08,.1),be("fan",0,.15),await R(.8),!m.live){t(Fh[2].lamp);return}if(Gt("stand",{...Em([.62,.5,.42][e],[0,.3,-.12][e]),gain:.72,stare:1,dead:.36+.14*e,shine:.8+.1*e}),k.stare=1,ba(k.x,k.z,.7),await R(.55),N("inhale",{at:Uf(),g:1,ref:.5}),e===1&&(N("i_down",{at:Uf(),g:1.1,wet:0,ref:.5,lp:3e3}),$e("Hang up.","In the dark",2,0)),await R(1),!m.live){t(Fh[2].lamp);return}if(v.grab||Te(...Bn().toArray(),X.sway?.25:.9),t(.55),pt(.34,.15),ye([30,40,80]),N("heart",{via:"head",g:.6}),X.sway&&(v.shake=.25),await R(2),!m.live)return;b.T.lamp=Fh[2].lamp-.12*e,pt(.08,1.4),He(.4,1.4),be("fan",.5,1.4)}}async function A6(){m.both=!0,be("fan",.14,.3),N("cloth",{at:[1.25,1,.38],g:.85}),await ft("cradle",.7);let n=G(1.34,1.02,.24),e=m.pressure={tipAt:n,start:q.now,limit:1.9},t=()=>m.pressure===e;kr(n);let i=ni([{t:"Knock his hand away",id:"push",act:!0}]);rn(1.9,()=>{t()&&(e.start=-99,b3(n),e.down=!0)}),rn(2.6,()=>{t()&&jt("Swipe or tap his hand away",()=>n,{first:0,words:.1})}),rn(6.4,()=>{if(t())for(let r=0;r<5;r++)N("boot"+r%3,{at:[.1,.1,-3+r*.4],g:.9,delay:r*.24})}),rn(7.4,()=>{t()&&$e("(Sergeant\u2019s boots, outside. The hand lets go.)","",2.6,0)}),rn(8.4,()=>{t()&&li("free")}),await i;let a=e.down;m.pressure=null,it(),await mv(n),ti("open"),N("crackle",{via:"phone",g:.6}),He(.6,.6),be("fan",1,.8),await ft("desk",.6),a&&!m.faint&&await Rn("p_say",.5)}function E6(){let n=m.pressure;if(!n||n.down)return;let e=q.now-n.start,t=lo(1,e/n.limit);n.tipAt.set(1.697-.35*Math.exp(-e*2.1),.991-.117*t-.026*Math.exp(-((e-2.3)**2)/.15)+.002*lv(4*e),.217+.035*(1-t)),kr(n.tipAt)}async function R6(){m.live=!1,Cr("wire"),qh(),await ft("cradle",.8),hi(G(1.86,.74,.05),"grip","m",1),await R(.55),Se.cut=!0,Se.wire.visible=!1,Se.torn.visible=!0,N("rattle",{at:[1.86,.6,.05],g:1}),N("crackle",{via:"phone",g:.9}),ye([30,30,60]),v.jolt=.7,await R(.8),ti(null),Ss(),He(.7,1),await R(1.1),await ft("desk",.8),bi(),await Ve(()=>zt(.8),2.4),await Ai("i_sleep",.7),await oe(m.both?"If that was Rahim on the phone, I couldn\u2019t send Hafiz out there.":"Ravi was standing right next to me. So who was on the phone? It had to be Rahim.",3.8),v.grab||Te(1.84,.74,.06,1.2),await oe("All night I could see the loose wire, hanging off the desk.",2.8),co("wrong")}async function gv(){ti("open"),He(.5,1),await nn("y_bunk",.4),await Rn(m.first==="let"?"p_let1":"p_weak",1),await Rn(m.first==="let"?"p_let2":m.caught||m.forcedDown||m.gagged?"p_weak3":"p_weak2",.6),m.live=!0,!m.upright&&k.state!=="sit"&&Gt("sit",{}),m.late=!0,dv();let n=0;for(let[e,t]of[[11,"(He\u2019s breathing slower now.)"],[21,"(You can hardly hear him.)"]])rn(e,()=>{m.live&&Wr()&&$e(t,"",2.8,2)});for(X.sway&&Ve(()=>!m.live,X.assist?46:32).then(e=>{!e&&m.live&&li("gone")});;){let e=await ni([{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0}]);if(e==="sergeant")return Hh();if(e==="down")return ov();if(e==="gone")return C6();if(++n>6)return ov()}}async function C6(){m.live=!1,m.waited=!0,it(),He(.1,.5),be("fan",.1,.5),$e("(The breathing on the line has stopped.)","",3,0),await R(3.2),bi(),await Ve(()=>zt(.8),2),await Ai("i_sleep",.9),co("nobody")}async function yv(){return m.late||m.gagged?Hh():(m.gagged=!0,await I6()?Hh():P6())}async function I6(){m.live=!1,m.scare=!0,it();let n=N("y_wake",{via:"head",g:1,wet:.35});$e("Every...","You",1,1),await R(.42),n.stop(.02);let e=m.gag={k:0,slip:0,hits:0,need:3,start:q.now,limit:X.assist?14:9},t=()=>m.gag===e,i=()=>X.sway?lo(1,(q.now-e.start)/e.limit):.25;if(N("grip",{via:"head",g:1.4}),N("cloth",{via:"head",g:1}),ye([60,30,120]),v.jolt=X.sway?.8:.2,He(0,.04),be("fan",0,.04),pt(.5,.05),b.T.lamp=m.beside?.5:.03,e.t=q.now,m.beside||(m.beside=!0,rn(.55,()=>{t()&&(b.T.lamp=.5)})),v.lock=!0,k.stare=1,Gt("stand",{...Em(.46),gain:.85,stare:1,dead:.5,shine:.9}),v.ox*=.2,v.oy*=.2,!v.grab){let r=Bn();Te(r.x,r.y-(innerWidth>innerHeight?-.03:.1),r.z,.28)}$e("(A wet hand closes over your mouth.)","",2.6,0),rn(.7,()=>{t()&&jt(X.assist?"Tap again and again to pull it off":"Swipe hard, again and again, to pull it off",null,{first:9,words:.1})}),rn(1.5,()=>{t()&&!m.faint&&Rn("p_still",.2)}),rn(4.4,()=>{t()&&(N("i_down",{at:Uf(),g:1.3,wet:0,ref:.5,lp:3600}),$e("Hang up.","In your ear",2.2,0))});for(let r=.5,s=0;r<e.limit;r+=cc(.42,.95-s++*.05))rn(r,()=>{t()&&N("heart",{via:"head",g:.35+.55*i()})});await Ve(()=>(Me.shut.value=.58*i()**2,e.hits>=e.need||X.sway&&q.now-e.start>e.limit));let a=e.hits>=e.need;if(m.gag=null,it(),pt(.04,.5),a){N("cloth",{via:"head",g:1.3,rate:1.5}),N("gasp",{via:"head",g:1.1}),ye(40);for(let r=0;r<.24;r+=.03)Xn(1-r/.24,1+r*5,q.now),Me.shut.value*=.6,await R(.03);return Xn(0),Me.shut.value=0,b.T.lamp=Fh[2].lamp,Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1}),k.stare=1,v.ox=v.oy=0,Te(Qi[0],1.46,Qi[1],.35),He(.6,.6),be("fan",1,.8),m.scare=!1,rn(1.5,()=>{v.lock=!1}),await R(.25),!0}return v.lock=!1,await Qe(1,.5),Xn(0),!1}async function P6(){return N("tap",{at:$i,g:1}),ti(null),ye([30,45,80]),await R(.9),m.forcedDown=!0,m.beside=m.scare=!1,Cr("down"),Ss(),kr(null),b.T.lamp=Fh[2].lamp,await oe("I couldn\u2019t breathe. I don\u2019t remember getting back to my bed.",3.8),Vf("down")}async function k6(n){return Object.assign(m,{caught:!!n.caught,looked:!!n.looked,faint:!!n.faint,again:n.again||!1,late:!!n.late,first:n.late||void 0,both:!0,gagged:!0,beside:!0,upright:!0,busy:!0,phase:"call"}),it(),Co([Gh(),El()[0]]),Of(),st.sheets.forEach(e=>e.bend()),ga("desk"),await Mi(n.late?"0020":"2350","Ravi was still on the phone. I\u2019d just got free.",3),b.minutes=n.late?1460:1430,Ha(2),qt("desk"),Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1}),k.stare=1,ar(),ti("open"),await Qe(0,.8),await R(.6),Hh()}async function Hh(n){X.resume={at:"phone",truth:!0,tin:!!m.tin,late:m.late?m.first||"down":!1,asked:!!(m.askedBefore||m.asked?.size),caught:!!m.caught,looked:!!m.looked,faint:!!m.faint,forcedDown:!!m.forcedDown,again:m.again||!1},ei(),m.live=!1,n&&(await mv(n),ti("open"),N("crackle",{via:"phone",g:.6}),await ft("desk",.5)),Ha(2),m.truth=!0,m.how=m.caught?"match":m.asked?.size?"asked":"none",Cr(m.late?"late":"first"),it(),He(.6,.6),pt(0,.6),await nn("y_wake",.3),m.late&&await oe("This time he let me shout. That was how I knew it was too late.",3.6),m.beside||(m.beside=!0,zt(1)&&await Ve(()=>!zt(1),1.5),Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1})),k.stare=1,(!m.both||m.late)&&_3();for(let h of["tan","hafiz","lim"])N("blanket",{at:Am(h),g:.8,delay:mr()*.6});for(let h=0;h<6;h++)N("mine",{at:[0,.05,3.6-h*.6],g:1.6,delay:.5+h*.2});let e=G(v.p.x,1.3,v.p.z);Gy([{i:0,x:.85,z:4.9,to:[.3,3.25],face:e,specs:1},{i:3,x:-.9,z:5.1,to:[-.62,2.95],face:e,pace:1.3},{i:4,x:-.85,z:5.9,to:[-.15,4.05],face:e,pace:.9,hug:1}]),b.T.spill=.22,v.grab||Te(.12,1.38,3.2,1.1),await R(.9),await Vn("t_who","Ong",{at:[.3,1.5,3.3],g:2,wet:.5},.3).then(h=>(Rs[0]&&(Rs[0].voice=h),R(h.len+.9))),v.grab||Te(1.4,1.05,.4,1);for(let h=0;h<4;h++)N("tap",{at:[.55,1.3,.15],g:.8,rate:1.5,delay:.2+h*.28});$e("(Somebody tries the big lights. They won\u2019t come on.)","",2.6,2),await R(1.9),m.late?(await nn("y_ravi",.8),$e("(Only rain.)","",2.4,2),await R(2.2),await oe("I\u2019d told Sergeant he was here. Nobody had gone to look for him.",3.4)):(n&&!m.faint?await Rn("p_still",.4):!m.both&&b.held&&await A6(),qh(),m.faint&&(await R(.5),await Rn("p_weak",.7)),await Rn("p_tell",.5),await ni([{t:"\u201CBecause of me.\u201D",id:"said"},{t:"Only tell him they\u2019re coming",id:"dodge",act:!0}])==="dodge"?(await nn("y_coming",.6),await Rn("p_lee3",.6),await Rn("p_story",.6),await oe("I couldn\u2019t answer him.",2),await Rn("p_never",.9)):(await nn("y_said",2.2),He(.35,.6),await Rn("p_rahim",2.6)));let t=[.05,1.55,.35];N("latch",{at:[-.4,1,0],g:1.1}),b.doorTo=1.15,b.T.spill=.6,N("door_open",{at:[0,1,0],g:1,rate:1.25});for(let h=0;h<5;h++)N("boot"+h%3,{at:[.1,.1,-1.6+h*.4],g:.9,delay:h*.2});fa(.3,-1.5,{aim:G(v.p.x,1.1,v.p.z),wet:!0,pace:2.1,lit:1.7}),di([.12,-.35],[-.02,.62]),zi(t,[v.p.x,1.05,v.p.z],1,9),ve.face=G(v.p.x,1.25,v.p.z),v.grab||Te(...t,1.5),await R(1);let i=[.95,1.62,1.66];await xt("s_who",[.02,1.6,.5],.1);for(let h=0;h<4;h++)N("boot"+h%3,{at:[.1+h*.25,.1,.6+h*.3],g:1,delay:h*.3});ve.pace=1.5,ve.low=!0,di([.1,1.35],[.52,2.02]),v.grab||R(.7).then(()=>Te(...i,1)),await R(1.3),bi(1.3),await ea("i_nobody",.5,"Next to you");let a=Bn();zi(i,a.toArray(),1,5),ve.face=null,await R(1.9),zi(i,[v.p.x,v.p.y-.32,v.p.z],.85,4),ve.face=G(v.p.x,v.p.y,v.p.z),v.grab||Te(...i,1),await R(1.4),zi(i,a.toArray(),1,4),ve.face=null,bi(1),await R(1.5),k.stare=1,ve.face=G(0,1.5,-.6),await xt("s_medic",i,.15),N("jeep",{via:"out",g:.48});for(let h=0;h<6;h++)N("boot"+h%3,{at:[.2-h*.3,.1,-.8-h*.4],g:.8-h*.1,delay:h*.22});if(await R(.5),v.grab||Te(ve.x,1.52,ve.z,1),await R(.6),ve.face=G(v.p.x,v.p.y,v.p.z),zi(i,[v.p.x,v.p.y-.34,v.p.z],.7,4),await L6(i),await xt("s_first",i,.4),m.looked&&await oe("I did see somebody at the track. But I never saw his face.",2.2),await ni([{t:"\u201CI never saw his face, Sergeant.\u201D",id:"first"},{t:"\u201CYes, Sergeant. I saw him.\u201D",id:"again"}])==="again"){if(await D6(i)==="over")return co("present");await nn("y_nothere",.6),await nn("y_said2",.4)}else await nn("y_said2",.7),await nn("y_nothere",.4);bi(1.5),await Ve(()=>zt(.8),1.5),b.beam.k=0,ke.on=!1;for(let h of[.1,1,0])Me.lamp.value.multiplyScalar(h),b.T.lamp=h,b.L.lamp=h,await R(.07);b.T.lamp=b.L.lamp=0,b.T.spill=.12,He(0,.1),be("fan",0,.1),it(),v.glance=null,await R(.9),ba(k.x,k.z,.8),await R(.55),N("inhale",{at:Uf(),g:1.2,ref:.5}),N("drip",{via:"head",g:.8,delay:.5});let s=Em(.44);Gt("stand",{...s,boy:!0,stare:1,dead:1,shine:.8,bright:.22}),k.boy=!0,k.stare=1,v.grab||Te(s.x,1.5,s.z,.5),await R(1.9);let o=[[-.02,3.95],[-.5,3.8],[-.16,4.55]];for(let[h,p]of Rs.entries())Object.assign(p,{to:o[h]||[p.x,p.z+1.3],back:1,pace:1.7,hands:1,wide:1,face:G(v.p.x-.5,1.4,v.p.z)});N("gasp",{at:[.3,1.5,3.6],g:1.6,rate:1.15}),zi([v.p.x-.75,1.05,v.p.z+.25],G(k.x,1.5,k.z).toArray(),.34,40),b.beam.now=.34,b.beam.cur=b.beam.to.clone(),ye([40,60,140]),v.shake=X.sway?.55:.15,pt(.55,.08),N("heart",{via:"head",g:.8}),m.beside=!1,rn(1.1,()=>Vn("t_that","Ong, behind you",{at:[.3,1.5,3.6],g:2,wet:.5},.1)),await R(3.4),pt(.16,1.6);let l=()=>[k.x,1.45,k.z];v.grab||(Te(-.06,1.34,4.1,.7,!0),N("boot1",{at:[.3,.1,3.8],g:.9}),N("boot2",{at:[-.3,.1,4],g:.8,delay:.35}),await R(1.9),ba(k.x,k.z,.8),Te(k.x,1.5,k.z,.45,!0),await R(.6),pt(.3,.1)),await Nf("a_came",1.1),pt(.05,2.5),He(.4,2),k.follow=!0;for(let h=0;h<24;h++){let p=.44+.48*lo(1,h/18);Object.assign(k,Em(p)),k.dead=1-.45*h/24,k.shine=.8-.6*h/24,h%9===4&&ba(k.x,k.z,.6),await R(.05)}b.T.lamp=.26,ge.sad=.8,ge.hug=1,await Nf("a_out",.35),ge.sad=1,await Nf("a_nobody",.7),v.grab||Te(ve.x,1.5,ve.z,1.1),ve.bow=.22,ve.hurt=1,await xt("s_rahim",i,1.2,{g:1.7}),await xt("s_know",i,.35,{g:1.7}),N("handle",{at:[-2.9,1,1.4],g:1}),N("third",{at:[-2.9,1,1.4],g:1.2,delay:.5}),Se.thirdTo=1,be("rainOut",2.2,.8),be("rain",1.6,1),b.T.moon=1.3,await R(.7),Ff(.8),k.follow=!1,ge.hug=0,v.grab||Te(-2.9,1.2,1.4,1.1),k.onStep=()=>N("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.9});let c=[],u=jl(-1.2,1.42,.62);for(let h=0;h<6;h++)rn(.4+h*.5,()=>{c.push([h%2,.55-h*.32,.95+h*.09+(h%2?.07:-.07),-Oh/2]),Qc(c)});await R(1.6),await u,await jl(-2.72,1.36,.62),await jl(-3.7,1.36,.62),Ko(),ae.ravioff.visible=Se.stain.visible=!0,ae.ravicover.visible=ae.kitbag.visible=!1,ve.bow=0,ve.pace=1.9,zi([-.6,1.6,1],[-2.9,1,1.36],1.2,5),di([.25,1.75],[-.95,1.3]),await xt("s_wait",[-.6,1.6,1],.3,{g:2.6}),ve.face=G(v.p.x,v.p.y,v.p.z);let f=()=>{b.held&&(b.held=!1,ti(null),bn())};m.late?(rn(.5,f),await oe("I gave Hafiz the phone. He kept calling Ravi\u2019s name.",3.5)):(await xt("s_stay",[-.4,1.6,1],.4),f()),ve.face=null,di([-2.4,1.36],[-3.7,1.36]),Ve(()=>ve.x<-2.8||!ve.on,9).then(()=>{ke.on=!1,ke.k=0,b.beam=null,fi()}),await Vh(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),m.caught||(hi(G(1.585,.7735,.545),"pinch","i",.9,G(.3,1,.2)),N("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),await oe("I took my match off the desk. I don\u2019t know why.",2.6)),await Qe(1,.8),m.knows=!!m.caught,X.resume={at:"range",again:m.again||!1,late:!!m.late,first:m.first,knows:m.knows,tin:!!m.tin,how:m.how},ei(),Cm()}async function L6(n){if(await xt("s_phone",n,.3),b.out=!0,N("cloth",{via:"head",g:.6}),ve.bow=.24,m.late&&ti(null),await R(.7),await xt("s_isit",n,.5),m.late?($e("(Only rain.)","",2.2,2),await R(2)):await wf("p_sgt",.25,{who:"On the phone"}),bi(1.4),k.stare=1,await R(.35),await ea("i_sgt",.5,"Next to you"),zi(n,Bn().toArray(),1,5),ve.face=null,!m.late){await R(.4);let e=wf("b_dont",0,{who:""});await R(.05),k.voice=N("b_dont",{at:Bn().toArray(),g:1.75,wet:.35,ref:1.3}),$e("Don\u2019t listen to him, Sergeant!","Both of them, at the same time",2.8,2),pt(.24,.3),ye([30,60,30]),await e,await R(.9),pt(.06,2)}b.out=!1,ve.bow=0,v.grab||Te(ve.x,1.52,ve.z,1),ve.face=G(v.p.x,v.p.y,v.p.z),zi(n,[v.p.x,v.p.y-.34,v.p.z],.7,4),await R(.6),m.late?ti("open"):await xt("s_both",n,.5)}async function D6(n){m.again="lie",ye(20),await nn("y_lie2",.5),He(.1,.3),be("fan",.1,.3),zi(n,Bn().toArray(),1,6),ve.face=null,bi(1.3),k.stare=1,await R(1.1),k.smile=.95,await R(1.8),pt(.3,.4),await oe("He smiled. Ravi never smiled like that.",2.8),m.late?($e("(Only rain, on the phone.)","",2.4,2),await R(2.4)):await Rn("p_weak",.6),v.grab||Te(ve.x,1.52,ve.z,1),ve.hurt=.6,pt(.05,1),zi(n,[v.p.x,v.p.y-.34,v.p.z],.7,4),ve.face=G(v.p.x,v.p.y,v.p.z),await xt("s_again",n,.3);let e=await ni([{t:"\u201CNo, Sergeant. That\u2019s not Ravi.\u201D",id:"first"},{t:"\u201CYes. That\u2019s Ravi, Sergeant.\u201D",id:"third"}]);if(k.smile=0,e==="third")return N6(n);He(.5,.6)}async function N6(n){return m.thrice=!0,ye(24),await nn("y_lie3",.7),k.smile=1,bi(1.2),await R(1.6),v.grab||Te(ve.x,1.52,ve.z,1),await xt("s_correct",n,1.1),He(.1,1),be("fan",.2,1),N("tap",{at:n,g:.9,rate:1.4}),b.beam.k=0,ke.on=!1,ke.k=0,ve.lit=.55,await R(.5),await oe("Sergeant didn\u2019t look sure. But I was Ravi\u2019s buddy, and I said he was here.",3.4),bi(1.1),await R(.5),ti(null),b.held=!1,N("clack",{at:$i,g:.8}),$e("(Ravi takes the phone out of your hand, and puts it down.)","",2.8,2),await R(2.6),await Qe(1,1.2),Eh(),fi(),b.beam=null,ke.on=!1,k.smile=0,b.door=b.doorTo=0,Object.assign(b.T,{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(b.L,b.T),"over"}async function Cm(n){return Eh(),m.live=m.truth=!1,b.held=!1,ti(null),b.beam=null,ke.on=!1,fi(),Ko(),await Nb(n),X.resume={at:"dawn",late:!!m.late,slow:!!m.slow,again:m.again||!1,drain:!!m.drain,lost:!!m.lost,first:m.first,knows:!!m.knows,tin:!!m.tin,how:m.how,forcedDown:!!m.forcedDown},ei(),S3()}async function S3(){m.phase="end",Gl(!0),m.late?await A3():await T3(),zh(m.late?"both":"seven")}var Nf=async(n,e)=>{let t=await Vn(n,"The boy",{at:[k.x,1.45,k.z],g:1.8,wet:.6,ref:1.3},e);ge.voice=t,await R(t.len+e),ge.voice===t&&(ge.voice=null)};async function co(n){m.phase="end",it(),m.live=m.truth=!1,Me.shut.value<.9&&await Qe(1,.9),b.held=!1,ae.receiver.visible=!0,kr(null),Object.assign(bh,cv[0]),b.beam=null,ke.on=!1,ti(null),n==="wrong"&&await z6(),n==="nobody"&&await U6(),n==="present"&&await F6(),tm(),zh(n)}async function z6(){j_(),Ko(),He(0,.6),be("fan",.5,1),await Mi("Sunday","Ravi\u2019s house. His mum had set my usual place.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ne.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]],a=async()=>{for(;m.phase==="end"&&!m.hushed;)N(mr()<.5?"tap":"clack",{at:i([mr()*1.4-.7,.8,-.8]),g:.22,rate:1.7+mr()*.6}),await R(.5+mr()*1.1)};Q_(),a();let r=async(l,c)=>{let u=await Vn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await R(u.len+c)},s=l=>nn(l,.4);await r("m_eat",.5),await s("y_wash"),await r("m_wah",.4),await s("y_promise"),$e("(She laughs.)","",1.8,2),await R(1.6),await r("m_quiet",.7),await r("m_nice",1.4);let o=await Vn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await R(o.len+.4),m.hushed=!0,be("fan",0,.4),await R(1.3),$e("(She stops chewing.)","",2,2),await R(1.16),eb(),await R(.44);for(let l=0;l<5;l++)tb(),N("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||$e("(Water is dripping from his chair.)","",3.4,2),await R(.95-l*.1);await R(.6)}async function U6(){jc("mon"),Ko(),b.dawn=1,b.T.lamp=0,b.T.tube=0,b.T.moon=.9,m.forcedDown||m.waited?(await oe("In the morning Ravi was up before me, laughing with Ong.",3.4),await oe("Every time I opened my mouth to tell them, he looked at me.",3.2)):(await oe("In the morning, I told Ong that a ghost had called me. He laughed. So did Ravi.",4.4),await oe("So I told myself I\u2019d done the right thing.",2.8)),await oe("At the ferry, the guard checked Ravi\u2019s photo twice. Then he let him board.",4.3),ae.ravicover.visible=ae.kitbag.visible=ae.ravishape.visible=!1,ae.ravioff.visible=Se.stain.visible=!0,qt("him"),Qc([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),He(.4,.5),be("rain",0,.5),be("rainOut",0,.5),await Mi("Monday","Bunk 44",2.2),await Qe(0,1.4),N("drip",{at:[1.6,.1,2.1],g:1}),$e("(Ravi\u2019s bed is empty. The mattress is soaking wet.)","",3.6,0),await R(1),N("drip",{at:[1.5,.1,2.1],g:1}),await R(2.8);let n=[.2,1.3,1.9];fa(-.1,3.1,{aim:v.p.clone(),torch:!1,lit:1.25}),di([.12,2.25]),v.grab||Te(.12,1.52,2.25,1.2),await R(1.1),ve.hurt=.55,await xt("s_opened",n,.7,{g:1.6}),await xt("s_died",n,.9,{g:1.6}),await xt("s_counted",n,1.2,{g:1.6}),v.grab||Te(1.7,.75,2.3,1.2),N("drip",{at:[1.6,.1,2.1],g:1}),v.grab||Te(ve.x,1.5,ve.z,1.2),ve.face=G(...$i),v.grab||Te(...$i,1.1),await R(1.2),await oe("That phone only calls our bunk. And I was on duty that night.",3.8),ve.face=v.p.clone(),v.grab||Te(ve.x,1.5,ve.z,1.1),await R(1.4),await xt("s_lee",n,1.4,{g:1.6}),await Qe(1,1.2)}async function F6(){jc("sat"),await oe(m.thrice?"The medic came back alone. Nobody at the hut, he said, only rain. And nobody was missing, so nobody looked again.":"I was so tired, I fell asleep straight away.",3.4),b.dawn=1,b.T.lamp=0,He(.35,.5),be("rain",0,.5),be("rainOut",0,.5),qt("top"),Gt("stand",{x:1,z:1.15,follow:!0,stare:1}),k.stare=1,b.minutes=420,N("koel",{at:[2,3,12],g:.5,ref:4}),fa(.08,.55,{aim:G(1,1.4,1.15),book:!0,torch:!1}),await Mi("0700","Roll call",2),await Qe(0,1.4),await R(.8);let n=[.1,1.6,.7];v.grab||Te(k.x-.22,1.36,k.z-.1,1.1),await xt("s_ravi",n,.8,{g:1.8}),await ea("r_ravi",.7),await xt("s_correct",n,1.4,{g:1.8}),await Qe(1,1.2)}async function M3(n,e){jc("sat"),Ko(),Dy(),Qc([]),k0(),b.held=!1,ae.receiver.visible=!0,b.door=b.doorTo=0,b.dawn=n,Object.assign(b.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:n<1?.25:.3,amb:n<1?1.2:1.35}),Object.assign(b.L,b.T),b.tubeF=1,Me.sat.value=1,b.minutes=420,He(.35,.5),be("rain",n<1?.8:0,.5),be("rainOut",n<1?.8:0,.5),be("fan",.6,.6),ae.ravicover.visible=ae.kitbag.visible=ae.ravishape.visible=!1,ae.ravioff.visible=Se.stain.visible=!0,qt("parade"),n===1&&N("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),fa(-.3,4.6,{aim:G(...Am("kumar")),book:!0,torch:!1,lit:1.25}),await Mi("0700",e,3);let t=rv.kumar;di([-.25,3]),Vh(2,[.2,.1,4],[-.2,.1,3.2]),Qe(0,1.6),await R(.5);for(let a of["kumar","goh"]){ve.aim.set(...Am(a)),v.grab||Te(ve.x+.3,1.4,ve.z,.9),await xt("s_"+a,t,.1);let r=Am(a),s=await Vn("r_"+a,"",{at:[r[0]*.85,r[1],r[2]],g:1.7,wet:.7},.05);await R(s.len+.4)}let i=[.45,1.6,2.2];return di([i[0],i[2]+.1]),ve.aim.copy(v.p),Vh(2,[.1,.1,3],[.45,.1,2.3]),v.grab||Te(...i,1),await xt("s_lee",i,.1),await R(.25),await nn("present",.6),ve.aim.set(1.9,.7,2.4),v.grab||Te(1.9,.7,2.4,.9),await xt("s_ravi",i,.5),i}var Is=[-2.35,1.36],vv=(n,e,t=.5)=>{let i=v.yaw+v.ox-lc(-(n-v.p.x),-(e-v.p.z));return zf(lc(lv(i),o3(i)))<t};async function T3(){let n=await M3(1,"The rain had stopped. Ravi was in the operating theatre.");await R(1.1),await nn("y_hosp",.6),ve.aim.copy(v.p),v.grab||Te(ve.x,1.5,ve.z,1),await xt("s_seven",n,.7),N("cover",{at:[n[0],1.2,n[2]],g:.9}),ve.book=!1,await R(1),await oe("He closed the book, but he didn\u2019t leave.",2.6),ve.aim.set(Is[0],1.4,Is[1]),ve.bow=.3,await xt("s_rec",n,1),He(.12,1),be("fan",.1,1),await R(2.4),Gt("stand",{x:Is[0],z:Is[1],boy:!0,follow:!1,bright:.2,gain:.4,dead:.46,shine:.22}),ge.bow=ge.bowTo=.8,await xt("s_rec2",n,1.4),ge.sad=.35,ge.hug=0,await Nf("a_here",.4),ye([12,50,20]),v.grab||Te(Is[0],1.35,Is[1],1.2),await Ve(()=>zt(.8),3),await R(1.2);let e=[-1.22,1.55,1.86];v.grab||Te(-1.95,1.3,1.62,1.4),ve.bow=.12,ve.hurt=.9,ve.pace=.8,di([e[0],e[2]]),Vh(3,[.4,.1,2.2],[-1.2,.1,1.86],{gap:.55}),await R(1.4),await xt("s_nine",e,.8,{g:1.9}),rn(3.4,()=>{v.grab||Te(Is[0]+.12,1.42,Is[1]+.06,1.6)}),await xt("s_bed",e,.9,{g:1.9}),v.grab||Te(-1.95,1.34,1.66,1.3),await oe("So that was why he checked every face himself.",3.6),await xt("s_batch",e,1,{g:1.9}),await oe("Nobody in the bunk said a word.",2.4),await xt("s_sorry",e,1.8,{g:1.9}),ge.bowTo=0,ge.sad=.75,await R(1.6),await Nf("a_home",1.1),await xt("s_can",e,.9,{g:1.9}),N("handle",{at:[-2.9,1,1.4],g:.8}),N("third",{at:[-2.9,1,1.4],g:1.1,delay:.4}),Se.thirdTo=1,b.T.moon=1.5,b.T.spill=.5,N("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await R(1.8),k.onStep=()=>N("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.6}),await jl(-3.6,1.36,.5),Ko(),await R(.6),await R(2.6),await Qe(1,1.8),Gr()}async function A3(){let n=await M3(.3,"It was still raining. Nobody had slept.");await R(2.6),await oe("This time, nobody answered for him.",2.6),He(.2,.6),N("handle",{at:[-2.9,1,1.4],g:1}),ye([20,40,60]),await R(.9),Object.assign(bh,{dead:.5,shine:.3}),b.stay=!0,ge.bow=ge.bowTo=.5,k.rub=0;let e=[[re.it,-2.55,1.74,"fig_it"],[re.ravi,-2.62,1.1,"fig_ravi"]];for(let[a,r,s]of e)Object.assign(a,{on:!0,x:r,z:s,yaw:lc(v.p.x-r,v.p.z-s),y:0,lit:.8,warm:0,rx:0,rz:0,gain:a===re.it?.3:.62,dead:.3,shine:.25,ease:1,sees:a===re.ravi});N("third",{at:[-2.9,1,1.4],g:1.2}),Se.thirdTo=1,be("rainOut",2.2,.8),b.T.moon=.7,v.grab||Te(-2.6,1.25,1.42,1.1),await R(2.6),N("drip",{at:[-2.5,1,1.5],g:1}),await oe("Two boys were standing at the third door. One of them was Ravi.",3.4);let t=[-1.22,1.55,1.92];ve.aim.set(-2.6,1.3,1.4),ve.book=!1,ve.bow=.12,ve.hurt=.9,R(1.2).then(()=>{b.stay&&(k.rub=1)}),R(5.2).then(()=>{k.rub=0}),di([-.3,2.1],[t[0],t[2]]),v.grab||Te(-2.05,1.28,1.6,1.2),await R(1.2),await xt("s_shout",t,1.4,{g:1.9}),ge.bowTo=0,re.it.sees=!0,await R(1.2),await ni([{t:"\u201CI should have gone back for you.\u201D",id:"sorry"},{t:"Say nothing",id:"nothing",act:!0}])==="nothing"?(m.unsaid=!0,await R(1.6)):await nn("y_sorry2",1.6);let i=k.voice=await Vn(m.unsaid?"r_wait":"r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await R(i.len+1.8),m.unsaid&&await oe("I know. I couldn\u2019t look at him.",2.8),await Qe(1,.35),re.it.on=re.ravi.on=re.it.sees=re.ravi.sees=!1,re.ravi.ease=0,b.stay=!1,k.rub=0,be("rain",0,1.2),be("rainOut",0,1.2),b.dawn=1,Gr(),await R(.8),await Qe(0,.8),N("drip",{at:[-2.5,.1,1.5],g:1}),await oe(vv(Is[0],Is[1])?"The rain stopped.":"The rain stopped. When I looked again, there was nobody there.",3.4),await Qe(1,1.6)}function O6(){if(m.canLift&&!b.held){ar();return}if(!(!b.held||q.now-b.liftedAt<2.4)&&!(!m.live||m.talking||m.scare||!ju())){if(!(q.now<b.hangAsk)){b.hangAsk=q.now+3.2,ki("Tap once more to put it down",3);return}b.hangAsk=0,li("down")}}Fo([{id:"gag",when:()=>!!m.gag,hit:()=>0,grab:n=>{let e=m.gag,t=!1,i=a=>{t&&a===1||m.gag!==e||q.now-e.start<.5||(a===1&&(t=!0),e.hits+=a,e.slip=lo(1.6,e.slip+.9*a),N("cloth",{via:"head",g:.8+.3*a,rate:1.2}),ye(a===1?30:12),X.sway&&(v.jolt=.3*a))};return{move(a,r){av(a-n.x0,r-n.y0)>60&&i(1)},up(a){!t&&!a.moved&&i(X.assist?.5:.34)}}}},{id:"guard",when:()=>!!m.pressure,hit:()=>0,grab:n=>{let e=m.pressure;function t(i,a,r){if(m.pressure!==e||q.now-e.start<.16)return;let s=Zs(e.tipAt);(r||X.assist||zf(a-s.y)<108&&i<s.x+95)&&li("push")}return{move(i,a){av(i-n.x0,a-n.y0)>22&&t(i,a,!0)},up(i){t(i.x,i.y,i.moved)}}}},{id:"matchLive",when:()=>m.live&&b.held&&!m.scare&&!m.late&&!m.caught,hit:Yr(1.585,.785,.545,.16,.09,.15),tap:()=>{ye(8),ju()&&!m.talking?li("match"):m.want=!0}},{id:"phoneLive",when:()=>m.phase==="call"&&(b.held||m.canLift),hit:Yr(1.72,.87,.26,.34,.26,.3),tap:O6},{id:"title",when:()=>m.phase==="title",hit:()=>0,tap:()=>vt.title()}]);hy(["gag","guard","myBunk","him","tin","slip","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","listen","feel","tear","calm","keepHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);function B6(){let n=m.gag;if(!n)return;let e=lo(.1,q.now-n.t);n.t=q.now,n.k=lo(1,n.k+e*7),n.slip*=Math.exp(-e*2.6),Xn(n.k,n.slip,q.now)}function E3(){E6(),B6(),nb()}var R3=async(n,e={})=>{u3(),$p(),Object.assign(m,e),Gl(!0),document.querySelector("#chapters").hidden=!0,Co([Gh(),El()[0]]),Of(),st.sheets.forEach(t=>t.bend()),hv(),l3(),c3(),await $l(),n==="roll"&&sv(),n==="look"&&(Gt("lie",{eyes:0,turned:.4}),Ha(0,!0),qt("desk"),ga("desk"),d3()),n==="phone"&&Bf(!0),n==="rescue"&&(Me.shut.value=1,Cm(e.from)),(n==="seven"||n==="both")&&(Me.shut.value=1,m.phase="end",(n==="seven"?T3:A3)().then(()=>zh(n))),n==="hut"&&e3(e.part).then(()=>{e.part<4&&sv()}),n==="call"&&(ga("desk"),Gt("lie",{eyes:1}),Ha(1,!0),m.phase="call",m.busy=!0,qt("desk"),ar(),R(.4).then(x3)),n==="ask"&&(ga("desk"),Ha(1,!0),m.phase="call",m.busy=!0,qt("desk"),ar(),Gt("sit",{stare:0}),m.live=!0,R(2.6).then(()=>{dv(),w3()})),n==="truth"&&(m.phase="call",m.busy=!0,Ha(1,!0),qt("desk"),ar(),m.beside=!0,Gt("stand",{x:Qi[0],z:Qi[1],gain:.72,stare:1}),R(.4).then(Hh)),["wrong","nobody","present"].includes(n)&&co(n)};var Hf=[],ho=new H,xv=new H;function V6(n){if(!Hf[n]){let e=new We(Wt(1,1),_n("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.-k*smoothstep(1.,.12,d)),1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:Yd,blendEquation:Os,blendSrc:Kd,blendDst:Zd}));e.rotation.order="YXZ",e.rotation.x=-Math.PI/2,e.frustumCulled=!1,e.renderOrder=1,qe.add(e),Hf[n]=e}return Hf[n]}var C3=(n,e,t,i,a,r,s,o)=>{let l=V6(n);l.visible=s>.02,l.position.set(e,.007,t),l.rotation.y=i,l.scale.set(a,r,1),l.material.uniforms.k.value=s,l.layers.mask=o};function I3(){let n=0;for(let e of[ct.ravi,ct.boy,ct.sgt,...ct.men]){if(!e?.root.visible||!e.meshes.body.visible)continue;e.root.updateMatrixWorld();let t=e.root.matrixWorld,i=e.meshes.body.layers.mask,a=e.root.rotation.y,r=0;for(let s of["footL","footR"]){ho.copy(e.b.P[e.b.I[s]]).applyMatrix4(t),xv.set(0,0,1).transformDirection(t);let o=Math.max(0,1-Math.max(0,ho.y-.1)/.14)*(ho.y>-.05?1:0);r=Math.max(r,o),C3(n++,ho.x+xv.x*.055,ho.z+xv.z*.055,a,.28,.46,.88*o,i)}ho.copy(e.b.P[e.b.I.hips]).applyMatrix4(t),C3(n++,ho.x,ho.z,a,1,.85,ho.y>.6?.5*r:0,i)}for(;n<Hf.length;n++)Hf[n].visible=!1}var P3=n=>document.querySelector(n);function Gf(n){Sw(n),E3(n),em(n),py(n),b.expo=X.bright,v1(n),I1(n),ob(n),V_(n),K_(n,ne),A_(n,re,ae,k,ge),gb(n),Tb(n),I3(),e_(n),ub(n),$2(n),Po(n),Pw(n)}var km=0,wv=!1;function k3(n){if(wv)return;if(requestAnimationFrame(k3),window.HOLD){km=n;return}let e=(n-km)/1e3;if(It.half&&e<.0265||(km=n,Vl.on))return;let t=Math.min(.4,e)*(Js.on?7:1);do{let i=Math.min(.05,t);Gf(i),t-=i}while(t>.002);$n.render(qe,ne),O2(e)}function H6(){Gs.addEventListener("pointerdown",n=>{ku("input"),n.preventDefault();try{Gs.setPointerCapture(n.pointerId)}catch{}g0(),uy(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Gs.addEventListener("pointermove",n=>fy(n.pointerId,n.clientX,n.clientY)),Gs.addEventListener("pointerup",n=>dy(n.pointerId)),Gs.addEventListener("pointercancel",n=>Oo(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>pn.ctx&&g0(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||B2());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Gs.addEventListener(n,e=>e.preventDefault(),{passive:!1})}function G6(n){if(n.preventDefault(),wv)return;wv=!0,Oo(),ih(!0);let e=q2()&&!Rr,t={roll:"roll",night:"roll",call:"bunk",rescue:"road"}[m.phase];Ru(e?"The picture stopped.<br>Your place is saved.<br>Tap to go back.":"The picture stopped.<br>Tap to start this chapter again.",()=>{if(!e&&t)try{let i=new URL(location.href);for(let a of["range","roll","bunk","road","ride","sunday"])i.searchParams.delete(a);i.searchParams.set(t,""),location.replace(i);return}catch{}location.reload()})}async function W6(){let n=P3("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!$n.getContext())throw Error("webgl");Ew(),await Promise.all([U2(a=>t(a*.95)),J2(),tw(),ew()]),C1(),Qw(),Y_();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,Oo()),Hc(),ly(),Vl.on&&(v1(0),$n.render(qe,ne))}),Hc(),ci.release=()=>Oo(),pn.lost=Xw,f3(async()=>{await g0(),y0(X.sound)}),Wh(),Gf(1/60),$n.compile(qe,ne);for(let a in ae)ae[a].userData.v=ae[a].visible,ae[a].visible=!0;$n.render(qe,ne);for(let a in ae)ae[a].visible=ae[a].userData.v;Gf(1/60),$n.render(qe,ne),t(1),H6(),Gs.addEventListener("webglcontextlost",G6),P3("#load").classList.add("gone"),ku("cover"),requestAnimationFrame(a=>{km=a,k3(a)}),$l()}catch(i){console.error(i),Ru("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={medic:sn,setLitter:Rh,sgt:ve,bring:fa,dismiss:fi,walkTo:di,LOG:Gc,folk:ct,loadFolk:Bo,standing:rr,sitting:gh,cast:mt,GAIN:yh,drawRaw:()=>$n.render(qe,ne),R:F,boy:ge,poseBoy:am,armParts:lb,H:A,E:Re,fist:se,him:k,put:Gt,headAt:Bn,seen:zt,loadHim:$l,finish:zh,P:Se,headOf:xs,jump:R3,go:ft,turnTo:Te,match:{lay:ga,slide:M0,carry:a_},hut:{show:qo,pose:On,chest:Go,evening:_m,recruit:q0},glare:ke,reach:Tn,drop:bn,G:m,W:b,U:Me,rig:v,reset:qt,ST:ut,world:k1,obj:ae,hand:nt,cam:ne,perf:It,clock:q,touch:my,saved:X,save:ei,play:N,A:pn,fig:re,lightning:Ff,frame:Gf,title:Wh,gl:$n,scene:qe,async run(n,e=1/30){for(let t=0;t<n;t+=e)Gf(e*(Js.on?7:1)),await 0,await 0,await 0,await 0},draw:()=>$n.render(qe,ne)});W6();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
