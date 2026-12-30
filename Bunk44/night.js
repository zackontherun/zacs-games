(()=>{var Zy=Object.defineProperty;var k0=(n,e)=>{for(var t in e)Zy(n,t,{get:e[t],enumerable:!0})};var hg=0,$d=1,ug=2;var Wl=1,fg=2,Fo=3,Bs=0,ci=1,hi=2,wa=0,ko=1,Vr=2,Kd=3,jd=4,dg=5;var Sa=100,pg=101,mg=102,gg=103,vg=104,xg=200,yg=201,_g=202,bg=203,Qd=204,ep=205,wg=206,Sg=207,Mg=208,Tg=209,Ag=210,Eg=211,Rg=212,Cg=213,Ig=214,Rh=0,Ch=1,Ih=2,Eo=3,Ph=4,Lh=5,Dh=6,Nh=7,tp=0,Pg=1,Lg=2,Gr=0,np=1,ip=2,rp=3,sp=4,ap=5,op=6,lp=7;var cp=300,ds=301,zs=302,ql=303,Xl=304,Ro=1e3,Ur=1001,Uh=1002,fn=1003,iu=1004;var hp=1005;var Wn=1006,Dg=1007;var Hr=1008;var Di=1009,up=1010,fp=1011,Oo=1012,ru=1013,gr=1014,$i=1015,vr=1016,su=1017,au=1018,Ma=1020,dp=35902,pp=35899,mp=1021,gp=1022,Ni=1023,kr=1026,Wr=1027,vp=1028,ou=1029,Vs=1030,lu=1031;var cu=1033,Yl=33776,Zl=33777,Jl=33778,$l=33779,hu=35840,uu=35841,fu=35842,du=35843,pu=36196,mu=37492,gu=37496,vu=37488,xu=37489,Kl=37490,yu=37491,_u=37808,bu=37809,wu=37810,Su=37811,Mu=37812,Tu=37813,Au=37814,Eu=37815,Ru=37816,Cu=37817,Iu=37818,Pu=37819,Lu=37820,Du=37821,Nu=36492,Uu=36494,Fu=36495,ku=36283,Ou=36284,jl=36285,Bu=36286;var El=2300,Fh=2301,Ah=2302,Hd=2303,Wd=2400,qd=2401,Xd=2402;var Ng=3200;var xp=0,Ug=1,Ki="",Ii="srgb",xa="srgb-linear",Rl="linear",qt="srgb";var Eh=7680;var Fg=519,kg=512,Og=513,Bg=514,yp=515,zg=516,Vg=517,_p=518,bp=519,Gg=35044;var Gs="300 es",Yi=2e3,Cl=2001;function Jy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var $y={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($y.Float16Array=Float16Array);function Ky(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Il(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hg(){let n=Il("canvas");return n.style.display="block",n}var O0={},Co=null;function wp(...n){let e="THREE."+n.shift();Co?Co("log",e,...n):console.log(e,...n)}function Wg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=Wg(n);let e="THREE."+n.shift();if(Co)Co("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=Wg(n);let e="THREE."+n.shift();if(Co)Co("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fr(...n){let e=n.join(" ");e in O0||(O0[e]=!0,st(...n))}function qg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Xg={[Rh]:Rh,[Ih]:Dh,[Ph]:Ph,[Eo]:Lh,[Ch]:Ch,[Dh]:Ih,[Nh]:Nh,[Lh]:Eo},Or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _d=Math.PI/180,kh=180/Math.PI;function Ql(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function Dt(n,e,t){return Math.max(e,Math.min(t,n))}function jy(n,e){return(n%e+e)%e}function bd(n,e,t){return(1-t)*n+t*e}function zu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qy(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Sp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function e_(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Sp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Rp=class Rp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rp.prototype.isVector2=!0;var Ct=Rp,Xt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);g=Math.sin(g*S)/C,o=Math.sin(o*S)/C,l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+p*o,f=f*g+x*o;let S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cp=class Cp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(B0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(B0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cp.prototype.isVector3=!0;var V=Cp,wd=new V,B0=new Xt,Ip=class Ip{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],x=r[0],m=r[3],g=r[6],S=r[1],C=r[4],R=r[7],P=r[2],T=r[5],v=r[8];return s[0]=a*x+o*S+l*P,s[3]=a*m+o*C+l*T,s[6]=a*g+o*R+l*v,s[1]=c*x+u*S+f*P,s[4]=c*m+u*C+f*T,s[7]=c*g+u*R+f*v,s[2]=h*x+d*S+p*P,s[5]=h*m+d*C+p*T,s[8]=h*g+d*R+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,d=c*s-a*l,p=t*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sd.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sd.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ip.prototype.isMatrix3=!0;var at=Ip,Sd=new at,z0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t_(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===qt&&(r.r=hs(r.r),r.g=hs(r.g),r.b=hs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ki?Rl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:e,whitePoint:i,transfer:Rl,toXYZ:z0,fromXYZ:V0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:e,whitePoint:i,transfer:qt,toXYZ:z0,fromXYZ:V0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}}),n}var Et=t_();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo,Oh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fo===void 0&&(fo=Il("canvas")),fo.width=e.width,fo.height=e.height;let r=fo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Il("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=hs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n_=0,Io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Ql(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Md(r[a].image)):s.push(Md(r[a]))}else s=Md(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var i_=0,Td=new V,qn=class n extends Or{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ur,r=Ur,s=Wn,a=Hr,o=Ni,l=Di,c=n.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Ql(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Td).x}get height(){return this.source.getSize(Td).y}get depth(){return this.source.getSize(Td).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ro:e.x=e.x-Math.floor(e.x);break;case Ur:e.x=e.x<0?0:1;break;case Uh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ro:e.y=e.y-Math.floor(e.y);break;case Ur:e.y=e.y<0?0:1;break;case Uh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=cp;qn.DEFAULT_ANISOTROPY=1;var Pp=class Pp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Dt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,R=(d+1)/2,P=(g+1)/2,T=(u+h)/4,v=(f+x)/4,A=(p+m)/4;return C>R&&C>P?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=T/i,s=v/i):R>P?R<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),i=T/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=v/s,r=A/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(f-x)/S,this.z=(h-u)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pp.prototype.isVector4=!0;var nn=Pp,Bh=class extends Or{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new qn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Bh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pl=class extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zh=class extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nu=class nu{constructor(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m)}set(e,t,i,r,s,a,o,l,c,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/po.setFromMatrixColumn(e,0).length(),s=1/po.setFromMatrixColumn(e,1).length(),a=1/po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,s_)}lookAt(e,t,i){let r=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Rs.crossVectors(i,Ri),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Rs.crossVectors(i,Ri)),Rs.normalize(),th.crossVectors(Ri,Rs),r[0]=Rs.x,r[4]=th.x,r[8]=Ri.x,r[1]=Rs.y,r[5]=th.y,r[9]=Ri.y,r[2]=Rs.z,r[6]=th.z,r[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],S=i[3],C=i[7],R=i[11],P=i[15],T=r[0],v=r[4],A=r[8],B=r[12],D=r[1],O=r[5],J=r[9],z=r[13],X=r[2],K=r[6],re=r[10],Y=r[14],oe=r[3],$=r[7],le=r[11],Pe=r[15];return s[0]=a*T+o*D+l*X+c*oe,s[4]=a*v+o*O+l*K+c*$,s[8]=a*A+o*J+l*re+c*le,s[12]=a*B+o*z+l*Y+c*Pe,s[1]=u*T+f*D+h*X+d*oe,s[5]=u*v+f*O+h*K+d*$,s[9]=u*A+f*J+h*re+d*le,s[13]=u*B+f*z+h*Y+d*Pe,s[2]=p*T+x*D+m*X+g*oe,s[6]=p*v+x*O+m*K+g*$,s[10]=p*A+x*J+m*re+g*le,s[14]=p*B+x*z+m*Y+g*Pe,s[3]=S*T+C*D+R*X+P*oe,s[7]=S*v+C*O+R*K+P*$,s[11]=S*A+C*J+R*re+P*le,s[15]=S*B+C*z+R*Y+P*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],S=l*d-c*h,C=o*d-c*f,R=o*h-l*f,P=a*d-c*u,T=a*h-l*u,v=a*f-o*u;return t*(x*S-m*C+g*R)-i*(p*S-m*P+g*T)+r*(p*C-x*P+g*v)-s*(p*R-x*T+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],S=t*o-i*a,C=t*l-r*a,R=t*c-s*a,P=i*l-r*o,T=i*c-s*o,v=r*c-s*l,A=u*x-f*p,B=u*m-h*p,D=u*g-d*p,O=f*m-h*x,J=f*g-d*x,z=h*g-d*m,X=S*z-C*J+R*O+P*D-T*B+v*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return e[0]=(o*z-l*J+c*O)*K,e[1]=(r*J-i*z-s*O)*K,e[2]=(x*v-m*T+g*P)*K,e[3]=(h*T-f*v-d*P)*K,e[4]=(l*D-a*z-c*B)*K,e[5]=(t*z-r*D+s*B)*K,e[6]=(m*R-p*v-g*C)*K,e[7]=(u*v-h*R+d*C)*K,e[8]=(a*J-o*D+c*A)*K,e[9]=(i*D-t*J-s*A)*K,e[10]=(p*T-x*R+g*S)*K,e[11]=(f*R-u*T-d*S)*K,e[12]=(o*B-a*O-l*A)*K,e[13]=(t*O-i*B+r*A)*K,e[14]=(x*C-p*P-m*S)*K,e[15]=(u*P-f*C+h*S)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,d=s*u,p=s*f,x=a*u,m=a*f,g=o*f,S=l*c,C=l*u,R=l*f,P=i.x,T=i.y,v=i.z;return r[0]=(1-(x+g))*P,r[1]=(d+R)*P,r[2]=(p-C)*P,r[3]=0,r[4]=(d-R)*T,r[5]=(1-(h+g))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(p+C)*v,r[9]=(m-S)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=po.set(r[0],r[1],r[2]).length(),o=po.set(r[4],r[5],r[6]).length(),l=po.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ur.copy(this);let c=1/a,u=1/o,f=1/l;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=u,ur.elements[5]*=u,ur.elements[6]*=u,ur.elements[8]*=f,ur.elements[9]*=f,ur.elements[10]*=f,t.setFromRotationMatrix(ur),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Yi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Yi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Cl)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Yi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Yi)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Cl)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nu.prototype.isMatrix4=!0;var Ft=nu,po=new V,ur=new Ft,r_=new V(0,0,0),s_=new V(1,1,1),Rs=new V,th=new V,Ri=new V,G0=new Ft,H0=new Xt,Ls=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return G0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return H0.setFromEuler(this),this.setFromQuaternion(H0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a_=0,W0=new V,mo=new Xt,ss=new Ft,nh=new V,Sl=new V,o_=new V,l_=new Xt,q0=new V(1,0,0),X0=new V(0,1,0),Y0=new V(0,0,1),Z0={type:"added"},c_={type:"removed"},go={type:"childadded",child:null},Ad={type:"childremoved",child:null},Ed=!0,Rd=!0,Br=class n extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Ql(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Ls,i=new Xt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ft},normalMatrix:{value:new at}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Ed,this.matrixWorldAutoUpdate=Rd,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,t){return mo.setFromAxisAngle(e,t),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(q0,e)}rotateY(e){return this.rotateOnAxis(X0,e)}rotateZ(e){return this.rotateOnAxis(Y0,e)}translateOnAxis(e,t){return W0.copy(e).applyQuaternion(this.quaternion),this.position.add(W0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(q0,e)}translateY(e){return this.translateOnAxis(X0,e)}translateZ(e){return this.translateOnAxis(Y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nh.copy(e):nh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Sl,nh,this.up):ss.lookAt(nh,Sl,this.up),this.quaternion.setFromRotationMatrix(ss),r&&(ss.extractRotation(r.matrixWorld),mo.setFromRotationMatrix(ss),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Z0),go.child=e,this.dispatchEvent(go),go.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c_),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Z0),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,e,o_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,l_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ed}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ed=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rd=e}};Br.DEFAULT_UP=new V(0,1,0);var li=class extends Br{constructor(){super(),this.isGroup=!0,this.type="Group"}},h_={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new li;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},da={h:0,s:0,l:0};function Cd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=jy(e,1),t=Dt(t,0,1),i=Dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Cd(a,s,e+1/3),this.g=Cd(a,s,e),this.b=Cd(a,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=Ii){function i(s){s!==void 0&&parseFloat(s)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ii){let i=Yg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ii){return Et.workingToColorSpace(ni.copy(this),e),Math.round(Dt(ni.r*255,0,255))*65536+Math.round(Dt(ni.g*255,0,255))*256+Math.round(Dt(ni.b*255,0,255))}getHexString(e=Ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(ni.copy(this),t);let i=ni.r,r=ni.g,s=ni.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=Ii){Et.workingToColorSpace(ni.copy(this),e);let t=ni.r,i=ni.g,r=ni.b;return e!==Ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(da),fr.s===0&&(fr.h=da.h),da.s===0&&(da.h=fr.h);let i=bd(fr.h,da.h,t),r=bd(fr.s,da.s,t),s=bd(fr.l,da.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Ot;Ot.NAMES=Yg;var Ll=class extends Br{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=new V,as=new V,Id=new V,os=new V,vo=new V,xo=new V,J0=new V,Pd=new V,Ld=new V,Dd=new V,Nd=new nn,Ud=new nn,Fd=new nn,Dl=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dr.subVectors(e,t),r.cross(dr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){dr.subVectors(r,t),as.subVectors(i,t),Id.subVectors(e,t);let a=dr.dot(dr),o=dr.dot(as),l=dr.dot(Id),c=as.dot(as),u=as.dot(Id),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Nd.setScalar(0),Ud.setScalar(0),Fd.setScalar(0),Nd.fromBufferAttribute(e,t),Ud.fromBufferAttribute(e,i),Fd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nd,s.x),a.addScaledVector(Ud,s.y),a.addScaledVector(Fd,s.z),a}static isFrontFacing(e,t,i,r){return dr.subVectors(i,t),as.subVectors(e,t),dr.cross(as).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dr.subVectors(this.c,this.b),as.subVectors(this.a,this.b),dr.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;vo.subVectors(r,i),xo.subVectors(s,i),Pd.subVectors(e,i);let l=vo.dot(Pd),c=xo.dot(Pd);if(l<=0&&c<=0)return t.copy(i);Ld.subVectors(e,r);let u=vo.dot(Ld),f=xo.dot(Ld);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(vo,a);Dd.subVectors(e,s);let d=vo.dot(Dd),p=xo.dot(Dd);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(xo,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return J0.subVectors(s,r),o=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(J0,o);let g=1/(m+x+h);return a=x*g,o=h*g,t.copy(i).addScaledVector(vo,a).addScaledVector(xo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ds=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pr):pr.fromBufferAttribute(s,a),pr.applyMatrix4(e.matrixWorld),this.expandByPoint(pr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ih.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ih.copy(i.boundingBox)),ih.applyMatrix4(e.matrixWorld),this.union(ih)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pr),pr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ml),rh.subVectors(this.max,Ml),yo.subVectors(e.a,Ml),_o.subVectors(e.b,Ml),bo.subVectors(e.c,Ml),!kd(u_,yo,_o,bo,rh)))return!1;Cs.subVectors(_o,yo),Is.subVectors(bo,_o),pa.subVectors(yo,bo);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-pa.z,pa.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,pa.z,0,-pa.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-pa.y,pa.x,0];return kd(t,yo,_o,bo,rh)?(sh.crossVectors(Cs,Is),t=[sh.x,sh.y,sh.z],kd(t,yo,_o,bo,rh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new V,new V,new V,new V,new V,new V,new V,new V],pr=new V,ih=new Ds,yo=new V,_o=new V,bo=new V,Cs=new V,Is=new V,pa=new V,Ml=new V,rh=new V,sh=new V,ma=new V,u_=[1,0,0,0,1,0,0,0,1];function kd(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ma.fromArray(n,s);let o=r.x*Math.abs(ma.x)+r.y*Math.abs(ma.y)+r.z*Math.abs(ma.z),l=e.dot(ma),c=t.dot(ma),u=i.dot(ma);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var An=new V,ah=new Ct,f_=0,cn=class extends Or{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gg,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=e!==void 0?Sp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ah.fromBufferAttribute(this,t),ah.applyMatrix3(e),this.setXY(t,ah.x,ah.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e_(e,this.array)}};var Nl=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ul=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Zi=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},d_=new Ds,Tl=new V,Od=new V,Do=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):d_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);let t=Tl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Tl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Od.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(Od)),this.expandByPoint(Tl.copy(e.center).sub(Od))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p_=0,Xi=new Ft,Bd=new Br,wo=new V,Ci=new Ds,Al=new Ds,Dr=new V,oh=new V,lh=new V,Ji=class n extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Ql(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jy(e)?Ul:Nl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,i){return Xi.makeTranslation(e,t,i),this.applyMatrix4(Xi),this}scale(e,t,i){return Xi.makeScale(e,t,i),this.applyMatrix4(Xi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ci.setFromBufferAttribute(s),this.morphTargetsRelative?(oh.addVectors(this.boundingBox.min,Ci.min),lh.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(oh),this.boundingBox.expandByPoint(lh)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Al.setFromBufferAttribute(o),this.morphTargetsRelative?(oh.addVectors(Ci.min,Al.min),lh.addVectors(Ci.max,Al.max),Ci.expandByPoint(oh),Ci.expandByPoint(lh)):(Ci.expandByPoint(Al.min),Ci.expandByPoint(Al.max))}Ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Dr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Dr.fromBufferAttribute(o,c),l&&(wo.fromBufferAttribute(e,c),Dr.add(wo)),r=Math.max(r,i.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,l[B]=new V;let u=new V,f=new V,h=new V,d=new Ct,p=new Ct,x=new Ct,m=new V,g=new V;function S(B,D,O){c[B]=c[D]=c[O]=1,u.fromBufferAttribute(i,B),f.fromBufferAttribute(i,D),h.fromBufferAttribute(i,O),d.fromBufferAttribute(s,B),p.fromBufferAttribute(s,D),x.fromBufferAttribute(s,O),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let J=1/(p.x*x.y-x.x*p.y);isFinite(J)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(J),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(J),o[B].add(m),o[D].add(m),o[O].add(m),l[B].add(g),l[D].add(g),l[O].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let B=0,D=C.length;B<D;++B){let O=C[B],J=O.start,z=O.count;for(let X=J,K=Math.min(e.count,J+z);X<K;X+=3)S(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let R=new V,P=new V,T=new V,v=new V;function A(B){T.fromBufferAttribute(r,B),v.copy(T);let D=o[B];R.copy(D),R.sub(T.multiplyScalar(T.dot(D))).normalize(),R.lengthSq()===0&&(Math.abs(v.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(v,R).normalize()),P.crossVectors(v,D);let J=P.dot(l[B])<0?-1:1;a.setXYZW(B,R.x,R.y,R.z,J)}for(let B=0,D=i.count;B<D;++B)c[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new cn(h,u,f)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zd=new V,m_=new V,g_=new at,mr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=zd.subVectors(i,t).cross(m_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(zd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||g_.getNormalMatrix(e),r=this.coplanarPoint(zd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v_=0,ya=class extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Ql(),this.name="",this.type="Material",this.blending=ko,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=ep,this.blendEquation=Sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eh,this.stencilZFail=Eh,this.stencilZPass=Eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ct().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new V,Vd=new V,ch=new V,hh=new V,Fl=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vd.copy(e).add(t).multiplyScalar(.5),ch.copy(t).sub(e).normalize(),hh.copy(this.origin).sub(Vd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ch),o=hh.dot(this.direction),l=-hh.dot(ch),c=hh.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vd).addScaledVector(ch,h),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),r=cs.dot(cs)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=i.x-a.x,S=i.y-a.y,C=i.z-a.z,R=Math.abs(l),P=Math.abs(c),T=Math.abs(u),v,A,B,D,O,J,z,X,K,re,Y,oe;if(R>=P&&R>=T?(B=l,J=f,K=p,oe=g,l>=0?(v=c,A=u,D=h,O=d,z=x,X=m,re=S,Y=C):(v=u,A=c,D=d,O=h,z=m,X=x,re=C,Y=S)):P>=T?(B=c,J=h,K=x,oe=S,c>=0?(v=u,A=l,D=d,O=f,z=m,X=p,re=C,Y=g):(v=l,A=u,D=f,O=d,z=p,X=m,re=g,Y=C)):(B=u,J=d,K=m,oe=C,u>=0?(v=l,A=c,D=f,O=h,z=p,X=x,re=g,Y=S):(v=c,A=l,D=h,O=f,z=x,X=p,re=S,Y=g)),B===0)return null;let $=v/B,le=A/B,Pe=1/B,De=D-$*J,mt=O-le*J,ie=z-$*K,we=X-le*K,Ne=re-$*oe,Ze=Y-le*oe,Ae=Ne*we-Ze*ie,ht=De*Ze-mt*Ne,gn=ie*mt-we*De;if(r){if(Ae<0||ht<0||gn<0)return null}else if((Ae<0||ht<0||gn<0)&&(Ae>0||ht>0||gn>0))return null;let je=Ae+ht+gn;if(je===0)return null;let Bt=Pe*(Ae*J+ht*K+gn*oe);return(je>0?Bt<0:Bt>0)?null:this.at(Bt/je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_a=class extends ya{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$0=new Ft,ga=new Fl,uh=new Do,K0=new V,fh=new V,dh=new V,ph=new V,j0=new V,Q0=new V,eg=new V,mh=new Ct,gh=new Ct,vh=new Ct,Gd=new nn,xh=new nn,tg=new V,yh=new V,Ue=class extends Br{constructor(e=new Ji,t=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){xh.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Gd.fromBufferAttribute(a[c],t),o?xh.addScaledVector(Gd,f):xh.addScaledVector(Gd.sub(i),f))}i.add(xh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uh.copy(i.boundingSphere),uh.applyMatrix4(s),ga.copy(e.ray).recast(e.near),!(uh.containsPoint(ga.origin)===!1&&(ga.intersectSphere(uh,K0)===null||ga.origin.distanceToSquared(K0)>(e.far-e.near)**2))&&($0.copy(s).invert(),ga.copy(e.ray).applyMatrix4($0),!(i.boundingBox!==null&&ga.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ga)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let R=S,P=C;R<P;R+=3){let T=o.getX(R),v=o.getX(R+1),A=o.getX(R+2);r=_h(this,g,e,i,c,u,f,T,v,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let S=o.getX(m),C=o.getX(m+1),R=o.getX(m+2);r=_h(this,a,e,i,c,u,f,S,C,R),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),C=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let R=S,P=C;R<P;R+=3){let T=R,v=R+1,A=R+2;r=_h(this,g,e,i,c,u,f,T,v,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let S=m,C=m+1,R=m+2;r=_h(this,a,e,i,c,u,f,S,C,R),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function x_(n,e,t,i,r,s,a,o){let l;if(e.side===ci?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Bs,o),l===null)return null;yh.copy(o),yh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yh);return c<t.near||c>t.far?null:{distance:c,point:yh.clone(),object:n}}function _h(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,fh),n.getVertexAttribute("position",l,dh),n.getVertexAttribute("position",c,ph);let u=x_(n,e,t,i,fh,dh,ph,tg);if(u){let f=new V;Dl.getBarycoord(tg,fh,dh,ph,f),r&&(n.getVertexAttribute("uv",o,mh),n.getVertexAttribute("uv",l,gh),n.getVertexAttribute("uv",c,vh),u.uv=new Ct().addScaledVector(mh,f.x).addScaledVector(gh,f.y).addScaledVector(vh,f.z)),s&&(n.getVertexAttribute("uv1",o,mh),n.getVertexAttribute("uv1",l,gh),n.getVertexAttribute("uv1",c,vh),u.uv1=new Ct().addScaledVector(mh,f.x).addScaledVector(gh,f.y).addScaledVector(vh,f.z)),a&&(n.getVertexAttribute("normal",o,j0),n.getVertexAttribute("normal",l,Q0),n.getVertexAttribute("normal",c,eg),u.normal=new V().addScaledVector(j0,f.x).addScaledVector(Q0,f.y).addScaledVector(eg,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};Dl.getNormal(fh,dh,ph,h.normal),u.face=h,u.barycoord=f}return u}var No=class extends qn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=fn,u=fn,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=new Do,y_=new Ct(.5,.5),bh=new V,ba=class{constructor(e=new mr,t=new mr,i=new mr,r=new mr,s=new mr,a=new mr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],S=s[12],C=s[13],R=s[14],P=s[15];if(r[0].setComponents(c-a,d-u,g-p,P-S).normalize(),r[1].setComponents(c+a,d+u,g+p,P+S).normalize(),r[2].setComponents(c+o,d+f,g+x,P+C).normalize(),r[3].setComponents(c-o,d-f,g-x,P-C).normalize(),i)r[4].setComponents(l,h,m,R).normalize(),r[5].setComponents(c-l,d-h,g-m,P-R).normalize();else if(r[4].setComponents(c-l,d-h,g-m,P-R).normalize(),t===Yi)r[5].setComponents(c+l,d+h,g+m,P+R).normalize();else if(t===Cl)r[5].setComponents(l,h,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),va.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),va.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(va)}intersectsSprite(e){va.center.set(0,0,0);let t=y_.distanceTo(e.center);return va.radius=.7071067811865476+t,va.applyMatrix4(e.matrixWorld),this.intersectsSphere(va)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(bh.x=r.normal.x>0?e.max.x:e.min.x,bh.y=r.normal.y>0?e.max.y:e.min.y,bh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ng=new Ft,Vh=class n{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ng.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ba),i[r].setFromProjectionMatrix(ng,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ba),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var kl=class extends qn{constructor(e=[],t=ds,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends qn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends qn{constructor(e,t,i=gr,r,s,a,o=fn,l=fn,c,u=kr,f=1){if(u!==kr&&u!==Wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ol=class extends us{constructor(e,t=gr,i=ds,r,s,a=fn,o=fn,l,c=kr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bl=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Us=class n extends Ji{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Zi(c,3)),this.setAttribute("normal",new Zi(u,3)),this.setAttribute("uv",new Zi(f,2));function p(x,m,g,S,C,R,P,T,v,A,B){let D=R/v,O=P/A,J=R/2,z=P/2,X=T/2,K=v+1,re=A+1,Y=0,oe=0,$=new V;for(let le=0;le<re;le++){let Pe=le*O-z;for(let De=0;De<K;De++){let mt=De*D-J;$[x]=mt*S,$[m]=Pe*C,$[g]=X,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[g]=T>0?1:-1,u.push($.x,$.y,$.z),f.push(De/v),f.push(1-le/A),Y+=1}}for(let le=0;le<A;le++)for(let Pe=0;Pe<v;Pe++){let De=h+Pe+K*le,mt=h+Pe+K*(le+1),ie=h+(Pe+1)+K*(le+1),we=h+(Pe+1)+K*le;l.push(De,mt,we),l.push(mt,ie,we),oe+=6}o.addGroup(d,oe,B),d+=oe,h+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zl=class n extends Ji{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let S=g*h-a;for(let C=0;C<c;C++){let R=C*f-s;p.push(R,-S,0),x.push(0,0,1),m.push(C/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let C=S+c*g,R=S+c*(g+1),P=S+1+c*(g+1),T=S+1+c*g;d.push(C,R,T),d.push(R,P,T)}this.setIndex(d),this.setAttribute("position",new Zi(p,3)),this.setAttribute("normal",new Zi(x,3)),this.setAttribute("uv",new Zi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ta(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(ig(r))r.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ig(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=Ta(n[t]);for(let r in i)e[r]=i[r]}return e}function ig(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function __(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Zg={clone:Ta,merge:ii},b_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zr=class extends ya{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ta(e.uniforms),this.uniformsGroups=__(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ct().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new at().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fs=class extends zr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gh=class extends ya{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hh=class extends ya{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wh=class extends Fs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qd:s=e,o=2*t-i;break;case Xd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qd:a=e,l=2*i-t;break;case Xd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,S=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,C=(-1-d)*m+(1.5+d)*x+.5*p,R=d*m-d*x;for(let P=0;P!==o;++P)s[P]=g*a[u+P]+S*a[c+P]+C*a[l+P]+R*a[f+P];return s}},qh=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*f+a[l+h]*u;return s}},Xh=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yh=class extends Fs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*h+p*2,S=f[g],C=f[g+1],R=e*h+p*2,P=u[R],T=u[R+1],v=M_(i,t,S,P,r);s[p]=Jg(v,x,C,T,m)}return s}};function Jg(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function S_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function M_(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=Jg(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=S_(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Li=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),wh(e.settings)&&(i.settings={inTangents:So(e.settings.inTangents,Array),outTangents:So(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case El:t=this.InterpolantFactoryMethodDiscrete;break;case Fh:t=this.InterpolantFactoryMethodLinear;break;case Ah:t=this.InterpolantFactoryMethodSmooth;break;case Hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return st("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return Fh;case this.InterpolantFactoryMethodSmooth:return Ah;case this.InterpolantFactoryMethodBezier:return Hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;wh(this.settings)&&(rg(this.settings.inTangents,e),rg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;wh(this.settings)&&(sg(this.settings.inTangents,e),sg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Ky(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ah,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,wh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function rg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function sg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Fh;var ks=class extends Li{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=El;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Zh.prototype.ValueTypeName="color";var Jh=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Jh.prototype.ValueTypeName="number";var $h=class extends Fs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Xt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vl=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new $h(this.times,this.values,this.getValueSize(),e)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Li{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=El;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Kh=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Kh.prototype.ValueTypeName="vector";var jh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$g=new jh,Qh=class{constructor(e){this.manager=e!==void 0?e:$g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sh=new V,Mh=new Xt,Nr=new V,Gl=class extends Br{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sh,Mh,Nr),Nr.x===1&&Nr.y===1&&Nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Mh,Nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Sh,Mh,Nr),Nr.x===1&&Nr.y===1&&Nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sh,Mh,Nr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ps=new V,ag=new Ct,og=new Ct,oi=class extends Gl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_d*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kh*2*Math.atan(Math.tan(_d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,ag,og),t.subVectors(og,ag)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_d*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var eu=class extends Gl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Mo=-90,To=1,Uo=class extends Br{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new oi(Mo,To,e,t);r.layers=this.layers,this.add(r);let s=new oi(Mo,To,e,t);s.layers=this.layers,this.add(s);let a=new oi(Mo,To,e,t);a.layers=this.layers,this.add(a);let o=new oi(Mo,To,e,t);o.layers=this.layers,this.add(o);let l=new oi(Mo,To,e,t);l.layers=this.layers,this.add(l);let c=new oi(Mo,To,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},tu=class extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tp="\\[\\]\\.:\\/",T_=new RegExp("["+Tp+"]","g"),Ap="[^"+Tp+"]",A_="[^"+Tp.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",Ap),R_=/(WCOD+)?/.source.replace("WCOD",A_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ap),I_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ap),P_=new RegExp("^"+E_+R_+C_+I_+"$"),L_=["material","materials","bones","map"],Th=["__proto__","constructor","prototype"],Yd=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(e){let t=P_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);L_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(Th.includes(i)||Th.includes(t.objectIndex)||Th.includes(r)||Th.includes(s)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Yd;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oA=new Float32Array(1);var lg=new Ft,Hl=class{constructor(e,t,i=0,r=1/0){this.ray=new Fl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lg),this}intersectObject(e,t=!0,i=[]){return Zd(e,this,i,t),i.sort(cg),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Zd(e[r],this,i,t);return i.sort(cg),i}};function cg(n,e){return n.distance-e.distance}function Zd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Zd(s[a],e,t,!0)}}var Lp=class Lp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Lp.prototype.isMatrix2=!0;var Jd=Lp;function Ep(n,e,t,i){let r=D_(i);switch(t){case mp:return n*e;case vp:return n*e/r.components*r.byteLength;case ou:return n*e/r.components*r.byteLength;case Vs:return n*e*2/r.components*r.byteLength;case lu:return n*e*2/r.components*r.byteLength;case gp:return n*e*3/r.components*r.byteLength;case Ni:return n*e*4/r.components*r.byteLength;case cu:return n*e*4/r.components*r.byteLength;case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jl:case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uu:case du:return Math.max(n,16)*Math.max(e,8)/4;case hu:case fu:return Math.max(n,8)*Math.max(e,8)/2;case pu:case mu:case vu:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gu:case Kl:case yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nu:case Uu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ku:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jl:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(n){switch(n){case Di:case up:return{byteLength:1,components:1};case Oo:case fp:case vr:return{byteLength:2,components:1};case su:case au:return{byteLength:2,components:4};case gr:case ru:case $i:return{byteLength:4,components:1};case dp:case pp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function x1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function U_(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var F_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,O_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G_=`#ifdef USE_AOMAP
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
#endif`,H_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W_=`#ifdef USE_BATCHING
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
#endif`,q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J_=`#ifdef USE_IRIDESCENCE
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
#endif`,$_=`#ifdef USE_BUMPMAP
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sb=`#define PI 3.141592653589793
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
} // validated`,ab=`vec3 transformedNormal = objectNormal;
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
#endif`,ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ub="gl_FragColor = linearToOutputTexel( gl_FragColor );",fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,db=`#ifdef USE_ENVMAP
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
#endif`,pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vb=`#ifdef USE_ENVMAP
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
#endif`,xb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wb=`#ifdef USE_GRADIENTMAP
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
}`,Sb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Eb=`#ifdef USE_ANISOTROPY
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
#endif`,Rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lb=`PhysicalMaterial material;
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
#endif`,Db=`uniform sampler2D dfgLUT;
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
}`,Nb=`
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
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qb=`#if defined( USE_POINTS_UV )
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
#endif`,Xb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jb=`#if defined( USE_MORPHCOLORS )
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
#endif`,$b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ew=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rw=`#ifdef USE_NORMALMAP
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
#endif`,sw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ow=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_w=`float getShadowMask() {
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
}`,bw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ww=`#ifdef USE_SKINNING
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
#endif`,Sw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mw=`#ifdef USE_SKINNING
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
#endif`,Tw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Aw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ew=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cw=`#ifdef USE_TRANSMISSION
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
#endif`,Iw=`#ifdef USE_TRANSMISSION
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
#endif`,Pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fw=`uniform sampler2D t2D;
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ow=`uniform float backgroundBlurriness;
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
}`,Bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vw=`#include <common>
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
}`,Gw=`#if DEPTH_PACKING == 3200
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
}`,Hw=`#define DISTANCE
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
}`,Ww=`#define DISTANCE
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
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yw=`uniform float scale;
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
}`,Zw=`uniform vec3 diffuse;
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
}`,Jw=`#include <common>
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
}`,$w=`uniform vec3 diffuse;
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
}`,Kw=`#define LAMBERT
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
}`,jw=`#define LAMBERT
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
}`,Qw=`#define MATCAP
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
}`,e2=`#define MATCAP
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
}`,t2=`#define NORMAL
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
}`,n2=`#define NORMAL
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
}`,i2=`#define PHONG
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
}`,r2=`#define PHONG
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
}`,s2=`#define STANDARD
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
}`,a2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,l2=`#define TOON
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
}`,c2=`uniform float size;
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,f2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,p2=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:F_,alphahash_pars_fragment:k_,alphamap_fragment:O_,alphamap_pars_fragment:B_,alphatest_fragment:z_,alphatest_pars_fragment:V_,aomap_fragment:G_,aomap_pars_fragment:H_,batching_pars_vertex:W_,batching_vertex:q_,begin_vertex:X_,beginnormal_vertex:Y_,bsdfs:Z_,iridescence_fragment:J_,bumpmap_pars_fragment:$_,clipping_planes_fragment:K_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:eb,color_fragment:tb,color_pars_fragment:nb,color_pars_vertex:ib,color_vertex:rb,common:sb,defaultnormal_vertex:ab,displacementmap_pars_vertex:ob,displacementmap_vertex:lb,emissivemap_fragment:cb,emissivemap_pars_fragment:hb,colorspace_fragment:ub,colorspace_pars_fragment:fb,envmap_fragment:db,envmap_common_pars_fragment:pb,envmap_pars_fragment:mb,envmap_pars_vertex:gb,envmap_physical_pars_fragment:Eb,envmap_vertex:vb,fog_vertex:xb,fog_pars_vertex:yb,fog_fragment:_b,fog_pars_fragment:bb,gradientmap_pars_fragment:wb,lightmap_pars_fragment:Sb,lights_lambert_fragment:Mb,lights_lambert_pars_fragment:Tb,lights_pars_begin:Ab,lights_toon_fragment:Rb,lights_toon_pars_fragment:Cb,lights_phong_fragment:Ib,lights_phong_pars_fragment:Pb,lights_physical_fragment:Lb,lights_physical_pars_fragment:Db,lights_fragment_begin:Nb,lights_fragment_maps:Ub,lights_fragment_end:Fb,lightprobes_pars_fragment:kb,logdepthbuf_fragment:Ob,logdepthbuf_pars_fragment:Bb,logdepthbuf_pars_vertex:zb,logdepthbuf_vertex:Vb,map_fragment:Gb,map_pars_fragment:Hb,map_particle_fragment:Wb,map_particle_pars_fragment:qb,metalnessmap_fragment:Xb,metalnessmap_pars_fragment:Yb,morphinstance_vertex:Zb,morphcolor_vertex:Jb,morphnormal_vertex:$b,morphtarget_pars_vertex:Kb,morphtarget_vertex:jb,normal_fragment_begin:Qb,normal_fragment_maps:ew,normal_pars_fragment:tw,normal_pars_vertex:nw,normal_vertex:iw,normalmap_pars_fragment:rw,clearcoat_normal_fragment_begin:sw,clearcoat_normal_fragment_maps:aw,clearcoat_pars_fragment:ow,iridescence_pars_fragment:lw,opaque_fragment:cw,packing:hw,premultiplied_alpha_fragment:uw,project_vertex:fw,dithering_fragment:dw,dithering_pars_fragment:pw,roughnessmap_fragment:mw,roughnessmap_pars_fragment:gw,shadowmap_pars_fragment:vw,shadowmap_pars_vertex:xw,shadowmap_vertex:yw,shadowmask_pars_fragment:_w,skinbase_vertex:bw,skinning_pars_vertex:ww,skinning_vertex:Sw,skinnormal_vertex:Mw,specularmap_fragment:Tw,specularmap_pars_fragment:Aw,tonemapping_fragment:Ew,tonemapping_pars_fragment:Rw,transmission_fragment:Cw,transmission_pars_fragment:Iw,uv_pars_fragment:Pw,uv_pars_vertex:Lw,uv_vertex:Dw,worldpos_vertex:Nw,background_vert:Uw,background_frag:Fw,backgroundCube_vert:kw,backgroundCube_frag:Ow,cube_vert:Bw,cube_frag:zw,depth_vert:Vw,depth_frag:Gw,distance_vert:Hw,distance_frag:Ww,equirect_vert:qw,equirect_frag:Xw,linedashed_vert:Yw,linedashed_frag:Zw,meshbasic_vert:Jw,meshbasic_frag:$w,meshlambert_vert:Kw,meshlambert_frag:jw,meshmatcap_vert:Qw,meshmatcap_frag:e2,meshnormal_vert:t2,meshnormal_frag:n2,meshphong_vert:i2,meshphong_frag:r2,meshphysical_vert:s2,meshphysical_frag:a2,meshtoon_vert:o2,meshtoon_frag:l2,points_vert:c2,points_frag:h2,shadow_vert:u2,shadow_frag:f2,sprite_vert:d2,sprite_frag:p2},nc=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new kl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Us(5,5,5),s=new zr({name:"CubemapFromEquirect",uniforms:Ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:wa});s.uniforms.tEquirect.value=t;let a=new Ue(r,s),o=t.minFilter;return t.minFilter===Hr&&(t.minFilter=Wn),new Uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Hu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new Ue(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ds||e.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=jg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wu(n,e,t){return new nc(n,{minFilter:Hr,generateMipmaps:e,type:vr,colorSpace:xa,depthBuffer:t})}function zo(n,e,t){return new zr({name:n,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:ci,blending:wa,depthTest:!1,depthWrite:!1})}function Kg(n){return zo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jg(n){return zo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m2=256,Qg=256,g2=512,Up=class{constructor(e){this._cubeMapGenerator=new Hu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(zu(6/s),16),m2),o=Math.min(2*a,Qg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Wu(a,!1,!1),i.texture.minFilter=Wn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v2());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ds||e.mapping===zs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(zu(r),Qg),g2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v2(){return zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Xr={basic:{uniforms:ii([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:ii([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:ii([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:ii([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:ii([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ot(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:ii([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:ii([Ie.points,Ie.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:ii([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:ii([Ie.common,Ie.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:ii([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:ii([Ie.sprite,Ie.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:ii([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:ii([Ie.lights,Ie.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Xr.physical={uniforms:ii([Xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Vu={r:0,b:0,g:0},x2=new Ft,y1=new at;y1.set(-1,0,0,0,1,0,0,0,1);function y2(n,e,t,i,r,s){let a=new Ot(0),o=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let v=T.mapping;(v===ds||v===zs||v===ql||v===Xl)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(P):T=e.get(T)}return T}function m(P){let T=P.background,v=d.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(P,v));let A=P.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new Up(n)),v.renderTarget=p.fromTexture(T,A,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=A}return v.renderTarget.texture}function g(P){let T=!1,v=x(P);v===null?C(a,o):v&&v.isColor&&(C(v,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(P,T){let v=x(T);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new Us(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:Ta(Xr.backgroundCube.uniforms),vertexShader:Xr.backgroundCube.vertexShader,fragmentShader:Xr.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y1),c.material.toneMapped=Et.getTransfer(v.colorSpace)!==qt,(u!==v||f!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new zl(2,2),new zr({name:"BackgroundMaterial",uniforms:Ta(Xr.background.uniforms),vertexShader:Xr.background.vertexShader,fragmentShader:Xr.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Et.getTransfer(v.colorSpace)!==qt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,T){P.getRGB(Vu,Mp(n)),t.buffers.color.setClear(Vu.r,Vu.g,Vu.b,T,s)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,C(a,o)},render:g,addToRenderList:S,dispose:R}}function _2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(O,J,z,X,K){let re=!1,Y=f(O,X,z,J);s!==Y&&(s=Y,c(s.object)),re=d(O,X,z,K),re&&p(O,X,z,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,R(O,J,z,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function u(O){return n.deleteVertexArray(O)}function f(O,J,z,X){let K=X.wireframe===!0,re=i[J.id];re===void 0&&(re={},i[J.id]=re);let Y=O.isInstancedMesh===!0?O.id:0,oe=re[Y];oe===void 0&&(oe={},re[Y]=oe);let $=oe[z.id];$===void 0&&($={},oe[z.id]=$);let le=$[K];return le===void 0&&(le=h(l()),$[K]=le),le}function h(O){let J=[],z=[],X=[];for(let K=0;K<t;K++)J[K]=0,z[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:z,attributeDivisors:X,object:O,attributes:{},index:null}}function d(O,J,z,X){let K=s.attributes,re=J.attributes,Y=0,oe=z.getAttributes();for(let $ in oe)if(oe[$].location>=0){let Pe=K[$],De=re[$];if(De===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(De=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(De=O.instanceColor)),Pe===void 0||Pe.attribute!==De||De&&Pe.data!==De.data)return!0;Y++}return s.attributesNum!==Y||s.index!==X}function p(O,J,z,X){let K={},re=J.attributes,Y=0,oe=z.getAttributes();for(let $ in oe)if(oe[$].location>=0){let Pe=re[$];Pe===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Pe=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Pe=O.instanceColor));let De={};De.attribute=Pe,Pe&&Pe.data&&(De.data=Pe.data),K[$]=De,Y++}s.attributes=K,s.attributesNum=Y,s.index=X}function x(){let O=s.newAttributes;for(let J=0,z=O.length;J<z;J++)O[J]=0}function m(O){g(O,0)}function g(O,J){let z=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;z[O]=1,X[O]===0&&(n.enableVertexAttribArray(O),X[O]=1),K[O]!==J&&(n.vertexAttribDivisor(O,J),K[O]=J)}function S(){let O=s.newAttributes,J=s.enabledAttributes;for(let z=0,X=J.length;z<X;z++)J[z]!==O[z]&&(n.disableVertexAttribArray(z),J[z]=0)}function C(O,J,z,X,K,re,Y){Y===!0?n.vertexAttribIPointer(O,J,z,K,re):n.vertexAttribPointer(O,J,z,X,K,re)}function R(O,J,z,X){x();let K=X.attributes,re=z.getAttributes(),Y=J.defaultAttributeValues;for(let oe in re){let $=re[oe];if($.location>=0){let le=K[oe];if(le===void 0&&(oe==="instanceMatrix"&&O.instanceMatrix&&(le=O.instanceMatrix),oe==="instanceColor"&&O.instanceColor&&(le=O.instanceColor)),le!==void 0){let Pe=le.normalized,De=le.itemSize,mt=e.get(le);if(mt===void 0)continue;let ie=mt.buffer,we=mt.type,Ne=mt.bytesPerElement,Ze=we===n.INT||we===n.UNSIGNED_INT||le.gpuType===ru;if(le.isInterleavedBufferAttribute){let Ae=le.data,ht=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,gn=le.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let je=0;je<$.locationSize;je++)g($.location+je,Ae.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let je=0;je<$.locationSize;je++)m($.location+je);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let je=0;je<$.locationSize;je++)C($.location+je,De/$.locationSize,we,Pe,ht*Ne,(gn+De/$.locationSize*je)*Ne,Ze)}else{if(le.isInstancedBufferAttribute){for(let Ae=0;Ae<$.locationSize;Ae++)g($.location+Ae,le.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ae=0;Ae<$.locationSize;Ae++)m($.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Ae=0;Ae<$.locationSize;Ae++)C($.location+Ae,De/$.locationSize,we,Pe,De*Ne,De/$.locationSize*Ae*Ne,Ze)}}else if(Y!==void 0){let Pe=Y[oe];if(Pe!==void 0)switch(Pe.length){case 2:n.vertexAttrib2fv($.location,Pe);break;case 3:n.vertexAttrib3fv($.location,Pe);break;case 4:n.vertexAttrib4fv($.location,Pe);break;default:n.vertexAttrib1fv($.location,Pe)}}}}S()}function P(){B();for(let O in i){let J=i[O];for(let z in J){let X=J[z];for(let K in X){let re=X[K];for(let Y in re)u(re[Y].object),delete re[Y];delete X[K]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let J=i[O.id];for(let z in J){let X=J[z];for(let K in X){let re=X[K];for(let Y in re)u(re[Y].object),delete re[Y];delete X[K]}}delete i[O.id]}function v(O){for(let J in i){let z=i[J];for(let X in z){let K=z[X];if(K[O.id]===void 0)continue;let re=K[O.id];for(let Y in re)u(re[Y].object),delete re[Y];delete K[O.id]}}}function A(O){for(let J in i){let z=i[J],X=O.isInstancedMesh===!0?O.id:0,K=z[X];if(K!==void 0){for(let re in K){let Y=K[re];for(let oe in Y)u(Y[oe].object),delete Y[oe];delete K[re]}delete z[X],Object.keys(z).length===0&&delete i[J]}}}function B(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function b2(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function w2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ni&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Di&&v!==$i&&!A&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:R,maxSamples:P,samples:T}}function S2(n){let e=this,t=null,i=0,r=!1,s=!1,a=new mr,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let S=s?0:i,C=S*4,R=g.clippingState||null;l.value=R,R=u(p,h,C,d);for(let P=0;P!==C;++P)R[P]=t[P];g.clippingState=R,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,R=d;C!==x;++C,R+=4)a.copy(f[C]).applyMatrix4(S,o),a.normal.toArray(m,R),m[R+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var e1=256,M2=3,T2=20,_1=256,b1=16,A2=3,E2=new V,R2=new Ot,qu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=E2}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(R2));let m=new Uo(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e1,zu(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===zs?this._setSize(e.image.length===0?e1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wu(e,!1,!1),i=Math.log2(e)-M2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C2(),this._integrationMaterial=I2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/b1);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-A2)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function C2(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_1}u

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
	`)}function I2(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b1}},`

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
	`)}function P2(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T2}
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
	`)}function L2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===ql||d===Xl)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new nc(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===ql||d===Xl,x=d===ds||d===zs;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new qu(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let S=h.image;return p&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new qu(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===ql?h.mapping=ds:d===Xl&&(h.mapping=zs),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function D2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Fr("WebGLRenderer: "+i+" extension not supported."),r}}}function N2(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,C=m.count>=65535?Ul:Nl,R=new C(Math.ceil(S/3)*6,1),P=R.array;if(x!==null){let v=x.array;g=x.version;for(let A=0,B=0;A<S;A+=3){let D=v[A+0],O=v[A+1],J=v[A+2];P[B++]=D,P[B++]=O,P[B++]=O,P[B++]=J,P[B++]=J,P[B++]=D}}else{g=m.version;for(let v=0,A=0;v<S;v+=3){let B=v+0,D=v+1,O=v+2;P[A++]=B,P[A++]=D,P[A++]=D,P[A++]=O,P[A++]=O,P[A++]=B}}R.version=g;let T=s.get(p);T&&e.remove(T),s.set(p,R)}function h(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function U2(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function F2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function k2(n,e,t){let i=new WeakMap,r=new nn;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let B=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;d===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let R=o.attributes.position.count*C,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let T=new Float32Array(R*P*4*f),v=new Pl(T,R,P,f);v.type=$i,v.needsUpdate=!0;let A=C*4;for(let D=0;D<f;D++){let O=m[D],J=g[D],z=S[D],X=R*P*4*D;for(let K=0;K<O.count;K++){let re=K*A;d===!0&&(r.fromBufferAttribute(O,K),T[X+re+0]=r.x,T[X+re+1]=r.y,T[X+re+2]=r.z,T[X+re+3]=0),p===!0&&(r.fromBufferAttribute(J,K),T[X+re+4]=r.x,T[X+re+5]=r.y,T[X+re+6]=r.z,T[X+re+7]=0),x===!0&&(r.fromBufferAttribute(z,K),T[X+re+8]=r.x,T[X+re+9]=r.y,T[X+re+10]=r.z,T[X+re+11]=z.itemSize===4?r.w:1)}}h={count:f,texture:v,size:new Ct(R,P)},i.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function O2(n,e,t,i,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var B2={[np]:"LINEAR_TONE_MAPPING",[ip]:"REINHARD_TONE_MAPPING",[rp]:"CINEON_TONE_MAPPING",[sp]:"ACES_FILMIC_TONE_MAPPING",[op]:"AGX_TONE_MAPPING",[lp]:"NEUTRAL_TONE_MAPPING",[ap]:"CUSTOM_TONE_MAPPING"};function z2(n,e,t,i,r,s){let a=new Pi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ji;u.setAttribute("position",new Zi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zi([0,2,0,0,2,0],2));let f=new fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(u,f),d=new eu(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,S=null,C=[],R=!1,P=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let A=0;A<C.length;A++){let B=C[A];B.setSize&&B.setSize(T,v)}},this.setEffects=function(T){C=T,R=C.length>0&&C[0].isRenderPass===!0;let v=a.width,A=a.height;C.length>0&&o===null&&(o=new Pi(v,A,{type:vr,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(v,A,{type:vr,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&C.some(D=>D.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new us(v,A),s===!0&&(c.format=Wr,c.type=Ma)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let D=0;D<C.length;D++){let O=C[D];O.setSize&&O.setSize(v,A),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(T,v){if(m||T.toneMapping===Gr&&C.length===0)return!1;if(S=v,v!==null){let A=v.width,B=v.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return R===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Gr,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=g,m=!0;let v=performance.now(),A=(v-P)/1e3;P=v;let B=a,D=o;for(let O=0;O<C.length;O++){let J=C[O];J.enabled!==!1&&(J.render(T,D,B,A),J.needsSwap!==!1&&(B=D,D=D===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},Et.getTransfer(p)===qt&&(f.defines.SRGB_TRANSFER="");let O=B2[x];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(S),T.render(h,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var w1=new qn,S1=new us(1,1),M1=new Ol(1),T1=new Pl,A1=new zh,E1=new kl,t1=[],n1=[],i1=new Float32Array(16),r1=new Float32Array(9),s1=new Float32Array(4);function Vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=t1[r];if(s===void 0&&(s=new Float32Array(r),t1[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yu(n,e){let t=n1[e];t===void 0&&(t=new Int32Array(e),n1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function V2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function W2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function q2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;s1.set(i),n.uniformMatrix2fv(this.addr,!1,s1),Dn(t,i)}}function X2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;r1.set(i),n.uniformMatrix3fv(this.addr,!1,r1),Dn(t,i)}}function Y2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;i1.set(i),n.uniformMatrix4fv(this.addr,!1,i1),Dn(t,i)}}function Z2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function j2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function eS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function Zu(n){return n.version===0&&(n.compareFunction=bp,n.needsUpdate=!0),n}function nS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Zu(S1):s=w1,t.setTexture2D(e||s,r)}function iS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||A1,r)}function rS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Zu(M1):s=E1,t.setTextureCube(e||s,r)}function sS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||T1,r)}function aS(n){switch(n){case 5126:return V2;case 35664:return G2;case 35665:return H2;case 35666:return W2;case 35674:return q2;case 35675:return X2;case 35676:return Y2;case 5124:case 35670:return Z2;case 35667:case 35671:return J2;case 35668:case 35672:return $2;case 35669:case 35673:return K2;case 5125:return j2;case 36294:return Q2;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return sS}}function oS(n,e){n.uniform1fv(this.addr,e)}function lS(n,e){let t=Vo(e,this.size,2);n.uniform2fv(this.addr,t)}function cS(n,e){let t=Vo(e,this.size,3);n.uniform3fv(this.addr,t)}function hS(n,e){let t=Vo(e,this.size,4);n.uniform4fv(this.addr,t)}function uS(n,e){let t=Vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fS(n,e){let t=Vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dS(n,e){let t=Vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pS(n,e){n.uniform1iv(this.addr,e)}function mS(n,e){n.uniform2iv(this.addr,e)}function gS(n,e){n.uniform3iv(this.addr,e)}function vS(n,e){n.uniform4iv(this.addr,e)}function xS(n,e){n.uniform1uiv(this.addr,e)}function yS(n,e){n.uniform2uiv(this.addr,e)}function _S(n,e){n.uniform3uiv(this.addr,e)}function bS(n,e){n.uniform4uiv(this.addr,e)}function wS(n,e,t){let i=this.cache,r=e.length,s=Yu(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zu(S1):a=w1;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function SS(n,e,t){let i=this.cache,r=e.length,s=Yu(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||A1,s[a])}function MS(n,e,t){let i=this.cache,r=e.length,s=Yu(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Zu(M1):a=E1;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function TS(n,e,t){let i=this.cache,r=e.length,s=Yu(t,r);Ln(i,s)||(n.uniform1iv(this.addr,s),Dn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||T1,s[a])}function AS(n){switch(n){case 5126:return oS;case 35664:return lS;case 35665:return cS;case 35666:return hS;case 35674:return uS;case 35675:return fS;case 35676:return dS;case 5124:case 35670:return pS;case 35667:case 35671:return mS;case 35668:case 35672:return gS;case 35669:case 35673:return vS;case 5125:return xS;case 36294:return yS;case 36295:return _S;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return SS;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return TS}}var Fp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=aS(t.type)}},kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AS(t.type)}},Op=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Dp=/(\w+)(\])?(\[|\.)?/g;function a1(n,e){n.seq.push(e),n.map[e.id]=e}function ES(n,e,t){let i=n.name,r=i.length;for(Dp.lastIndex=0;;){let s=Dp.exec(i),a=Dp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){a1(t,c===void 0?new Fp(o,n,e):new kp(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Op(o),a1(t,f)),t=f}}}var Bo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ES(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function o1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var RS=37297,CS=0;function IS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var l1=new at;function PS(n){Et._getMatrix(l1,Et.workingColorSpace,n);let e=`mat3( ${l1.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Rl:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function c1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+IS(n.getShaderSource(e),o)}else return s}function LS(n,e){let t=PS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DS={[np]:"Linear",[ip]:"Reinhard",[rp]:"Cineon",[sp]:"ACESFilmic",[op]:"AgX",[lp]:"Neutral",[ap]:"Custom"};function NS(n,e){let t=DS[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gu=new V;function US(){Et.getLuminanceCoefficients(Gu);let n=Gu.x.toFixed(4),e=Gu.y.toFixed(4),t=Gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function kS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function OS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function tc(n){return n!==""}function h1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function u1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bp(n){return n.replace(BS,zS)}function zS(n,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bp(t)}var VS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f1(n){return n.replace(VS,GS)}function GS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function d1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var HS={[Wl]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function WS(n){return HS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qS={[zs]:"ENVMAP_MODE_REFRACTION"};function XS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YS={[tp]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Lg]:"ENVMAP_BLENDING_ADD"};function ZS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":YS[n.combine]||"ENVMAP_BLENDING_NONE"}function JS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=WS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=XS(t),f=ZS(t),h=FS(t),d=kS(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(tc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(tc).join(`
`),m.length>0&&(m+=`
`)):(x=[d1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),m=[d1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gr?"#define TONE_MAPPING":"",t.toneMapping!==Gr?wt.tonemapping_pars_fragment:"",t.toneMapping!==Gr?NS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,LS("linearToOutputTexel",t.outputColorSpace),US(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tc).join(`
`)),a=Bp(a),a=h1(a,t),a=u1(a,t),o=Bp(o),o=h1(o,t),o=u1(o,t),a=f1(a),o=f1(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+a,C=g+m+o,R=o1(r,r.VERTEX_SHADER,S),P=o1(r,r.FRAGMENT_SHADER,C);r.attachShader(p,R),r.attachShader(p,P),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function T(D){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(p)||"",J=r.getShaderInfoLog(R)||"",z=r.getShaderInfoLog(P)||"",X=O.trim(),K=J.trim(),re=z.trim(),Y=!0,oe=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,R,P);else{let $=c1(r,R,"vertex"),le=c1(r,P,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+$+`
`+le)}else X!==""?st("WebGLProgram: Program Info Log:",X):(K===""||re==="")&&(oe=!1);oe&&(D.diagnostics={runnable:Y,programLog:X,vertexShader:{log:K,prefix:x},fragmentShader:{log:re,prefix:m}})}r.deleteShader(R),r.deleteShader(P),v=new Bo(r,p),A=OS(r,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(p,RS)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=P,this}var $S=0,zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vp(e),t.set(e,i)),i}},Vp=class{constructor(e){this.id=$S++,this.code=e,this.usedTimes=0}};function KS(n){return n===Vs||n===Kl||n===jl}function jS(n,e,t,i,r,s){let a=new Po,o=new zp,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,A,B,D,O,J){let z=D.fog,X=O.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,re=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=e.get(v.envMap||K,re),oe=h[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&st("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Pe=le!==void 0?le.length:0,De=0;X.morphAttributes.position!==void 0&&(De=1),X.morphAttributes.normal!==void 0&&(De=2),X.morphAttributes.color!==void 0&&(De=3);let mt,ie,we,Ne;if(oe){let Ce=Xr[oe];mt=Ce.vertexShader,ie=Ce.fragmentShader}else{mt=v.vertexShader,ie=v.fragmentShader;let Ce=o.getVertexShaderStage(v),bt=o.getFragmentShaderStage(v);o.update(v,Ce,bt),we=Ce.id,Ne=bt.id}let Ze=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),ht=O.isInstancedMesh===!0,gn=O.isBatchedMesh===!0,je=!!v.map,Bt=!!v.matcap,Kt=!!Y,Pt=Kt&&Y.isPMREMTexture===!0,Gn=!!v.aoMap,vn=!!v.lightMap,Gi=!!v.bumpMap&&v.wireframe===!1,an=!!v.normalMap,lr=!!v.displacementMap,Hn=!!v.emissiveMap,Ei=!!v.metalnessMap,Hi=!!v.roughnessMap,Wi=v.anisotropy>0,k=v.clearcoat>0,qi=v.diffuseRoughness>0,on=v.dispersion>0,ln=v.retroreflectivity>0,xe=v.iridescence>0,In=v.sheen>0,nt=v.transmission>0,ft=Wi&&!!v.anisotropyMap,I=k&&!!v.clearcoatMap,y=k&&!!v.clearcoatNormalMap,H=k&&!!v.clearcoatRoughnessMap,ce=qi&&!!v.diffuseRoughnessMap,se=xe&&!!v.iridescenceMap,me=xe&&!!v.iridescenceThicknessMap,ye=In&&!!v.sheenColorMap,ee=In&&!!v.sheenRoughnessMap,te=!!v.specularMap,ge=!!v.specularColorMap,ke=!!v.specularIntensityMap,L=nt&&!!v.transmissionMap,Q=nt&&!!v.thicknessMap,he=!!v.gradientMap,fe=!!v.alphaMap,Me=v.alphaTest>0,Re=!!v.alphaHash,it=!!v.extensions,ue=Gr;v.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(ue=n.toneMapping);let yt=Pt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,qe={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:mt,fragmentShader:ie,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:gn,batchingColor:gn&&O._colorsTexture!==null,instancing:ht,instancingColor:ht&&O.instanceColor!==null,instancingMorph:ht&&O.morphTexture!==null,outputColorSpace:Ze===null?n.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:Bt,envMap:Kt,envMapMode:Kt&&Y.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?yt.length-1:null,envMapSize:Pt?yt[0].width:null,aoMap:Gn,lightMap:vn,bumpMap:Gi,normalMap:an,displacementMap:lr,emissiveMap:Hn,normalMapObjectSpace:an&&v.normalMapType===Ug,normalMapTangentSpace:an&&v.normalMapType===xp,packedNormalMap:an&&v.normalMapType===xp&&KS(v.normalMap.format),metalnessMap:Ei,roughnessMap:Hi,anisotropy:Wi,anisotropyMap:ft,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:qi,diffuseRoughnessMap:ce,dispersion:on,retroreflection:ln,iridescence:xe,iridescenceMap:se,iridescenceThicknessMap:me,sheen:In,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ge,specularIntensityMap:ke,transmission:nt,transmissionMap:L,thicknessMap:Q,gradientMap:he,opaque:v.transparent===!1&&v.blending===ko&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:Re,combine:v.combine,mapUv:je&&d(v.map.channel),aoMapUv:Gn&&d(v.aoMap.channel),lightMapUv:vn&&d(v.lightMap.channel),bumpMapUv:Gi&&d(v.bumpMap.channel),normalMapUv:an&&d(v.normalMap.channel),displacementMapUv:lr&&d(v.displacementMap.channel),emissiveMapUv:Hn&&d(v.emissiveMap.channel),metalnessMapUv:Ei&&d(v.metalnessMap.channel),roughnessMapUv:Hi&&d(v.roughnessMap.channel),anisotropyMapUv:ft&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(v.sheenRoughnessMap.channel),specularMapUv:te&&d(v.specularMap.channel),specularColorMapUv:ge&&d(v.specularColorMap.channel),specularIntensityMapUv:ke&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:Q&&d(v.thicknessMap.channel),alphaMapUv:fe&&d(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(an||Wi),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(je||fe),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&an===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:De,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===qt,decodeVideoTextureEmissive:Hn&&v.emissiveMap.isVideoTexture===!0&&Et.getTransfer(v.emissiveMap.colorSpace)===qt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hi,flipSided:v.side===ci,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||gn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)A.push(B),A.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(m(A,v),g(A,v)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){let A=h[v.type],B;if(A){let D=Xr[A];B=Zg.clone(D.uniforms)}else B=v.uniforms;return B}function C(v,A){let B=u.get(A);return B!==void 0?++B.usedTimes:(B=new JS(n,A,v,r),c.push(B),u.set(A,B)),B}function R(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:c,dispose:T}}function QS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function eM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function p1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function m1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[e]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=p,S.materialVariant=a(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=m,S.group=g),e++,S}function l(h,d,p,x,m,g,S){S.reversedDepth===!0&&(m=-m);let C=o(h,d,p,x,m,g);p.transmission>0?i.push(C):p.transparent===!0?r.push(C):t.push(C)}function c(h,d,p,x,m,g){let S=o(h,d,p,x,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,d){t.length>1&&t.sort(h||eM),i.length>1&&i.sort(d||p1),r.length>1&&r.sort(d||p1)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function tM(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new m1,n.set(i,[a])):r>=s.length?(a=new m1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function nM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ot};break;case"SpotLight":t={position:new V,direction:new V,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function iM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rM=0;function sM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function aM(n){let e=new nM,t=iM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Ft,a=new Ft;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,m=0,g=0,S=0,C=0,R=0,P=0,T=0,v=0,A=0,B=0;c.sort(sM);for(let O=0,J=c.length;O<J;O++){let z=c[O],X=z.color,K=z.intensity,re=z.distance,Y=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Vs?Y=z.shadow.map.texture:Y=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)u+=X.r*K,f+=X.g*K,h+=X.b*K;else if(z.isSunLight){let oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,le=t.get(z);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[p]=le,i.sunShadowMap[p]=Y;let Pe=$.getViewportCount();for(let De=0;De<Pe;De++)i.sunShadowMatrix[x+De]=$.getMatrix(De),i.sunShadowCascade[x+De]=$._cascadeData[De];x+=Pe,p++}i.sun[d]=oe,d++}else if(z.isDirectionalLight){let oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,le=t.get(z);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=z.shadow.matrix,P++}i.directional[m]=oe,m++}else if(z.isSpotLight){let oe=e.get(z);oe.position.setFromMatrixPosition(z.matrixWorld),oe.color.copy(X).multiplyScalar(K),oe.distance=re,oe.coneCos=Math.cos(z.angle),oe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),oe.decay=z.decay,i.spot[S]=oe;let $=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,$.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[S]=$.matrix,z.castShadow){let le=t.get(z);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,i.spotShadow[S]=le,i.spotShadowMap[S]=Y,v++}S++}else if(z.isRectAreaLight){let oe=e.get(z);oe.color.copy(X).multiplyScalar(K),oe.halfWidth.set(z.width*.5,0,0),oe.halfHeight.set(0,z.height*.5,0),i.rectArea[C]=oe,C++}else if(z.isPointLight){let oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),oe.distance=z.distance,oe.decay=z.decay,z.castShadow){let $=z.shadow,le=t.get(z);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,le.shadowCameraNear=$.camera.near,le.shadowCameraFar=$.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=z.shadow.matrix,T++}i.point[g]=oe,g++}else if(z.isHemisphereLight){let oe=e.get(z);oe.skyColor.copy(z.color).multiplyScalar(K),oe.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[R]=oe,R++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==C||D.hemiLength!==R||D.numSunShadows!==p||D.numDirectionalShadows!==P||D.numPointShadows!==T||D.numSpotShadows!==v||D.numSpotMaps!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=S,i.rectArea.length=C,i.point.length=g,i.hemi.length=R,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,D.sunLength=d,D.directionalLength=m,D.pointLength=g,D.spotLength=S,D.rectAreaLength=C,D.hemiLength=R,D.numSunShadows=p,D.numDirectionalShadows=P,D.numPointShadows=T,D.numSpotShadows=v,D.numSpotMaps=A,i.version=rM++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let R=c[S];if(R.isSunLight){let P=i.sun[f];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(g),f++}else if(R.isDirectionalLight){let P=i.directional[h];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),h++}else if(R.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let P=i.rectArea[x];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(g),a.identity(),s.copy(R.matrixWorld),s.premultiply(g),a.extractRotation(s),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(R.isPointLight){let P=i.point[d];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(g),d++}else if(R.isHemisphereLight){let P=i.hemi[m];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function g1(n){let e=new aM(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function oM(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new g1(n),e.set(r,[o])):s>=a.length?(o=new g1(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var lM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`,hM=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],uM=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],v1=new Ft,ec=new V,Np=new V;function fM(n,e,t){let i=new ba,r=new Ct,s=new Ct,a=new nn,o=new Gh,l=new Hh,c={},u=t.maxTextureSize,f={[Bs]:ci,[ci]:Bs,[hi]:hi},h=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:lM,fragmentShader:cM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ji;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let g=this.type;this.render=function(T,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===fg&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wl);let B=n.getRenderTarget(),D=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),J=n.state;J.setBlending(wa),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let z=g!==this.type;z&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=T.length;X<K;X++){let re=T[X],Y=re.shadow;if(Y===void 0){st("WebGLShadowMap:",re,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let oe=Y.getFrameExtents();r.multiply(oe),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,Y.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Fo){if(re.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Pi(r.x,r.y,{format:Vs,type:vr,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),Y.map.texture.name=re.name+".shadowMap",Y.map.depthTexture=new us(r.x,r.y,$i),Y.map.depthTexture.name=re.name+".shadowMapDepth",Y.map.depthTexture.format=kr,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn}else re.isPointLight?(Y.map=new nc(r.x),Y.map.depthTexture=new Ol(r.x,gr)):(Y.map=new Pi(r.x,r.y),Y.map.depthTexture=new us(r.x,r.y,gr)),Y.map.depthTexture.name=re.name+".shadowMap",Y.map.depthTexture.format=kr,this.type===Wl?(Y.map.depthTexture.compareFunction=$?_p:yp,Y.map.depthTexture.minFilter=Wn,Y.map.depthTexture.magFilter=Wn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();re.isPointLight!==!0&&Y.updateMatrices(re,A);let Pe=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:A.layers;for(let De=0;De<le;De++){let mt=Y.getCamera(De);if(re.isPointLight){let ie=Y.camera,we=Y.matrix,Ne=re.distance||ie.far;Ne!==ie.far&&(ie.far=Ne,ie.updateProjectionMatrix()),ec.setFromMatrixPosition(re.matrixWorld),ie.position.copy(ec),Np.copy(ie.position),Np.add(hM[De]),ie.up.copy(uM[De]),ie.lookAt(Np),ie.updateMatrixWorld(),we.makeTranslation(-ec.x,-ec.y,-ec.z),v1.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(v1,ie.coordinateSystem,ie.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,De),n.clear();else{De===0&&(n.setRenderTarget(Y.map),n.clear());let ie=Y.getViewport(De);a.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),J.viewport(a)}i=Y.getFrustum(De),R(v,A,mt,re,Pe,this.type)}Y.isPointLightShadow!==!0&&this.type===Fo&&S(Y,A),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(B,D,O)};function S(T,v){let A=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Pi(r.x,r.y,{format:Vs,type:vr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,A,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,A,d,x,null)}function C(T,v,A,B){let D=null,O=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)D=O;else if(D=A.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let J=D.uuid,z=v.uuid,X=c[J];X===void 0&&(X={},c[J]=X);let K=X[z];K===void 0&&(K=D.clone(),X[z]=K,v.addEventListener("dispose",P)),D=K}if(D.visible=v.visible,D.wireframe=v.wireframe,B===Fo?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:f[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let J=n.properties.get(D);J.light=A}return D}function R(T,v,A,B,D,O){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Fo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let X=e.update(T),K=T.material;if(Array.isArray(K)){let re=X.groups;for(let Y=0,oe=re.length;Y<oe;Y++){let $=re[Y],le=K[$.materialIndex];if(le&&le.visible){let Pe=C(T,le,B,O);T.onBeforeShadow(n,T,v,A,X,Pe,$),n.renderBufferDirect(A,null,X,Pe,T,$),T.onAfterShadow(n,T,v,A,X,Pe,$)}}}else if(K.visible){let re=C(T,K,B,O);T.onBeforeShadow(n,T,v,A,X,re,null),n.renderBufferDirect(A,null,X,re,T,null),T.onAfterShadow(n,T,v,A,X,re,null)}}let z=T.children;for(let X=0,K=z.length;X<K;X++)R(z[X],v,A,B,D,O)}function P(T){T.target.removeEventListener("dispose",P);for(let A in c){let B=c[A],D=T.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function dM(n,e){function t(){let L=!1,Q=new nn,he=null,fe=new nn(0,0,0,0);return{setMask:function(Me){he!==Me&&!L&&(n.colorMask(Me,Me,Me,Me),he=Me)},setLocked:function(Me){L=Me},setClear:function(Me,Re,it,ue,yt){yt===!0&&(Me*=ue,Re*=ue,it*=ue),Q.set(Me,Re,it,ue),fe.equals(Q)===!1&&(n.clearColor(Me,Re,it,ue),fe.copy(Q))},reset:function(){L=!1,he=null,fe.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,he=null,fe=null,Me=null;return{setReversed:function(Re){if(Q!==Re){let it=e.get("EXT_clip_control");Re?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),Q=Re;let ue=Me;Me=null,this.setClear(ue)}},getReversed:function(){return Q},setTest:function(Re){Re?Ae(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(Re){he!==Re&&!L&&(n.depthMask(Re),he=Re)},setFunc:function(Re){if(Q&&(Re=Xg[Re]),fe!==Re){switch(Re){case Rh:n.depthFunc(n.NEVER);break;case Ch:n.depthFunc(n.ALWAYS);break;case Ih:n.depthFunc(n.LESS);break;case Eo:n.depthFunc(n.LEQUAL);break;case Ph:n.depthFunc(n.EQUAL);break;case Lh:n.depthFunc(n.GEQUAL);break;case Dh:n.depthFunc(n.GREATER);break;case Nh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Re}},setLocked:function(Re){L=Re},setClear:function(Re){Me!==Re&&(Me=Re,Q&&(Re=1-Re),n.clearDepth(Re))},reset:function(){L=!1,he=null,fe=null,Me=null,Q=!1}}}function r(){let L=!1,Q=null,he=null,fe=null,Me=null,Re=null,it=null,ue=null,yt=null;return{setTest:function(qe){L||(qe?Ae(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(qe){Q!==qe&&!L&&(n.stencilMask(qe),Q=qe)},setFunc:function(qe,Ce,bt){(he!==qe||fe!==Ce||Me!==bt)&&(n.stencilFunc(qe,Ce,bt),he=qe,fe=Ce,Me=bt)},setOp:function(qe,Ce,bt){(Re!==qe||it!==Ce||ue!==bt)&&(n.stencilOp(qe,Ce,bt),Re=qe,it=Ce,ue=bt)},setLocked:function(qe){L=qe},setClear:function(qe){yt!==qe&&(n.clearStencil(qe),yt=qe)},reset:function(){L=!1,Q=null,he=null,fe=null,Me=null,Re=null,it=null,ue=null,yt=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,S=null,C=null,R=null,P=null,T=null,v=null,A=new Ot(0,0,0),B=0,D=!1,O=null,J=null,z=null,X=null,K=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=oe>=2);let le=null,Pe={},De=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),ie=new nn().fromArray(De),we=new nn().fromArray(mt);function Ne(L,Q,he,fe){let Me=new Uint8Array(4),Re=n.createTexture();n.bindTexture(L,Re),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<he;it++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Q+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Re}let Ze={};Ze[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Ze[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ze[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),a.setFunc(Eo),an(!1),lr($d),Ae(n.CULL_FACE),vn(wa);function Ae(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function ht(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function gn(L,Q){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[L]===Q?!1:(n.bindFramebuffer(L,Q),h[L]=Q,!0)}function je(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function Bt(L,Q){let he=p,fe=!1;if(L){he=d.get(Q),he===void 0&&(he=[],d.set(Q,he));let Me=L.textures;if(he.length!==Me.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,it=Me.length;Re<it;Re++)he[Re]=n.COLOR_ATTACHMENT0+Re;he.length=Me.length,fe=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,fe=!0);fe&&n.drawBuffers(he)}function Kt(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let Pt={[Sa]:n.FUNC_ADD,[pg]:n.FUNC_SUBTRACT,[mg]:n.FUNC_REVERSE_SUBTRACT};Pt[gg]=n.MIN,Pt[vg]=n.MAX;let Gn={[xg]:n.ZERO,[yg]:n.ONE,[_g]:n.SRC_COLOR,[Qd]:n.SRC_ALPHA,[Ag]:n.SRC_ALPHA_SATURATE,[Mg]:n.DST_COLOR,[wg]:n.DST_ALPHA,[bg]:n.ONE_MINUS_SRC_COLOR,[ep]:n.ONE_MINUS_SRC_ALPHA,[Tg]:n.ONE_MINUS_DST_COLOR,[Sg]:n.ONE_MINUS_DST_ALPHA,[Eg]:n.CONSTANT_COLOR,[Rg]:n.ONE_MINUS_CONSTANT_COLOR,[Cg]:n.CONSTANT_ALPHA,[Ig]:n.ONE_MINUS_CONSTANT_ALPHA};function vn(L,Q,he,fe,Me,Re,it,ue,yt,qe){if(L===wa){m===!0&&(ht(n.BLEND),m=!1);return}if(m===!1&&(Ae(n.BLEND),m=!0),L!==dg){if(L!==g||qe!==D){if((S!==Sa||P!==Sa)&&(n.blendEquation(n.FUNC_ADD),S=Sa,P=Sa),qe)switch(L){case ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",L);break}else switch(L){case ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kd:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jd:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",L);break}C=null,R=null,T=null,v=null,A.set(0,0,0),B=0,g=L,D=qe}return}Me=Me||Q,Re=Re||he,it=it||fe,(Q!==S||Me!==P)&&(n.blendEquationSeparate(Pt[Q],Pt[Me]),S=Q,P=Me),(he!==C||fe!==R||Re!==T||it!==v)&&(n.blendFuncSeparate(Gn[he],Gn[fe],Gn[Re],Gn[it]),C=he,R=fe,T=Re,v=it),(ue.equals(A)===!1||yt!==B)&&(n.blendColor(ue.r,ue.g,ue.b,yt),A.copy(ue),B=yt),g=L,D=!1}function Gi(L,Q){L.side===hi?ht(n.CULL_FACE):Ae(n.CULL_FACE);let he=L.side===ci;Q&&(he=!he),an(he),L.blending===ko&&L.transparent===!1?vn(wa):vn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ei(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function an(L){O!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),O=L)}function lr(L){L!==hg?(Ae(n.CULL_FACE),L!==J&&(L===$d?n.cullFace(n.BACK):L===ug?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),J=L}function Hn(L){L!==z&&(Y&&n.lineWidth(L),z=L)}function Ei(L,Q,he){L?(Ae(n.POLYGON_OFFSET_FILL),(X!==Q||K!==he)&&(X=Q,K=he,a.getReversed()&&(Q=-Q,he=-he),n.polygonOffset(Q,he))):ht(n.POLYGON_OFFSET_FILL)}function Hi(L){L?Ae(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Wi(L){L===void 0&&(L=n.TEXTURE0+re-1),le!==L&&(n.activeTexture(L),le=L)}function k(L,Q,he){he===void 0&&(le===null?he=n.TEXTURE0+re-1:he=le);let fe=Pe[he];fe===void 0&&(fe={type:void 0,texture:void 0},Pe[he]=fe),(fe.type!==L||fe.texture!==Q)&&(le!==he&&(n.activeTexture(he),le=he),n.bindTexture(L,Q||Ze[L]),fe.type=L,fe.texture=Q)}function qi(){let L=Pe[le];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function on(){try{n.compressedTexImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function ln(){try{n.compressedTexImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function xe(){try{n.texSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function In(){try{n.texSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function ft(){try{n.compressedTexSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function I(){try{n.texStorage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function H(){try{n.texImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function ce(){try{n.texImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function se(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function me(L,Q){f[L]!==Q&&(n.pixelStorei(L,Q),f[L]=Q)}function ye(L){ie.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ie.copy(L))}function ee(L){we.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),we.copy(L))}function te(L,Q){let he=c.get(Q);he===void 0&&(he=new WeakMap,c.set(Q,he));let fe=he.get(L);fe===void 0&&(fe=n.getUniformBlockIndex(Q,L.name),n.uniformBlockBinding(Q,fe,fe),he.set(L,fe))}function ge(L,Q,he){let Me=c.get(Q).get(L);l[Me]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,he),l[Me]=he)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},le=null,Pe={},h={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,S=null,C=null,R=null,P=null,T=null,v=null,A=new Ot(0,0,0),B=0,D=!1,O=null,J=null,z=null,X=null,K=null,ie.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Ae,disable:ht,bindFramebuffer:gn,getBoundFramebuffer:je,drawBuffers:Bt,useProgram:Kt,setBlending:vn,setMaterial:Gi,setFlipSided:an,setCullFace:lr,setLineWidth:Hn,setPolygonOffset:Ei,setScissorTest:Hi,activeTexture:Wi,bindTexture:k,unbindTexture:qi,compressedTexImage2D:on,compressedTexImage3D:ln,texImage2D:H,texImage3D:ce,pixelStorei:me,getParameter:se,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:I,texStorage3D:y,texSubImage2D:xe,texSubImage3D:In,compressedTexSubImage2D:nt,compressedTexSubImage3D:ft,scissor:ye,viewport:ee,reset:ke}}function pM(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,y){return m?new OffscreenCanvas(I,y):Il("canvas")}function S(I,y,H){let ce=1,se=ft(I);if((se.width>H||se.height>H)&&(ce=H/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let me=Math.floor(ce*se.width),ye=Math.floor(ce*se.height);h===void 0&&(h=g(me,ye));let ee=y?g(me,ye):h;return ee.width=me,ee.height=ye,ee.getContext("2d").drawImage(I,0,0,me,ye),st("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+ye+")."),ee}else return"data"in I&&st("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function C(I){return I.type===$i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function R(I){n.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(I,y,H,ce,se,me=!1){if(I!==null){if(n[I]!==void 0)return n[I];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=y;if(y===n.RED&&(H===n.FLOAT&&(ee=n.R32F),H===n.HALF_FLOAT&&(ee=n.R16F),H===n.UNSIGNED_BYTE&&(ee=n.R8),H===n.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),H===n.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.R8UI),H===n.UNSIGNED_SHORT&&(ee=n.R16UI),H===n.UNSIGNED_INT&&(ee=n.R32UI),H===n.BYTE&&(ee=n.R8I),H===n.SHORT&&(ee=n.R16I),H===n.INT&&(ee=n.R32I)),y===n.RG&&(H===n.FLOAT&&(ee=n.RG32F),H===n.HALF_FLOAT&&(ee=n.RG16F),H===n.UNSIGNED_BYTE&&(ee=n.RG8),H===n.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),H===n.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RG8UI),H===n.UNSIGNED_SHORT&&(ee=n.RG16UI),H===n.UNSIGNED_INT&&(ee=n.RG32UI),H===n.BYTE&&(ee=n.RG8I),H===n.SHORT&&(ee=n.RG16I),H===n.INT&&(ee=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),H===n.UNSIGNED_INT&&(ee=n.RGB32UI),H===n.BYTE&&(ee=n.RGB8I),H===n.SHORT&&(ee=n.RGB16I),H===n.INT&&(ee=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),H===n.UNSIGNED_INT&&(ee=n.RGBA32UI),H===n.BYTE&&(ee=n.RGBA8I),H===n.SHORT&&(ee=n.RGBA16I),H===n.INT&&(ee=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),H===n.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),y===n.RGBA){let te=me?Rl:Et.getTransfer(se);H===n.FLOAT&&(ee=n.RGBA32F),H===n.HALF_FLOAT&&(ee=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ee=te===qt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),H===n.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(I,y){let H;return I?y===null||y===gr||y===Ma?H=n.DEPTH24_STENCIL8:y===$i?H=n.DEPTH32F_STENCIL8:y===Oo&&(H=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gr||y===Ma?H=n.DEPTH_COMPONENT24:y===$i?H=n.DEPTH_COMPONENT32F:y===Oo&&(H=n.DEPTH_COMPONENT16),H}function A(I,y){return C(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==Wn?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function B(I){let y=new WeakRef(I);i.get(I).__ref=y,p.add(y),x.register(I,y,y)}function D(I){let y=i.get(I).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function O(I){z(I.target)}function J(I){X(I.target)}function z(I){I.removeEventListener("dispose",O),D(I),re(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function X(I){I.removeEventListener("dispose",J),D(I),oe(I)}function K(){for(let I of p){let y=I.deref();y!==void 0&&(y.isRenderTarget===!0?X(y):z(y))}p.clear(),f.clear()}function re(I){let y=i.get(I);if(y.__webglInit===void 0)return;let H=I.source,ce=d.get(H);if(ce){let se=ce[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&Y(I),Object.keys(ce).length===0&&d.delete(H)}i.remove(I)}function Y(I){let y=i.get(I);n.deleteTexture(y.__webglTexture);let H=I.source,ce=d.get(H);delete ce[y.__cacheKey],a.memory.textures--}function oe(I){let y=i.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&z(H),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let me=0;me<y.__webglFramebuffer[se].length;me++)n.deleteFramebuffer(y.__webglFramebuffer[se][me]);else n.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)n.deleteFramebuffer(y.__webglFramebuffer[se]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ce=I.textures;for(let se=0,me=ce.length;se<me;se++){let ye=i.get(ce[se]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ce[se])}i.remove(I)}let $=0;function le(){$=0}function Pe(){return $}function De(I){$=I}function mt(){let I=$;return I>=r.maxTextures&&st("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,I}function ie(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function we(I,y){let H=i.get(I);if(I.isVideoTexture&&In(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let ce=I.image;if(ce===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{vn(H,I,y);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function Ne(I,y){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){vn(H,I,y);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function Ze(I,y){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){vn(H,I,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function Ae(I,y){let H=i.get(I);if(I.version>0&&H.__version!==I.version){Gi(H,I,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}let ht={[Ro]:n.REPEAT,[Ur]:n.CLAMP_TO_EDGE,[Uh]:n.MIRRORED_REPEAT},gn={[fn]:n.NEAREST,[iu]:n.NEAREST_MIPMAP_NEAREST,[hp]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[Dg]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},je={[kg]:n.NEVER,[bp]:n.ALWAYS,[Og]:n.LESS,[yp]:n.LEQUAL,[Bg]:n.EQUAL,[_p]:n.GEQUAL,[zg]:n.GREATER,[Vg]:n.NOTEQUAL};function Bt(I,y){let H=y.magFilter,ce=y.minFilter;if(y.type===$i&&y.format!==kr&&y.format!==Wr&&e.has("OES_texture_float_linear")===!1&&((H!==fn||ce!==fn&&ce!==iu)&&Fr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=fn,ce=ce!==fn&&ce!==Wn&&y.mipmaps.length>0?iu:fn),n.texParameteri(I,n.TEXTURE_WRAP_S,ht[y.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ht[y.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ht[y.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,gn[H]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,gn[ce]),y.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fn||y.minFilter!==hp&&y.minFilter!==Hr||y.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(I,y){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",O),B(y));let ce=y.source,se=d.get(ce);se===void 0&&(se={},d.set(ce,se));let me=ie(y);if(me!==I.__cacheKey){se[me]===void 0&&(se[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[me].usedTimes++;let ye=se[I.__cacheKey];ye!==void 0&&(se[I.__cacheKey].usedTimes--,ye.usedTimes===0&&Y(y)),I.__cacheKey=me,I.__webglTexture=se[me].texture}return H}function Pt(I,y,H){return Math.floor(Math.floor(I/H)/y)}function Gn(I,y,H,ce){let me=I.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,ce,y.data);else{me.sort((ke,L)=>ke.start-L.start);let ye=0;for(let ke=1;ke<me.length;ke++){let L=me[ye],Q=me[ke],he=L.start+L.count,fe=Pt(Q.start,y.width,4),Me=Pt(L.start,y.width,4);Q.start<=he+1&&fe===Me&&Pt(Q.start+Q.count-1,y.width,4)===fe?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++ye,me[ye]=Q)}me.length=ye+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ke=0,L=me.length;ke<L;ke++){let Q=me[ke],he=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),Me=he%y.width,Re=Math.floor(he/y.width),it=fe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Me,Re,it,ue,H,ce,y.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function vn(I,y,H){let ce=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=n.TEXTURE_3D);let se=Kt(I,y),me=y.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+H);let ye=i.get(me);if(me.version!==ye.__version||se===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ue=Et.getPrimaries(Et.workingColorSpace),yt=y.colorSpace===Ki?null:Et.getPrimaries(y.colorSpace),qe=y.colorSpace===Ki||ue===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let te=S(y.image,!1,r.maxTextureSize);te=nt(y,te);let ge=s.convert(y.format,y.colorSpace),ke=s.convert(y.type),L=T(y.internalFormat,ge,ke,y.normalized,y.colorSpace,y.isVideoTexture);Bt(ce,y);let Q,he=y.mipmaps,fe=y.isVideoTexture!==!0,Me=ye.__version===void 0||se===!0,Re=me.dataReady,it=A(y,te);if(y.isDepthTexture)L=v(y.format===Wr,y.type),Me&&(fe?t.texStorage2D(n.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,L,te.width,te.height,0,ge,ke,null));else if(y.isDataTexture)if(he.length>0){fe&&Me&&t.texStorage2D(n.TEXTURE_2D,it,L,he[0].width,he[0].height);for(let ue=0,yt=he.length;ue<yt;ue++)Q=he[ue],fe?Re&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Q.width,Q.height,ge,ke,Q.data):t.texImage2D(n.TEXTURE_2D,ue,L,Q.width,Q.height,0,ge,ke,Q.data);y.generateMipmaps=!1}else fe?(Me&&t.texStorage2D(n.TEXTURE_2D,it,L,te.width,te.height),Re&&Gn(y,te,ge,ke)):t.texImage2D(n.TEXTURE_2D,0,L,te.width,te.height,0,ge,ke,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){fe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,L,he[0].width,he[0].height,te.depth);for(let ue=0,yt=he.length;ue<yt;ue++)if(Q=he[ue],y.format!==Ni)if(ge!==null)if(fe){if(Re)if(y.layerUpdates.size>0){let qe=Ep(Q.width,Q.height,y.format,y.type);for(let Ce of y.layerUpdates){let bt=Q.data.subarray(Ce*qe/Q.data.BYTES_PER_ELEMENT,(Ce+1)*qe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ce,Q.width,Q.height,1,ge,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,te.depth,ge,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,L,Q.width,Q.height,te.depth,0,Q.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,te.depth,ge,ke,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,L,Q.width,Q.height,te.depth,0,ge,ke,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{fe&&Me&&t.texStorage2D(n.TEXTURE_2D,it,L,he[0].width,he[0].height);for(let ue=0,yt=he.length;ue<yt;ue++)Q=he[ue],y.format!==Ni?ge!==null?fe?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Q.width,Q.height,ge,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,L,Q.width,Q.height,0,Q.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Re&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Q.width,Q.height,ge,ke,Q.data):t.texImage2D(n.TEXTURE_2D,ue,L,Q.width,Q.height,0,ge,ke,Q.data)}else if(y.isDataArrayTexture)if(fe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,L,te.width,te.height,te.depth),Re)if(y.layerUpdates.size>0){let ue=Ep(te.width,te.height,y.format,y.type);for(let yt of y.layerUpdates){let qe=te.data.subarray(yt*ue/te.data.BYTES_PER_ELEMENT,(yt+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,te.width,te.height,1,ge,ke,qe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,ke,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,ge,ke,te.data);else if(y.isData3DTexture)fe?(Me&&t.texStorage3D(n.TEXTURE_3D,it,L,te.width,te.height,te.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,ke,te.data)):t.texImage3D(n.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,ge,ke,te.data);else if(y.isFramebufferTexture){if(Me)if(fe)t.texStorage2D(n.TEXTURE_2D,it,L,te.width,te.height);else{let ue=te.width,yt=te.height;for(let qe=0;qe<it;qe++)t.texImage2D(n.TEXTURE_2D,qe,L,ue,yt,0,ge,ke,null),ue>>=1,yt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ue){ue.appendChild(te),f.add(y),ue.onpaint=bt=>{let Tn=bt.changedElements;for(let cr of f)Tn.includes(cr.image)&&(cr.needsUpdate=!0)},ue.requestPaint();return}let yt;try{yt=ue.getElementImageDefaultSize(te)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;ue.requestPaint();return}let qe=Math.ceil(yt.width),Ce=Math.ceil(yt.height);if(qe===0||Ce===0)return;(Me||I.__width!==qe||I.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qe,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=qe,I.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:qe,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(fe&&Me){let ue=ft(he[0]);t.texStorage2D(n.TEXTURE_2D,it,L,ue.width,ue.height)}for(let ue=0,yt=he.length;ue<yt;ue++)Q=he[ue],fe?Re&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ge,ke,Q):t.texImage2D(n.TEXTURE_2D,ue,L,ge,ke,Q);y.generateMipmaps=!1}else if(fe){if(Me){let ue=ft(te);t.texStorage2D(n.TEXTURE_2D,it,L,ue.width,ue.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,ke,te)}else t.texImage2D(n.TEXTURE_2D,0,L,ge,ke,te);C(y)&&y.mipmapsAutoUpdate===!0&&R(ce),ye.__version=me.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Gi(I,y,H){if(y.image.length!==6)return;let ce=Kt(I,y),se=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let me=i.get(se);if(se.version!==me.__version||ce===!0){t.activeTexture(n.TEXTURE0+H);let ye=Et.getPrimaries(Et.workingColorSpace),ee=y.colorSpace===Ki?null:Et.getPrimaries(y.colorSpace),te=y.colorSpace===Ki||ye===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=y.isCompressedTexture||y.image[0].isCompressedTexture,ke=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Ce=0;Ce<6;Ce++)!ge&&!ke?L[Ce]=S(y.image[Ce],!0,r.maxCubemapSize):L[Ce]=ke?y.image[Ce].image:y.image[Ce],L[Ce]=nt(y,L[Ce]);let Q=L[0],he=s.convert(y.format,y.colorSpace),fe=s.convert(y.type),Me=T(y.internalFormat,he,fe,y.normalized,y.colorSpace),Re=y.isVideoTexture!==!0,it=me.__version===void 0||ce===!0,ue=se.dataReady,yt=A(y,Q);Bt(n.TEXTURE_CUBE_MAP,y);let qe;if(y.isDepthTexture){if(Me=v(y.format===Wr,y.type),it)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,Q.width,Q.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,Q.width,Q.height,0,he,fe,null)}else if(ge){Re&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Me,Q.width,Q.height);for(let Ce=0;Ce<6;Ce++){qe=L[Ce].mipmaps;for(let bt=0;bt<qe.length;bt++){let Tn=qe[bt];y.format!==Ni?he!==null?Re?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,0,0,Tn.width,Tn.height,he,Tn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,Me,Tn.width,Tn.height,0,Tn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,0,0,Tn.width,Tn.height,he,fe,Tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt,Me,Tn.width,Tn.height,0,he,fe,Tn.data)}}}else{if(qe=y.mipmaps,Re&&it){qe.length>0&&yt++;let Ce=ft(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Me,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(ke){Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,L[Ce].width,L[Ce].height,he,fe,L[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,L[Ce].width,L[Ce].height,0,he,fe,L[Ce].data);for(let bt=0;bt<qe.length;bt++){let cr=qe[bt].image[Ce].image;Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,0,0,cr.width,cr.height,he,fe,cr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,Me,cr.width,cr.height,0,he,fe,cr.data)}}else{Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,he,fe,L[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,he,fe,L[Ce]);for(let bt=0;bt<qe.length;bt++){let Tn=qe[bt];Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,0,0,he,fe,Tn.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,bt+1,Me,he,fe,Tn.image[Ce])}}}C(y)&&y.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),me.__version=se.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function an(I,y,H,ce,se,me){let ye=s.convert(H.format,H.colorSpace),ee=s.convert(H.type),te=T(H.internalFormat,ye,ee,H.normalized,H.colorSpace),ge=i.get(y),ke=i.get(H);if(ke.__renderTarget=y,!ge.__hasExternalTextures){let L=Math.max(1,y.width>>me),Q=Math.max(1,y.height>>me);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,me,te,L,Q,y.depth,0,ye,ee,null):t.texImage2D(se,me,te,L,Q,0,ye,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),xe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,se,ke.__webglTexture,0,ln(y)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,se,ke.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function lr(I,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),y.depthBuffer){let ce=y.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,me=v(y.stencilBuffer,se),ye=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ln(y),me,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ln(y),me,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,me,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,I)}else{let ce=y.textures;for(let se=0;se<ce.length;se++){let me=ce[se],ye=s.convert(me.format,me.colorSpace),ee=s.convert(me.type),te=T(me.internalFormat,ye,ee,me.normalized,me.colorSpace);xe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ln(y),te,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ln(y),te,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,te,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Hn(I,y,H){let ce=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(y.depthTexture);se.__renderTarget=y;let me=ce?y.depthTexture.image[0]:y.depthTexture.image;(!se.__webglTexture||me.width!==y.width||me.height!==y.height)&&(me.width=y.width,me.height=y.height,y.depthTexture.needsUpdate=!0),ce?Ae(y.depthTexture,0):we(y.depthTexture,0);let ye=se.__webglTexture,ee=ln(y),te=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ge=y.depthTexture.format===Wr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===kr)xe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ye,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ye,0);else if(y.depthTexture.format===Wr)xe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,ye,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ei(I){let y=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=ce}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let ce=0;ce<6;ce++)Hn(y.__webglFramebuffer[ce],I,ce);else I.texture.mipmaps.length>0?Hn(y.__webglFramebuffer[0],I,0):Hn(y.__webglFramebuffer,I,0);else if(H){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=n.createRenderbuffer(),lr(y.__webglDepthbuffer[ce],I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),lr(y.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Hi(I,y,H){let ce=i.get(I);y!==void 0&&an(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ei(I)}function Wi(I){let y=I.texture,H=i.get(I),ce=i.get(y);I.addEventListener("dispose",J),B(I);let se=I.textures,me=I.isWebGLCubeRenderTarget===!0,ye=se.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=y.version,a.memory.textures++),me){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<y.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=n.createFramebuffer()}else H.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)H.__webglFramebuffer[ee]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ee=0,te=se.length;ee<te;ee++){let ge=i.get(se[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&xe(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];H.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let ge=s.convert(te.format,te.colorSpace),ke=s.convert(te.type),L=T(te.internalFormat,ge,ke,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Q=ln(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,L,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),lr(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)an(H.__webglFramebuffer[ee][te],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else an(H.__webglFramebuffer[ee],I,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);C(y)?R(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,te=se.length;ee<te;ee++){let ge=se[ee],ke=i.get(ge),L=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,ke.__webglTexture),Bt(L,ge),an(H.__webglFramebuffer,I,ge,n.COLOR_ATTACHMENT0+ee,L,0),C(ge)&&R(L)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),Bt(ee,y),y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)an(H.__webglFramebuffer[te],I,y,n.COLOR_ATTACHMENT0,ee,te);else an(H.__webglFramebuffer,I,y,n.COLOR_ATTACHMENT0,ee,0);C(y)?R(ee):y.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ei(I)}function k(I){let y=I.textures;for(let H=0,ce=y.length;H<ce;H++){let se=y[H];if(C(se)&&se.mipmapsAutoUpdate===!0){let me=P(I),ye=i.get(se).__webglTexture;t.bindTexture(me,ye),R(me),t.unbindTexture()}}}let qi=[];function on(I){if(I.samples>0){if(xe(I)===!1){let y=I.textures,H=I.width,ce=I.height,se=n.COLOR_BUFFER_BIT,me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(I),ee=y.length>1;if(ee)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let ke=i.get(y[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,H,ce,0,0,H,ce,se,n.NEAREST),l===!0&&(qi.length=0,qi.push(n.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qi.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let ke=i.get(y[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ln(I){return Math.min(r.maxSamples,I.samples)}function xe(I){let y=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function In(I){let y=a.render.frame;u.get(I)!==y&&(u.set(I,y),I.update())}function nt(I,y){let H=I.colorSpace,ce=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==xa&&H!==Ki&&(Et.getTransfer(H)===qt?(ce!==Ni||se!==Di)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",H)),y}function ft(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=le,this.getTextureUnits=Pe,this.setTextureUnits=De,this.setTexture2D=we,this.setTexture2DArray=Ne,this.setTexture3D=Ze,this.setTextureCube=Ae,this.rebindTextures=Hi,this.setupRenderTarget=Wi,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Ei,this.setupFrameBufferTexture=an,this.useMultisampledRTT=xe,this.dispose=K}function mM(n,e){function t(i,r=Ki){let s,a=Et.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===au)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===up)return n.BYTE;if(i===fp)return n.SHORT;if(i===Oo)return n.UNSIGNED_SHORT;if(i===ru)return n.INT;if(i===gr)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===vr)return n.HALF_FLOAT;if(i===mp)return n.ALPHA;if(i===gp)return n.RGB;if(i===Ni)return n.RGBA;if(i===kr)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===vp)return n.RED;if(i===ou)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===lu)return n.RG_INTEGER;if(i===cu)return n.RGBA_INTEGER;if(i===Yl||i===Zl||i===Jl||i===$l)if(a===qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$l)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hu||i===uu||i===fu||i===du)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===du)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pu||i===mu||i===gu||i===vu||i===xu||i===Kl||i===yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pu||i===mu)return a===qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vu)return s.COMPRESSED_R11_EAC;if(i===xu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kl)return s.COMPRESSED_RG11_EAC;if(i===yu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_u||i===bu||i===wu||i===Su||i===Mu||i===Tu||i===Au||i===Eu||i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_u)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Iu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lu)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Du)return a===qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nu||i===Uu||i===Fu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Nu)return a===qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ku||i===Ou||i===jl||i===Bu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ku)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var gM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vM=`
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

}`,Gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zr({vertexShader:gM,fragmentShader:vM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new zl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hp=class extends Or{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Gp,g={},S=t.getContextAttributes(),C=null,R=null,P=[],T=[],v=new Ct,A=null,B=null,D=new oi;D.viewport=new nn;let O=new oi;O.viewport=new nn;let J=[D,O],z=new tu,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let we=P[ie];return we===void 0&&(we=new Lo,P[ie]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ie){let we=P[ie];return we===void 0&&(we=new Lo,P[ie]=we),we.getGripSpace()},this.getHand=function(ie){let we=P[ie];return we===void 0&&(we=new Lo,P[ie]=we),we.getHandSpace()};function re(ie){let we=T.indexOf(ie.inputSource);if(we===-1)return;let Ne=P[we];Ne!==void 0&&(Ne.update(ie.inputSource,ie.frame,c||a),Ne.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Y(){r.removeEventListener("select",re),r.removeEventListener("selectstart",re),r.removeEventListener("selectend",re),r.removeEventListener("squeeze",re),r.removeEventListener("squeezestart",re),r.removeEventListener("squeezeend",re),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",oe);for(let ie=0;ie<P.length;ie++){let we=T[ie];we!==null&&(T[ie]=null,P[ie].disconnect(we))}X=null,K=null,m.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(C),d=null,h=null,f=null,r=null,R=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),B!==null){let ie=B.camera;ie.fov=B.fov,ie.zoom=B.zoom,ie.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",re),r.addEventListener("selectstart",re),r.addEventListener("selectend",re),r.addEventListener("squeeze",re),r.addEventListener("squeezestart",re),r.addEventListener("squeezeend",re),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ze=null,Ae=null;S.depth&&(Ae=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?Wr:kr,Ze=S.stencil?Ma:gr);let ht={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ht),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),R=new Pi(h.textureWidth,h.textureHeight,{format:Ni,type:Di,depthTexture:new us(h.textureWidth,h.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ne),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new Pi(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),mt.setContext(r),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(ie){for(let we=0;we<ie.removed.length;we++){let Ne=ie.removed[we],Ze=T.indexOf(Ne);Ze>=0&&(T[Ze]=null,P[Ze].disconnect(Ne))}for(let we=0;we<ie.added.length;we++){let Ne=ie.added[we],Ze=T.indexOf(Ne);if(Ze===-1){for(let ht=0;ht<P.length;ht++)if(ht>=T.length){T.push(Ne),Ze=ht;break}else if(T[ht]===null){T[ht]=Ne,Ze=ht;break}if(Ze===-1)break}let Ae=P[Ze];Ae&&Ae.connect(Ne)}}function $(ie,we){we===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(we.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let we=ie.near,Ne=ie.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),z.near=O.near=D.near=we,z.far=O.far=D.far=Ne,(X!==z.near||K!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,K=z.far),z.layers.mask=ie.layers.mask|6,D.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let Ze=ie.parent,Ae=z.cameras;$(z,Ze);for(let ht=0;ht<Ae.length;ht++)$(Ae[ht],Ze);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&ie.isPerspectiveCamera&&(B={camera:ie,fov:ie.fov,zoom:ie.zoom}),le(ie,z,Ze)};function le(ie,we,Ne){Ne===null?ie.matrix.copy(we.matrixWorld):(ie.matrix.copy(Ne.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(we.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(we.projectionMatrix),ie.projectionMatrixInverse.copy(we.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=kh*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ie){l=ie,h!==null&&(h.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(ie){return g[ie]};let Pe=null;function De(ie,we){if(u=we.getViewerPose(c||a),p=we,u!==null){let Ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(R,d.framebuffer),e.setRenderTarget(R));let Ze=!1;Ne.length!==z.cameras.length&&(z.cameras.length=0,Ze=!0);for(let je=0;je<Ne.length;je++){let Bt=Ne[je],Kt=null;if(d!==null)Kt=d.getViewport(Bt);else{let Gn=f.getViewSubImage(h,Bt);Kt=Gn.viewport,je===0&&(e.setRenderTargetTextures(R,Gn.colorTexture,Gn.depthStencilTexture),e.setRenderTarget(R))}let Pt=J[je];Pt===void 0&&(Pt=new oi,Pt.layers.enable(je),Pt.viewport=new nn,J[je]=Pt),Pt.matrix.fromArray(Bt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Bt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),je===0&&(z.matrix.copy(Pt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ze===!0&&z.cameras.push(Pt)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let je=f.getDepthInformation(Ne[0]);je&&je.isValid&&je.texture&&m.init(je,r.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let je=0;je<Ne.length;je++){let Bt=Ne[je].camera;if(Bt){let Kt=g[Bt];Kt||(Kt=new Bl,g[Bt]=Kt);let Pt=f.getCameraImage(Bt);Kt.sourceTexture=Pt}}}}for(let Ne=0;Ne<P.length;Ne++){let Ze=T[Ne],Ae=P[Ne];Ze!==null&&Ae!==void 0&&Ae.update(Ze,we,c||a)}Pe&&Pe(ie,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),p=null}let mt=new x1;mt.setAnimationLoop(De),this.setAnimationLoop=function(ie){Pe=ie},this.dispose=function(){}}},xM=new Ft,R1=new at;R1.set(-1,0,0,0,1,0,0,0,1);function yM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Mp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,C,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,R)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ci&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ci&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,R=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(R1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ci&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _M(n,e,t,i){let r={},s={};function a(S,C){let R=C.program;i.uniformBlockBinding(S,R,r[S.id])}function o(S,C){let R=r[S.id];R===void 0&&(p(S),R=l(S),r[S.id]=R,S.addEventListener("dispose",m));let P=C.program;i.updateUBOMapping(S,P);let T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){let C=n.createBuffer(),R=S.__size,P=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=r[S.id],R=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let T=0,v=R.length;T<v;T++){let A=R[T];if(Array.isArray(A))for(let B=0,D=A.length;B<D;B++)u(A[B],T,B,P);else u(A,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,C,R,P){if(h(S,C,R,P)===!0){let T=S.__offset,v=S.value;if(Array.isArray(v)){let A=0;for(let B=0;B<v.length;B++){let D=v[B],O=x(D,!0);f(D,S.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function f(S,C,R){typeof S=="number"||typeof S=="boolean"?C[R]=S:S.isMatrix3?(C[R]=S.elements[0],C[R+1]=S.elements[1],C[R+2]=S.elements[2],C[R+3]=0,C[R+4]=S.elements[3],C[R+5]=S.elements[4],C[R+6]=S.elements[5],C[R+7]=0,C[R+8]=S.elements[6],C[R+9]=S.elements[7],C[R+10]=S.elements[8],C[R+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-R),R):S.toArray(C,R)}function h(S,C,R,P){let T=S.value,v=C+"_"+R;if(Array.isArray(T)){P[v]===void 0&&(P[v]=[]);let A=P[v],B=!1;for(let D=0;D<T.length;D++)d(T[D],A,D)===!0&&(B=!0);return B}return d(T,P,v)}function d(S,C,R){if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:ArrayBuffer.isView(S)?C[R]=S.slice():C[R]=S.clone(),!0;{let P=C[R];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return C[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function p(S){let C=S.uniforms,R=0,P=16;for(let v=0,A=C.length;v<A;v++){let B=Array.isArray(C[v])?C[v]:[C[v]];for(let D=0,O=B.length;D<O;D++){let J=B[D],z=Array.isArray(J.value)?J.value:[J.value],X=Array.isArray(C[v])||Array.isArray(J.value),K=R;for(let Y=0,oe=z.length;Y<oe;Y++){let $=z[Y],le=x($,X),Pe=R%P,De=Pe%le.boundary,mt=Pe+De;R+=De,mt!==0&&P-mt<le.storage&&(R+=P-mt),Y===0&&(K=R),R+=le.storage}let re=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new re((R-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let T=R%P;return T>0&&(R+=P-T),S.__size=R,S.__cache={},this}function x(S,C){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):st("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(S){let C=S.target;C.removeEventListener("dispose",m),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:g}}var bM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qr=null;function wM(){return qr===null&&(qr=new No(bM,16,16,Vs,vr),qr.name="DFG_LUT",qr.minFilter=Wn,qr.magFilter=Wn,qr.wrapS=Ur,qr.wrapT=Ur,qr.generateMipmaps=!1,qr.needsUpdate=!0),qr}var Xu=class{constructor(e={}){let{canvas:t=Hg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Di}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([cu,lu,ou]),g=new Set([Di,gr,Oo,Ma,su,au]),S=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,v=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,J=null,z=null,X=null,K=null;this._outputColorSpace=Ii;let re=0,Y=0,oe=null,$=-1,le=null,Pe=new nn,De=new nn,mt=null,ie=new Ot(0),we=0,Ne=t.width,Ze=t.height,Ae=1,ht=null,gn=null,je=new nn(0,0,Ne,Ze),Bt=new nn(0,0,Ne,Ze),Kt=!1,Pt=new ba,Gn=new Vh,vn=!1,Gi=!1,an=new Ft,lr=new V,Hn=new nn,Ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hi=!1;function Wi(){return oe===null?Ae:1}let k=i;function qi(b,U){return t.getContext(b,U)}let on,ln,xe,In,nt,ft,I,y,H,ce,se,me,ye,ee,te,ge,ke,L,Q,he,fe,Me,Re;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),k===null){let U="webgl2";if(k=qi(U,b),k===null)throw qi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(b){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),tt("WebGLRenderer: "+b.message),b}function it(){on=new D2(k),on.init(),fe=new mM(k,on),ln=new w2(k,on,e,fe),xe=new dM(k,on),ln.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),z=k.createFramebuffer(),X=k.createFramebuffer(),K=k.createFramebuffer(),In=new F2(k),nt=new QS,ft=new pM(k,on,xe,nt,ln,fe,In),I=new L2(D),y=new U_(k),Me=new _2(k,y),H=new N2(k,y,In,Me),ce=new O2(k,H,y,Me,In),L=new k2(k,ln,ft),te=new S2(nt),se=new jS(D,I,on,ln,Me,te),me=new yM(D,nt),ye=new tM,ee=new oM(on),ke=new y2(D,I,xe,ce,p,l),ge=new fM(D,ce,ln),Re=new _M(k,In,ln,xe),Q=new b2(k,on,In),he=new U2(k,on,In),In.programs=se.programs,D.capabilities=ln,D.extensions=on,D.properties=nt,D.renderLists=ye,D.shadowMap=ge,D.state=xe,D.info=In}x!==Di&&(B=new z2(x,t.width,t.height,o,r,s));let ue=new Hp(D,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=on.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=on.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(b){b===void 0||b===Ae||(Ae=b,this.setSize(Ne,Ze,!1))},this.getSize=function(b){return b.set(Ne,Ze)},this.setSize=function(b,U,Z=!0){if(ue.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,Ze=U,t.width=Math.floor(b*Ae),t.height=Math.floor(U*Ae),Z===!0&&(t.style.width=b+"px",t.style.height=U+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Ne*Ae,Ze*Ae).floor()},this.setDrawingBufferSize=function(b,U,Z){Ne=b,Ze=U,Ae=Z,t.width=Math.floor(b*Z),t.height=Math.floor(U*Z),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(x===Di){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Pe)},this.getViewport=function(b){return b.copy(je)},this.setViewport=function(b,U,Z,W){b.isVector4?je.set(b.x,b.y,b.z,b.w):je.set(b,U,Z,W),xe.viewport(Pe.copy(je).multiplyScalar(Wi()).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,U,Z,W){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,U,Z,W),xe.scissor(De.copy(Bt).multiplyScalar(Wi()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(b){xe.setScissorTest(Kt=b)},this.setOpaqueSort=function(b){ht=b},this.setTransparentSort=function(b){gn=b},this.getClearColor=function(b){return b.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Z=!0){let W=0;if(b){let q=!1;if(oe!==null){let _e=oe.texture.format;q=m.has(_e)}if(q){let _e=oe.texture.type,Ve=g.has(_e),be=ke.getClearColor(),Le=ke.getClearAlpha(),Je=be.r,rt=be.g,Lt=be.b;Ve?(S[0]=Je,S[1]=rt,S[2]=Lt,S[3]=Le,k.clearBufferuiv(k.COLOR,0,S)):(C[0]=Je,C[1]=rt,C[2]=Lt,C[3]=Le,k.clearBufferiv(k.COLOR,0,C))}else W|=k.COLOR_BUFFER_BIT}U&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),J=b},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),B!==null&&B.dispose(),ke.dispose(),ye.dispose(),ee.dispose(),ft.dispose(),nt.dispose(),I.dispose(),ce.dispose(),H.dispose(),Me.dispose(),Re.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",E0),ue.removeEventListener("sessionend",R0),ha.stop()};function yt(b){b.preventDefault(),wp("WebGLRenderer: Context Lost."),O=!0}function qe(){wp("WebGLRenderer: Context Restored."),O=!1;let b=In.autoReset,U=ge.enabled,Z=ge.autoUpdate,W=ge.needsUpdate,q=ge.type;it(),In.autoReset=b,ge.enabled=U,ge.autoUpdate=Z,ge.needsUpdate=W,ge.type=q}function Ce(b){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function bt(b){let U=b.target;U.removeEventListener("dispose",bt),Tn(U)}function Tn(b){cr(b),nt.remove(b)}function cr(b){let U=nt.get(b).programs;U!==void 0&&(U.forEach(function(Z){se.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Z,W,q,_e){U===null&&(U=Ei);let Ve=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=qy(b,U,Z,W,q);xe.setMaterial(W,Ve);let Le=Z.index,Je=1;if(W.wireframe===!0){if(Le=H.getWireframeAttribute(Z),Le===void 0)return;Je=2}let rt=Z.drawRange,Lt=Z.attributes.position,We=rt.start*Je,At=(rt.start+rt.count)*Je;_e!==null&&(We=Math.max(We,_e.start*Je),At=Math.min(At,(_e.start+_e.count)*Je)),Le!==null?(We=Math.max(We,0),At=Math.min(At,Le.count)):Lt!=null&&(We=Math.max(We,0),At=Math.min(At,Lt.count));let xn=At-We;if(xn<0||xn===1/0)return;Me.setup(q,W,be,Z,Le);let Qt,jt=Q;if(Le!==null&&(Qt=y.get(Le),jt=he,jt.setIndex(Qt)),q.isMesh)W.wireframe===!0?(xe.setLineWidth(W.wireframeLinewidth*Wi()),jt.setMode(k.LINES)):jt.setMode(k.TRIANGLES);else if(q.isLine){let Qn=W.linewidth;Qn===void 0&&(Qn=1),xe.setLineWidth(Qn*Wi()),q.isLineSegments?jt.setMode(k.LINES):q.isLineLoop?jt.setMode(k.LINE_LOOP):jt.setMode(k.LINE_STRIP)}else q.isPoints?jt.setMode(k.POINTS):q.isSprite&&jt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(on.get("WEBGL_multi_draw"))jt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Qn=q._multiDrawStarts,Ge=q._multiDrawCounts,ai=q._multiDrawCount,Vt=Le?y.get(Le).bytesPerElement:1,ua=nt.get(W).currentProgram.getUniforms();for(let ei=0;ei<ai;ei++)ua.setValue(k,"_gl_DrawID",ei),jt.render(Qn[ei]/Vt,Ge[ei])}else if(q.isInstancedMesh)jt.renderInstances(We,xn,q.count);else if(Z.isInstancedBufferGeometry){let Qn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ge=Math.min(Z.instanceCount,Qn);jt.renderInstances(We,xn,Ge)}else jt.render(We,xn)};function A0(b,U,Z,W){J!==null&&b.isNodeMaterial&&J.setObject(W,b),vn===!0&&te.setState(b,Z,!1),b.transparent===!0&&b.side===hi&&b.forceSinglePass===!1?(b.side=ci,b.needsUpdate=!0,wl(b,U,W),b.side=Bs,b.needsUpdate=!0,wl(b,U,W),b.side=hi):wl(b,U,W)}this.compile=function(b,U,Z=null){Z===null&&(Z=b),J!==null&&J.renderStart(b,U,Z),T=ee.get(Z),T.init(U),A.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),b!==Z&&b.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),J!==null&&J.updateLights(T.state.lightsArray),Gi=this.localClippingEnabled,vn=te.init(this.clippingPlanes,Gi),vn===!0&&te.setGlobalState(this.clippingPlanes,U),J!==null&&ge.render(T.state.shadowsArray,Z,U);let W=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Ve=0;Ve<_e.length;Ve++){let be=_e[Ve];A0(be,Z,U,q),W.add(be)}else A0(_e,Z,U,q),W.add(_e)}),T=A.pop(),J!==null&&J.renderEnd(),W},this.compileAsync=function(b,U,Z=null){let W=this.compile(b,U,Z);return new Promise(q=>{function _e(){if(W.forEach(function(Ve){let Le=nt.get(Ve).currentProgram;(Le===void 0||Le.isReady())&&W.delete(Ve)}),W.size===0){q(b);return}setTimeout(_e,10)}on.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let xd=null;function Hy(b){xd&&xd(b)}function E0(){ha.stop()}function R0(){ha.start()}let ha=new x1;ha.setAnimationLoop(Hy),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(b){xd=b,ue.setAnimationLoop(b),b===null?ha.stop():ha.start()},ue.addEventListener("sessionstart",E0),ue.addEventListener("sessionend",R0),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;J!==null&&J.renderStart(b,U);let Z=ue.enabled===!0&&ue.isPresenting===!0,W=B!==null&&(oe===null||Z)&&B.begin(D,oe);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,U,oe),T=ee.get(b,A.length),T.init(U),T.state.textureUnits=ft.getTextureUnits(),A.push(T),an.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Gn.setFromArrayCamera(U):Pt.setFromProjectionMatrix(an,Yi,U.reversedDepth),Gi=this.localClippingEnabled,vn=te.init(this.clippingPlanes,Gi),P=ye.get(b,v.length),P.init(),v.push(P),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ve=D.xr.getDepthSensingMesh();Ve!==null&&yd(Ve,U,-1/0,D.sortObjects)}yd(b,U,0,D.sortObjects),P.finish(),J!==null&&J.updateLights(T.state.lightsArray),D.sortObjects===!0&&P.sort(ht,gn),Hi=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Hi&&ke.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),vn===!0&&te.beginShadows();let q=T.state.shadowsArray;if(ge.render(q,b,U),vn===!0&&te.endShadows(),(W&&B.hasRenderPass())===!1){let Ve=P.opaque,be=P.transmissive;if(T.setupLights(),U.isArrayCamera){let Le=U.cameras;if(be.length>0)for(let Je=0,rt=Le.length;Je<rt;Je++){let Lt=Le[Je];I0(Ve,be,b,Lt)}Hi&&ke.render(b);for(let Je=0,rt=Le.length;Je<rt;Je++){let Lt=Le[Je];C0(P,b,Lt,Lt.viewport)}}else be.length>0&&I0(Ve,be,b,U),Hi&&ke.render(b),C0(P,b,U)}oe!==null&&Y===0&&(ft.updateMultisampleRenderTarget(oe),ft.updateRenderTargetMipmap(oe)),W&&B.end(D),b.isScene===!0&&b.onAfterRender(D,b,U),Me.resetDefaultState(),$=-1,le=null,A.pop(),A.length>0?(T=A[A.length-1],ft.setTextureUnits(T.state.textureUnits),vn===!0&&te.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,J!==null&&J.renderEnd()};function yd(b,U,Z,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Ve=U.isArrayCamera?Gn:Pt;if(!b.frustumCulled||b.intersectsFrustum(Ve)){W&&Hn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(an);let be=ce.update(b),Le=b.material;Le.visible&&P.push(b,be,Le,Z,Hn.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Ve=U.isArrayCamera?Gn:Pt;if(!b.frustumCulled||b.intersectsFrustum(Ve)){let be=ce.update(b),Le=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Hn.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Hn.copy(be.boundingSphere.center)),Hn.applyMatrix4(b.matrixWorld).applyMatrix4(an)),Array.isArray(Le)){let Je=be.groups;for(let rt=0,Lt=Je.length;rt<Lt;rt++){let We=Je[rt],At=Le[We.materialIndex];At&&At.visible&&P.push(b,be,At,Z,Hn.z,We,U)}}else Le.visible&&P.push(b,be,Le,Z,Hn.z,null,U)}}}let _e=b.children;for(let Ve=0,be=_e.length;Ve<be;Ve++)yd(_e[Ve],U,Z,W)}function C0(b,U,Z,W){let{opaque:q,transmissive:_e,transparent:Ve}=b;T.setupLightsView(Z),vn===!0&&te.setGlobalState(D.clippingPlanes,Z),W&&xe.viewport(Pe.copy(W)),q.length>0&&Qc(q,U,Z),_e.length>0&&Qc(_e,U,Z),Ve.length>0&&Qc(Ve,U,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function I0(b,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let We=on.has("EXT_color_buffer_half_float")||on.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Pi(1,1,{generateMipmaps:!0,type:We?vr:Di,minFilter:Hr,samples:Math.max(4,ln.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let _e=T.state.transmissionRenderTarget[W.id],Ve=W.viewport||Pe;_e.setSize(Ve.z*D.transmissionResolutionScale,Ve.w*D.transmissionResolutionScale);let be=D.getRenderTarget(),Le=D.getActiveCubeFace(),Je=D.getActiveMipmapLevel();D.setRenderTarget(_e),D.getClearColor(ie),we=D.getClearAlpha(),we<1&&D.setClearColor(16777215,.5),D.clear(),Hi&&ke.render(Z);let rt=D.toneMapping;D.toneMapping=Gr;let Lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),vn===!0&&te.setGlobalState(D.clippingPlanes,W),Qc(b,Z,W),ft.updateMultisampleRenderTarget(_e),ft.updateRenderTargetMipmap(_e),on.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let At=0,xn=U.length;At<xn;At++){let Qt=U[At],{object:jt,geometry:Qn,material:Ge,group:ai}=Qt;if(Ge.side===hi&&jt.layers.test(W.layers)){let Vt=Ge.side;Ge.side=ci,Ge.needsUpdate=!0,P0(jt,Z,W,Qn,Ge,ai),Ge.side=Vt,Ge.needsUpdate=!0,We=!0}}We===!0&&(ft.updateMultisampleRenderTarget(_e),ft.updateRenderTargetMipmap(_e))}D.setRenderTarget(be,Le,Je),D.setClearColor(ie,we),Lt!==void 0&&(W.viewport=Lt),D.toneMapping=rt}function Qc(b,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let q=0,_e=b.length;q<_e;q++){let Ve=b[q],{object:be,geometry:Le,group:Je}=Ve,rt=Ve.material;rt.allowOverride===!0&&W!==null&&(rt=W),be.layers.test(Z.layers)&&P0(be,U,Z,Le,rt,Je)}}function P0(b,U,Z,W,q,_e){J!==null&&q.isNodeMaterial&&J.setObject(b,q),b.onBeforeRender(D,U,Z,W,q,_e),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(D,U,Z,W,b,_e),q.transparent===!0&&q.side===hi&&q.forceSinglePass===!1?(q.side=ci,q.needsUpdate=!0,D.renderBufferDirect(Z,U,W,q,b,_e),q.side=Bs,q.needsUpdate=!0,D.renderBufferDirect(Z,U,W,q,b,_e),q.side=hi):D.renderBufferDirect(Z,U,W,q,b,_e),b.onAfterRender(D,U,Z,W,q,_e)}function L0(b){let U=0;for(let Z of b)Z.texture!==null&&U++;return U}function wl(b,U,Z){U.isScene!==!0&&(U=Ei);let W=nt.get(b),q=T.state.lights,_e=T.state.shadowsArray,Ve=q.state.version,be=se.getParameters(b,q.state,_e,U,Z,T.state.lightProbeGridArray),Le=se.getProgramCacheKey(be),Je=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=I.get(b.envMap||W.environment,rt),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Je===void 0&&(b.addEventListener("dispose",bt),Je=new Map,W.programs=Je,W.programVariants=new Map);let Lt=Je.get(Le);if(Lt!==void 0){if(W.currentProgram===Lt&&W.lightsStateVersion===Ve)return N0(b,be),Lt}else be.uniforms=se.getUniforms(b),J!==null&&b.isNodeMaterial&&J.build(b,Z,be),b.onBeforeCompile(be,D),Lt=se.acquireProgram(be,Le),Je.set(Le,Lt),W.uniforms=be.uniforms;let We=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(We.clippingPlanes=te.uniform),N0(b,be),W.needsLights=Yy(b),W.lightsStateVersion=Ve,W.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.sunLights.value=q.state.sun,We.sunLightShadows.value=q.state.sunShadow,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.sunShadowMatrix.value=q.state.sunShadowMatrix,We.sunShadowCascade.value=q.state.sunShadowCascade,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=L0(T.state.lightProbeGridArray),W.currentProgram=Lt,W.uniformsList=null,Lt}function Wy(b,U,Z,W,q){let _e=nt.get(b),Ve=_e.currentProgram.id+","+W+","+q,be=_e.programVariants.get(Ve);return be===void 0?(be=wl(b,U,Z),_e.programVariants.set(Ve,be)):(_e.currentProgram=be,_e.uniformsList=null,_e.outputColorSpace=W,_e.toneMapping=q),be}function D0(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Bo.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function N0(b,U){let Z=nt.get(b);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function qy(b,U,Z,W,q){U.isScene!==!0&&(U=Ei),ft.resetTextureUnits();let _e=U.fog,Ve=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,be=oe===null?D.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Et.workingColorSpace,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Je=I.get(W.envMap||Ve,Le),rt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Lt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),We=!!Z.morphAttributes.position,At=!!Z.morphAttributes.normal,xn=!!Z.morphAttributes.color,Qt=Gr;W.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Qt=D.toneMapping);let jt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qn=jt!==void 0?jt.length:0,Ge=nt.get(W),ai=T.state.lights;if(vn===!0&&(Gi===!0||b!==le)){let en=b===le&&W.id===$;te.setState(W,b,en)}let Vt=!1,ua=!1;W.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==ai.state.version||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==Je||W.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==te.numPlanes||Ge.numIntersection!==te.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==Lt||Ge.morphTargets!==We||Ge.morphNormals!==At||Ge.morphColors!==xn||Ge.morphTargetsCount!==Qn||Ge.numLightProbeGrids!==L0(T.state.lightProbeGridArray)?Vt=!0:(Ge.outputColorSpace!==be||Ge.toneMapping!==Qt)&&(ua=!0):(Vt=!0,Ge.__version=W.version);let ei=Ge.currentProgram;(Vt===!0||ua===!0)&&(ei=ua===!0?Wy(W,U,q,be,Qt):wl(W,U,q),J&&W.isNodeMaterial&&J.onUpdateProgram(W,ei,Ge));let eh=!1,Es=!1,fa=!1,kt=ei.getUniforms(),Fn=Ge.uniforms;if(xe.useProgram(ei.program)&&(eh=!0,Es=!0,fa=!0),W.id!==$&&($=W.id,Es=!0),eh||le!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),kt.setValue(k,"projectionMatrix",b.projectionMatrix),kt.setValue(k,"viewMatrix",b.matrixWorldInverse);let Pn=kt.map.cameraPosition;Pn!==void 0&&Pn.setValue(k,lr.setFromMatrixPosition(b.matrixWorld)),ln.logarithmicDepthBuffer&&kt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&kt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),le!==b&&(le=b,Es=!0,fa=!0)}if(Ge.needsLights&&(ai.state.sunShadowMap.length>0&&kt.setValue(k,"sunShadowMap",ai.state.sunShadowMap,ft),ai.state.directionalShadowMap.length>0&&kt.setValue(k,"directionalShadowMap",ai.state.directionalShadowMap,ft),ai.state.spotShadowMap.length>0&&kt.setValue(k,"spotShadowMap",ai.state.spotShadowMap,ft),ai.state.pointShadowMap.length>0&&kt.setValue(k,"pointShadowMap",ai.state.pointShadowMap,ft)),q.isSkinnedMesh){kt.setOptional(k,q,"bindMatrix"),kt.setOptional(k,q,"bindMatrixInverse");let en=q.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),kt.setValue(k,"boneTexture",en.boneTexture,ft))}q.isBatchedMesh&&(kt.setOptional(k,q,"batchingTexture"),kt.setValue(k,"batchingTexture",q._matricesTexture,ft),kt.setOptional(k,q,"batchingIdTexture"),kt.setValue(k,"batchingIdTexture",q._indirectTexture,ft),kt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&kt.setValue(k,"batchingColorTexture",q._colorsTexture,ft));let hr=Z.morphAttributes;if((hr.position!==void 0||hr.normal!==void 0||hr.color!==void 0)&&L.update(q,Z,ei),(Es||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,kt.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Fn.envMapIntensity.value=U.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=wM()),Es){if(kt.setValue(k,"toneMappingExposure",D.toneMappingExposure),Ge.needsLights&&Xy(Fn,fa),_e&&W.fog===!0&&me.refreshFogUniforms(Fn,_e),me.refreshMaterialUniforms(Fn,W,Ae,Ze,T.state.transmissionRenderTarget[b.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let en=R,Pn=0;for(let Lr of T.state.lightProbeGridArray)Lr.texture!==null&&(en.textures[Pn]=Lr.texture,en.min[Pn]=Lr.boundingBox.min,en.max[Pn]=Lr.boundingBox.max,en.resolution[Pn]=Lr.resolution,en.intensity[Pn]=Lr.intensity,Pn++);for(let Lr in en)en[Lr].length=Pn;Fn.probesSH.value=en.textures,Fn.probesMin.value=en.min,Fn.probesMax.value=en.max,Fn.probesResolution.value=en.resolution,Fn.probesIntensity.value=en.intensity}Bo.upload(k,D0(Ge),Fn,ft)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Bo.upload(k,D0(Ge),Fn,ft),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&kt.setValue(k,"center",q.center),kt.setValue(k,"modelViewMatrix",q.modelViewMatrix),kt.setValue(k,"normalMatrix",q.normalMatrix),kt.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let en=W.uniformsGroups;for(let Pn=0,Lr=en.length;Pn<Lr;Pn++){let F0=en[Pn];Re.update(F0,ei),Re.bind(F0,ei)}}return ei}function Xy(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Yy(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(b,U,Z){let W=nt.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),nt.get(b.texture).__webglTexture=U,nt.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Z=nt.get(b);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Z=0){oe=b,re=U,Y=Z;let W=null,q=!1,_e=!1;if(b){let be=nt.get(b);if(be.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),Pe.copy(b.viewport),De.copy(b.scissor),mt=b.scissorTest,xe.viewport(Pe),xe.scissor(De),xe.setScissorTest(mt),$=-1;return}else if(be.__webglFramebuffer===void 0)ft.setupRenderTarget(b);else if(be.__hasExternalTextures)ft.rebindTextures(b,nt.get(b.texture).__webglTexture,nt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let rt=b.depthTexture;if(be.__boundDepthTexture!==rt){if(rt!==null&&nt.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);let Je=nt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Je[U])?W=Je[U][Z]:W=Je[U],q=!0):b.samples>0&&ft.useMultisampledRTT(b)===!1?W=nt.get(b).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[Z]:W=Je,Pe.copy(b.viewport),De.copy(b.scissor),mt=b.scissorTest}else Pe.copy(je).multiplyScalar(Ae).round(),De.copy(Bt).multiplyScalar(Ae).round(),mt=Kt;if(Z!==0&&(W=z),xe.bindFramebuffer(k.FRAMEBUFFER,W)&&xe.drawBuffers(b,W),xe.viewport(Pe),xe.scissor(De),xe.setScissorTest(mt),q){let be=nt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Z)}else if(_e){let be=U;for(let Le=0;Le<b.textures.length;Le++){let Je=nt.get(b.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,Je.__webglTexture,Z,be)}}else if(b!==null&&Z!==0){let be=nt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Z)}$=-1};function U0(b){let U=nt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=ln.textureFormatReadable(b.format),U.__typeReadable=ln.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Z,W,q,_e,Ve,be=0){if(!(b&&b.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(Le=Le[Ve]),Array.isArray(Le)&&(Le=Le[0]),Le){let Je=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Le);try{let rt=b.textures[be],Lt=rt.format,We=rt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let At=U0(rt);if(At.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&Z>=0&&Z<=b.height-q&&k.readPixels(U,Z,W,q,fe.convert(Lt),fe.convert(We),_e)}finally{xe.bindFramebuffer(k.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(b,U,Z,W,q,_e,Ve,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=nt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(Le=Le[Ve]),Array.isArray(Le)&&(Le=Le[0]),Le)if(U>=0&&U<=b.width-W&&Z>=0&&Z<=b.height-q){let Je=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Le);let rt=b.textures[be],Lt=rt.format,We=rt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let At=U0(rt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,xn),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(U,Z,W,q,fe.convert(Lt),fe.convert(We),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(k.READ_FRAMEBUFFER,Je);let Qt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qg(k,Qt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,xn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(xn),k.deleteSync(Qt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(b.image.width*W),_e=Math.floor(b.image.height*W),Ve=U!==null?U.x:0,be=U!==null?U.y:0;ft.setTexture2D(b,0),xe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Ve,be,q,_e),xe.unbindTexture()},this.copyTextureToTexture=function(b,U,Z=null,W=null,q=0,_e=0){let Ve,be,Le,Je,rt,Lt,We,At,xn,Qt=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(Z!==null)Ve=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Le=Z.isBox3?Z.max.z-Z.min.z:1,Je=Z.min.x,rt=Z.min.y,Lt=Z.isBox3?Z.min.z:0;else{let kt=Math.pow(2,-q);Ve=Math.floor(b.width*kt),be=Math.floor(b.height*kt),b.isDataArrayTexture?Le=Qt.depth:b.isData3DTexture?Le=Math.floor(Qt.depth*kt):Le=1,Je=0,rt=0,Lt=0}W!==null?(We=W.x,At=W.y,xn=W.z):(We=0,At=0,xn=0);let jt=fe.convert(U.format),Qn=fe.convert(U.type),Ge;U.isData3DTexture?(ft.setTexture3D(U,0),Ge=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ft.setTexture2DArray(U,0),Ge=k.TEXTURE_2D_ARRAY):(ft.setTexture2D(U,0),Ge=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let ai=xe.getParameter(k.UNPACK_ROW_LENGTH),Vt=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),ua=xe.getParameter(k.UNPACK_SKIP_PIXELS),ei=xe.getParameter(k.UNPACK_SKIP_ROWS),eh=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Qt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),xe.pixelStorei(k.UNPACK_SKIP_ROWS,rt),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Lt);let Es=b.isDataArrayTexture||b.isData3DTexture,fa=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let kt=nt.get(b),Fn=nt.get(U),hr=nt.get(kt.__renderTarget),en=nt.get(Fn.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,hr.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Pn=0;Pn<Le;Pn++)Es&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(b).__webglTexture,q,Lt+Pn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(U).__webglTexture,_e,xn+Pn)),k.blitFramebuffer(Je,rt,Je+Ve,rt+be,We,At,We+Ve,At+be,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||nt.has(b)){let kt=nt.get(b),Fn=nt.get(U);xe.bindFramebuffer(k.READ_FRAMEBUFFER,X),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,K);for(let hr=0;hr<Le;hr++)Es?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.__webglTexture,q,Lt+hr):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,q),fa?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fn.__webglTexture,_e,xn+hr):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fn.__webglTexture,_e),q!==0?k.blitFramebuffer(Je,rt,Je+Ve,rt+be,We,At,We+Ve,At+be,k.COLOR_BUFFER_BIT,k.NEAREST):fa?k.copyTexSubImage3D(Ge,_e,We,At,xn+hr,Je,rt,Ve,be):k.copyTexSubImage2D(Ge,_e,We,At,Je,rt,Ve,be);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fa?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Ge,_e,We,At,xn,Ve,be,Le,jt,Qn,Qt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Ge,_e,We,At,xn,Qt.width,Qt.height,Le,jt,Qt.data):k.texSubImage3D(Ge,_e,We,At,xn,Ve,be,Le,jt,Qn,Qt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,We,At,Ve,be,jt,Qn,Qt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,We,At,Qt.width,Qt.height,jt,Qt.data):k.texSubImage2D(k.TEXTURE_2D,_e,We,At,Ve,be,jt,Qn,Qt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,ai),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Vt),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,ua),xe.pixelStorei(k.UNPACK_SKIP_ROWS,ei),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,eh),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Ge),xe.unbindTexture()},this.initRenderTarget=function(b){nt.get(b).__webglFramebuffer===void 0&&ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ft.setTextureCube(b,0):b.isData3DTexture?ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ft.setTexture2DArray(b,0):ft.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){re=0,Y=0,oe=null,xe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Ui=Uint8Array,Go=Uint16Array,SM=Int32Array,C1=new Ui([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),I1=new Ui([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),MM=new Ui([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),P1=function(n,e){for(var t=new Go(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new SM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},L1=P1(C1,2),D1=L1.b,TM=L1.r;D1[28]=258,TM[258]=28;var N1=P1(I1,0),AM=N1.b,$5=N1.r,Xp=new Go(32768);for(Gt=0;Gt<32768;++Gt)ps=(Gt&43690)>>1|(Gt&21845)<<1,ps=(ps&52428)>>2|(ps&13107)<<2,ps=(ps&61680)>>4|(ps&3855)<<4,Xp[Gt]=((ps&65280)>>8|(ps&255)<<8)>>1;var ps,Gt,ic=(function(n,e,t){for(var i=n.length,r=0,s=new Go(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Go(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Go(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=a[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Xp[f]>>l]=c}else for(o=new Go(i),r=0;r<i;++r)n[r]&&(o[r]=Xp[a[n[r]-1]++]>>15-n[r]);return o}),rc=new Ui(288);for(Gt=0;Gt<144;++Gt)rc[Gt]=8;var Gt;for(Gt=144;Gt<256;++Gt)rc[Gt]=9;var Gt;for(Gt=256;Gt<280;++Gt)rc[Gt]=7;var Gt;for(Gt=280;Gt<288;++Gt)rc[Gt]=8;var Gt,U1=new Ui(32);for(Gt=0;Gt<32;++Gt)U1[Gt]=5;var Gt;var EM=ic(rc,9,1);var RM=ic(U1,5,1),Wp=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},xr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},qp=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},CM=function(n){return(n+7)/8|0},IM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ui(n.subarray(e,t))};var PM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],yr=function(n,e,t){var i=new Error(e||PM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,yr),!t)throw i;return i},LM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ui(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Ui(r*3));var c=function(je){var Bt=t.length;if(je>Bt){var Kt=new Ui(Math.max(Bt*2,je));Kt.set(t),t=Kt}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,p=e.d,x=e.m,m=e.n,g=r*8;do{if(!d){u=xr(n,f,1);var S=xr(n,f+1,3);if(f+=3,S)if(S==1)d=EM,p=RM,x=9,m=5;else if(S==2){var T=xr(n,f,31)+257,v=xr(n,f+10,15)+4,A=T+xr(n,f+5,31)+1;f+=14;for(var B=new Ui(A),D=new Ui(19),O=0;O<v;++O)D[MM[O]]=xr(n,f+O*3,7);f+=v*3;for(var J=Wp(D),z=(1<<J)-1,X=ic(D,J,1),O=0;O<A;){var K=X[xr(n,f,z)];f+=K&15;var C=K>>4;if(C<16)B[O++]=C;else{var re=0,Y=0;for(C==16?(Y=3+xr(n,f,3),f+=2,re=B[O-1]):C==17?(Y=3+xr(n,f,7),f+=3):C==18&&(Y=11+xr(n,f,127),f+=7);Y--;)B[O++]=re}}var oe=B.subarray(0,T),$=B.subarray(T);x=Wp(oe),m=Wp($),d=ic(oe,x,1),p=ic($,m,1)}else yr(1);else{var C=CM(f)+4,R=n[C-4]|n[C-3]<<8,P=C+R;if(P>r){l&&yr(0);break}o&&c(h+R),t.set(n.subarray(C,P),h),e.b=h+=R,e.p=f=P*8,e.f=u;continue}if(f>g){l&&yr(0);break}}o&&c(h+131072);for(var le=(1<<x)-1,Pe=(1<<m)-1,De=f;;De=f){var re=d[qp(n,f)&le],mt=re>>4;if(f+=re&15,f>g){l&&yr(0);break}if(re||yr(2),mt<256)t[h++]=mt;else if(mt==256){De=f,d=null;break}else{var ie=mt-254;if(mt>264){var O=mt-257,we=C1[O];ie=xr(n,f,(1<<we)-1)+D1[O],f+=we}var Ne=p[qp(n,f)&Pe],Ze=Ne>>4;Ne||yr(3),f+=Ne&15;var $=AM[Ze];if(Ze>3){var we=I1[Ze];$+=qp(n,f)&(1<<we)-1,f+=we}if(f>g){l&&yr(0);break}o&&c(h+131072);var Ae=h+ie;if(h<$){var ht=s-$,gn=Math.min($,Ae);for(ht+h<0&&yr(3);h<gn;++h)t[h]=i[ht+h]}for(;h<Ae;++h)t[h]=t[h-$]}}e.l=d,e.p=De,e.b=h,e.f=u,d&&(u=1,e.m=x,e.d=p,e.n=m)}while(!u);return h!=t.length&&a?IM(t,0,h):t.subarray(0,h)};var DM=new Ui(0);var NM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&yr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},UM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Ju(n,e){var t=NM(n);return t+8>n.length&&yr(6,"invalid gzip data"),LM(n.subarray(t,-8),{i:2},e&&e.out||new Ui(UM(n)),e&&e.dictionary)}var FM=typeof TextDecoder<"u"&&new TextDecoder,kM=0;try{FM.decode(DM,{stream:!0}),kM=1}catch{}async function Yr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:u}=await l.read();if(c)break;s(),o.push(u)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function $u(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}Et.enabled=!1;var ms=document.querySelector("canvas"),Xn=(()=>{try{return new Xu({canvas:ms,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw $u("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Xn.outputColorSpace=xa;var $e=new Ll,ae=new oi(66,.5,.012,60);ae.rotation.order="YXZ";$e.add(ae);var ui=(n=0,e=0,t=0)=>new V(n,e,t),ve={lamp:{value:ui()},corr:{value:ui()},moon:{value:ui()},tube:{value:ui()},spill:{value:ui()},amb:{value:ui()},lampAt:{value:ui(1.162,1.07,.292)},torchAt:{value:ui()},torchTo:{value:ui(0,0,-1)},torch:{value:0},medicAt:{value:ui()},medicTo:{value:ui(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:ui()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:ui(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:ui(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},ju=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,Qu=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,ef=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,OM=ju+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Qu+`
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
#ifdef BUNKED
  // Ravi, brought in from the hut: the same cloth and skin as whoever stands by the desk, and never varnished
  alb=mix(vec3(dot(alb,vec3(.3,.5,.2))),alb,anatomical.w>1.5&&anatomical.w<2.5?.42:.72)*(anatomical.w<1.5||anatomical.w>4.9?1.05:.62);rough=mix(rough,1.,.32);
  l1.r*=1.12;l2.r*=.6;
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
  // your own torch falls off slower, or the rain would eat it before the hut
  if(own>.5) spot*=(1.+d2*.075)*mix(.30,1.,smoothstep(.945,.99,c)); else if(torchAt.y>.9) spot*=mix(.025,14.*smoothstep(.993,.999,c),smoothstep(3.,7.,-P.z));
#endif
  irr+=vec3(1.,.86,.62)*spot*max(0.,dot(bn,L))/(d2*.55+.35);
#ifdef HUT
  // the medic's lamp, colder than yours
  if(medic>.004){vec3 M=medicAt-P;float m2=dot(M,M);M*=inversesqrt(m2);float mc=dot(-M,medicTo);
    irr+=vec3(.74,.88,1.)*medic*(smoothstep(.955,.988,mc)+.07*smoothstep(.75,.96,mc))*max(0.,dot(bn,M))/(m2*.30+.35);}
#endif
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
  o=vec4(grade(col*gain),1.);}`,BM=ju+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Qu+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,zM=ju+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Qu+`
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
  o=vec4(grade(c),1.);}`,tf=n=>{let e={};for(let t in ve)e[t]=ve[t];return Object.assign(e,n)};function dn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:u=1,probe:f=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let d=n?Ku[n]:{};return new fs({glslVersion:Gs,vertexShader:ef,fragmentShader:OM,defines:h,side:hi,uniforms:tf({tCol:{value:e||d.col||null},tL1:{value:d.l1||null},tL2:{value:d.l2||null},live:{value:t},gain:{value:u},pic:{value:0},blend:{value:0},probe:{value:ui(...f)}})})}var VM=()=>new fs({glslVersion:Gs,vertexShader:ef,fragmentShader:BM,side:hi,uniforms:tf({})}),sc=n=>new fs({glslVersion:Gs,vertexShader:ef,fragmentShader:zM,side:hi,uniforms:tf({side:{value:n}})}),Mn=(n,e={},t={})=>new fs({glslVersion:Gs,vertexShader:ef,fragmentShader:ju+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Qu+n,side:hi,uniforms:tf(e),...t}),Ku={};function ac(n,e){return Yr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new qn(t);return i.flipY=!1,i.colorSpace=Ki,i.anisotropy=4,i.needsUpdate=!0,i})}function k1(n){let e=new Ns(n);return e.colorSpace=Ki,e.anisotropy=8,e.minFilter=Hr,e}function GM(){let e=new Uint8Array(1048576),t=(()=>{let u=7;return()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296})(),i=u=>{let f=Float32Array.from({length:u*u},t);return(h,d,p=u)=>{h*=u,d*=p;let x=Math.floor(h),m=Math.floor(d),g=h-x,S=d-m;g=g*g*(3-2*g),S=S*S*(3-2*S);let C=(R,P)=>f[(R%u+u)%u+(P%p+p)%p*u];return(C(x,m)*(1-g)+C(x+1,m)*g)*(1-S)+(C(x,m+1)*(1-g)+C(x+1,m+1)*g)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let u=0,f=0;u<512;u++)for(let h=0;h<512;h++,f+=4){let d=h/512,p=u/512,x=s(d,p)*.16+a(d,p)*.4+o(d,p)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(x-.5)*1.5+(r(d,p)-.5)*.1));let m=Math.sin(h*Math.PI/2+(u>>1)%2*1.57)*.22+Math.sin(u*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(a(d,p)-.5)*.5+(s(d,p)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(d,p)-.5)*.5+(l(d,p,16)-.5)*.4+(a(d,p)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(d,p,8)-.5)*.9+(o(d,p,13)-.5)*.5))}let c=new No(e,512,512,Ni);return c.wrapS=c.wrapT=Ro,c.minFilter=Hr,c.magFilter=Wn,c.generateMipmaps=!0,c.needsUpdate=!0,c}var j={},gs={};function Yn(n,e,t,i,r){let s=new Ji;return s.setAttribute("position",new cn(n,3)),s.setAttribute("normal",e instanceof Int8Array?new cn(e,4,!0):new cn(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new cn(t,2,!0):new cn(t,2)),i&&s.setAttribute("prop",new cn(i,4,!0)),s.setIndex(new cn(r,1)),s}var O1=n=>n[0]===31&&n[1]===139?Ju(n):n;function B1(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let f=0;f<a.nv;f++)for(let h=0;h<3;h++)l[f*3+h]=a.min[h]+o[f*4+h]/65535*a.ext[h];let c=Yn(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),u=new Ue(c,e(a));u.name=a.name,u.position.set(...a.pivot),u.matrixAutoUpdate=!0,$e.add(u),j[a.name]=u}return r}async function z1(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([Yr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>ac(n+r,e))]);return Ku.D={col:i[0],l1:i[1],l2:i[2]},Ku.Q={col:i[3]},B1(O1(new Uint8Array(t)),r=>dn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var F1={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function V1(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";ve.tDet.value=GM();let s=Yr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),O1(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,u])=>{let f=await ac(r+u,i);(Ku[l]||={})[c]=f}));let o=B1(await s,l=>l.name in F1?Mn(`void main(){o=vec4(grade(${F1[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Mn("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):VM():dn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)gs[l]=o.pics[l]}function Nt(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let u=0,f=0;u<=i;u++)for(let h=0;h<=t;h++,f++)s.set([(h/t-.5)*n,(.5-u/i)*e,0],f*3),a.set([0,0,1],f*3),o.set([h/t,1-u/i],f*2),u<i&&h<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return Yn(s,a,o,l,new Uint16Array(c))}function G1(n,e){let t=e.rot,i=new Ft().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var gt={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Ho(){let n=innerWidth,e=innerHeight;Xn.setPixelRatio(gt.scale),Xn.setSize(n,e,!1),ae.aspect=n/e,ae.userData.wide=n>e,ve.res.value.set(Xn.domElement.width,Xn.domElement.height,1),ae.updateProjectionMatrix()}function H1(n){if(n>.2||gt.lock)return;gt.ms+=(n*1e3-gt.ms)*.06,gt.fps=1e3/gt.ms;let e=gt.half?36:21.5,t=Math.abs(gt.ms-33.3)<1.6;if(gt.ms>e){if(gt.good=0,++gt.bad<46)return;if(gt.bad=0,t&&gt.step?.at30){gt.scale=gt.step.scale,gt.half=!0,gt.step=null,Ho();return}gt.scale>.95?(gt.step={scale:gt.scale,at30:t},gt.scale=Math.max(.9,gt.scale*.84),Ho()):gt.half||(gt.half=!0,gt.ms=33)}else gt.bad=0,!gt.half&&gt.ms<17.4&&gt.scale<gt.max&&++gt.good>600&&(gt.good=0,gt.scale=Math.min(gt.max,gt.scale*1.1),Ho())}function W1(){Object.assign(gt,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Zr,cos:aC,PI:_r,abs:Yp,min:q1,max:oc,exp:vs,hypot:Zp,atan2:X1,asin:Y1,sqrt:oC}=Math,St=(n,e=0,t=1)=>oc(e,q1(t,n)),dt=n=>(n=St(n),n*n*(3-2*n)),ji=(n,e,t)=>n+(e-n)*t,_t={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.4,1.1,1.98],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},Jp=n=>X1(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),$p=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Y1(e[1]/Zp(...e))},w={at:"cover",p:new V(..._t.cover.p),yaw:Jp(_t.cover),pitch:$p(_t.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},Z1=(n,e)=>{let t=(n-e)%(2*_r);return e+(t>_r?t-2*_r:t<-_r?t+2*_r:t)};function vt(n,e){if(w.at===n&&w.t>=1)return w.ox*=.999,Promise.resolve(!0);w.glance=null;let t=_t[n],i=w.p.clone(),r=new V(...t.p),s=Zp(i.x-r.x,i.z-r.z),a=w.yaw+w.ox,o=Z1(Jp(t),a);if(w.from={a:i,b:r,yaw:a,pitch:w.pitch+w.oy,y1:o,p1:$p(t),mid:null,d:s,fov:w.fov,f1:t.fov||0},t.hut)t.mid&&(w.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)w.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=ji(l.x,.1,oc(i.z,r.z)>1.9?.9:.25),l.y=oc(i.y,r.y,1.5),w.from.mid=l}return w.dur=e||St(.55+s*.62,.6,t.out?3.6:3),w.t=0,w.at=n,w.ox=w.oy=w.vx=w.vy=0,w.stepped=0,w.onArrive?.(!1),new Promise(l=>w.onArrive=l)}function Kp(n,e){let t=1.62/Math.max(480,innerHeight);w.ox+=n*t,w.oy+=e*t*.8,w.vx=St(n*t,-.039,.039),w.glance=null}function Mt(n,e,t,i=1){let[r,s,a]=_t[w.at].look,o=r<5,l=Z1(X1(-(n-w.p.x),-(t-w.p.z)),w.yaw+w.ox)-w.yaw,c=Y1(St((e-w.p.y)/Zp(n-w.p.x,e-w.p.y,t-w.p.z),-1,1))-w.pitch;o&&(l=St(l,-r*.8,r*.8),c=St(c,-a*.8,s*.8)),w.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}var jp=()=>nf()*(ae.aspect>1?.8:1),nf=()=>ae.aspect>1?60:St(66+(.46-ae.aspect)*60,60,74);function Qp(n){let e=_t[w.at];if(w.phase+=n,w.t<1){let C=w.from;w.t=q1(1,w.t+n/w.dur);let R=dt(w.t);if(C.mid){let T=1-R;w.p.set(0,0,0).addScaledVector(C.a,T*T).addScaledVector(C.mid,2*T*R).addScaledVector(C.b,R*R)}else w.p.lerpVectors(C.a,C.b,R);let P=dt(w.t*(C.mid?1.05:1.25));if(w.yaw=ji(C.yaw,C.y1,P),w.pitch=ji(C.pitch,C.p1,dt(w.t*1.1-.1))-(C.d>1?.1*Zr(_r*w.t):0),w.fov=R===1?C.f1:C.fov||C.f1?ji(C.fov||nf(),C.f1||nf(),R):0,C.d>.8){let T=oc(1,Math.round(C.d/.68)),v=w.t*T;w.bob=Zr(_r*(v%1))*.026*Zr(_r*St(w.t*1.15)),Math.floor(v)>w.stepped&&(w.stepped=Math.floor(v),w.onStep?.())}if(w.t===1){let T=w.onArrive;w.onArrive=null,w.bob=0,T?.(!0)}}if(w.glance&&(w.glance.t-=n)<0&&(w.glance=null),w.glance&&!w.grab){let C=w.glance,R=1-vs(-n*2.6*C.k);w.ox+=(C.yaw-w.ox)*R,w.oy+=(C.pitch-w.oy)*R,Yp(C.yaw-w.ox)<.03&&(w.glance=null)}w.grab&&(w.glance=null),w.vx*=vs(-n*12);let[t,i,r]=e.look,s=1-vs(-n*9),a=w.t<1?w.from.p1:w.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&Yp(w.ox)>t&&(w.ox=ji(w.ox,Math.sign(w.ox)*t,s)),w.oy>l&&(w.oy=ji(w.oy,l,s)),w.oy<o&&(w.oy=ji(w.oy,o,s)),t<5){let C=vs(-n*(w.grab?0:.9));w.ox*=C,w.oy*=C}let c=w.at==="upper"?0:w.breath,u=w.phase,f=Zr(u*1.45)*c,h=Zr(u*.61+1)*.6+Zr(u*.37)*.4;w.shake*=vs(-n*4.2),w.jolt*=vs(-n*7),w.roll+=(w.rollTo-w.roll)*(1-vs(-n*3));let d=w.shake,p=w.yaw+w.ox+.0065*h+d*.02*Zr(u*47),x=w.pitch+w.oy+.0042*f+d*.024*Zr(u*53)-w.jolt*.03;ae.position.copy(w.p).add(w.extra),ae.position.y+=.0042*f-w.bob+d*.006*Zr(u*61),ae.position.x+=.004*h+Zr(_r*w.stepped)*w.bob,ae.rotation.set(x,p,w.roll+.004*h-w.vx*.22,"YXZ");let m=(w.fov||nf())*(ae.aspect>1?.8:1),g=w.at==="draw"&&!w.drawn?dt((w.t-.23)/.69):0;w.drawZoom=ji(w.drawZoom||0,g,1-vs(-n*8)),m=ji(m,St(360/_r*Math.atan(innerHeight*335e-6),15,46),w.drawZoom),w.scanZoom=(w.scanZoom||0)+((w.at==="field"||w.at==="choice"?1:0)-(w.scanZoom||0))*(1-vs(-n*5));let S=360/_r*Math.atan(.405/ae.aspect);m+=oc(0,S-m)*w.scanZoom,Yp(ae.fov-m)>.01&&(ae.fov=m,ae.updateProjectionMatrix()),ae.updateMatrixWorld(),ve.eye.value.copy(ae.position)}function hn(n){let e=_t[n];w.at=n,w.t=1,w.p.set(...e.p),w.yaw=Jp(e),w.pitch=$p(e),w.ox=w.oy=w.vx=w.vy=w.bob=0,w.drawn=!1,w.drawZoom=w.scanZoom=0,w.grab=!1,w.fov=e.fov||0,w.roll=w.rollTo=0,w.glance=null,w.onArrive=null,w.extra.set(0,0,0)}var It={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Xt,tips:{},tap:0},Qi,xs,Hs;async function Q1(){let n=new Uint8Array(await(await Yr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Ju(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Hs=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Hs.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Hs.poses.length*i*6/4)*4+i*4,Hs.tri*3),Qi={},xs={},Hs.poses.forEach((l,c)=>{let u=new Int16Array(e,s+c*i*6,i*3),f=new Float32Array(i*3),h=new Float32Array(i*3);for(let d=0;d<i*3;d++)f[d]=u[d]/32767*Hs.scale;for(let d=0;d<r.length;d+=3){let p=r[d]*3,x=r[d+1]*3,m=r[d+2]*3,g=f[x]-f[p],S=f[x+1]-f[p+1],C=f[x+2]-f[p+2],R=f[m]-f[p],P=f[m+1]-f[p+1],T=f[m+2]-f[p+2],v=S*T-C*P,A=C*R-g*T,B=g*P-S*R;for(let D of[p,x,m])h[D]+=v,h[D+1]+=A,h[D+2]+=B}for(let d=0;d<i*3;d+=3){let p=Math.hypot(h[d],h[d+1],h[d+2])||1;h[d]/=p,h[d+1]/=p,h[d+2]/=p}Qi[l]=f,xs[l]=h});let a=new Uint8Array(e,s+Math.ceil(Hs.poses.length*i*6/4)*4,i*4);[a,r]=HM(a,r),i=a.length/4;let o=Yn(Qi.relax.slice(),xs.relax.slice(),new Float32Array(i*2),a,r);It.mesh=new Ue(o,dn({vcol:!0,live:1,probe:[.12,.08,.3]})),It.mesh.frustumCulled=!1,It.mesh.visible=!1,It.tips=Hs.tips,$e.add(It.mesh)}function HM(n,e){let t=n.length/4,i=Qi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let g=0;g<t;g++){let S=[0,1,2].map(C=>Math.round(i[g*3+C]*2e4)).join();r.has(S)||r.set(S,g),s[g]=r.get(S)}for(let g=0;g<e.length;g+=3)for(let S=0;S<3;S++){let C=e[g+S],R=e[g+(S+1)%3],P=s[C]<s[R]?s[C]+"_"+s[R]:s[R]+"_"+s[C];a.has(P)?a.set(P,null):a.set(P,[C,R])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,S])=>i[g*3+2]>c-.065&&i[S*3+2]>c-.065);let u=[...new Set(l.flat())],f=new Map(u.map((g,S)=>[g,S])),h=It.ring=u.length,d=[[.1,1.12],[.62,1.7]],p=t+h*d.length,x=[...e];l.forEach(([g,S])=>{let C=[g,S],R=P=>P;d.forEach((P,T)=>{let v=D=>t+T*h+f.get(D),A=T?t+(T-1)*h+f.get(g):g,B=T?t+(T-1)*h+f.get(S):S;x.push(B,A,v(g),B,v(g),v(S))})});for(let g in Qi){let S=new Float32Array(p*3),C=new Float32Array(p*3),R=[0,0,0];S.set(Qi[g]),C.set(xs[g]);for(let P of u)for(let T=0;T<3;T++)R[T]+=Qi[g][P*3+T]/h;d.forEach(([P,T],v)=>u.forEach((A,B)=>{let D=(t+v*h+B)*3;for(let O=0;O<3;O++)S[D+O]=R[O]+(Qi[g][A*3+O]-R[O])*(O<2?T:0)+(O===2?P:0),C[D+O]=xs[g][A*3+O]})),Qi[g]=S,xs[g]=C}let m=new Uint8Array(p*4);return m.set(n),d.forEach((g,S)=>u.forEach((C,R)=>m.set(n.subarray(C*4,C*4+4),(t+S*h+R)*4))),[m,new Uint16Array(x)]}var J1=new V,lc=new V,Ws=new V,$1=new Ft,Aa=new V,K1=new V,rf=new Xt,j1=new V;function un(n,e,t="i"){It.mesh&&(It.pose!==e&&(WM(),It.pose=e,It.blend=0),It.target=n,It.tip=t,!It.on&&It.k<.02&&(It.k=0,It.fresh=!0),It.on=!0)}It.gripPose=()=>({p:Qi.grip,n:xs.grip});It.poses=()=>({P:Qi,N:xs});var Nn=()=>{It.on=!1},sf,em;function WM(){let n=It.mesh.geometry;sf=n.attributes.position.array.slice(),em=n.attributes.normal.array.slice()}function ev(n){let e=It;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&sf){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=Qi[e.pose],u=xs[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=sf[h]+(c[h]-sf[h])*f,l[h]=em[h]+(u[h]-em[h])*f;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Aa.copy(t.at),j1.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ae.matrixWorld),t.arm?Ws.copy(t.arm):Ws.copy(j1).sub(Aa),Ws.normalize(),lc.copy(t.up||ae.up),lc.addScaledVector(Ws,-lc.dot(Ws)).normalize(),J1.crossVectors(lc,Ws),$1.makeBasis(J1,lc,Ws),rf.setFromRotationMatrix($1);let i=e.tips[e.pose][e.tip];K1.set(i[0],i[1],i[2]).applyQuaternion(rf),Aa.sub(K1);let r=1-e.k;Aa.addScaledVector(Ws,r*.34+e.tap*.035),Aa.y-=r*.16,e.fresh&&(e.pos.copy(Aa),e.q.copy(rf),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Aa,s),e.q.slerp(rf,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var qM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},nv=[],iv=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{nv[e]=await createImageBitmap(await Yr(`assets/${n}.jpg`))})),rv=()=>Promise.all(Object.entries(qM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),tv=11,xt=()=>(tv=Math.imul(tv,1664525)+1013904223>>>0)/4294967296,im="#1b2450",XM="#3a3836",tm="#8c2420";function wr(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=xt()*n,c=xt()*e,u=(.05+xt()*.3)*n,f=s.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,`rgba(${xt()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=f,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${xt()*.22})`,s.beginPath(),s.arc(xt()*n,xt()*e,xt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function ut(n,e,t,i,r,s="lee",a=im,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(xt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+xt()*.18,n.fillText(c,l,(xt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var qs=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function sv(n,e,t,i,r=im,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(xt()+.3)+(a/9%s-s/2)*2);n.stroke()}function Wo(n,e,t,i=1,r=im,s=1,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function av(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let s=1;s<6;s++)n.beginPath(),n.ellipse(0,7,s*6.2,s*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var yi=768,cc=1040,rm=[yi,cc],YM=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],ys=n=>330+n*62;function ov(n,e,t=!0){let[i,r]=wr(yi,cc);if(t)for(let s of[yi*.3,yi*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return ut(r,n,56,122,40,"form","#22262c"),ut(r,e,56,164,25,"form","#3b3f45"),qs(r,50,182,yi-50,182,4),[i,r]}function lv(n=[],e=!1){let[t,i]=ov("ROLL CALL","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return ut(i,"DATE",56,232,24,"form","#3b3f45"),ut(i,e?"31 Aug 96":"30 Aug 96",134,232,36),ut(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||ut(i,"Sun 1 Sep: home!",316,280,32,"lee",XM),ut(i,e?"0600 h":"2230 h",582,232,36),ut(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),ut(i,"PRESENT",596,282,23,"form","#3b3f45"),YM.forEach((r,s)=>{qs(i,50,ys(s)+18,yi-50,ys(s)+18,1.5,"rgba(40,50,60,.35)"),ut(i,s+1+"",66,ys(s),29,"form","#22262c"),ut(i,"REC "+r,126,ys(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,ys(s)-32,40,40)}),qs(i,50,840,yi-50,840,4),ut(i,"TOTAL",56,898,28,"form","#22262c"),ut(i,"PRESENT",300,898,28,"form","#22262c"),ut(i,"ABSENT",540,898,28,"form","#22262c"),ut(i,"8",176,902,50),ut(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),qs(i,250,984,yi-60,984,1.5),ut(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&Wo(i,650,ys(s)-12)),t}function hc(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=ov(n,e);for(let r=0;r<12;r++)qs(i,50,250+r*62,yi-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function cv(){let[n,e]=wr(yi,cc,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(xt()*yi,xt()*cc,1+xt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),ut(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),ut(e,"A COY",160,700,27,"form","#3b3f45"),ut(e,"P. TEKONG",430,700,27,"form","#3b3f45"),ut(e,"From  Jul 96",160,768,40),ut(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",yi/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",yi/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${xt()*.7})`,e.beginPath(),e.ellipse(xt()*yi,xt()*cc*.5,xt()*9,xt()*3,xt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var br=(n,e,t,i,r=1)=>{let[s,a]=wr(n,e,t,r);return i(a,n,e),s},fi={p_orders:n=>br(512,708,"#d2ccb8",(e,t)=>{ut(e,"STANDING ORDERS",60,70,43,"form","#20242a"),ut(e,"BUNK 44",176,112,34,"form","#20242a"),qs(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])ut(e,r,36,i,31,"form","#262a30"),i+=60;qs(e,86,i-46,400,i-46,4,tm)}),p_card:()=>br(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=tm,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",qs(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>ut(n,t,40,250+i*66,42,"form","#22262c")),ut(n,"Tonight: Lee + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:n=>br(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"30",t/2,350),e.font="44px bform",e.fillText("FRIDAY",t/2,430),e.fillStyle=tm,e.font="38px serif",n||e.fillText("\u4E03\u6708\u5341\u4E03",t/2,510),e.textAlign="left"}),p_nameRavi:()=>of("REC RAVI"),p_nameLee:()=>of("REC LEE W M"),p_bunk1:()=>of("LEE"),p_bunk2:()=>of("RAVI"),p_torch:()=>br(384,82,"#b9ae8c",n=>ut(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>br(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>af(44),p_out42:()=>af(42),p_out43:()=>af(43),p_out44:()=>af(44),p_str42:()=>nm(42,"7","1"),p_str43:()=>nm(43,"8","-"),p_str44:()=>nm(44,"8","-"),p_note:()=>br(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>ut(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),ut(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>br(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),ut(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),ut(e,"Amma",128,396,64,"ravi","#5b1f2c"),ut(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?ut(e,"Lee",236,488,46,"lee","#1b2450"):ut(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>br(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},af=n=>br(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),nm=(n,e,t)=>br(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),ut(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&ut(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(xt()*r,100+xt()*340),i.rotate(-.4+xt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),of=n=>br(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function hv(){let[n,e]=wr(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var Ea=n=>(62+n*29.5)*Math.PI/180;function uv(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Ea(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Ea(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Jr=n=>k1(n);function sm(n){let[e,t]=wr(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[s,a]of[[70,380],[520,420]])t.strokeRect(58,s,314,a),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,s+6,302,a-12),t.strokeStyle="rgba(10,14,10,.55)";for(let s=0;s<240;s++)t.fillStyle=xt()<.5?`rgba(12,16,12,${xt()*.35})`:`rgba(170,150,110,${xt()*.22})`,t.fillRect(xt()*430,xt()*1015,1+xt()*3,2+xt()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,u=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[h,d,p]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=d,t.lineWidth=h,t.beginPath(),t.ellipse(c+p,u+p,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let s=t.createLinearGradient(338,0,388,0);s.addColorStop(0,"#5c4d28"),s.addColorStop(.3,"#7a6737"),s.addColorStop(1,"#2f2714"),t.fillStyle=s,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let a=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of a.entries()){for(let[u,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=u,t.lineJoin="bevel",t.beginPath(),c.forEach(([h,d],p)=>t[p?"lineTo":"moveTo"](o+h+(u>5?2:0),610+d+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function am(){let[n,e]=wr(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function fv(){let[n,e]=wr(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),ut(e,"RAVI",26,66,66,"ravi","#15151a"),ut(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(xt()*1024,xt()<.5?xt()*24:336+xt()*24,3+xt()*12,2+xt()*5);return n}function om(n){let[e,t]=wr(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function dv(){let[n,e]=wr(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+xt()*.5})`,e.beginPath(),e.arc(xt()*256,xt()*256,1+xt()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let s=r/40*6.283,a=44+3*Math.sin(s*10);e[r?"lineTo":"moveTo"](t+Math.cos(s)*a,i+Math.sin(s)*a)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function pv(){let[n,e]=wr(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function mv(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function gv(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+xt()*.3})`,e.fillRect(0,t,64,1);return n}function vv(n){let[e,t]=wr(360,522,"#e4dfd0",.4),i=nv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),ut(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var mm={};k0(mm,{V:()=>ne,W:()=>M,across:()=>fm,book:()=>Ye,build:()=>hm,closeBook:()=>KM,dialAt:()=>yc,dialPoint:()=>pm,fig:()=>Fe,flip:()=>Da,hitBox:()=>En,holdPencil:()=>Na,nearest:()=>dm,onPlane:()=>Ua,pagePoint:()=>jr,pages:()=>Yo,pic:()=>yn,rayAt:()=>Fi,screen:()=>Fa,track:()=>Xo,update:()=>um});var{sin:rn,cos:_i,PI:mi,abs:xc,min:Xs,max:Sr,exp:kn,atan2:ZM,hypot:df}=Math,ne=(n,e,t)=>new V(n,e,t),M={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},yn={},fc={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},Ye={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Zn(n,e,t,i=1,r=!1){let s=gs[n],a=new Ue(Nt(s.w,s.h),dn({tex:Jr(e),pic:!0,live:i,probe:t,out:r}));return G1(a,s),n==="p_dial"&&a.translateZ(.0032),$e.add(a),yn[n]=a,a}var pf=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Jr(e),this.mesh=new Ue(Nt(Ye.w*(i?1.04:1),Ye.h*(i?1.03:1),1,r),dn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(Ye.x,Ye.y+.013-t*.0012,Ye.z-Ye.h/2),this.mesh.frustumCulled=!1,$e.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=Ye.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=Ye.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let u=c/s,f=this.stiff?this.f*mi*.985:mi*.985*dt(St(this.f*1.7-.7*(1-u)))+l*u*u*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,_i(f),-rn(f));i+=rn(f)*a,r+=_i(f)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&Ye.top===this.i?1:0;t!==(this.l||0)&&(this.l=xc(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-kn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-kn(-e*30)):xc(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-kn(-e*7.5)),this.bend())}},jr=(n,e,t=.002)=>ne(Ye.x+(n-.5)*Ye.w,Ye.y+.013+t,Ye.z-Ye.h/2+e*Ye.h),vc,bs,bv,wv,Ia,_s,dc,cm,Pa;function JM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Xo(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],u)=>{let f=s===3?.2:.125,h=_i(l),d=rn(l);for(let[p,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=p*f,g=x*c;e.push(a-m*h+g*d,.003+u*2e-5,o+m*d+g*h),t.push(0,1,0),i.push((s+.5+p*.98)/4,.5+x)}r.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)}),Pa.geometry.dispose(),Pa.geometry=Yn(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Pa.visible=n.length>0}function $M(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new Ue(Nt(.78,1.05),new _a({map:new Ns(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-mi/2,i.visible=!1,$e.add(i),i}function hm(){let n=new Ue(Nt(34,14),sc(1));n.position.set(0,3,13),n.rotation.y=mi,$e.add(n);let e=new Ue(Nt(150,40),sc(-1));e.position.set(0,3,-7),$e.add(e),Zn("p_orders",fi.p_orders(),[.35,.08,.4]),Zn("p_card",fi.p_card(),[.25,.05,.4]),Zn("p_calendar",fi.p_calendar(),[.3,.1,.4]),Zn("p_44",fi.p_44(),[.05,.15,.4]),Zn("p_nameRavi",fi.p_nameRavi(),[.12,.2,.4]),Zn("p_nameLee",fi.p_nameLee(),[.12,.2,.4]),Zn("p_bunk1",fi.p_bunk1(),[.05,.25,.4]),Zn("p_bunk2",fi.p_bunk2(),[.05,.25,.4]),Zn("p_torch",fi.p_torch(),[.2,.05,.4]),Zn("p_cig",fi.p_cig(),[.02,.1,.2]),Zn("p_clock",hv(),[.6,.2,.5]),Zn("p_note",fi.p_note(),[.1,.1,.2]),Zn("p_birthday",fi.p_birthday(),[.02,.08,.15]),Zn("p_photo",vv(),[.1,.1,.2]),gs.p_bag&&(Zn("p_bag",fi.p_bag(),[.05,.15,.5]),j.kitbag.attach(yn.p_bag),yn.p_bag.rotateZ(mi),M.bagY=j.kitbag.position.y);let t=(h,d,p)=>{let x=Nt(h,d);x.translate(0,d*.42,0);let m=new Ue(x,Mn("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+p),$e.add(m),m};bv=t(.01,.058,0),wv=t(.007,.086,6e-4);let i=(h,d,p,x)=>{j[d].attach(h),h.position.set(p,x,-.0112),h.rotation.set(0,mi,0)};i(yn.p_note,"lockRavi",-.155,.47),i(yn.p_photo,"lockRavi",-.125,.28),j.lockRavi.attach(yn.p_nameRavi),j.lockLee.attach(yn.p_nameLee),yn.p_nameRavi.position.set(-.138,.63,.0092),yn.p_nameLee.position.set(-.138,.63,.0092),j.door.attach(j.bolt),j.door.attach(j.handle),j.door.attach(yn.p_44),j.torch.attach(yn.p_torch),M.boltX=j.bolt.position.x;let r=Zn("p_dial",pv(),[.2,.04,.4]);vc=new Ue(Nt(.114,.114),dn({tex:Jr(uv()),pic:!0,live:1,probe:[.2,.04,.4]})),vc.position.z=.0022,r.add(vc),dc=new Ue(Nt(.03,.006),dn({tex:Jr(mv()),pic:!0,live:1})),dc.position.set(_i(-.24)*.048,rn(-.24)*.048,.0034),dc.rotation.z=-.24,r.add(dc),vc.visible=dc.visible=!1,bs=new Ue(e3(),Mn("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),bs.frustumCulled=!1,$e.add(bs);let s=new Ue(jM(Ye.w*1.04,.012,Ye.h*1.03),dn({tex:Jr(gv()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(Ye.x,Ye.y+2e-4,Ye.z),$e.add(s),Ye.board=s,Ia=new li;let a=new Ue(QM(),dn({vcol:!0,live:1}));Ia.add(a),Ia.visible=!1,$e.add(Ia);let o=It.mesh.geometry.clone(),l=It.gripPose(),c=o.attributes.position.array,u=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],u[h]=-l.n[h],u[h+1]=l.n[h+1],u[h+2]=l.n[h+2];let f=o.index.array;for(let h=0;h<f.length;h+=3){let d=f[h];f[h]=f[h+1],f[h+1]=d}_s=new Ue(o,dn({vcol:!0,live:1,probe:[.11,.07,.24]})),_s.frustumCulled=!1,_s.visible=!1,$e.add(_s),M.leftHand=_s;for(let h of[42,43,44])for(let d of["p_out","p_str"]){let p=Zn(d+h,fi[d+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);d+h==="p_out44"&&j.door.attach(p)}Pa=new Ue(Nt(.01,.01),new _a({map:new Ns(JM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Pa.frustumCulled=!1,Pa.visible=!1,$e.add(Pa),j.strayboot.visible=!1,M.home={recv:{p:j.receiver.position.clone(),q:j.receiver.quaternion.clone()},torch:{p:j.torch.position.clone(),q:j.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])j[h].visible=!1;yn.p_note.visible=yn.p_birthday.visible=!1,cm=$M()}function Yo(n){for(let e of Ye.sheets)$e.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();Ye.top=0,Ye.sheets=[new pf(cv(),0,!0),...n.map((e,t)=>new pf(e,t+1))],Ye.top=0}function Da(n){let e=Ye,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function KM(){for(let n of Ye.sheets)n.to=0;Ye.top=0}function jM(n,e,t){let i=Nt(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,u,f,h],d)=>{for(let[p,x]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+u[0]*p+f[0]*x,c[1]+u[1]*p+f[1]*x,c[2]+u[2]*p+f[2]*x),s.push(...h),a.push(p+.5,x+.5);o.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)}),Yn(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function QM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let u=0;u<s;u++){let f=u/s*2*mi;if(e.push(a*_i(f),o,a*rn(f)),t.push(_i(f),0,rn(f)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+u,d=(c-1)*s+(u+1)%s;r.push(h,h+s,d,d,h+s,d+s)}}}),Yn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var Ca=300,pi=5;function e3(){let n=[];for(let e=0;e<Ca-1;e++)for(let t=0;t<pi;t++){let i=e*pi+t,r=e*pi+(t+1)%pi;n.push(i,i+pi,r,r,i+pi,r+pi)}return Yn(new Float32Array(Ca*pi*3),new Float32Array(Ca*pi*3),new Float32Array(Ca*pi*2),new Uint8Array(Ca*pi*4),new Uint16Array(n))}var lf=ne(),cf=ne(),pc=ne(),hf=ne(),xv=ne(),mc=ne(),uf=ne(),ff=ne(),lm=ne(),Ra=ne();function t3(){lf.set(1.625+.235*dt(M.recv),.778,.19+.05*M.recv),cf.set(-.098,-.03,0).applyQuaternion(j.receiver.quaternion).add(j.receiver.position);let n=lf.distanceTo(cf);pc.addVectors(lf,cf).multiplyScalar(.5),pc.y-=Sr(.02,.42-n*.5),pc.z-=.02,pc.x-=.16-.26*M.recv;let e=bs.geometry.attributes.position,t=bs.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(lf,(1-a)*(1-a)).addScaledVector(pc,2*a*(1-a)).addScaledVector(cf,a*a),r=.0068,s=40;for(let a=0;a<Ca;a++){let o=a/(Ca-1);i(o,hf),i(Xs(1,o+.01),xv),uf.subVectors(xv,i(Sr(0,o-.01),mc)).normalize(),ff.set(0,0,1).cross(uf).normalize(),lm.crossVectors(uf,ff);let l=o*s*2*mi,c=r*dt(o*14)*dt((1-o)*14);hf.y=Sr(hf.y,.7725),mc.copy(hf).addScaledVector(ff,_i(l)*c).addScaledVector(lm,rn(l)*c);for(let u=0;u<pi;u++){let f=u/pi*2*mi;Ra.set(0,0,0).addScaledVector(ff,_i(l)*_i(f)).addScaledVector(lm,rn(l)*_i(f)).addScaledVector(uf,rn(f)),e.setXYZ(a*pi+u,mc.x+Ra.x*.0021,mc.y+Ra.y*.0021,mc.z+Ra.z*.0021),t.setXYZ(a*pi+u,Ra.x,Ra.y,Ra.z)}}e.needsUpdate=t.needsUpdate=!0}var gc=new Xt,$r=ne(),Sv=new Ft,Kr=ne(),La=ne(),qo=ne(),n3=(n,e,t,i)=>(Kr.copy(e).normalize(),La.copy(t).addScaledVector(Kr,-t.dot(Kr)).normalize(),qo.crossVectors(Kr,La),n.setFromRotationMatrix(Sv.makeBasis(Kr,La,qo))),Fe={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},di=0;function um(n,e){di+=n,ve.time.value=di;for(let v in M.L)M.L[v]+=(M.T[v]-M.L[v])*(1-kn(-n*(v==="spill"?9:5)));let t=M.L,i=1-.05*(rn(di*31)>.93?1:0)-.02*rn(di*7.3),r=M.flicker>0?rn(di*43)+rn(di*71)>.1?1:.12:1;M.flicker=Sr(0,M.flicker-n),ve.lamp.value.set(...fc.lamp).multiplyScalar(t.lamp*(1+.012*rn(di*13))*r),ve.corr.value.set(...fc.corr).lerp($r.set(1,.8,.58),M.dawn).multiplyScalar(t.corr*i*(M.corrF??1)*(M.dip>0?.03:1)),M.dip=Sr(0,(M.dip||0)-n);let s=ve.flash.value;ve.moon.value.set(...fc.moon).lerp($r.set(1,.93,.82),M.dawn).multiplyScalar(t.moon+s*(M.hut?.25:5)),ve.tube.value.set(...fc.tube).multiplyScalar(t.tube*(M.tubeF??1)),ve.spill.value.set(...fc.spill).multiplyScalar(t.spill*i),ve.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(ve.moon.value,.012),ve.dawn.value=M.dawn,ve.away.value.set(Sr(0,t.corr)*i*(M.midF??1)*(M.dip>0?.03:1),Sr(0,t.corr)*i*(M.farF??1)*(M.dip>0?.03:1),dt(xc(M.door)/1.2)),ve.gap.value=t.corr*.95*i*(1-dt(M.door*3)),ve.flash.value*=kn(-n*7);let a=-rn(ae.rotation.y)*_i(ae.rotation.x),o=-_i(ae.rotation.y)*_i(ae.rotation.x),l=1.35-ae.position.x,c=.25-ae.position.z,u=df(l,c),f=dt(((a*l+o*c)/u-.35)/.5)*dt((3.2-u)/2)*Xs(1,t.lamp);f=Sr(f,dt(-ae.rotation.x*1.4-.5)*(u<1?1:0),Xs(1,t.tube),Xs(1,t.spill*1.4)*(w.at==="open"?.85:.7),M.torch&&M.torchOn?.55:0),ae.position.z<-.1&&(f=.3+.55*Xs(1,ae.position.x>-3.6?M.corrF??1:ae.position.x>-9?M.midF??1:M.farF??1));let h=M.hut?M.hut*M.expo:M.expo*ji(4.1,1,f)*(!M.torch&&["lockRavi","lockLee","low"].includes(w.at)?1.7:1);ve.expo.value+=(h-ve.expo.value)*(1-kn(-n*(h<ve.expo.value?4:1.3))),M.door+=(M.doorTo-M.door)*(1-kn(-n*3.4)),M.rattle*=kn(-n*7),j.door.material?.uniforms&&(j.door.material.uniforms.gain.value=ji(1,.26,dt(xc(M.door)/1.2))),j.door.rotation.y=M.door+M.rattle*.012*rn(di*58),j.bolt.position.x=M.boltX+M.bolt*.083+M.rattle*.002*rn(di*77),j.bolt.rotation.x=-M.boltTurn||0,j.handle.rotation.z=-M.handle*.62-M.rattle*.03*rn(di*49);for(let v of["lockRavi","lockLee"])M[v]+=(M[v+"To"]-M[v])*(1-kn(-n*5)),j[v].rotation.y=M[v];M.fanV+=(M.fan-M.fanV)*(1-kn(-n*.7)),M.fanA=(M.fanA||0)+n*4.4*M.fanV,j.fan0.rotation.y=M.fanA,j.fan1.rotation.y=-M.fanA*.93+1;let d=M.home.recv,p=j.receiver;M.recv+=((M.held?1:0)-M.recv)*(1-kn(-n*7));let x=dt(M.recv),m=ae.aspect>1,g=w.at==="dial"?.022:0;if($r.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(ae.matrixWorld),n3(gc,Kr.set(-.2,-.62,-.74).transformDirection(ae.matrixWorld).clone(),La.set(.85,-.42,.1).transformDirection(ae.matrixWorld).clone()),p.position.lerpVectors(d.p,$r,x),p.position.y+=rn(x*mi)*.05,p.quaternion.slerpQuaternions(d.q,gc,x),M.ring&&!M.held&&(p.position.y+=xc(rn(di*95))*.0016*M.ring,p.rotation.z+=rn(di*88)*.006*M.ring),p.material.uniforms.live.value=x,p.material.uniforms.probe.value.set(.15,.08,.3),M.held){let v=$r.set(0,0,-1).transformDirection(ae.matrixWorld);bs.visible=(1.72-ae.position.x)*v.x+(.87-ae.position.y)*v.y+(.26-ae.position.z)*v.z>.62*df(1.72-ae.position.x,.87-ae.position.y,.26-ae.position.z)}else bs.visible=!0;(x>.002||M.ring||!bs.done)&&(t3(),bs.done=x<=.002&&!M.ring),yn.p_dial.material.uniforms.live.value=1,vc.rotation.z=-M.dial;for(let v of Ye.sheets)v.step(n);wv.rotation.z=-M.minutes/60*2*mi,bv.rotation.z=-M.minutes/720*2*mi;let S=j.torch,C=M.home.torch;M.torchK=(M.torchK||0)+((M.torch?1:0)-(M.torchK||0))*(1-kn(-n*6));let R=dt(M.torchK);M.low=(M.low||0)+((["desk","book","dial","gap"].includes(w.at)||M.stow?1:0)-(M.low||0))*(1-kn(-n*5)),$r.set((m?-.21:-.098)-.06*M.low,-.158-.17*M.low+.01*rn(di*1.4),-.335).applyMatrix4(ae.matrixWorld);let P=La.set(.02,.1,-1).transformDirection(ae.matrixWorld).clone();if(M.aim||=P.clone(),M.aim.lerp(P,1-kn(-n*9)).normalize(),qo.copy(M.aim),Kr.set(0,1,0).cross(qo).normalize(),La.crossVectors(qo,Kr),gc.setFromRotationMatrix(Sv.makeBasis(Kr,La,qo)),R>.001){let v=M.torchFix||=r3();gc.multiply(v),S.position.lerpVectors(C.p,$r,R),S.quaternion.slerpQuaternions(C.q,gc,R)}if(S.material.uniforms.live.value=R,S.material.uniforms.probe.value.set(.04,.03,.12),ve.torch.value+=((M.torch&&M.torchOn?1.25*(1-.75*M.low):0)*(M.torchF??1)-ve.torch.value)*(1-kn(-n*22)),M.torchSelf&&!M.torch)ve.torch.value+=(.9*(M.torchF??1)-ve.torch.value)*(1-kn(-n*30)),ve.torchAt.value.set(1.93,.83,.6),ve.torchTo.value.set(-.02,-.015,1).normalize();else if(M.beam){let v=M.beam;v.now=(v.now||0)+(v.k-(v.now||0))*(1-kn(-n*16)),ve.torch.value=v.now*(.95+.05*rn(di*23)),(v.cur||=v.to.clone()).lerp(v.to,1-kn(-n*(v.speed||5))),ve.torchAt.value.copy(v.at),ve.torchTo.value.copy(v.cur).sub(v.at).normalize()}else ve.torchTo.value.copy(M.aim),ve.torchAt.value.copy($r.set(-.1,-.09,-.34).applyMatrix4(ae.matrixWorld));_s.visible=R>.5,_s.visible&&(_s.position.set((m?-.245:-.128)-.06*M.low,-.222-.17*M.low+.01*rn(di*1.4),-.215).applyMatrix4(ae.matrixWorld),_s.quaternion.copy(ae.quaternion).multiply(i3));let T=Fe.it.on?Fe.it:Fe.ravi.on?Fe.ravi:null;cm.visible=!!T&&T.z>-2,T&&cm.position.set(T.x,.006,T.z+.27);for(let v in Fe){let A=Fe[v],B=j["fig_"+v];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=A.gain??(v==="it"?.07:.5))}}var i3=new Xt().setFromAxisAngle(ne(1,0,0),.38).multiply(new Xt().setFromAxisAngle(ne(0,0,1),.95)).multiply(new Xt().setFromAxisAngle(ne(0,1,0),-.22));function r3(){return new Xt().setFromAxisAngle(ne(0,1,0),34*mi/180).multiply(new Xt().setFromAxisAngle(ne(1,0,0),mi/2)).invert()}function Na(n,e,t=!0){Ia.visible=t,n&&(Ia.position.copy(n),Ia.quaternion.setFromUnitVectors($r.set(0,1,0),Kr.copy(e).normalize()))}var yv=new Hl,_v=new Ct,MC=ne();function Fi(n,e){return _v.set(n/innerWidth*2-1,1-e/innerHeight*2),yv.setFromCamera(_v,ae),yv.ray}function Ua(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ne()):null}function En(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,u,f,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let d=1/(u||1e-9),p=(f-h/2-c)*d,x=(f+h/2-c)*d;if(p>x&&([p,x]=[x,p]),o=Sr(o,p),l=Xs(l,x),o>l)return null}return o}function Fa(n){let e=n.clone().project(ae);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var fm=(n,e)=>e*innerHeight/(2*Math.tan(ae.fov*mi/360)*Sr(.05,n.distanceTo(ae.position)));function dm(n,e,t){let i=t.map(Fa),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],o=i[s+1]||a,l=o.x-a.x,c=o.y-a.y,u=l*l+c*c,f=u?Sr(0,Xs(1,((n-a.x)*l+(e-a.y)*c)/u)):0;a.front&&o.front&&(r=Xs(r,df(n-a.x-l*f,e-a.y-c*f)))}return r}function yc(n,e,t=Fi(n,e)){let i=yn.p_dial,r=ne(0,0,1).applyQuaternion(i.quaternion),s=$r.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ne()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:ZM(o.y,o.x),r:df(o.x,o.y),p:a}}var pm=(n,e)=>{let t=Ea(n)-e;return ne(_i(t)*.0383,rn(t)*.0383,.004).applyQuaternion(yn.p_dial.quaternion).add(yn.p_dial.position)};var Zo=[],pe={now:0},N=n=>new Promise(e=>Zo.push({at:pe.now+n,ok:e})),et=(n,e=1/0)=>new Promise(t=>Zo.push({test:n,at:pe.now+e,ok:t}));function Mv(n){pe.now+=n;let e=Zo;Zo=[];for(let t of e)t.test?.()?t.ok(!0):pe.now>=t.at?t.ok(!1):Zo.push(t)}var Tv=()=>{Zo=[]};var Jo=["present","wrong","nobody","both","seven"],Ev=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",gm=3,Rv=()=>{try{return JSON.parse(localStorage.getItem(Ev))||{}}catch{return{}}},mf=()=>({nights:0,found:[],resume:null,met:!1}),_c=new URLSearchParams(location.search),vm=_c.has("range")||_c.has("bunk")||_c.has("roll"),ka=vm,xm=Rv();ka&&Object.assign(xm,mf(),{rhythm:null});var He=Object.assign({captions:2,bright:1,sound:1,sway:1,assist:0},mf(),xm,xm.edition===gm?null:mf(),{edition:gm});_c.has("bunk")?He.resume={at:"phone",tin:!0}:_c.has("roll")&&(He.atRoll=!0);var Av=JSON.stringify(He);function Cv(n){if(n)ka=!0,Object.assign(He,mf(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:null});else{ka=vm;let e=vm?JSON.parse(Av):Rv();for(let t of Object.keys(He))delete He[t];Object.assign(He,JSON.parse(Av),e.edition===gm?e:{})}}var bi=()=>{try{ka||localStorage.setItem(Ev,JSON.stringify(He))}catch{}};var _={};function gf(){for(let n in _)delete _[n];Object.assign(_,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,breaths:[],rub:0})}gf();var Iv={h_light:[0,.1,1.093],y_phone:[0,1.353,1.597],h_phone:[0,3.11,5.518],y_gun:[0,8.788,1.888],h_stupid:[0,10.836,1.994],h_thanks:[0,12.989,.997],h_sunday:[0,14.146,3.808],h_door:[0,18.114,2.733],y_dont:[0,21.007,.999],h_last:[0,22.167,2.31],y_then:[0,24.636,.674],h_found:[0,25.471,5.31],y_look:[0,30.941,2.3],h_look:[0,33.401,5.091],h_face:[0,38.652,4.278],y_who:[0,43.09,1.783],h_batch:[0,45.033,1.043],y_third:[0,46.235,1.507],h_third:[0,47.902,2.926],y_shut:[0,50.988,1.547],y_people:[0,52.694,1.695],h_where:[0,54.549,1.944],y_plank:[0,56.653,4.064],h_twenty:[0,60.877,4.612],y_first:[0,65.649,2.625],h_first:[0,68.434,.977],y_you:[0,69.571,.7],h_draw:[0,70.432,3.832],h_lucky:[0,74.423,.876],s_run:[0,75.459,2.742],h_lee1:[0,78.361,.554],h_lee2:[0,79.075,.706],s_count:[0,79.941,1.434],s_here:[0,81.535,2.113],y_here:[0,83.807,1.413],s_eight:[0,85.38,1.673],s_tan:[0,87.213,.558],s_lim:[0,87.932,.624],s_wee:[0,88.716,.503],s_hafiz:[0,89.379,.735],s_kumar:[0,90.274,.752],s_goh:[0,91.186,.622],s_lee:[0,91.968,.527],s_ravi:[0,92.655,.641],s_ravi2:[0,93.456,.733],r_tan:[0,94.349,.869],r_lim:[0,95.378,.96],r_wee:[0,96.498,.777],r_hafiz:[0,97.435,.755],r_kumar:[0,98.35,1.077],r_goh:[0,99.587,1.403],present:[0,101.15,1.291],r_ravi:[0,102.601,1.048],s_correct:[0,103.81,.95],s_watch:[0,104.919,2.69],y_heard:[0,107.769,3.192],i_relax:[0,111.121,1.324],y_scold:[0,112.605,1.618],i_thanks:[0,114.383,1.118],i_looking:[0,115.661,1.154],i_keep:[0,116.975,1.749],y_tart:[0,118.884,1.513],i_tart:[0,120.557,2.439],y_shoulder:[0,123.155,1.587],i_pain:[0,124.902,.638],i_eyes:[0,125.7,.966],i_fell:[0,126.826,1.312],i_touch:[0,128.298,1.155],i_take:[0,129.613,1.604],i_every:[0,131.377,2.53],y_whowas:[0,134.067,.957],i_wrong:[0,135.184,.902],i_wrong2:[0,136.246,2.279],y_bunk:[0,138.685,1.353],p_lee:[0,140.198,1.809],p_leg:[0,142.167,4.39],i_who:[0,146.717,.878],y_hes:[0,147.756,1.445],i_dont:[0,149.36,1.305],y_why:[0,150.826,.668],i_forgot:[0,151.654,7.5],p_who:[0,159.314,2.538],p_voice:[0,162.012,1.847],p_notme:[0,164.019,3.403],i_good:[0,167.582,1.827],q_sun:[0,169.569,1.723],p_sun:[0,171.452,2.084],i_sun:[0,173.696,2.71],q_gun:[0,176.565,1.676],p_gun:[0,178.401,.529],i_gun:[0,179.09,2.322],q_plank:[0,181.572,1.591],p_plank:[0,183.323,2.084],i_plank:[0,185.567,4.026],q_sho:[0,189.753,1.078],p_sho:[0,190.991,.783],i_sho:[0,191.934,.697],y_sho:[0,192.791,1.282],i_sho2:[0,194.233,2.897],q_tart:[0,197.29,1.614],p_tart:[0,199.064,2.386],i_tart2:[0,201.61,1.027],y_tart2:[0,202.796,1.594],i_tart3:[0,204.55,2.795],q_match:[0,207.505,1.257],i_match:[0,208.922,2.757],p_match:[0,211.839,1.113],p_long:[0,213.112,.926],y_cannot:[0,214.198,2.58],p_both:[0,216.938,7.22],y_both:[0,224.318,2.076],i_how:[0,226.555,1.328],y_how:[0,228.042,1.504],i_please:[0,229.706,2.028],p_nomore:[0,231.894,2.715],p_listen:[0,234.77,1.729],i_listen:[0,236.658,1.822],p_down:[0,238.64,1.118],i_down:[0,239.918,1.176],p_still:[0,241.254,1.718],i_sleep:[0,243.133,1.052],p_weak:[0,244.345,2.024],p_weak2:[0,246.529,3.972],y_wake:[0,250.661,6.114],t_who:[0,256.936,1.704],p_tell:[0,258.8,3.194],y_said:[0,262.154,4.403],p_lee3:[0,266.717,.672],y_what:[0,267.548,1.081],p_story:[0,268.789,2.082],p_rahim:[0,271.03,1.722],y_ravi:[0,272.912,.724],s_medic:[0,273.797,3.391],s_who:[0,277.348,1.524],i_nobody:[0,279.031,2.922],s_first:[0,282.113,3.71],y_said2:[0,285.983,2.938],y_nothere:[0,289.081,2.223],a_out:[0,291.464,3.011],a_nobody:[0,294.635,1.725],s_rahim:[0,296.52,.843],s_know:[0,297.523,2.245],s_wait:[0,299.929,1.776],s_stay:[0,301.864,3.729],m_eat:[0,305.753,2.248],y_wash:[0,308.161,1.518],m_wah:[0,309.839,2.371],y_promise:[0,312.37,1.554],m_quiet:[0,314.084,3.467],m_nice:[0,317.711,2.084],i_cooking:[0,319.955,2.623],s_opened:[0,322.738,5.717],s_died:[0,328.615,2.783],s_counted:[0,331.558,2.884],s_call:[0,334.602,1.891],s_go:[0,336.653,3.048],z_talk:[0,339.862,1.729],z_stay:[0,341.751,2.264],z_late:[0,344.175,1.672],s_back:[0,346.008,.961],s_where:[0,347.129,1.19],y_call:[0,348.479,.714],r_slow:[0,349.354,1.453],y_sorry:[0,350.967,4.239],r_later:[0,355.366,1.859],s_there:[0,357.385,1.733],y_sure:[0,359.277,1.503],y_broke:[0,360.941,1.387],r_carry:[0,362.488,5.018],d_hold:[0,367.666,1.972],d_lift:[0,369.799,2.361],r_plates:[0,372.32,2.837],s_eh:[0,375.317,.583],s_together:[0,376.06,1.876],y_hosp:[0,378.097,1.707],s_seven:[0,379.963,.628],s_rec:[0,380.751,1.267],s_rec2:[0,382.179,1.491],a_here:[0,383.829,1.681],s_nine:[0,385.671,5.846],s_bed:[0,391.676,5.866],s_batch:[0,397.702,3.938],s_sorry:[0,401.8,1.218],a_home:[0,403.178,1.783],s_can:[0,405.121,.634],s_shout:[0,405.915,5.993],y_sorry2:[0,412.068,1.361],r_stupid:[0,413.589,1.075],jeep:[0,414.824,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Oe,ws,Sc,wc,wm,Ys,Va,$o,ym,Ga={},xf={},vf=new Set,On={ready:!1,vol:1,muffle:0,inside:0},_m={},Pv=["voice","fx","rain","air","night","fan","dread","zinc"],s3={rain(){Oa("rain",.19,{at:[0,2,9]}),Oa("rain",.11,{via:wm,at:[0,1.5,-2.4],rate:.93})},night(){Oa("night",.1,{at:[0,1.5,10]})},zinc(){Oa("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Oa("air",.1,{})},fan(){Oa("fan",.07,{at:[0,2.7,2.6]})},dread(){Oa("dread",0,{},"dread")}},Lv=n=>Promise.all(Pv.map(e=>Yr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{_m[e]=t,n?.(),Dv(e)}).catch(()=>{On.missing=!0})));async function Dv(n){let e=_m[n];!Oe||!e||(_m[n]=null,await new Promise(t=>{Oe.decodeAudioData(e,r=>{Ga[n]=r,t()},t)?.catch?.(t)}),Ga[n]&&s3[n]?.())}async function yf(){if(Oe){Oe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Oe=new(window.AudioContext||window.webkitAudioContext),On.ctx=Oe,Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,ws=Oe.createGain(),ws.gain.value=0,ws.gain.linearRampToValueAtTime(1,Oe.currentTime+1.2),ws.connect(n);let e=Oe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Oe.destination),On.out=n,Sc=Oe.createGain(),Sc.connect(ws),wc=Oe.createConvolver(),wc.buffer=a3(1.25,3.1,3600);let t=Oe.createGain();t.gain.value=.55,wc.connect(t),t.connect(ws),Ys=Oe.createBiquadFilter(),Ys.type="lowpass",Ys.frequency.value=900,Ys.Q.value=.3,Va=Oe.createGain(),Va.gain.value=.8,wm=Ys,Ys.connect(Va),Va.connect(Sc);let i=Oe.createGain();i.gain.value=.5,Va.connect(i),i.connect(wc),$o=Oe.createBiquadFilter(),$o.type="highpass",$o.frequency.value=420;let r=Oe.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Oe.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Oe.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),ym=Oe.createGain();let o=Oe.createStereoPanner?Oe.createStereoPanner():Oe.createGain();o.pan&&(o.pan.value=.72),$o.connect(r),r.connect(s),s.connect(a),a.connect(ym),ym.connect(o),o.connect(ws),Pv.forEach(Dv),On.ready=!0}function a3(n,e,t){let i=Oe.sampleRate*n|0,r=Oe.createBuffer(2,i,Oe.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,u=Math.exp(-2*Math.PI*(t*(1-.75*c))/Oe.sampleRate);o=o*u+(Math.random()*2-1)*(1-u),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Oe.sampleRate|0]+=.22}return r}function Nv(n,e=1.1,t=1.15){let i=Oe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Uv(i,n),i}var Uv=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function G(n,e={}){let t=Iv[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Oe||!t||!Ga[t[0]?"fx":"voice"])return r;let s=Oe.createBufferSource(),a=Oe.createGain(),o=a,l,c=Oe.currentTime+(e.delay||0)+.003;if(s.buffer=Ga[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let f=Oe.createBiquadFilter();f.type="lowpass",f.frequency.value=e.lp,a.connect(f),o=f}if(e.at&&(l=Nv(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect($o);else if(e.via==="out")o.connect(wm);else{o.connect(Sc);let f=e.wet??(e.via==="head"?0:.5);if(f){let h=Oe.createGain();h.gain.value=f,(e.at?l:o).connect(h),h.connect(wc)}}s.start(c,t[1],t[2]+.03);let u={len:i,stop(f=.08){try{a.gain.setTargetAtTime(0,Oe.currentTime,f/3),s.stop(Oe.currentTime+f)}catch{}},move(f){l&&Uv(l,f)},gain(f,h=.1){a.gain.setTargetAtTime(f,Oe.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let f=new Float32Array(960),h=s.buffer;u.energy=()=>{let d=Oe.currentTime-c;if(d<0||d>=i||!vf.has(u))return 0;let p=Math.floor((t[1]+d)*h.sampleRate);if(p+f.length>h.length)return 0;h.copyFromChannel(f,0,p);let x=0;for(let m=0;m<f.length;m+=4)x+=f[m]**2;return Math.min(1,Math.sqrt(x/(f.length/4))*7)}}return vf.add(u),s.onended=()=>{vf.delete(u),s.disconnect(),a.disconnect(),l?.disconnect()},u}function Oa(n,e,t,i){if(!Ga[n])return;let r=Oe.createBufferSource(),s=Oe.createGain(),a=s;if(r.buffer=Ga[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=Nv(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||Sc),r.start(0,Math.random()*Ga[n].duration);let o=i||n+(t.via?"Out":"");bm[o]!=null&&(s.gain.value=e*bm[o]),xf[o]={v:s,g:e,s:r}}var bm={zinc:0},Qe=(n,e,t=.8)=>{bm[n]=e;let i=xf[n];i&&i.v.gain.setTargetAtTime(e*i.g,Oe.currentTime,t)},ki=(n,e=1.6)=>{let t=xf.dread;t&&t.v.gain.setTargetAtTime(n,Oe.currentTime,e)};function Rt(n=0,e=.25,t=0){if(!Oe)return;let i=Oe.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=xf[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var bc;function er(n){if(!Oe)return;if(bc){let c=bc;bc=null,c.g.gain.setTargetAtTime(0,Oe.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Oe.createGain(),t=Oe.createOscillator();t.frequency.value=425;let i=Oe.currentTime,r=Oe.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect($o),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[u,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+u),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),bc={g:e,o:t};let s=Oe.createBufferSource(),a=Oe.sampleRate*2,o=Oe.createBuffer(1,a,Oe.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),bc.n=s}var Ba=new V,za=new V;function Fv(n){if(!Oe)return;let e=Oe.listener,t=ae.position;Ba.set(0,0,-1).applyQuaternion(ae.quaternion),za.set(0,1,0).applyQuaternion(ae.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Ba.x,e.forwardY.value=Ba.y,e.forwardZ.value=Ba.z,e.upX.value=za.x,e.upY.value=za.y,e.upZ.value=za.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Ba.x,Ba.y,Ba.z,za.x,za.y,za.z));let i=850+1700*On.muffle+9e3*On.inside,r=1-Math.exp(-n*8);Ys.frequency.value+=(i-Ys.frequency.value)*r,Va.gain.value+=(.8+.55*On.muffle+.3*On.inside-Va.gain.value)*r}var _f=n=>{Oe&&(n?Oe.suspend():Oe.resume())},kv=()=>{for(let n of vf)n.stop(.05);er(null)},bf=n=>{On.vol=n,ws&&ws.gain.setTargetAtTime(n,Oe.currentTime,.1)};var Jn=n=>document.querySelector(n),Tr=Jn("#cap"),Ha=Jn("#hint"),Mc=Jn("#card"),Wa=Jn("#mark"),jo=Jn("#form"),Bv=0,Tm=0;function Yt(n,e="",t=2.6,i=1){if(He.captions<i)return;if(Tr.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Tr.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Tr.append(r),Tr.className="on",Bv=pe.now+t}async function Te(n,e=4){Yt(n,"",e-.25,0),await N(e)}function zt(n,e=6){Ha.textContent=n,Ha.className="on",Tm=pe.now+e}var Ht=()=>{Tm=0,Ha.className=""};async function gi(n,e,t=4.2){Mc.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Mc.append(s)}Mc.className="on",await N(t),Mc.className="",await N(1.1)}var wi=null;function Ut(n,e=1.2){return wi={a:ve.shut.value,b:n,t:0,d:e},N(e)}function Ko(n){let e=innerWidth>innerHeight,t=w.at==="cradle"||w.at==="dial"?"phone":w.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(w.at)||["edge","bedside"].includes(w.at)&&e?"top":"";t!==Ko.place&&(Ko.place=t,Ha.toggleAttribute("data-phone",t==="phone"),Ha.dataset.place=Tr.dataset.place=t);let i=innerHeight<510&&e&&(w.at==="book"||w.at==="orders");if(i!==Ko.reading&&(Ko.reading=i,Tr.style.top=i?"env(safe-area-inset-top, 0px)":"",Tr.style.bottom=i?"auto":"",Tr.style.left=Tr.style.right=i?"max(58px, env(safe-area-inset-right))":""),pe.now>Bv&&(Tr.className=""),pe.now>Tm&&(Ha.className=""),wi){wi.t=Math.min(1,wi.t+n/wi.d);let r=wi.t*wi.t*(3-2*wi.t);ve.shut.value=wi.a+(wi.b-wi.a)*r,wi.t===1&&(wi=null)}}var zv=()=>{Tc=null,Jn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),Jn("#glint").hidden=!0,Tr.className=Ha.className=Mc.className="",wi=null},Mr=Jn("#say"),Tc=null;function Bn(n){Zs(null),Mr.innerHTML="",Mr.classList.toggle("long",n.length>4);for(let t of n){let i=document.createElement("button");i.type="button",i.textContent=t.t,i.className=t.act?"act":"",i.dataset.id=t.id,i.onclick=()=>{Mr.dataset.live&&(Vv?.(10),Zs(t.id))},Mr.append(i)}Mr.hidden=!1,delete Mr.dataset.live,Am();let e=pe.now;return et(()=>pe.now-e>.35).then(()=>{Mr.dataset.live=1}),new Promise(t=>{Tc=t})}function Zs(n){let e=Tc;Tc=null,Mr.hidden=!0,Am(),e?.(n)}var Am=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!Mr.hidden&&n),e.style.setProperty("--say",Mr.hidden||n?"0px":Mr.offsetHeight+"px")};addEventListener("resize",()=>Am());var wf=()=>!!Tc,Vv=null,Gv=n=>{Vv=n},Ov=0,Hv=n=>{clearTimeout(Ov),Wa.classList.remove("rest"),Ov=setTimeout(()=>Wa.classList.add("rest"),n)},Ya=n=>{Wa.hidden=!n,n&&(Jn("#chapters").hidden=!0,Hv(9e3))};addEventListener("pointerdown",n=>{!Wa.hidden&&n.clientY<innerHeight*.16&&Hv(4e3)},!0);var qa={on:!1},Si={again(){},release(){}},o3=[["Captions",()=>["off","voices","voices and sounds"][He.captions],()=>{He.captions=(He.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((He.bright-.75)/.25)]||"normal",()=>{He.bright=He.bright>=1.5?.75:He.bright+.25}],["Sound",()=>["off","half","full"][Math.round(He.sound*2)],()=>{He.sound=He.sound>=1?0:He.sound+.5,bf(He.sound)}],["Head movement",()=>He.sway?"natural":"steady",()=>{He.sway=He.sway?0:1}]];function Wv(){Jn("#task").textContent=Si.task?.()||"Listen to Ravi.";let n=jo.querySelector("ul");n.innerHTML="";for(let[e,t,i]of o3){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),bi(),Wv()},r.append(s),n.append(r)}Jn("#leaveChapter").hidden=!ka,Jn("#found").textContent=(ka?"Chapter replay \xB7 ":"Endings found \xB7 ")+He.found.length+" of "+Jo.length}function Za(n){qa.on!==n&&(n&&Si.release(),qa.on=n,jo.hidden=!n,_f(n),n&&Wv())}var Xa=Jn("#contents"),Mm=Jn("#chapters");function Sf(n){Xa.hidden=!n,Mm.hidden=n,n?Xa.querySelector("button").focus():Mm.focus()}Mm.onclick=()=>Sf(!0);Jn("#closeContents").onclick=()=>Sf(!1);Xa.onclick=n=>{n.target===Xa&&Sf(!1)};for(let n of Xa.querySelectorAll("[data-start]"))n.onclick=()=>{Xa.hidden=!0,Si.chapter(n.dataset.start)};Jn("#leaveChapter").onclick=()=>{Za(!1),Si.chapter(null)};Wa.onclick=()=>Za(!0);jo.querySelector("#back").onclick=()=>Za(!1);jo.querySelector("#again").onclick=()=>{Za(!1),Si.again()};jo.addEventListener("click",n=>{n.target===jo&&Za(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!Wa.hidden?Za(!0):document.hidden?_f(!0):qa.on||_f(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&(Xa.hidden?Wa.hidden||Za(!qa.on):Sf(!1))});var Sm=/[?&]fps/.test(location.search)?Jn("#fps"):null;Sm&&(Sm.hidden=!1,setInterval(()=>{Sm.textContent=`${Math.round(gt.fps)} fps  ${gt.ms.toFixed(1)} ms  x${gt.scale.toFixed(2)}${gt.half?"  steady 30":""}`},400));var Zm={};k0(Zm,{FOOT:()=>Fm,SLEEPERS:()=>al,addTargets:()=>Qs,bookPoint:()=>ja,boxAt:()=>Ss,buzz:()=>Be,cancel:()=>ol,choiceAt:()=>Lf,coverAt:()=>Ks,down:()=>Wm,drawRoll:()=>js,frameRow:()=>Bm,hand5:()=>sx,hangUp:()=>Ms,holeMax:()=>Uc,inspect:()=>Dc,keepTargets:()=>Hm,lean:()=>m3,lift:()=>Ar,move:()=>qm,newRoll:()=>Vm,on:()=>ot,pen:()=>Xe,penHold:()=>Nf,penRest:()=>Fc,pencilAt:()=>ox,pick:()=>dx,putBack:()=>Gm,putDown:()=>Df,reframe:()=>zm,resetTouch:()=>Ff,rollPage:()=>Oi,stepTouch:()=>Ym,touch:()=>zn,up:()=>Xm,walk:()=>jn,writeTick:()=>y3});var{PI:Zv,cos:Ec,sin:el,exp:l3}=Math,Js=(n,e,t)=>new V(n,e,t);function Tf([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,u]of[[n[1],0],[e[1],l]])for(let f=0;f<l;f++){let h=f/l*2*Zv;if(r.push(Ec(h)*t,c,el(h)*t),s.push(Ec(h),0,el(h)),a.push(...i.map(d=>(d/255)**2*255),255),!u){let d=(f+1)%l;o.push(f,f+l,d,d,f+l,d+l)}}return new Ue(Yn(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),dn({vcol:!0,live:1}))}var Cc=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Af(){let n=Tf([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Tf([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Em=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Se={on:!1,at:Js(0,0,0),arm:Js(0,0,-1),up:Js(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},$n,Pm,Ja,Lm,Mf,Jv,Ac=[],Rc=[];function c3(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,l,c],u)=>{for(let f=0;f<s;f++){let h=f*2*Zv/s,d=Ec(h),p=el(h),x=el(5*h+14*o)*.003+Ec(8*h-6*o)*.001;e.push(.009+.16*(o-.09)+d*(l+x),-.007-.06*(o-.09)+p*(l+x),o+.003*el(3*h)),t.push(d,p,u<2?-.9:0);let m=c*(.94+x*40);if(i.push(20*m,24*m,14*m,255),u){let g=u*s+f,S=u*s+(f+1)%s;r.push(g-s,S-s,g,S-s,S,g)}}});let a=Yn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new Ue(a,dn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function $v(){let{P:n,N:e}=It.poses(),t=It.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Rm[0],i[o+1]*=Rm[1],i[o+2]*=Rm[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,u=0,f=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-Cm+.006)<.006&&(c-=o[h],u+=o[h+1],f++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>Cm){let d=o[h]-c/f,p=o[h+1]-u/f,x=Math.min(1,.02/Math.hypot(d,p));o[h+2]=Cm,o[h]=c/f+d*x,o[h+1]=u/f+p*x}return o},a=o=>{o=s(o);let l=It.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};Ja=[s(n.fist,!0),s(e.fist),a(n.fist)],Lm=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(Ja[0]),t.attributes.normal.array.set(Ja[1]),Jv=dn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Mf=dn({vcol:!0,live:1}),Cc(Mf),$n=Em(new Ue(t,Mf)),$n.visible=!1,$e.add($n),Pm=c3(),$n.add(Pm);for(let o=0;o<2;o++){let l=Em(Af());Em(l.head),l.visible=!1,$e.add(l),Ac.push(l)}for(let o=0;o<2;o++){let l=Af();l.visible=!1,l.frustumCulled=!1,$e.add(l),Rc.push(l)}}var qv=-1,Rm=[.4,.47,.58],Cm=.045,Xv=Js(),Im=Js(),Qo=Js(),Yv=new Ft,$a=Js(),Ef=Js(0,1,0),h3=[[.04,-.026,-.047],[.04,-.012,-.05]],u3=[.018,-.033,-.062];function Kv(n){Pm.visible=!!Se.bare,$n.visible=Se.on||Se.k>.02,Se.k+=((Se.on?1:0)-Se.k)*(1-l3(-n*5));for(let e of Ac)e.visible=!1;if($n.visible){$n.material=ve.bare.value?Mf:Jv;for(let e of Ac)e.material=e.head.material=$n.material;if(Se.hold?.(),Se.open+(Se.bare?2:0)!==qv){qv=Se.open+(Se.bare?2:0);let e=Se.bare?2:0,t=$n.geometry.attributes.position,i=$n.geometry.attributes.normal,r=Se.open*Se.open*(3-2*Se.open);for(let s=0;s<t.array.length;s++)t.array[s]=Ja[e][s]+(Lm[e][s]-Ja[e][s])*r,i.array[s]=Ja[1][s]+(Lm[1][s]-Ja[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Qo.copy(Se.arm).normalize(),Im.copy(Se.up).addScaledVector(Qo,-Se.up.dot(Qo)).normalize(),Xv.crossVectors(Im,Qo),Yv.makeBasis(Xv,Im,Qo),$n.quaternion.setFromRotationMatrix(Yv),$n.position.copy(Se.at).addScaledVector(Qo,Se.hold?0:(1-Se.k)*.3),$n.updateMatrixWorld(),Ac.forEach((e,t)=>{if(!Se.show[t])return;if(e.visible=!0,Se.open>.5){e.position.copy($a.set(...u3)).applyMatrix4($n.matrixWorld),e.quaternion.setFromUnitVectors(Ef,$a.set(-.9,0,-.42).normalize().transformDirection($n.matrixWorld));return}let i=$a.set(1,(Se.hold?.48:.1)*(t?1:-1),-.12).normalize().transformDirection($n.matrixWorld).clone();e.quaternion.setFromUnitVectors(Ef,i),e.position.copy($a.set(...h3[t])).applyMatrix4($n.matrixWorld).addScaledVector(i,-.03+.016+(Se.hold&&!t?.009:0)+.034*Se.pull[t])})}}var tl=n=>Ac[n].head.localToWorld($a.set(0,.042,0)).clone(),nl=[1.585,.7735,.545],jv=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Ef,$a.set(el(r),0,Ec(r)))};function tr(n){for(let e of Rc)e.visible=!1;n==="desk"&&jv(Rc[0],...nl,2.2)}function Qv(n,e){let t=Rc[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Ef,$a.copy(e).normalize())}function Rf(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Rc[s];a.visible=s<n,s<n&&jv(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Wt,min:Rr,max:Cr,exp:rl,hypot:Qa,PI:sl,floor:e4}=Math,ot={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},Be=n=>{try{navigator.vibrate?.(n)}catch{}},km=ne(0,1,0),Om={sx:.2,sy:-.42,sz:-.3},ri=0;function zn(n,e,t,i=.55,r=km){un(()=>({at:n,up:r}),e,t),ri=pe.now+i}var vi=(n=.12)=>{ri=pe.now+n};async function jn(n){_.hunt&&n==="d42"&&w.at!=="d43"&&(n="d43");let e=_t[w.at].out,t=_t[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(w.at)&&!await jn("d44")||n!=="open"&&!await jn("open"))||t&&!e&&!["door","open"].includes(w.at)&&!await jn("open"))return!1;M.held&&!["desk","dial"].includes(n)&&Ms(),_.lifted&&Gm(),w.at!==n&&((_t[n].stand||_t[w.at].stand)&&G("cloth",{g:.25}),Nn(),ot.look(n));let i=await vt(n);return i&&e&&n==="open"&&w.at==="open"&&_.phase==="night"&&ot.returned(),i&&n==="book"&&w.at==="book"&&_.phase==="night"&&ot.page(Ye.top),i}var f3=n=>!n.at||n.at.includes(w.at)&&w.t>.8;function Ar(){M.held||(M.held=!0,M.liftedAt=pe.now,M.hangAsk=0,M.ring=0,G("pick",{at:[1.72,.9,.25],g:.8}),Be(12),un(()=>({at:ne(.012,.012,.022).applyQuaternion(j.receiver.quaternion).add(j.receiver.position),up:ne(1,.3,.55).transformDirection(ae.matrixWorld)}),"grip","m"),ri=1/0,ot.lift())}function Ms(){M.held&&(M.held=!1,er(null),G("clack",{at:[1.72,.85,.25],g:.7}),vi(.4),ot.hang())}function Df(){return!M.held||pe.now-M.liftedAt<2.4?!1:_.talking&&!(pe.now<M.hangAsk)?(M.hangAsk=pe.now+3.2,zt("Tap once more to hang up",3),!1):(Ht(),Ms(),!0)}var es=null,Uc=n=>Ea(n)+.24;function d3(n,e){return es={i:n,turn:0,full:!1,back:!1,last:0},ri=1/0,un(()=>({at:pm(n,M.dial),up:ne(0,1,.3),...Om}),"point","i"),{move(t,i){let{a:r,r:s}=yc(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));rx(St(es.turn+a,0,Uc(n)))}e=r},up(t){if(t.cancelled)es.full=!1;else if(!t.moved){es.auto=!0;return}es.back=!0,vi(.2)}}}function rx(n){let e=es;e.turn=n,M.dial=n,Wt(n-e.last)>.13&&(e.last=n,G("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Uc(e.i)-.07&&(e.full=!0,G("tap",{at:[1.71,.85,.33],g:.9}),Be(10))}function p3(n){let e=es;if(e&&(e.auto&&(rx(Rr(Uc(e.i),e.turn+n*7)),e.full&&e.turn>=Uc(e.i)-.001&&(e.auto=!1,e.back=!0,vi(.1))),e.back&&(e.turn=Cr(0,e.turn-n*5.6),M.dial=e.turn,Wt(e.turn-e.last)>.24&&(e.last=e.turn,G("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;es=null,e.full&&ot.digit(t)}}var Er=rm[0],ts=rm[1],Ss=n=>({x:650,y:ys(n)-12}),ja=n=>{let e=Ua(n,1,Ye.y+.015);return e&&{u:(e.x-Ye.x)/Ye.w+.5,v:(e.z-Ye.z)/Ye.h+.5,p:e}},Oi={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},sx=()=>He.stroke||{tilt:0,hold:.3},Ic=628,Pc=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function Bm(){let n=innerWidth>innerHeight,e=Math.tan(jp()*sl/360),t=Ye.w/Er,i,r,s,a;if(n)i=.54,a=0,r=Rr(Cr(innerWidth*.32,150+Pc("l")),innerWidth-748*i-Pc("r")),s=innerHeight-24-Pc("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let d=62+Pc("t"),p=innerHeight-88-Pc("b");i=Rr(innerWidth/668,(p-d)/850),a=384,r=innerWidth/2,s=p-.35*Cr(0,p-d-860*i)}let o=1.351,l=ne(0,-Math.sin(o),-Math.cos(o)),c=ne(0,Math.cos(o),-Math.sin(o)),u=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(ne(1,0,0),(r/innerWidth*2-1)*e*ae.aspect).addScaledVector(c,(1-2*s/innerHeight)*e),h=jr(a/Er,898/ts).addScaledVector(f,-u);_t.decide={p:h.toArray(),at:h.clone().add(l).toArray(),look:[.05,.06,.05]}}var m3=(n=1.2)=>(Bm(),vt("decide",n));function zm(){w.at==="decide"&&(Bm(),w.p.set(..._t.decide.p),w.ox=w.oy=0,w.from&&w.from.b.copy(w.p))}function Lf(n,e,t=0){let i=ja(Fi(n,e));if(!i)return"";let r=(c,u)=>Fa(jr(c/Er,u/ts)),s=(c,u,f)=>Qa(c.x-u.x,c.y-u.y)/f,a=s(r(600,Ic),r(700,Ic),100),o=s(r(650,Ic-50),r(650,Ic+50),100),l=i.u*Er;return Wt(i.v*ts-Ic)*o>Rr(24,62*o*.72)+t?"":l>650-Cr(34,23/a)-t/a&&l<Er+6?"box":l>44&&l<482+t/a?"name":""}var $s={on:""};function Dm(n){if($s.on!==n)if($s.on=n,js(),n){let e=n==="box"?[654,624]:[470,634];Nf(),Xe.tu=e[0]/Er,Xe.tv=e[1]/ts,Xe.tup=.004}else Fc()}var ax=()=>_.deciding&&!_.verdict||_.paradeChoice&&!_.morningAnswer;function g3(n){let e=Lf(n.x0,n.y0),t=!!e;return t&&(Dm(e),Be(8),G("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&Lf(i,r,9)!==e&&(t=!1,Dm(""))},up(i){if(Dm(""),!(!t||i?.cancelled||!ax())){if(_.paradeChoice)_.morningAnswer=e==="name"?"ask":"tick";else{_.verdict=e==="name"?"missing":"present";let r=Ss(5),s=Fa(jr(r.x/Er,r.y/ts));He.stroke={tilt:+St((i.x-s.x)/60,-.3,.3).toFixed(3),hold:+St(pe.now-n.t0,.12,1.1).toFixed(2)}}Be(18)}}}}var v3=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Vm(n,e=!1){let t=Oi;return t.base=lv([],e),t.total=n.every(i=>i),t.page=v3(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],js(),t.page}function js(n=-1,e=1){let t=Oi,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(_.deciding||_.paradeChoice)&&(i.save(),i.fillStyle=$s.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),$s.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),$s.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=$s.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=$s.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),_.secondMark&&Wo(i,578,Ss(5).y,_.secondMark,"#342b26"),_.phase==="roll"&&_.verdict==="missing"&&ut(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=Ss(a);Wo(i,o.x,o.y,a===n?e:1,void 0,1,a===5&&_.phase!=="last"?sx().tilt:0)}}),t.thumb&&av(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let s=Ss(5);Wo(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Wo(i,s.x,s.y)}t.total&&(ut(i,"8",440,904,54,"lee","#1b2450"),t.seven||ut(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&sv(i,432,886,44,"#3a3836",5),ut(i,"7",486,904,54,"lee","#3a3836"),ut(i,"1",658,904,50,"lee","#3a3836"));for(let[s,a,o]of t.drops||[]){let l=i.createRadialGradient(s,a,1,s,a,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(s,a,o*1.5,o*1.35,.3,0,7),i.fill()}let r=Ye.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var Pf=ne(.8,.46,.6).normalize();function ox(n,e,t=.002,i=!1){let r=jr(n,e,t);return i?Na(r.clone().addScaledVector(Pf,.1695),Pf.clone().negate()):Na(r,Pf),r}var Xe={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Nf(n=!0){Xe.on=n,n?(Xe.lay=!1,un(()=>({at:Xe.p.clone().addScaledVector(Pf,Xe.rub?.07:.06),up:ne(-.45,1,.25),...Om}),"pinch","i"),ri=1/0):vi(0)}function Fc(){Xe.on=!1,Xe.lay=!0,vi(0)}var Nc=null;function x3(){let n=_.phase==="night"&&!_.busy&&!_.corrected&&w.at==="book"&&w.t>=1&&Ye.top===1&&Ye.sheets[1]?.f<.05&&(_.reveal||_.read.has("faizal"))&&!Mi?.h&&!Kn;if(n&&!Xe.on){let e=Ss(5);Xe.offer=Xe.rub=!0,Xe.tu=e.x/Er+.02,Xe.tv=e.y/ts+.03,Xe.tup=.012,Nf()}else!n&&Xe.offer&&(Xe.offer=!1,Mi?.h?_.rubbing||(Xe.on=Xe.rub=!1,Xe.lay=!0):(Xe.rub=!1,Fc()))}function y3(n){Nc={i:n,k:0},G("tick",{at:[1.46,.78,.45],g:.8})}function _3(n){Kn?.alone&&(w.at==="book"&&Ye.top===1?cx(n):Uf()),x3();let e=1-rl(-n*13);if(Xe.u+=(Xe.tu-Xe.u)*e,Xe.v+=(Xe.tv-Xe.v)*e,Xe.up+=(Xe.tup-Xe.up)*e,Nc){let t=Nc;t.k=Rr(1,t.k+n*2.6);let i=Ss(t.i),r=Rr(1,t.k*2.6),s=Cr(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Xe.u=Xe.tu=a/Er,Xe.v=Xe.tv=o/ts,Xe.up=6e-4,Xe.tup=6e-4,js(t.i,t.k),t.k===1&&(Oi.ticks[t.i]=1,js(),Nc=null,Xe.tup=.018)}if(Xe.on)Xe.p=ox(Xe.u,Xe.v,Xe.up,Xe.rub);else if(Xe.lay){let t=Ye.sheets[Ye.top];t&&t.canvas===Oi.page&&t.f<.05?Na(jr(w.at==="decide"?.915:.93,.86,.005),ne(-.04,.012,-1)):Na(jr(1.1,.86,-.012),ne(.06,.01,-1))}else Na(null,km,!1)}var Kn=null;function b3(n){let e=n.x0,t=n.y0,i=pe.now,r=0,s=null,a=Ss(5),o={u:a.x/Er,v:a.y/ts};return Xe.offer=!1,Kn={at:{...o},home:o,begun:!1,sound:0,alone:!1},_.rubbing=Xe.rub=!0,Nf(),Xe.tup=.001,Xe.tu=o.u,Xe.tv=o.v,{step(l){!s&&(Kn?.begun||pe.now-i>.4)&&cx(l)},move(l,c){if(s)return s.move(l,c);if(!Kn)return;let u=ja(Fi(l,c)),f=Qa(l-e,c-t);if(e=l,t=c,r+=f,!u)return;let h=Wt(u.u-o.u)>.15||Wt(u.v-o.v)>.075;if(h&&!Kn.begun)return Kn=null,_.rubbing=Xe.rub=!1,Fc(),s=hx(n),s.move(l,c);Kn.at.u=St(u.u,o.u-.05,o.u+.05),Kn.at.v=St(u.v,o.v-.03,o.v+.03),!h&&(Kn.begun||r+(_.scrubs||0)>(Wt(l-n.x0)>Wt(c-n.y0)?12:42))&&lx(Rr(f,40)/700)},up(l){if(s)return s.up(l);Kn&&(Kn.begun||(_.scrubs=(_.scrubs||0)+r,G("tap",{at:[1.46,.78,.47],g:.3}),ot.dab()),_.rub>.5&&!_.corrected&&!l?.cancelled?Kn.alone=!0:Uf())}}}function Uf(){Kn=null,_.rubbing=Xe.rub=!1,_.corrected||Fc()}function lx(n){if(_.corrected||_.busy||_.phase!=="night")return;let e=Kn;e.begun||(e.begun=!0,ot.pull("rub")),_.rub=Rr(_.rubMax??1,_.rub+n),Oi.ticks[5]=0,Oi.smudge=Cr(.1,_.rub),js(),pe.now>e.sound&&(e.sound=pe.now+.17,G("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),_.rub>=1&&(_.corrected=!0,Uf(),ot.rubbed())}function cx(n){let e=Kn;if(!e)return;if(_.busy||_.phase!=="night"){Uf();return}let t=pe.now*15;Xe.tu=e.at.u+.03*Math.sin(t),Xe.tv=e.at.v+.012*Math.sin(t+.5),lx(n*(e.alone?.36:.27))}function hx(n){let e=Ye,t=e.sheets.length-1,i=0,r=null,s=!1,a=n.y0,o=ja(Fi(n.x0,n.y0));return{step(){s||i||!o||e.top<2||_.phase!=="night"||w.at!=="book"||w.t<1||pe.now-n.t0<.3||(s=!0,Be(8),Ht(),ex(o.v),vt("reading",.45))},move(l,c){if(s){_t.reading.v=St(_t.reading.v-(c-a)/innerHeight*.8,.16,.86),a=c,ex(_t.reading.v),w.at==="reading"&&w.t>=1?w.p.set(..._t.reading.p):w.from&&w.from.b.set(..._t.reading.p);return}let u=(n.y0-c)/(innerHeight*.34);if(!i&&Wt(u)>.03){if(i=u>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,G("page",{at:[1.4,.78,.45],g:.55,rate:.95}),un(()=>({at:jr(.8,St(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(sl*St(r.f))),up:ne(-.2,1,.2),...Om}),"pinch","i"),ri=1/0}r&&(r.to=i>0?St(u):St(1+u))},up(l){if(s){vt("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(Da(i),ot.page(e.top)):r.to=i>0?0:1,vi(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=ja(Fi(l.x,l.y));c&&c.v>.55&&e.top<t?(Da(1),G("page",{at:[1.4,.78,.45],g:.55}),ot.page(e.top)):c&&c.v<.2&&e.top>1&&(Da(-1),G("page",{at:[1.4,.78,.45],g:.55}),ot.page(e.top))}}}}function ex(n){let e=Math.tan(jp()*sl/360),t=Ye.w*(ae.aspect>1?1.06:.86),i=Cr(.13,t/(2*e*ae.aspect)),r=jr(ae.aspect>1?.5:.46,n);_t.reading.v=n,_t.reading.p=[r.x,r.y+i,r.z+.012],_t.reading.at=r.toArray()}var pt=null,Um=new V,tx=new Xt;function Dc(n){let e=yn[n];if(pt)return;pt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},$e.attach(e),pt.p1=e.position.clone(),pt.q1=e.quaternion.clone(),_.lifted=n,G("page",{g:.35,rate:1.25});let t=gs[n].w,i=gs[n].h,r=Math.tan(ae.fov*sl/360);pt.d=Cr(t/(2*r*ae.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),un(()=>({at:ne(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ne(.5,.45,.7).transformDirection(ae.matrixWorld)}),"pinch","t"),ri=1/0,ot.find(n)}function Gm(){!pt||!pt.to||(pt.to=0,vi(.05),G("page",{g:.25,rate:1.1}))}function w3(n){if(!pt)return;pt.k+=(pt.to-pt.k)*(1-rl(-n*8));let e=dt(pt.k),t=pt.m;Um.set(0,.012+.002*Math.sin(pe.now*1.3),-pt.d).applyMatrix4(ae.matrixWorld),tx.copy(ae.quaternion),pt.to||(pt.parent.updateWorldMatrix(!0,!1),pt.p1.copy(pt.p0).applyMatrix4(pt.parent.matrixWorld),pt.parent.getWorldQuaternion(pt.q1),pt.q1.multiply(pt.q0)),t.position.lerpVectors(pt.p1,Um,e),t.quaternion.slerpQuaternions(pt.q1,tx,e),!pt.to&&pt.k<.02&&(pt.parent.add(t),t.position.copy(pt.p0),t.quaternion.copy(pt.q0),t.material.uniforms.probe.value.copy(pt.pr),pt=null,_.lifted=null)}var S3=(n,e)=>{let t=Ua(Fi(n,e),2,.006);return t?ne(St(t.x,-.4,.42),St(t.y,.5,1.95),.004):ne(0,1.3,.004)};function M3(n){let e=S3(n.x0,n.y0),t=pe.now,i=!1,r=!1;return un(()=>({at:e,up:km,sx:.22,sy:-.34}),"fist","k"),ri=1/0,{step(){if(!i&&!r&&pe.now-t>.34){i=!0,_.pressing=!0,_t.press.p[0]=St(e.x+.14,-.26,.3),_t.press.at[0]=St(e.x-.12,-.45,.3);let s=ne(St(e.x,-.36,.3),St(e.y,1.12,1.42),.032);un(()=>({at:s,up:ne(0,.25,1),arm:ne(.42,-.75,.55)}),"palm","p"),G("cloth",{g:.3}),vt("press",.7),ot.press(!0)}},move(s,a,o,l){if(i)Kp(o*.5,l*.5);else if(Qa(s-n.x0,a-n.y0)>22&&pe.now-t<.3)return r=!0,Nn(),"look"},up(s){r=!0,i?(_.pressing=!1,ot.press(!1),vi(.05),w.at==="press"&&(_.choiceReady&&!_.opened&&!_.corrected?vt("choice",1.35):vt("door",.6))):w.at==="door"&&!s.cancelled&&(It.tap=1,G("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),M.rattle=Cr(M.rattle,.12),Be(14),vi(.5),ot.knock(pe.now))}}}var T3=()=>ne(-.385+M.bolt*.083,1.15,.058),il={at:[-.38,1.15,.05]};function A3(n){let e=Ua(Fi(n.x0,n.y0),2,.05)?.x??0,t=M.bolt,i=M.bolt,r=M.bolt,s=0,a=M.bolt,o=pe.now;_.bolting=!0,un(()=>({at:T3(),up:ne(.1,1,.25)}),"pinch","i"),ri=1/0,G("bolt_move",{...il,g:.35,rate:1.2});let l=u=>{let f=M.bolt;M.bolt=u,Wt(u-r)>.16&&(r=u,G("bolt_move",{...il,g:.7,rate:.92+Math.random()*.16}),Be(8)),(u===0&&f>0||u===1&&f<1)&&(G("bolt_clack",{...il,g:1}),Be(22))},c=!1;return{step(u){if(c||!_.siege||!M.bolt||i>.97||pe.now-o<.15)return;let f=Cr(0,M.bolt-.42*u);t-=M.bolt-f,l(f),a=f},move(u){Wt(u-n.x0)>6&&(c=!0);let f=Ua(Fi(u,n.y0),2,.05);if(!f||!c)return;let h=t+(f.x-e)/.083*.82;!_.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=St(h,0,_.allowBolt?1:Cr(.46,i)),s*(h-a)>0?a=h:Wt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(u){if(_.bolting=!1,vi(.15),!c&&!u?.cancelled&&_.checkDoor&&!_.doorKnows&&!_.reveal&&pe.now-o<.34){G("knock_me",{...il,g:1}),Be(14),M.rattle=.12,ot.knock(pe.now);return}!_.allowBolt&&c&&M.bolt>i&&!u?.cancelled&&(G("rattle",{...il,g:.6}),ot.locked("bolt"));let f=M.bolt,h=!_.allowBolt||u?.cancelled?f>.95&&_.allowBolt?1:0:f>.97?1:f<.1||s<=0?0:f>.4?1:0;h!==f&&(G("bolt_clack",{...il,g:.9}),Be(18)),M.bolt=h,h||(M.creep=0),h===1&&i<.97&&ot.unbolt()}}}function E3(n){let e=0,t=!1,i=()=>{t||(t=!0,vi(.25),Be(10),ot.push())},r=()=>{Rf(1,.3,.16,e)};return r(),un(()=>({at:ne(-.022,.012,.335-.14*e),up:ne(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ri=1/0,G("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=St((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function R3(){let n=pe.now,e=M.bolt>.9&&_.allowBolt,t=!1,i=0;un(()=>({at:ne(-.33,.995-.03*M.handle,.05),up:ne(0,.5,1)}),"grip","m"),ri=1/0;let r=()=>{t||(t=!0,ot.open())};return{step(){t||(M.handle=Rr(1,M.handle+.2),e?pe.now-n>.3&&r():pe.now>i&&(i=pe.now+1.1,M.rattle=.7,G("rattle",{at:[-.35,1,.04],g:.7}),Be([10,40,10]),ot.locked()))},move(){},up(s){vi(.3),e&&!s.cancelled&&r()}}}var Qr=null,Fm=.98;function Ks(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Fm+(t-Fm)*n.scale.x,n.scale.y=1+.1*Math.sin(e*sl),n===j.ravicover&&C3(n.visible,e)}function C3(n,e){let t=j.kitbag;t.position.y=M.bagY-(n?.1*(1-dt(St(e*1.3))):0),n&&(t.visible=e>.08)}function I3(n){Qr=null;let e=j.ravishape.visible?j.ravishape:j.ravicover,t=0,i=!1;un(()=>({at:ne(2.38-1.2*t,.9-.12*t,2.42),up:ne(0,1,0)}),"grip","m"),ri=1/0;let r=0,s=Rr(170,innerHeight*.24);function a(){i=!0,vi(.1),Ks(e,0),ot.pull(e===j.ravishape?"shape":"cover")}return{move(o,l){i||(t=St(Qa(o-n.x0,l-n.y0)/s),Wt(t-r)>.3&&(r=t,G("blanket",{at:[1.7,.8,2.5],g:.6})),Ks(e,dt(t)*.9),t>=1&&a())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return a();o?.cancelled||(ot.tug?.(),t<.3&&(t=.45,G("blanket",{at:[1.7,.8,2.5],g:.55}),Ks(e,dt(t)*.9),Be(9))),vi(.1),Qr={o:e,k:dt(t)*.9}}}}}var _n=(...n)=>e=>En(e,n),Nm=new Xt,Cf=new V,If=new V,Lc=(n,e=.012)=>t=>{let i=yn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Nm).invert(),Cf.copy(t.origin).sub(Um.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Nm),If.copy(t.direction).applyQuaternion(Nm);let r=-Cf.z/If.z;if(!(r>0))return null;let s=Cf.x+If.x*r,a=Cf.y+If.y*r;return Wt(s)>=gs[n].w/2+e||Wt(a)>=gs[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},al=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),P3=()=>_.phase==="night",Tt=()=>P3()&&!_.busy,ux=()=>Tt()&&M.door<.15,nx=()=>ux()||_.morning===1&&M.door<.15,fx=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function L3(n,e,t){let i=n>=4,r="padlock"+n;if(_t[r]||(_t[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await jn(r)||!Tt())return;zn(ne(e,.99,t),"pinch","i",.54),G("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Be(14),ot.find("padlock"+n);let s=_.triedLocks||=new Set;if(s.add(n),s.size!==2||_.lockEcho||(_.lockEcho=!0,await N(1.3),!Tt()||w.at!==r||_.ringing||_.siege))return;let[a,o]=fx[[...s][0]];G("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),Yt("(The first padlock rattles again.)","",2.5,2)}async function D3(){if(!(!await jn("drawer")||!Tt())&&(zn(ne(1.72,.655,.69),"grip","m",.6),G("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Be([15,65,18]),ot.find("drawer"),w.shake=.12,Yt("(The drawer sticks.)","",1.6,2),await N(.82),!(!Tt()||w.at!=="drawer"||_.ringing||_.siege)&&!_.drawerEcho)){_.drawerEcho=!0;for(let n=0;n<2;n++)G("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await N(.4);Yt("(Two knocks from inside the drawer.)","",2.8,2)}}function N3(n){if(_.watch!=="drop")return null;let e=!1;return{move(){},step(){if(_.watch!=="drop"||n.moved||_.reported)return;let t=pe.now-n.t0;t>.32&&!e&&(e=!0,Be(9),zt("Keep holding to report Ravi missing",1/0)),t>=.85&&(_.reported=!0,Be(24))},up(){_.watch!=="drop"||_.reported||(n.cancelled||n.moved||pe.now-n.t0>.32?ot.retryCall():Ms())}}}var U3=()=>[.125,.055,-.05].map(n=>Se.at.clone().addScaledVector(Se.arm,-n)),F3=(n,e)=>{let t=U3();return dm(n,e,t)<St(fm(t[1],.062),38,88)};function k3(){ri=1/0,un(()=>({at:Se.at.clone().addScaledVector(Se.arm,-.1).addScaledVector(Se.up,.01),up:ne(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var Ka=[{id:"drawer",when:Tt,hit:_n(1.72,.65,.675,.43,.13,.055),tap:D3},...fx.map(([n,e],t)=>({id:"padlock"+t,when:Tt,hit:_n(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>L3(t,n,e)})),{id:"checkHand",exact:!0,when:()=>_.checkHand,hit:(n,e,t)=>He.assist||F3(e,t)?.001:null,grab:()=>(_.openingHand=!0,k3(),Be(9),{move(){},up(n){He.assist&&!n.cancelled||(_.openingHand=!1,vi(.2))}})},{id:"offHand",when:()=>_.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>_.answerNow,hit:()=>0,tap:()=>{_.triedAnswer=!0,_.answerNow=!1,Be(12)}},{id:"watchPhone",when:()=>_.watch==="lift"||_.watch==="drop",hit:_n(1.72,.87,.26,.36,.28,.34),grab:N3,tap:()=>{_.watch==="lift"&&Ar()}},{id:"tapping",when:()=>_.tapping&&M.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&_.tapping&&_.taps.length<3&&M.held&&pe.now-n.t0>=.8&&(e=!0,Be(18),Ms())},up(t){e||t.cancelled||t.moved||!_.tapping||!M.held||_.taps.length>=3||(It.tap=.8,G("tap",{via:"phone",g:1.6,rate:.8}),Be(12),ot.tapped(pe.now),zt(["","Two more taps","One more tap","Listen"][_.taps.length],1/0))}}}},{id:"match",when:()=>Tt()&&_.phase==="night"&&_.match==="desk"&&(_.tested||["desk","book","dial"].includes(w.at)),hit:n=>En(n,[nl[0],nl[1],nl[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(w.at)&&!await jn("desk")||_.opened||_.reveal||_.match!=="desk"||(zn(ne(...nl),"pinch","i",.5,ne(.3,1,.2)),ot.take())}},{id:"push",when:()=>Tt()&&_.match==="pocket",at:["gap"],hit:()=>.001,grab:E3},{id:"title",when:()=>_.phase==="title",hit:()=>0,tap:()=>ot.title()},{id:"putback",when:()=>pt&&pt.to,hit:()=>0,tap:Gm},{id:"decision",exact:!0,when:ax,at:["decide"],hit:(n,e,t)=>Lf(e,t)?.001:null,grab:g3},{id:"tick",when:()=>_.phase==="roll"||_.phase==="last"&&w.at==="book",at:["book"],hit:n=>{let e=ja(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*ts+12-ys(0))/62);return t<0||t>7||e.v<.26?null:(Ka.row=t,.01)},tap:()=>ot.tick(Ka.row)},{id:"rub",when:()=>_.phase==="night"&&Tt()&&!_.corrected&&Ye.sheets[Ye.top]?.canvas===Oi.page&&Ye.sheets[Ye.top].f<.05,at:["book"],hit:n=>{let e=ja(n),t=Ss(5);return e&&Wt(e.u-t.x/Er)<.12&&Wt(e.v-t.y/ts)<.052?.01:null},grab:b3},{id:"page",when:()=>Tt()&&_.phase!=="last",at:["book"],hit:_n(1.4,.78,.475,.26,.04,.36),grab:hx},{id:"book",when:()=>Tt()&&w.at!=="book",hit:n=>w.at==="choice"?En(n,[1.39,.78,.48,.62,.36,.52]):En(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Tt()||_.watch==="dial")&&!es&&!(_.ringing&&!M.held),at:["dial"],hit:n=>{let{r:e}=yc(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=yc(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Wt(e.a-Ea(r));s=Rr(s,Wt(s-2*sl)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(M.held||Ar(),d3(t,e.a))}},{id:"phone",when:Tt,hit:_n(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(M.held){Df();return}if(Be(8),w.at==="dial"||_.ringing&&w.at==="desk")Ar();else{let n=_.ringing;await jn(n?"desk":"dial")&&(n||_.ringing)&&Ar()}}},{id:"torch",when:()=>Tt()&&!M.torch,hit:_n(1.94,.77,.48,.17,.12,.22),tap:async()=>{w.at!=="desk"&&w.at!=="dial"&&!await jn("desk")||(M.torch=!0,M.torchOn=!0,G("torch",{g:.7}),G("cloth",{g:.3}),Be(12),ot.find("torch"))}},{id:"leaf",when:()=>Tt()&&M.doorTo>.5&&M.door>.7,at:["open","door"],hit:_n(.43,1.03,.45,.12,2.02,.92),tap:()=>{zn(ne(.4,1,.8),"palm","p",.5),ot.shut()}},{id:"follow",at:["hall"],when:()=>Tt()&&_.hunt?.state==="lure",hit:n=>En(n,[_.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Tt()&&M.door>.7,at:["open","door"],hit:_n(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Tt()&&M.door>.7&&_t[w.at].out,hit:_n(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Tt,at:["d"+n],hit:Lc("p_str"+n,.02),tap:()=>{let e=yn["p_str"+n].position;zn(ne(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),G("tap",{at:[e.x,e.y,e.z],g:.4}),ot.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Tt()&&_t[w.at].out,hit:_n(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(w.at!=="d"+n){jn("d"+n);return}let e=_t[w.at].at[0]+.5;zn(ne(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)G("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});ot.other(n)}})),{id:"bolt",when:nx,at:["door"],hit:n=>{let e=En(n,[-.385+M.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:A3},{id:"handle",when:nx,at:["door"],hit:n=>{let e=En(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:R3},{id:"switch",when:Tt,at:["door","lockRavi","orders"],hit:_n(-.66,1.32,.02,.13,.17,.06),tap:()=>{zn(ne(-.65,1.32,.035),"point","i",.5),G("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),ot.switch()}},{id:"gap",when:ux,at:["door"],hit:_n(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Tt,at:["door"],hit:n=>M.door<.1?En(n,[0,1.15,0,.92,1.8,.03]):null,grab:M3},{id:"knockout",when:()=>_.shutOut,hit:n=>En(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ne(St(Fi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);zn(e,"fist","k",.5),G("knock_me",{at:[e.x,1.3,-.1],g:1}),M.rattle=.12,Be(14),ot.knock(pe.now)}},{id:"door",when:()=>Tt()&&w.at!=="door"&&!_t[w.at].out&&M.door<.7,hit:_n(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Tt()&&!["door","open"].includes(w.at)&&!_t[w.at].out&&M.door>.7,hit:_n(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Tt()&&!M.held,at:["desk","dial"],hit:Lc("p_card",.012),tap:()=>Dc("p_card")},{id:"lever",when:Tt,at:["desk","dial"],hit:_n(1.575,1.66,.02,.12,.26,.08),tap:()=>{G("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Be(8),ot.lever()}},{id:"orders",when:Tt,hit:_n(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>Tt()&&Wt(M.lockRavi)>1,at:["lockRavi"],hit:Lc(n,.026),tap:()=>Dc(n)})),{id:"p_birthday",when:()=>Tt()&&Wt(M.lockRavi)>1,at:["lockRavi"],hit:Lc("p_birthday",.03),tap:()=>Dc("p_birthday")},{id:"p_cig",when:()=>Tt()&&Wt(M.lockLee)>1,at:["lockLee"],hit:Lc("p_cig",.03),tap:()=>Dc("p_cig")},{id:"boots",when:()=>Tt()&&Wt(M.lockLee)>1,at:["lockLee","low"],hit:_n(-1.6,.2,.3,.5,.3,.5),tap:async()=>{w.at!=="low"&&!await jn("low")||(zn(ne(-1.52,.2,.46),"point","i",.9),G("drip",{at:[-1.5,.2,.4],g:.8}),ot.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Tt,hit:_n(e,.97,.28,.58,1.85,.54),tap:async()=>{if(w.at!==n){let t=!["lockRavi","lockLee","low"].includes(w.at);if(!await jn(n))return;if(Wt(M[n+"To"])>1||t&&_.found.size<1){n==="lockRavi"&&Wt(M.lockRaviTo)>1&&Mt(-.76,1.27,.5,.9);return}}Wt(M[n+"To"])<1?O3(n,e):n==="lockRavi"&&(G("page",{g:.25}),Mt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Tt()&&!_.bare,at:["bed"],hit:_n(1.95,.68,2.55,1.95,.6,1),grab:I3},{id:"bedRavi",when:Tt,hit:_n(1.95,.62,2.55,1.95,.6,1),go:"bed"},...al.map(n=>({id:"sleep",when:Tt,hit:_n(...n.box),tap:async()=>{Qa(ae.position.x-n.at[0],ae.position.z-n.at[2])>2.9?await jn(n.at[2]>4?"aisle":"bed")&&Mt(...n.at):ot.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Tt,hit:_n(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Qs=n=>Ka.unshift(...n),Hm=n=>{let e=new Set(n);for(let t=Ka.length;t--;)e.has(Ka[t].id)||Ka.splice(t,1)};function O3(n,e){let t=Wt(M[n+"To"])<1;M[n+"To"]=t?2.6*(M.lockSign||1):0,zn(ne(e+.22,1.15,.56),"pinch","i",.5),G(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Be(12),t&&(ot.find(n),n==="lockRavi"&&Mt(-.76,1.27,.5,.9))}var B3=["door","lockRavi","third","him","aisle","window","desk"];function z3(n,e){let t=Ua(Fi(n,e),1,0);if(t&&_t[w.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Wt(t.x)>2.9)return null;let i=null,r=9;for(let s of B3){let a=Qa(_t[s].p[0]-t.x,_t[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var V3=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function dx(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Fi(n+r,e+s);for(let l of Ka){if(l.exact&&(r||s)||_.phase==="night"&&_t[w.at].out&&!V3.has(l.id)||l.when&&!l.when()||l.at&&!f3(l))continue;let c=l.hit(o,n+r,e+s);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function ix(n){M.held&&!Df()||jn(n)}var Mi=null;function Wm(n,e,t,i){if(ot.any(),Mi){if(!i)return;ol(Mi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:pe.now,moved:!1,h:null,target:null};if(Mi=r,M.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(w.at)){r.target={tap(){M.torchOn=!M.torchOn,G("torch",{g:.6,rate:M.torchOn?1:.92}),Be(8)}};return}r.target=dx(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function qm(n,e,t){let i=Mi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Qa(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&_.phase!=="title"&&(w.grab=!0,Kp(r,s))}function Xm(n){let e=Mi;if(!e||e.id!==n)return;if(Mi=null,w.grab=!1,!e.moved&&!e.h&&!_.opened&&["d42","d43"].includes(w.at)&&(_.hunt?.calls||_.hunt?.state==="retreat"||pe.now<_.backBy)&&!e.target?.id?.startsWith("count")){jn("open");return}if(e.h){e.h.up(e);return}if(e.moved){let i=_t[w.at].up;i&&w.t>=1&&Tt()&&Wt(e.x-e.x0)>innerWidth*.3&&Wt(e.x-e.x0)>Wt(e.y-e.y0)*1.3&&ix(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==w.at&&jn(t.go);else if(Tt()){let i=z3(e.x,e.y),r=_t[w.at].up;r?ix(r):M.held?Df():i&&i!==w.at&&jn(i)}}}var ol=n=>{if(Mi&&(n==null||n===Mi.id)){let e=Mi;Mi=null,w.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Ym(n){Mi?.h?.step?.(n),p3(n),_3(n),w3(n),M.handle>.01&&(M.handle*=rl(-n*5)),Qr&&(Qr.k*=rl(-n*7),Ks(Qr.o,Qr.k),Qr.k<.01&&(Ks(Qr.o,0),Qr=null)),M.boltTurn=(M.boltTurn||0)+((_.bolting?.5:0)-(M.boltTurn||0))*(1-rl(-n*12)),On.muffle+=((_.pressing?1:w.at==="gap"?.7:w.at==="door"?.25:0)-On.muffle)*(1-rl(-n*6)),On.inside=dt(Wt(M.door)/1.2),pe.now>ri&&(Nn(),ri=1/0)}function Ff(){Mi=null,$s.on="",es=null,Nc=null,Qr=null,ri=0,tr(""),Xe.on=Xe.lay=Xe.rub=Xe.offer=!1,Kn=null,M.dial=0,pt&&(pt.m.material.uniforms.probe.value.copy(pt.pr),pt.parent.add(pt.m),pt.m.position.copy(pt.p0),pt.m.quaternion.copy(pt.q0),pt=null),_.lifted=null,Nn(),M.held=!1}var bn=(...n)=>new V(...n),kf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},Of={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function Km([n,e,t,i]){let r=bn(...t).normalize(),s=bn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:bn(...n),pivot:bn(...e),axes:new at().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var xi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function G3(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:bn()});let u=a.get(c);u.count++,u.at.add(bn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var px={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},Jm=bn(0,1,0);function H3(n,e){let[t,i,r]=px[e],s=bn(...t),a=i*Math.PI/180,o=p=>p.clone().sub(s).applyAxisAngle(Jm,-a);if(e==="slump")return o;let l=[],c=[],u=[],f=[];for(let p of[-1,1]){let x=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let S=m/6,C=g/6,R=p*(.01+.049*S+C*(.052-.018*S)),P=.032*S-.062*C*(1-S)-.018*C*S,T=r-.076*S*S+.011*Math.sin(C*Math.PI)-.014*C*S+.002,v=bn(R,P,T).applyAxisAngle(Jm,a).add(s);if(l.push(...v.toArray()),c.push(C,S),f.push(R,P,T,4),m&&g){let A=x+m*7+g;u.push(A-8,A-7,A,A-8,A,A-1)}}}let h=new Ji;h.setAttribute("position",new cn(new Float32Array(l),3)),h.setAttribute("uv",new cn(new Float32Array(c),2)),h.setAttribute("prop",new cn(new Float32Array(l.length/3*4),4)),h.setAttribute("anatomy",new cn(new Float32Array(f),4)),h.setIndex(u),h.computeVertexNormals();let d=new Ue(h,n.material);return d.name="folded collar",d.layers.mask=n.layers.mask,n.add(d),o}var W3=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:bn(...n),x:bn(...e),y:bn(...t),z:bn(...e).cross(bn(...t)).normalize()}));function q3(n,e,t){let{c:i,x:r,y:s,z:a}=W3[e],o=n.clone().sub(i),l=o.dot(s),c=xi(-.006,.075,o.dot(r)),u=t*c*(e?1:.16+.84*xi(.012,.043,l));n.addScaledVector(a,-.034*u).addScaledVector(r,-.021*u).addScaledVector(s,-.26*l*c);let f=(1-xi(-.061,-.034,l))*(1-xi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*f*t).addScaledVector(r,.012*f*t)}var $m=new WeakMap;function jm(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if($m.has(r))throw Error("Use makeRecruit for a second character");$m.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=Km(Of[e]),c=l.clone().transpose(),u=H3(n,e),f=G3(r),h=new Float32Array(a.count*4),d=bn(),p=bn(),x=bn();for(let m=0;m<a.count;m++){d.fromBufferAttribute(a,m),p.copy(d).sub(o).applyMatrix3(c);let{x:g,y:S,z:C}=p,R=Math.abs(g),P=f.at(m),T=0;if(P===f.head){T=1;let v=xi(.04,.096,-S),A=xi(-.068,.008,C),B=1-xi(.009,.023,R),D=v*(1-xi(.012,.048,R)),O=(t.jaw-1)*v+(t.cheek-1)*(1-xi(.015,.062,Math.abs(S+.033)));x.set(g*O,-t.chin*D,t.chin*D+(t.nose-1)*Math.max(0,C-.018)*B*(1-xi(.03,.05,Math.abs(S+.032)))+t.brow*(1-xi(.006,.021,Math.abs(S-.02)))),d.addScaledVector(x.applyMatrix3(l),A*xi(-.142,-.112,S))}else if(P===f.cloth){T=2,p.copy(u(d));let v=(1-xi(.12,.22,Math.abs(p.y+.09)))*(1-xi(.16,.25,Math.abs(p.x)))*(1-xi(.13,.21,p.z)),A=.0028*Math.sin(162*p.y+19*p.x+1.5*Math.sin(44*p.x));x.set(p.x*(t.build-1),0,A),d.addScaledVector(x.applyAxisAngle(Jm,px[e][1]*Math.PI/180),v)}else e==="sit"&&P.count>550&&P.at.z>.32?(T=5,q3(d,P.at.y<.3?1:0,t.fingerCurl)):P.count>500&&P.count<1300&&e!=="slump"?T=5:P.count<100&&Math.abs(S)<.042&&R<.068&&C>-.02&&(T=3,x.copy(P.at).sub(o).applyMatrix3(c).y>.014&&d.addScaledVector(x.set(0,0,-.022).applyMatrix3(l),1));a.setXYZ(m,d.x,d.y,d.z),h.set([p.x,p.y,p.z,T],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new cn(h,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:bn(...t.eyes)},mouthMap:{value:bn(...t.mouth)},complexion:{value:bn(...t.skin)},crop:{value:bn(...t.hair)},hairline:{value:t.hairline},fabric:{value:bn(...t.shirt)}}),s.needsUpdate=!0}function mx(n,e={},t=n.material.uniforms.portrait?.value){let i=$m.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new Ue(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),jm(o,i.pose,{...kf,...e},t),o}var{sin:wn,cos:X3,exp:nr,random:is,max:Y3,min:d4,PI:eo,abs:p4}=Math,Rn=(n,e,t)=>new V(n,e,t),gx=["lean","sit","fallen","slump"],E={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Rn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Rn(4.42,-1.22,-1.46),beamAim:Rn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Rn(0,0,0),moveTo:Rn(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:Rn(5.6,1.1,-1.5),medicAim:Rn(4.3,.07,-2.25),jump:0},Oc={lean:Rn(),sit:Rn()},pn={},zf=[];async function Gf(n,e={}){if(!Of[n])throw Error("Unknown recruit pose");if(!await hl())throw Error("Character assets unavailable");let t=j[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await ac(e.texture,()=>{}):void 0;return mx(t,e,i)}var hl=()=>E.ready||=Promise.all([z1(),ac(kf.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(zf=n,Z3(e),E.ok=!0,!0)).catch(n=>(console.warn("hut",n),E.ready=null,!1));function ns(n,e){return n.layers.set(1),n.frustumCulled=!1,$e.add(n),pn[e]=n,n}var ll=(n,e)=>Mn(n,e,{transparent:!0,depthWrite:!1,blending:Vr});function Z3(n){for(let o of zf)j[o].layers.set(1),j[o].visible=!0;It.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-eo/2],[-24,0,eo/2],[0,26,eo]]){let u=new Ue(Nt(90,40),sc(-1));u.position.set(o,6,l),u.rotation.y=c,ns(u,"sky"+c)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,c]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let u=new Ue(Nt(c,7),ll(o<-3?e.replace("i<3","i<2"):e,{dense:{value:l}}));u.position.set(0,2.6,o),ns(u,"rain"+o)}let t=new Ue(Nt(9,7),ll(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=eo/2,t.position.set(7.5,2.4,-2),ns(t,"rainside");let i=Af();Cc(i.material),Cc(i.head.material),ns(i,"stick"),i.head.layers.set(1),ns(new Ue(Nt(.13,.17),ll("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),ns(new Ue(Nt(.05,.05),ll("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new Ue(iT(.053,.015,.036),dn({tex:Jr(nT()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,ns(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,u]of s){let f=new Ue(Nt(2.6*u,2.6*u),ll("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),ns(f,"camp"+o).face=!0}ns(K3(),"beads").visible=!1;let a=new Ue(Nt(.07,.07),ll("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-eo/2,ns(a,"lens");for(let o of["lean","sit"]){let l=j["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}j.extra.userData.far=j.extra.position.clone(),j.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(Of)){let c=j[o==="door"?"fig_ravi":"ravi_"+o];if(n&&jm(c,o,kf,n),o==="slump"||o==="door")continue;let u=c.material;u.defines.RAVI=u.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:h,axes:d}=Km(l);Object.assign(u.uniforms,{eyeMid:{value:f},neck:{value:h},faceAxes:{value:d},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(j).filter(o=>o.material===j.ravi_slump.material).length>1&&(j.ravi_slump.material=j.ravi_slump.material.clone()),j.ravi_slump.material.defines.SOAKED=1,j.ravi_slump.material.needsUpdate=!0,Q3(j.ravi_sit.geometry,xx(j.ravi_sit.geometry,[.432,.15,.44])),xx(j.ravi_slump.geometry,[-.346,-.048,-.21]),Oc.lean.set(..._x.lean),Oc.sit.set(..._x.sit)}var J3=.07,vx=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var $3=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(vx[0],-1)+e(vx[1],1))/2},cl=64,Vf=[],Bc=[[0,1,0],[0,-1,0]],kc=8;for(let n=0;n<kc;n++)Bc.push([Math.cos(n*eo*2/kc),0,Math.sin(n*eo*2/kc)]);function K3(){let n=Bc.length,e=new Float32Array(cl*n*3),t=new Float32Array(cl*n*3),i=new Uint8Array(cl*n*4),r=[];for(let a=0;a<cl;a++){let o=3.72+1.12*((a+is()*.8)/cl),l=a%2?1:-1,c=.0032+is()*.0042,u=a%3?[112,126,136]:[84,72,55];Vf.push({x:o,z:$3(o)+l*(.03+is()*is()*.1),r:c,long:.85+is()*.5,v:.45+is()*.75,y:0,dy:0}),Bc.forEach((f,h)=>{t.set(h>1?[f[0]*.8,.6,f[2]*.8]:f,(a*n+h)*3),i.set([...u.map(d=>d*(h?.58:1)),255],(a*n+h)*4)});for(let f=0;f<kc;f++){let h=a*n+2+f,d=a*n+2+(f+1)%kc;r.push(h,a*n,d,d,a*n+1,h)}}let s=new Ue(Yn(e,t,new Float32Array(cl*n*2),i,new Uint16Array(r)),dn({vcol:!0,live:1}));return Cc(s.material),wx(s),s}function wx(n){let e=n.geometry.attributes.position,t=Bc.length;Vf.forEach((i,r)=>Bc.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,J3+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function j3(n){let e=pn.beads;if(!e?.visible)return;if(E.jump){for(let i of Vf){let r=Math.abs(i.x-4.36);i.dy=Y3(i.dy,i.v*E.jump*nr(-r*1.7))}E.jump=0}let t=!1;for(let i of Vf)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&wx(e)}var Sx={sit:!0,lean:!0,fallen:!0};function xx(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let d=0;d<r;d++){let p=[0,1,2].map(x=>Math.round(t[d*3+x]*2e3)).join();a.has(p)||(a.set(p,o.length),o.push(o.length)),s[d]=a.get(p)}let l=d=>{for(;o[d]!==d;)d=o[d]=o[o[d]];return d};for(let d=0;d<i.length;d+=3){let p=l(s[i[d]]);o[l(s[i[d+1]])]=p,o[l(s[i[d+2]])]=p}let c=1,u=0;for(let d=0;d<r;d++){let p=Math.hypot(t[d*3]-e[0],t[d*3+1]-e[1],t[d*3+2]-e[2]);p<c&&(c=p,u=l(s[d]))}let f=[],h=[];for(let d=0;d<i.length;d+=3)(l(s[i[d]])===u?h:f).push(i[d],i[d+1],i[d+2]);return i.set([...f,...h]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:s,par:o,rest:f}}function Q3(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let p=0;p<t;p++)a[i[p]]=Rn(e[p*3],e[p*3+1],e[p*3+2]);let c=new Map;for(let p=0;p<s.length;p+=3)for(let x=0;x<3;x++){let m=i[s[p+x]],g=i[s[p+(x+1)%3]],S=Math.min(m,g)*65536+Math.max(m,g);c.set(S,(c.get(S)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let u=[],f=Rn(.43,.24,.305);for(let[p,x]of c)if(x===1)for(let m of[p%65536,p/65536|0])a[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,u.push(m));for(;u.length;){let p=u.shift();for(let x of o.get(p)){let m=l[p]+a[p].distanceTo(a[x]);m<l[x]-1e-6&&m<.34&&(l[x]=m,u.push(x))}}let h=n.attributes.prop,d=h.array;for(let p=0;p<t;p++)d[p*4+3]=255*dt((.3-l[i[p]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(p=>!p).length}var eT=Rn(.35,.32,.07),Qm=Rn(.314,-.275,.909),Mx=Rn(.32,.585,.74).normalize(),Bf=Qm.clone().cross(Mx).normalize(),yx=Math.acos(Qm.clone().normalize().dot(Mx)),tT=(n,e)=>{let t=j["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function to(n,e){let t=j.ravi_sit,i=t.material.uniforms.offer.value;i[0]=Bf.x,i[1]=Bf.y,i[2]=Bf.z,i[3]=yx*n,tT("sit",e);let r=Qm.clone().normalize().applyAxisAngle(Bf,yx*n);return t.updateMatrixWorld(),{at:eT.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var _x={lean:[.31,.895,.23],sit:[.3,.99,.31]};function nT(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function iT(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,u,f,h,d,p,x,m],g)=>{let S=Rn(f,h,d).cross(Rn(p,x,m)).normalize(),C=g===2||g===3;for(let[R,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*R+p*P,c+h*R+x*P,u+d*R+m*P),s.push(S.x,S.y,S.z),a.push(C?R+.5:.5+R*.02,C?P+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),Yn(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function ea(n){E.on=n,M.hut=n?E.expo:0,ae.layers.set(n?1:0),ae.far=60,ve.bare.value=n?1:0,ve.lampAt.value.set(1.162,1.07,.292),It.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Fe.it.on=Fe.ravi.on=!1,ve.gap.value=0)}function Ti(n){if(E.pose=n,E.voice=null,E.glance=E.nod=E.tilt=E.brow=E.smile=E.clasp=0,E.arm=-.12,E.blinkAt=Zt+1.35,E.shiftAt=Zt+.6,E.eyeX=E.eyeY=0,E.curl=E.curlTo=E.lift=E.liftTo=0,E.seek=!1,E.move.set(0,0,0),E.moveTo.set(0,0,0),Sx[n]){let e=j["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&to(0)}}function rT(n){let e=j["ravi_"+E.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=E.pose==="fallen",o=E.pose==="sit",l=Zt-E.blinkAt;i[0]=dt(l/.065)*(1-dt((l-.075)/.115)),l>.19&&(E.blinkAt=Zt+(a?1.2:2.4)+is()*2.6),Zt>=E.shiftAt&&(E.shiftAt=Zt+.55+is()*1.8,E.eyeX=(is()-.5)*.003,E.eyeY=(is()-.7)*.002);let c=1-nr(-n*4.6),u=1-nr(-n*21),f=E.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-nr(-n*(f>i[1]?32:16))),i[2]+=(E.brow+.32*f-i[2])*c,i[3]+=(E.smile-i[3])*c,s[0]+=(E.eyeX+St(E.glance-t[0],-.4,.4)*.007-s[0])*u,s[1]+=(E.eyeY-.008*E.nod-s[1])*u,t[0]+=(E.glance+.02*wn(Zt*1.6)-t[0])*c,t[1]+=(E.nod+.017*wn(Zt*2.3)+.044*i[1]-t[1])*c,r[0]+=(E.arm+.035*wn(Zt*1.9)-r[0])*(1-nr(-n*3.2)),r[1]+=((E.clasp?.05:.52+.27*wn(Zt*4.3))-r[1])*c,r[2]+=(E.tilt+(a?.013:.009)*wn(Zt*1.23)-r[2])*c,a){let h=e.offer.value,d=1-nr(-n*(E.curlTo>E.curl?15:7));E.curl+=(E.curlTo-E.curl)*d,E.move.lerp(E.moveTo,1-nr(-n*7)),h[0]=E.curl,h[1]=E.move.x+(E.seek?.022*wn(Zt*3.1):0),h[2]=E.move.y+(E.seek?.02+.016*wn(Zt*4.7+1):0),h[3]=E.move.z+(E.seek?.052*wn(Zt*2.3):0),E.lift+=(E.liftTo-E.lift)*(1-nr(-n*5))}if(o){let h=X3(r[0]),d=wn(r[0]);Oc.sit.set(.04+h*.297-d*.261,.36+d*.297+h*.261,.432),Oc.sit.applyQuaternion(j.ravi_sit.quaternion).add(j.ravi_sit.position)}}var sT=Rn(0,1,0),Tx=Rn(),bx=Rn(),aT=new Xt,Zt=0,no=(n,e,t)=>Tx.set(n,e,t).applyMatrix4(ae.matrixWorld).clone();function Ax(n){if(!E.on)return;Zt+=n;for(let i of gx){let r=j["ravi_"+i];if(r.visible=E.pose===i,r.visible&&r.userData.q){let s=.006*wn(Zt*1.3)+.003*wn(Zt*.53);r.rotation.set(s,r.userData.turn||0,.5*s),r.position.y=r.userData.y+.002*wn(Zt*1.3)}if(i==="fallen"&&r.visible){let s=.01*wn(Zt*2.1)+.006*wn(Zt*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+E.lift}}Sx[E.pose]&&rT(n),E.near?j.extra.position.set(-.35,-.12,-3.3):j.extra.position.copy(j.extra.userData.far),j.extra.visible=E.extra,j.hutphone.visible=E.handset,j.morningphone.visible=!E.handset,j.huttorch.visible=E.torch,pn.lens.visible=E.torch;for(let i in pn)i.startsWith("rain")&&(pn[i].visible=E.rain>.02);for(let i in pn)pn[i].face&&(pn[i].quaternion.copy(ae.quaternion),pn[i].visible=!E.morning);E.flame+=(E.flameTo-E.flame)*(1-nr(-n*(E.flameTo>E.flame?16:9)));let e=E.flame*(.9+.07*wn(Zt*19)+.05*wn(Zt*31+1)+.03*wn(Zt*47));M.L.lamp=M.T.lamp=0,ve.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),ve.lampAt.value.copy(E.at).add(Tx.set(.002*wn(Zt*23),.022,.002*wn(Zt*17))),pn.stick.visible=E.stick>0,pn.stick.visible&&(pn.stick.position.copy(E.base||=Rn(1,1,.5)),pn.stick.quaternion.setFromUnitVectors(sT,bx.copy(E.at).sub(E.base).normalize())),pn.flame.visible=E.flame>.02,pn.flame.position.copy(E.at).y+=.021,pn.flame.quaternion.copy(ae.quaternion),pn.box.visible=E.box,E.box&&(pn.box.position.copy(no(-.068,-.145-.2*(1-dt(E.boxK??1)),-.44)),pn.box.quaternion.copy(ae.quaternion).multiply(aT.setFromAxisAngle(bx.set(1,.25,.1).normalize(),.75)));let t=Oc[E.pose];E.ember+=(E.emberTo-E.ember)*(1-nr(-n*2.4)),pn.ember.visible=!!t&&E.ember>.02,t&&(pn.ember.position.copy(t),pn.ember.quaternion.copy(ae.quaternion),pn.ember.material.uniforms.k.value=E.ember*(.8+.2*wn(Zt*9))),E.beam+=(E.beamTo-E.beam)*(1-nr(-n*6)),ve.torch.value=(E.pose==="fallen"?.52:1)*E.beam*(.94+.06*wn(Zt*27)),ve.own.value=E.own?1:0,E.own||(ve.torchAt.value.copy(E.beamAt),ve.torchTo.value.copy(E.beamAim).sub(E.beamAt).normalize()),E.medic+=(E.medicOn-E.medic)*(1-nr(-n*4)),ve.medic.value=E.medic*(.96+.04*wn(Zt*21)),ve.medicAt.value.copy(E.medicAt),ve.medicTo.value.copy(E.medicAim).sub(E.medicAt).normalize(),j3(n);for(let i of gx)j["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);ve.amb.value.multiplyScalar(1.4),M.hut=E.expo,ve.gap.value=0}var zc=()=>{let n=ae.layers.mask,e={};ae.layers.set(1);for(let t of zf)e[t]=j[t].visible,j[t].visible=!0;Xn.compile($e,ae),Xn.render($e,ae);for(let t of zf)j[t].visible=e[t];ae.layers.mask=n};var{sin:Ex,cos:Rx,PI:io,exp:Cx,abs:_4,min:b4,max:w4}=Math,Ee={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},Hf=(n,e)=>dn({tex:Jr(n),pic:!0,live:1,probe:e});function Ix(n,e,t,i){let r=new li,s=.86,a=2.03,o=n*2.985,l=[.05,.16,.3],c=new Ue(Nt(s+.16,a+.09),Hf(i,l));c.position.set(o,(a+.09)/2,e),c.rotation.y=-n*io/2,$e.add(c);let u=new Ue(Nt(s,a),Hf(t,l));return u.position.set(-s/2,a/2,0),r.add(u),r.position.set(o-n*.012,0,e-n*s/2*-1),r.rotation.y=-n*io/2,$e.add(r),r.leaf=u,r.jamb=c,r.base=r.rotation.y,r}var oT=`float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function Px(n,e,t,i,r){let a=[],o=[],l=[],c=[];for(let h=0;h<=28;h++){let d=h/28*2*io;for(let p of[0,e])a.push(Ex(d)*n,p,Rx(d)*n),o.push(Ex(d),0,Rx(d)),l.push(h/28,p/e);if(h){let p=h*2;c.push(p-2,p,p-1,p-1,p,p+1)}}let u=h=>new Float32Array(h),f=new Ue(Yn(u(a),u(o),u(l),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(c)),Hf(t,i));if(r){let h=new Ue(Nt(n*2,n*2),Hf(r,i));h.rotation.x=-io/2,h.position.y=e*.84,f.add(h),f.top=h}return f}function Lx(){Ee.third=Ix(-1,1.36,sm(!0),am()),Ix(1,1.46,sm(!1),am());let n=new Ue(Nt(.86,2.03),Mn(oT));n.position.set(-2.976,1.015,1.36),n.rotation.y=io/2,n.visible=!1,$e.add(n),Ee.out=n,Ee.sun=new Ue(Nt(2.3,1.5),Mn("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:Vr})),Ee.sun.rotation.x=-io/2,Ee.sun.position.set(-1.8,.012,1.36),Ee.sun.renderOrder=2,Ee.sun.visible=!1,$e.add(Ee.sun);let e=Ee.tin=Px(.068,.15,fv(),[.1,.1,.35],dv());e.position.set(-.93,1.553,.42),e.rotation.y=-.95,$e.add(e);let t=Ee.lidMesh=Px(.07,.014,om(),[.12,.1,.35],om(!0));e.add(t),t.position.y=.148,Ee.boots=new li;for(let[r,s]of[[0,.12],[.15,-.05]]){let a=new Ue(j.strayboot.geometry,dn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));a.position.set(r,0,0),a.rotation.y=1.45+s,Ee.boots.add(a)}Ee.boots.position.set(1.18,0,1.8),$e.add(Ee.boots),Ee.boots.visible=!1,Ee.stain=new Ue(Nt(1.55,.66),Mn(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),Ee.stain.rotation.x=-io/2,Ee.stain.position.set(2.02,.578,2.52),Ee.stain.renderOrder=2,Ee.stain.visible=!1,$e.add(Ee.stain);let i=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];Ee.wire=new li;for(let r=1;r<i.length;r++){let s=ne(...i[r-1]),a=ne(...i[r]),o=a.clone().sub(s),l=Tf([[0,0,0],[0,o.length(),0]],.0052,[70,66,60]);l.position.copy(s),l.quaternion.setFromUnitVectors(ne(0,1,0),o.normalize()),Ee.wire.add(l)}$e.add(Ee.wire),Ee.drop=new Ue(Nt(.006,.02),Mn("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:Vr})),Ee.drop.visible=!1,$e.add(Ee.drop)}function e0(){Object.assign(Ee,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),Ee.third.rotation.y=Ee.third.base,Ee.third.k=0,Ee.out.visible=!1,Ee.wire.visible=!0,Ee.drop.visible=!1,Ee.boots.visible=!1,Ee.tin.visible=!0,Ee.stain.visible=!1}var Dx=(n,e,t)=>{Ee.falling={at:n.clone(),v:0,y:e,done:t}};function Nx(n,e){if(!Ee.third)return;let t=Ee.third;t.k=(t.k||0)+(Ee.thirdTo-(t.k||0))*(1-Cx(-n*2.2)),t.rotation.y=t.base+t.k*1.75,Ee.out.visible=t.k>.01;let i=ve.dawn.value>.95?t.k:0;Ee.sun.visible=i>.02,Ee.sun.material.uniforms.k.value=i,Ee.lid+=(Ee.lidTo-Ee.lid)*(1-Cx(-n*7)),Ee.lidMesh.position.set(.1*Ee.lid,.143+.1*Ee.lid,.1*Ee.lid),Ee.lidMesh.rotation.z=-.9*Ee.lid,Ee.lidMesh.visible=Ee.lid<.8;let r=Ee.falling;r&&(r.v+=9.8*n,r.at.y-=r.v*n,Ee.drop.visible=!0,Ee.drop.position.copy(r.at),Ee.drop.quaternion.copy(e.quaternion),r.at.y<=r.y&&(Ee.falling=null,Ee.drop.visible=!1,r.done?.()))}var{atan2:ao,hypot:Xf,max:kx,min:Ox,abs:Bx,exp:ro,sin:Vc,PI:so,random:lT}=Math,Ux=(n,e,t)=>kx(e,Ox(t,n)),qf=n=>(n%=2*so,n>so?n-2*so:n<-so?n+2*so:n),F={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:ne(0,0,0)},ta,na,Gc=ne(.21935,.70285,.2398),zx=ao(.727,.687);async function Fx(){let n=await Gf("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,$e.add(n),n}async function oo(){if(F.ok)return!0;ta=await Fx(),na=await Fx();let n=na.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let s=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,a=Xf(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);s>.585&&a<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(cT(e,i)),na.children.forEach(r=>{r.visible=!1}),F.ok=!0}function cT(n,e){let t=new Map,i=[],r=u=>{let f=[n.getX(u),n.getY(u),n.getZ(u)].map(h=>Math.round(h*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},s=u=>{for(;i[u]!==u;)u=i[u]=i[i[u]];return u},a=e.map(r);for(let u=0;u<a.length;u+=3)i[s(a[u])]=s(a[u+1]),i[s(a[u+1])]=s(a[u+2]);let o=0,l=9;for(let u=0;u<e.length;u++){let f=Xf(n.getX(e[u])-Gc.x,n.getY(e[u])-Gc.y,n.getZ(e[u])-Gc.z);f<l&&(l=f,o=s(a[u]))}let c=[];for(let u=0;u<e.length;u+=3)s(a[u])===o&&c.push(e[u],e[u+1],e[u+2]);return c}var hT=new Ft,uT=new Ft;function fT(n){let e=ne(.684,.092,-.724).normalize(),t=ne(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=ne(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),s=ne(1,.2,0),a=s.cross(r).normalize(),o=r.clone().cross(a).normalize();na.quaternion.setFromRotationMatrix(uT.makeBasis(a,o,r).multiply(hT.makeBasis(e,t,i).invert())),na.position.set(2.6,.775,2.49).sub(Gc.clone().applyQuaternion(na.quaternion))}function dT(){let n=F.state,e=j.ravishape;j.ravicover.visible=j.kitbag.visible=!1,e.visible=n==="lie",j.ravioff.visible=n!=="lie",Ee.stain.visible=n!=="lie",n==="lie"&&(Ks(e,.235),e.scale.y=.8,e.position.y=.51)}function sn(n,e={}){Object.assign(F,{state:n,boy:!1,follow:!0,eyes:1,turned:0,stare:0,gain:.5,bright:0},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),F.lids=1-F.eyes,F.turn=F.turned,F.ok&&(dT(),n==="sit"&&(ta.rotation.y=F.yaw=ao(ae.position.x-F.x,ae.position.z-F.z)-zx),n==="stand"&&e.yaw==null&&(F.yaw=n0())),Ee.boots.visible=n==="lie",F.unseen=0,Yf(0)}var n0=()=>ao(ae.position.x-F.x,ae.position.z-F.z),Vn=()=>F.state==="stand"?ne(F.x+Vc(F.yaw)*.1,F.boy?1.5:1.45,F.z+Math.cos(F.yaw)*.1):F.state==="sit"?Gc.clone().applyMatrix4(ta.matrixWorld):ne(2.6,.82,2.49),t0=new V,Wf=new V;function Jt(n=1.12){if(F.state==="gone")return!1;t0.set(0,0,-1).applyQuaternion(ae.quaternion);let e=Vn();Wf.copy(e).sub(ae.position);let t=Wf.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(ae.fov*so/360)*ae.aspect);return Bx(qf(ao(Wf.x,Wf.z)-ao(t0.x,t0.z)))<r*n+i}function Yf(n){if(!F.ok||M.stay)return;let e=F.state;F.unseen=Jt()?0:F.unseen+n,F.time=(F.time||0)+n,ta.visible=e==="sit",na.visible=e==="lie",Fe.ravi.on=e==="stand"&&!F.boy,Fe.it.on=e==="stand"&&F.boy,!F.stare&&F.eyes&&F.time>(F.blinkAt||0)&&(F.blinkAt=F.time+2.4+lT()*3.5);let t=F.stare?9:F.time-(F.blinkAt||0)+.2,i=t>0&&t<.2?Vc(t/.2*so):0;F.lids+=(1-F.eyes-F.lids)*(1-ro(-n*9));let r=F.voice?.energy?.()||0;if(F.mouth+=(r-F.mouth)*(1-ro(-n*(r>F.mouth?32:14))),e==="sit"||e==="lie"){let s=(e==="sit"?ta:na).material.uniforms,a=s.expression.value;if(a[0]=kx(F.lids,i),a[1]=F.mouth,a[2]=.12*F.mouth,a[3]=0,e==="sit"){ta.position.set(F.x,.565,F.z);let o=F.follow?qf(n0()-zx-ta.rotation.y):0;Bx(o)>.75&&(ta.rotation.y+=(o-Math.sign(o)*.75)*(1-ro(-n*1.2)));let l=Vn(),c=ao(ae.position.y-l.y,Xf(ae.position.x-l.x,ae.position.z-l.z)),u=s.gaze.value,f=n?1-ro(-n*(F.stare?7:2.6)):1;u[0]+=(Ux(F.follow?o:F.glance||0,-.8,.8)-u[0])*f,u[1]+=(Ux(F.follow?-c*.8:.22,-.4,.4)+.05*F.mouth-u[1])*f,s.gesture.value[0]=-.62+.02*Vc(F.time*1.3),s.gesture.value[2]=.02*Vc(F.time*.9)}else F.turn+=(F.turned-F.turn)*(1-ro(-n*2)),fT(F.turn)}if(e==="stand"){if(F.to){let a=F.to[0]-F.x,o=F.to[1]-F.z,l=Xf(a,o),c=Ox(l,n*(F.speed||.55));l>.01?(F.x+=a/l*c,F.z+=o/l*c,F.stride=(F.stride||0)+c,F.yaw+=qf(ao(a,o)-F.yaw)*(1-ro(-n*6)),F.stride>.42&&(F.stride=0,F.onStep?.())):(F.to=null,F.arrived?.())}else F.follow&&(F.yaw+=qf(n0()-F.yaw)*(1-ro(-n*(F.stare?5:1.6))));let s=F.boy?Fe.it:Fe.ravi;Object.assign(s,{x:F.x,z:F.z,yaw:F.yaw,y:F.y||0,lit:1,warm:0,rx:(F.stoop||0)*Math.cos(F.yaw),rz:-(F.stoop||0)*Vc(F.yaw),gain:F.boy?F.bright||.24:F.gain||.5})}}function ia(){Object.assign(F,{state:"gone",to:null,voice:null,stare:0,boy:!1,stoop:0}),F.ok&&Yf(0)}var ul=(n,e,t=.55)=>new Promise(i=>{F.speed=t,F.to=[n,e],F.arrived=()=>{F.arrived=null,i()}});var Vx={h_light:"Eh, Lee. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Lee!",h_lee2:"LEE!",s_count:"Five. Six. Seven.",s_here:"Lee! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Tan.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Lee.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Lee. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Lee? Lee! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Lee, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Lee. That\u2019s my voice.",p_notme:"Lee, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please.",p_nomore:"Lee. No more questions. Please.",p_listen:"Lee. Listen to me.",i_listen:"Lee. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Lee? You still there?",i_sleep:"Good. Sleep.",p_weak:"Lee. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Lee. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Lee.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the jeep! Range road, all the way round!",s_who:"Lee. Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Lee. At the track. You looked first, or you said first?",y_said2:"I said first, Sergeant. Then I looked.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Lee, with me!",m_eat:"Lee, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Lee. Who did he call?",s_go:"Lee, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Lee! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var Jf=[1.95,.75,2.55],Hc=[1.72,.88,.24],$f=0,Zf=()=>pe.now>=$f,Gx=()=>{$f=0};async function Cn(n,e,t,i=.3){for(;!Zf();)await et(Zf);let r=G(n,t),s=r.len||1.5;return $f=pe.now+s+i,Yt(Vx[n],e,s+.7),r}var $t=async(n,e=.3)=>{let t=await Cn(n,"You",{via:"head",g:1,wet:.35},e);await N(t.len+e)},lt=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Cn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await N(r.len+t)};async function i0(n,e=.5,t={}){if(!M.held)return!1;let i=await Cn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!M.held)return i.stop(),!1;let r=await et(()=>!M.held,i.len+e);return r&&(i.stop(),$f=pe.now),!r}async function Hx(n,e,t){for(await N(Math.random()*3);;)if(t()){let i=G("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});_.breaths.push(i),await N(i.len+.3+Math.random()*1.4)}else await N(.4)}var Wx=()=>{for(let n of _.breaths)n.stop(.25);_.breaths=[]},lo=async(n,e)=>{await N(n),e()};var Ke={on:!1,x:.1,y:1.45,z:-.7,k:0},Bi;function qx(n){Bi||(Bi=new Ue(Nt(3.4,3.4),Mn("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:Vr})),Bi.frustumCulled=!1,Bi.visible=!1,Bi.layers.enable(1),$e.add(Bi)),Ke.k+=((Ke.on?1:0)-Ke.k)*(1-Math.exp(-n*9)),Bi.visible=Ke.k>.01,Bi.visible&&(Bi.position.set(Ke.x,Ke.y,Ke.z),Bi.quaternion.copy(ae.quaternion),Bi.material.uniforms.k.value=Ke.k*(.93+.07*Math.sin(pe.now*23)))}var Xx=()=>{Ke.on=!1,Ke.k=0,Bi&&(Bi.visible=!1)};var{random:Kf,hypot:pT,min:s0,max:Wc,PI:mT,sin:a0,abs:Yx}=Math,Zx=ne(0,1,0),ra=[.2,1,.15],ze={};async function Un(n,e=.45,t={}){let i=await Cn(n,"Ravi",{at:ze.voice||ra,g:2.1,wet:.15,ref:1.2,face:!!E.pose,...t},e);E.voice=i,await N(i.len+e),E.voice=null}var Ai=async(n,e=.35)=>{let t=await Cn(n,"You",{via:"head",g:1},e);await N(t.len+e)},o0=(n,e=!0)=>{ve.flash.value=n,N(.1).then(()=>{ve.flash.value=n*.75}),N(.22).then(()=>{ve.flash.value=Wc(ve.flash.value,n*.9)}),e&&G("thunder"+(Kf()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Jx=n=>{Object.assign(M.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},r0=()=>no(-.068+.03*ze.k,-.132+.007*ze.k,-.43);function gT(){let n=()=>(ze.lit?ne(-.42,.9,-.05):ne(-.92,.34,-.12)).normalize().transformDirection(ae.matrixWorld);E.stick=1,un(()=>{let e=E.at.clone().addScaledVector(n(),-.046);return E.base=e,{at:e,up:ze.lit?ne(.75,.55,.35).transformDirection(ae.matrixWorld):ne(-.3,1,.2),sx:ze.lit?.44:.3,sy:ze.lit?-.56:-.46,sz:ze.lit?-.12:-.02}},"pinch","i")}var vT=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!ze.strike||(i=Wc(i,Math.hypot(s-n.x0,a-n.y0)/e),ze.k=.8-1.65*St(i),!r&&i>.18&&(r=!0,G("strike",{at:[.95,.95,.45],g:1,rate:.95+Kf()*.1}),Be(10)),i>=1&&(t=!0,ze.struck=!0))},up(s){t||!ze.strike||(ze.k=.8,!(s?.cancelled||!r)&&(ze.tries++,E.flame=.95,Be(12),zt("Swipe farther across the box",1/0)))}}};Qs([{id:"strike",when:()=>E.on&&ze.strike,hit:()=>.001,grab:vT},{id:"draw",when:()=>E.on&&ze.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=tl(s),o=Fa(a);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(ze.pick>=0||t[i]>86)return ze.pick<0&&zt("Touch either red match head",1/0),{move(){},up(){}};ze.pick=i,xT(i),Be(8),Ht();let r=s=>{ze.pulled=Wc(ze.pulled,s),Se.pull[i]=ze.pulled};return ze.pulled=0,Se.pull[1-i]=0,{move(s,a){ze.draw&&r(St(pT(s-n.x0,a-n.y0)/s0(96,innerHeight*.13),0,.98))},async up(s){if(ze.draw){if(s.cancelled){Se.pull[i]=ze.pulled=0,ze.pick=-1,Nn(),zt("Touch either red match head",1/0);return}for(;ze.draw&&ze.pulled<1;)r(s0(1,ze.pulled+.08)),await N(.03)}}}}}]);async function jf(){for(let o in ze)delete ze[o];Object.assign(ze,{k:.8,tries:0}),_.phase="hut";let n=hl(),e=!1;if(await gi("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await et(()=>e,14),e!=="yes")return;zc(),ea(!0),Object.assign(E,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Ti("lean"),Jx({moon:.3,spill:.22}),Object.assign(M.L,M.T),hn("hut"),Qe("fan",0,.1),Qe("zinc",1,1.2),Qe("rain",.7,1),Qe("rainOut",0,.1),Qe("night",.8,1),w.onStep=()=>E.on&&G("mud"+(ze.step=((ze.step||0)+1)%3),{at:[w.p.x,.05,w.p.z],g:.9}),await Ut(0,1.8),await Te("My buddy Ravi and I told Sergeant we had to pee.",3.2),await Te("Goh watched our rifles. We took the short cut to the hut, to smoke.",4),await Un("h_light",.3),E.box=!0;for(let o=0;o<=12;o++)E.boxK=o/12,await N(.03);E.at.copy(r0()),ze.lit=!1,gT(),ze.strike=!0;let t=pe.now,i=!1;for(;!ze.struck;)E.at.copy(r0()),!i&&pe.now-t>1.6&&!ze.tries&&(i=!0,zt("Swipe across the box",1/0)),await et(()=>ze.struck,.001);ze.strike=!1,Ht(),G("flare",{at:[.9,1,.45],g:1.1}),Be([10,20,30]),E.flame=1.6,E.flameTo=1,ze.lit=!0,E.expo=2;let r=r0(),s=ne(.375,.925,.285);await N(.45);for(let o=1;o<=40;o++)E.at.lerpVectors(r,s,dt(o/40)).y+=.05*a0(o/40*mT),o===8&&(E.box=!1),await N(.028);await N(.35),E.emberTo=1,G("puff",{at:ra,g:.5,rate:1.5}),await N(1.1),E.emberTo=.5;let a=ne(.6,1,.33);for(let o=1;o<=24;o++)E.at.lerpVectors(s,a,dt(o/24)),await N(.03);G("puff",{at:ra,g:.8}),await Te("One match, two cigarettes. Two matches left in the box.",3.2),E.flameTo=.55,await N(.5),E.flame=0,E.flameTo=0,G("fizz",{at:[.6,1,.3],g:.8}),E.stick=0,Nn(),await N(.35),Ti(""),await N(.6),Ti("sit"),E.expo=2.5,G("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])M.tubeF=o,M.L.tube=M.T.tube=1,await N(.07);G("tap",{at:[-.3,.6,.5],g:.9}),await N(.4),M.tubeF=1,await N(.7),Qx(),E.smile=.35,E.tilt=.035,E.arm=-.22,E.brow=.3,E.glance=.38,w.grab||Mt(...j.hutphone.position.toArray(),1.3),Yt("(An old telephone on the wall. BUNK 44.)","",3,2),await N(1.4),await Ai("y_phone",.25),E.smile=.7,E.arm=-.5,await Un("h_phone",.5),E.glance=0,_T(),E.smile=0,E.brow=.5,E.tilt=-.07,await Te("Ravi was rubbing his right shoulder again.",2.8),await Te("It was his turn to carry the machine gun. But if the medic saw that shoulder, he couldn\u2019t go home for the weekend.",5.6),await Te("So I carried it the whole day.",2.6),await Ai("y_gun",.25),E.smile=.8,E.brow=-.2,E.tilt=.05,await Un("h_stupid",.7),E.smile=.35,E.brow=.5,E.nod=.1,await Un("h_thanks",.8),E.nod=0,E.emberTo=1,G("puff",{at:ra,g:.5}),await N(1),E.emberTo=.45,E.smile=.85,E.arm=-.5,await Un("h_sunday",.8),E.smile=.3,E.brow=.4,E.arm=-.3,await Un("h_door",.3),await Ai("y_dont",.3),E.tilt=.05,await Un("h_last",.4),await Ai("y_then",.3),E.smile=0,E.brow=.2,E.glance=.3,await Un("h_found",.6),E.glance=0,await Ai("y_look",.3),E.brow=.6,await Un("h_look",.5),await Ai("y_then",.3),E.arm=-.6,E.tilt=-.06,Qe("zinc",.55,1),Qe("night",.3,1),await Un("h_face",.8),await Ai("y_who",.3),E.smile=1,E.brow=.8,await Un("h_batch",.5),await Ai("y_third",.4),E.smile=.1,E.brow=.1,E.glance=-.42,await Un("h_third",.7),E.glance=0,await Ai("y_shut",.5),await $x(),await Kx(),await jx(),await ey()}async function $x(){ze.listening=!0,E.smile=.2,E.glance=-.42,Qe("zinc",.3,.5),Qe("rain",.25,.5),await vt("field",1),await N(.6),E.near=E.extra=!0,o0(1),Be(22),await N(.95),E.extra=!1,await N(.5),await Ai("y_people",.2),E.glance=-.3,await Un("h_where",.5),o0(.8),await N(1.3),E.near=!1,vt("talk",.9),E.glance=0,Qe("zinc",1,.8),Qe("rain",.7,.8),ze.listening=!1,await N(.8)}async function Kx(){E.smile=0,E.brow=.4,await Ai("y_plank",.3),E.glance=.6,await Un("h_twenty",.4),E.glance=0,await Te("The short cut was one plank over a deep drain. The rain was filling it up.",4),await Ai("y_first",.2),E.brow=-.3,await Un("h_first",.15),await Ai("y_you",.15),E.brow=.6,E.smile=.4,await Un("h_draw",.4),E.glance=-.8,E.arm=-.7,M.tubeF=.25,G("cloth",{at:ra,g:.6}),G("tap",{at:ra,g:.6,rate:1.9,delay:.7}),await Te("He turned away to break it.",2.4),M.tubeF=.7,E.glance=0}async function jx(){let n=ne(.62,.84,.16),e=0;E.glance=0,E.brow=.2,M.tubeF=.42,w.drawn=!1,vt("draw",1.5),Object.assign(Se,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Se.hold=()=>{let s=to(e,!0);Se.at.copy(s.at).addScaledVector(s.arm,-.018),Se.arm.copy(s.arm),Se.up.copy(s.arm).cross(Zx).normalize().lerp(Zx,1-e)},G("cloth",{at:ra,g:.5});for(let s=1;s<=24;s++)e=dt(s/24),await N(.03);await Te("He held out his fist. Two match heads.",2.4),ze.draw=!0,ze.pick=-1,ze.pulled=0,N(.6).then(()=>{ze.draw&&ze.pick<0&&zt("Pull out one match",1/0)}),await et(()=>ze.pulled>=1),ze.draw=!1,Ht(),w.drawn=!0;let t=ze.pick,i=tl(t);Se.show[t]=!1,Be(16),G("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=no(.015,-.024,-.38);E.at.copy(i),E.base=null,yT();for(let s=1;s<=20;s++)E.at.lerpVectors(i,r,dt(s/20)),await N(.03);Se.pull[1-t]=-.9,await N(.5),G("cloth",{at:ra,g:.4});for(let s=23;s>=0;s--)e=dt(s/24),await N(.03);await Te("Long. So I went first.",2.2),await Un("h_lucky",.3),await Te("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let s=1;s<=14;s++)E.at.lerpVectors(r,no(.12,-.42,-.3),dt(s/14)),await N(.03);E.stick=0,Nn(),G("cloth",{via:"head",g:.3}),Se.show=[!1,!1],Se.on=!1,Se.k=0,Se.hold=null,to(0),await vt("hut",1.2)}var xT=n=>un(()=>({at:tl(n).add(ne(0,.001,0)),up:ne(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),yT=()=>{E.stick=1,un(()=>{let n=ne(-.3,.95,.05).normalize().transformDirection(ae.matrixWorld);return E.base=E.at.clone().addScaledVector(n,-.046),{at:E.base,up:ne(1,.25,.35).transformDirection(ae.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},_T=()=>{w.grab||Mt(.19,.99,.2,1.25)};async function Qx(){for(;E.on&&E.pose==="sit"&&M.T.tube&&(await N(5+Kf()*6),!!M.T.tube);)ze.listening||(M.tubeF=.25,await N(.07),M.tubeF=1,await N(.09),M.tubeF=.5,await N(.05),M.tubeF=1)}async function ey(){G("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),Yt("(A whistle, from the track.)","",2,2),E.smile=0,E.brow=-.6,E.glance=.65,await N(1.1),w.grab||Mt(4,1.1,-5,1.6),await lt("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),M.T.tube=0,M.tubeF=0,G("torch",{at:[-.3,.6,.5],g:.9}),E.emberTo=E.ember=0,E.torch=!1,Ti(""),ze.phase="cross",w.breath=2.4,E.expo=3,await vt("hutout",1.1),Qe("zinc",.35,.6),Qe("rain",1.6,.4),E.beamAt.set(3.6,1.35,-2.1),E.beamAim.set(4.3,.05,-2.3),E.beamTo=1.4,await Te("Ravi was right behind me.",2),await vt("plank",1.4),G("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await vt("across",1.5),o0(1.2,!1),G("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let e of[3.2,2.4,2.9,1.7])ve.flash.value=e,await N(.09);G("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Yt("(Behind you, wood snaps.)","",2.4,2),w.shake=.5,Be([30,40,60]),E.beamTo=0,await N(1.1),ze.voice=[4.1,-.7,-1.9],await Un("h_lee1",.6,{g:2.4,ref:1.8}),zt("Drag to look back",3);let n=pe.now;await et(()=>Math.abs(w.ox)>1.2,2.6),Math.abs(w.ox)>1.2&&await Te("I couldn\u2019t see anything. Only white.",1.9),await Un("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),Ht(),vt("flee",9),await Te("I heard him. Both times.",2.6),await Te("I told myself it was only thunder. I told myself he was shouting at me to run.",4.4),await Te("I was scared. So I ran.",2.4),ki(.2,.6),await bT()}var fl;function l0(n){if(!n){fl?.forEach(r=>{r.visible=!1});return}if(!fl){let r=Mn("void main(){vec3 n=normalize(N),v=normalize(eye-P);float r=pow(1.-abs(dot(n,v)),2.5);o=vec4(vec3(.010,.013,.017)+vec3(1.,.93,.78)*r*.05,1.);}");fl=[0,1,2,3].map(s=>{let a=new Ue(j.fig_ravi.geometry,r),o=new Ue(new Us(.035,.98,.07),r);return o.position.set(s%2?.24:-.24,1.05,.16),o.rotation.set(.25,0,s%2?.5:-.5),a.add(o),a.traverse(l=>{l.layers.set(1),l.frustumCulled=!1}),$e.add(a),a})}let e=ne(Ke.x-w.p.x,0,Ke.z-w.p.z).normalize(),t=ne(-e.z,0,e.x);fl.forEach((r,s)=>{let a=[[2,-.42],[2.5,.4],[2.9,-.1],[3.2,.72]][s];r.visible=!0,r.userData={d:a[0],s:a[1],off:[2.1,3,3.8,5.2][s],f:e,sd:t,base:w.p.clone()},r.rotation.y=Kf()*6});let i=pe.now;(async()=>{for(;fl[0].visible;){let r=pe.now-i;fl.forEach((s,a)=>{let o=s.userData,l=Wc(0,r-o.off),c=o.base.clone().addScaledVector(o.f,o.d+l*1.6).addScaledVector(o.sd,o.s+l*(o.s<0?-.5:.5));s.position.set(c.x,-Wc(0,.1-Yx(a0(r*1.3+a))*.1)+(l?Yx(a0(l*8))*.03-.34*s0(1,l*1.2):0),c.z),s.visible=a===0||l<2.2,a===0&&l>2.2&&(s.position.y=-9),s.rotation.y+=((l?Math.atan2(o.f.x,o.f.z):Math.atan2(o.f.x,o.f.z)+(a%2?1.4:-1.4))-s.rotation.y)*.08,s.rotation.x=l?.16:.08}),await N(.03)}})()}async function bT(){for(let r=0;r<7;r++)G("mud"+r%3,{via:"head",g:.7,delay:r*.27});await Ut(1,.5),await N(1.5),ze.voice=null,hn("track"),Ke.on=!0,Object.assign(Ke,{x:w.p.x+4.4,y:1.62,z:w.p.z-.9}),Ke.k=1,l0(!0);for(let r=0;r<4;r++)G("clack",{at:[w.p.x+1.4,.4,w.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await Ut(0,.6),Yt("(The track. Everybody is grabbing his rifle.)","",2.4,2),await N(1.2);let n=[w.p.x+2.2,1.6,w.p.z-.5];await lt("s_count",n,.15,{ref:3}),Be(12),await lt("s_here",n,.1,{ref:3}),ki(0,1),await Te("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await et(()=>e,6),e||await lt("s_here",n,.1,{ref:3})})(),await Bn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"}]),e=!0,_.lied=!0,Be(20),await Ai("y_here",.25),Rt(.35,.3),Object.assign(Fe.ravi,{on:!0,x:w.p.x-.98,z:w.p.z-.16,yaw:1.4,y:0,lit:1.4,warm:0,gain:.62,rx:0,rz:0}),j.fig_ravi.layers.enable(1),M.stay=!0,M.beam=null,G("mud1",{at:[w.p.x-.9,.1,w.p.z-.1],g:1}),zt("Turn around",1/0);let i=()=>{let r=w.yaw+w.ox,s=Math.atan2(-(Fe.ravi.x-w.p.x),-(Fe.ravi.z-w.p.z));return Math.cos(r-s)>.86};await et(i,5)||Mt(Fe.ravi.x,1.45,Fe.ravi.z,1.5),await et(i,4),Ht(),Be([14,60,14]),Fe.ravi.yaw=Math.atan2(w.p.x-Fe.ravi.x,w.p.z-Fe.ravi.z),E.beamAt.set(w.p.x+.9,1.75,w.p.z-.5),E.beamAim.set(Fe.ravi.x,1.42,Fe.ravi.z),E.beamTo=1.1,await N(.9),Yt("(Ravi. Soaking wet. He reaches past you and takes the last rifle.)","",3.2,0),G("cloth",{at:[Fe.ravi.x,1,Fe.ravi.z],g:.8}),G("clack",{at:[w.p.x+.3,.6,w.p.z],g:.8,rate:.8,delay:1}),await N(2.9),await lt("s_eight",n,.2,{ref:3}),Rt(1,1),await Ut(1,.8),l0(!1),j.fig_ravi.layers.disable(1),Fe.ravi.on=!1,M.stay=!1,Ke.on=!1,Ke.k=0;for(let r=0;r<8;r++)G("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});Qf(),await N(1.4)}var ty=()=>{l0(!1),E.on&&Qf()};function Qf(){Se.hold=null,Se.on=!1,Se.k=0,ea(!1),w.onStep=null,w.breath=1,er(null),Nn(),E.stick=0,E.box=!1,E.near=E.extra=!1,E.beam=E.beamTo=0,M.tubeF=1,Ti(""),Qe("zinc",0,.4),Qe("rain",1,.6),Qe("rainOut",1,.4),Qe("night",1,.6),Qe("fan",1,.6),Object.assign(M.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(M.L,M.T)}async function ny(n){for(let t in ze)delete ze[t];Object.assign(ze,{k:.8,tries:0}),_.phase="hut",await hl(),zc(),ea(!0),Object.assign(E,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Ti("sit"),Jx({tube:1}),Object.assign(M.L,M.T),hn("hut"),Qe("fan",0,.1),ve.shut.value=0,Qx();let e=[$x,Kx,jx,ey];for(let t of e.slice(n))await t()}var dl=n=>document.querySelector(n),ed=()=>{},iy=n=>{ed=n},wT={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","He shouted for me two times at the drain. He called me two times on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found him. That phone has only one wire. It can\u2019t get a wrong number.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]};function pl(n){if(_.ended)return;_.ended=!0;let[e,t,i]=wT[n];He.nights++,Jo.includes(n)&&!He.found.includes(n)&&He.found.push(n),He.resume={at:"phone",tin:!!_.tin},bi(),Ya(!1);let r=dl("#outcome");r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=i,dl("#archive").textContent=Jo.includes(n)?"ENDING "+He.found.length+" OF "+Jo.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#retry").focus({preventScroll:!0})}var c0=n=>()=>{dl("#outcome").hidden=!0,n()};dl("#retry").onclick=c0(()=>{He.resume={at:"phone",tin:!0},bi(),ed(),h0()});dl("#bunkAgain").onclick=c0(()=>{He.resume={at:"bunk"},bi(),ed(),h0()});dl("#full").onclick=c0(()=>{He.resume=null,bi(),ed(),h0()});var h0=()=>Si.begin?.();var rr=(n,e,t)=>new V(n,e,t),ST=n=>Math.max(0,Math.min(1,n)),vl=n=>(n=ST(n),n*n*(3-2*n)),{hypot:_I}=Math,ct={bow:0,arm:0,aim:rr(1,0,0),bowTo:0,armTo:0},oa=rr(.178,1.325,.005),co=rr(.205,1.03,.015),nd=rr(.185,.84,.235),ry=rr(0,1.425,.025),ir=null,td=[-1,-1,9];function oy(){let n=j.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,s=new Int32Array(r),a=new Map,o=[],l=x=>{for(;o[x]!==x;)x=o[x]=o[o[x]];return x};for(let x=0;x<r;x++){let m=[0,1,2].map(g=>Math.round(e[x*3+g]*1e4)).join();a.has(m)||(a.set(m,o.length),o.push(o.length)),s[x]=a.get(m)}let c=1.195;for(let x=0;x<i.length;x+=3){let m=[i[x],i[x+1],i[x+2]];m.some(g=>e[g*3+1]>c)||(o[l(s[m[0]])]=l(s[m[1]]),o[l(s[m[1]])]=l(s[m[2]]))}let u=new Set;for(let x=0;x<r;x++)(e[x*3]>.1&&e[x*3+2]>.24&&e[x*3+1]>.7&&e[x*3+1]<.95||e[x*3]>.206&&e[x*3+1]<1.1)&&u.add(l(s[x]));for(let x of[...u])for(let m=0;m<r;m++)if(l(s[m])===x&&e[m*3]<0){u.delete(x);break}let f=new Float32Array(r),h=new Float32Array(r),d=new Float32Array(r),p=0;for(let x=0;x<r;x++){let m=e[x*3],g=e[x*3+1],S=e[x*3+2];if(g<=c+.001){if(u.has(l(s[x]))){f[x]=1,p++;let C=(m-co.x)*(nd.x-oa.x)+(g-co.y)*(nd.y-oa.y)+(S-co.z)*(nd.z-oa.z);h[x]=vl(C/.33/.16+.5)}}else g<1.42&&m>.08&&(f[x]=vl((m-.112)/.055)*vl((1.415-g)/.11));d[x]=vl((g-1.395)/.075)*vl((.135-Math.abs(m))/.03)}ir={p:e.slice(),n:t.slice(),a:f,f:h,b:d,c:r,count:p,stride:n.attributes.normal.itemSize}}var ml=new Xt,qc=new Xt,MT=new Xt,sy=new Xt,sa=rr(),aa=rr(),gl=rr(),ay=rr();function id(n){ir||oy();let e=ct.aim.x+ct.aim.y*3+ct.aim.z*7;if(!n&&Math.abs(ct.bow-td[0])<.001&&Math.abs(ct.arm-td[1])<.001&&(Math.abs(e-td[2])<.001||ct.arm<.001))return;td=[ct.bow,ct.arm,e];let t=j.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,s=i.array,a=r.array,{a:o,f:l,b:c,c:u,stride:f}=ir,h=ct.aim.clone().normalize(),d=vl(ct.arm);ml.setFromUnitVectors(co.clone().sub(oa).normalize(),h),ml.slerpQuaternions(sy,ml.clone(),d),qc.setFromUnitVectors(nd.clone().sub(co).normalize(),h),qc.slerpQuaternions(sy,qc.clone(),d),ay.copy(co).sub(oa).applyQuaternion(ml).add(oa),MT.setFromAxisAngle(rr(1,0,0),.78*ct.bow);for(let p=0;p<u;p++){let x=p*3,m=p*f;if(!o[p]&&!c[p])continue;if(sa.set(ir.p[x],ir.p[x+1],ir.p[x+2]),aa.set(ir.n[m],ir.n[m+1],ir.n[m+2]),o[p]){let S=sa.clone(),C=aa.clone();gl.copy(S).sub(oa).applyQuaternion(ml).add(oa);let R=C.clone().applyQuaternion(ml);l[p]&&(gl.lerp(S.clone().sub(co).applyQuaternion(qc).add(ay),l[p]),R.lerp(C.clone().applyQuaternion(qc),l[p])),sa.lerp(gl,o[p]),aa.lerp(R,o[p])}c[p]&&(gl.copy(sa).sub(ry).applyAxisAngle(rr(1,0,0),.78*ct.bow*c[p]).add(ry),gl.z+=.012*ct.bow*c[p],sa.copy(gl),aa.applyAxisAngle(rr(1,0,0),.78*ct.bow*c[p])),s[x]=sa.x,s[x+1]=sa.y,s[x+2]=sa.z;let g=127/(aa.length()||1);a[m]=aa.x*g,a[m+1]=aa.y*g,a[m+2]=aa.z*g}i.needsUpdate=r.needsUpdate=!0}function ly(n){ct.bow+=(ct.bowTo-ct.bow)*(1-Math.exp(-n*1.6)),ct.arm+=Math.max(-n*.6,Math.min(n*.34,ct.armTo-ct.arm)),j.fig_it.visible&&id()}function ho(){ct.bow=ct.bowTo=ct.arm=ct.armTo=0,ir&&id(!0)}var cy=()=>(ir||oy(),ir.count);var{random:ad,hypot:f0,atan2:Xc,sin:ca,cos:Yc,max:dy,min:py,abs:TT,PI:p0}=Math,de={walk:!1,hold:!1,held:!1,step:0,on:!1},Ir=[-.35,-3.3],Ts=ne(.43,.4,.97),d0=["road0","road1","road2","road3","road4","road5"];Object.assign(_t,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.42,.6,1],look:[.5,.4,.4],hut:1},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var AT=()=>E.on&&G("mud"+(de.foot=((de.foot||0)+1)%3),{at:[w.p.x,.05,w.p.z],g:.9}),Zc=async(n,e=.35)=>{let t=await Cn(n,"You",{via:"head",g:1},e);await N(t.len+e)},my=(n,e=!0)=>{ve.flash.value=n,N(.1).then(()=>{ve.flash.value=n*.7}),N(.22).then(()=>{ve.flash.value=dy(ve.flash.value,n*.9)}),e&&G("thunder"+(ad()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-py(1,n)*.5,ref:6})},od=(n,e,t=.9)=>{let i=w.yaw+w.ox;return Yc(i-Xc(-(n-w.p.x),-(e-w.p.z)))>t},la=null;function m0(n){let e=j.staticD.geometry,t=e.attributes.position;if(!la){la={p:t.array.slice(),i:[]};for(let i=0;i<t.count;i++){let r=t.getX(i),s=t.getY(i),a=t.getZ(i);r>3.2&&r<5.1&&s>.012&&s<.085&&a>-2.56&&a<-1.94&&la.i.push(i)}}for(let i of la.i){let r=la.p[i*3],s=la.p[i*3+1],a=la.p[i*3+2];if(!n)t.setXYZ(i,r,s,a);else if(a>-2.255)t.setXYZ(i,4.9,-.6,-2.2);else{let l=r-4.98,c=s-.05;t.setXYZ(i,4.98+l*Yc(.62)-c*ca(.62),.05+l*ca(.62)+c*Yc(.62),a+.1*l)}}t.needsUpdate=!0}var g0=n=>{M.torch=M.torchOn=n,E.own=n,E.beamTo=n?1.75:0;for(let e of[j.torch,...j.torch.children])n?e.layers.enable(1):e.layers.disable(1);M.leftHand?.layers[n?"enable":"disable"](1)},v0=n=>{Object.assign(M.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(M.L,M.T)};function x0(n,e,t,i={}){Object.assign(Fe.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,...i}),j.fig_it.layers.enable(1)}var hy=()=>Xc(w.p.x-Fe.it.x,w.p.z-Fe.it.z);async function xl(n,e){let t=Fe.it.yaw,i=Math.atan2(ca(n-t),Yc(n-t));for(let r=0;r<e;r+=.03)Fe.it.yaw=t+i*dt(r/e),await N(.03);Fe.it.yaw=t+i}function ET(n){let e=n.clone().sub(ne(Fe.it.x,1.3,Fe.it.z)).normalize(),t=Yc(Fe.it.yaw),i=ca(Fe.it.yaw);ct.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}Qs([{id:"onward",when:()=>E.on&&de.walk,hit:n=>{let e=n.direction,t=Fe.it.x-w.p.x,i=Fe.it.z-w.p.z;return(e.x*t+e.z*i)/(f0(e.x,e.z)*f0(t,i)||1)>.72?.5:null},tap:()=>{de.tapped=!0}},{id:"toRavi",when:()=>E.on&&de.see,hit:n=>En(n,[.42,.35,.95,1.3,1.2,1.2]),tap:()=>{de.tapped=!0}},{id:"takeHand",when:()=>E.on&&de.take,hit:()=>.001,tap:()=>{de.tapped=!0}},{id:"holdHand",when:()=>E.on&&de.hold,hit:()=>.001,grab:()=>(de.held=He.assist?!de.held:!0,{move(){},up(){He.assist||(de.held=!1)}})},{id:"openHand",when:()=>E.on&&de.open,hit:()=>.001,tap:()=>{de.tapped=!0}}]);async function RT(){let n=0;for(;de.on&&!de.found;){let e=_.late?"z_late":n++%3===2?"z_stay":"z_talk";if(!de.quiet){let t=f0(w.p.x-.45,w.p.z-1);G(e,{at:[.45,.3,.95],g:2.2,ref:1.1,roll:.75,lp:2600,wet:.2}),t<7.5&&Yt(_.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.","Hafiz, from a telephone somewhere ahead",2.6,1)}await N(6.5+ad()*3)}}async function CT(){for(;de.on&&!de.beside;){let n=ne(w.p.x+1,0,w.p.z-.3).sub(ne(-.5,0,-3)).normalize(),e=w.p.clone().add(ne(-3.1,0,-.55));Ke.x+=(e.x-Ke.x)*.03,Ke.z+=(e.z-Ke.z)*.03,Ke.y=1.42+.05*ca(pe.now*5),!de.looked&&de.step>0&&od(Ke.x,Ke.z,.82)&&(de.looked=!0,Te("I looked behind me. This time, somebody really was there.",3)),await N(.03)}}async function gy(n=0){for(let t in de)delete de[t];Object.assign(de,{step:0,on:!0}),_.phase="rescue",_.busy=!0,ve.shut.value<.9&&await Ut(1,.6),Rt(.35,.4),Qe("fan",0,.2);let e=null;if(hl().then(t=>{e=t?"yes":"no"}),OT(2),await gi(_.late?"0035":"0005",_.late?"The range road. Nobody was answering the phone.":"The range road. Hafiz was still on the phone with Ravi.",4),await et(()=>e,14),e!=="yes"){await Te("Sergeant found Ravi under the telephone.",3);return}zc(),ea(!0),Object.assign(E,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Ti("slump"),v0(),m0(!0),ho(),M.stay=!0,hn(d0[n]||d0[0]),de.step=n,x0(...Ir,.25),ct.bow=ct.bowTo=1,g0(!0),w.onStep=AT,Qe("zinc",.12,.6),Qe("rain",1.7,.8),Qe("rainOut",1.2,.8),Qe("night",.7,1),Object.assign(Ke,{on:!0,x:w.p.x-3,y:1.45,z:w.p.z-.6}),G("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await Ut(0,1.4),n||await lt("s_go",[Ke.x,1.55,Ke.z],.2,{g:2.4,ref:2.4}),RT(),CT(),n==="face"?(hn("kneel"),de.beside=de.found=!0,Ke.on=!1,E.beamTo=.6):n==="outside"||n==="jeep"?(de.beside=de.found=!0,Ti("")):(await IT(),await PT(),await LT()),n==="outside"&&await _y(),n==="outside"||n==="jeep"?await by():_.late?await BT():await NT(),de.on&&(de.on=!1,vy())}var vy=()=>{Se.hold=null,Se.on=!1,Se.k=0,g0(!1),m0(!1),ho(),j.fig_it.layers.disable(1),Fe.it.on=!1,M.stay=!1,Ke.on=!1,Ke.k=0,E.medicOn=E.medic=0,E.own=!1,Nn(),Qf()},xy=()=>{de.on&&(de.on=!1,vy()),la&&m0(!1)};async function IT(){let n=0;for(;;){de.walk=!0,de.tapped=!1;let e=pe.now;if(n||(n=1,N(1.6).then(()=>{de.walk&&!de.tapped&&zt("Tap ahead to walk to the hut",1/0)})),et(()=>de.tapped||!de.on,11).then(i=>{!i&&de.walk&&pe.now-e>10.5&&(zt(de.step>2?"Tap him to go closer":"Tap ahead to walk to the hut",1/0),od(...Ir,.6)||Mt(Ir[0],1.15,Ir[1],.7))}),await et(()=>de.tapped||!de.on,24),!de.on)return;de.walk=!1,Ht(),de.step++;let t=d0[de.step];if(de.step===5&&(w.breath=2.2,ki(.22,1.5)),await vt(t,de.step===5?2.2:1.9),de.step===1&&(await N(.4),my(1.1),Be(18),await N(.7),await Te("Somebody was standing beside the hut.",2.4)),de.step===2&&(G("tap",{at:[4.4,-.2,-2.2],g:.8,rate:.6}),Yt("(Wood, knocking against the side of the drain.)","",2.6,2)),de.step===3&&(Rt(.75,1),await Te("He was standing where we\u2019d seen him the first time. I had to go past him.",3.6)),de.step===4&&(xl(hy(),3.6),Qe("night",.1,1),await N(1.2),await Te("He didn\u2019t move.",1.8)),de.step===5)break}de.quiet=!0,Rt(.35,.8),xl(hy(),1.6),Mt(Ir[0],1.42,Ir[1],1),G("drip",{at:[Ir[0],1.4,Ir[1]],g:1}),await N(1.4),G("drip",{at:[Ir[0],1.4,Ir[1]],g:1}),G("heart",{via:"head",g:.7}),await N(2.2)}async function PT(){de.beside=!0;let n=[w.p.x-.55,1.52,w.p.z-.62];for(let e=1;e<=20;e++)Ke.x+=(n[0]-Ke.x)*.16,Ke.z+=(n[2]-Ke.z)*.16,Ke.y=1.42,await N(.03);G("mud1",{at:[n[0],.1,n[2]],g:1}),await lt("s_back",n,1,{g:1.9}),ki(0,2),ct.bowTo=.12,await xl(Xc(n[0]-Fe.it.x,n[2]-Fe.it.z),2.2),await N(.8),await lt("s_where",n,.5,{g:1.9}),await N(1.6),await xl(Xc(Ts.x-Fe.it.x,Ts.z-Fe.it.z)-1.35,1.5),ET(Ts),ct.armTo=1,G("cloth",{at:[Fe.it.x,1.2,Fe.it.z],g:.9}),Be([12,60,24]),w.grab||Mt(.1,1.05,-2.6,.8),await N(3.4),de.quiet=!1,zt("Shine the torch where he\u2019s pointing",7),await et(()=>od(Ts.x,Ts.z,.96),6),od(Ts.x,Ts.z,.96)||Mt(Ts.x,.75,Ts.z,1),await N(.8),Ht()}async function LT(){de.see=!0,de.tapped=!1,w.breath=1.6,_.late||await Zc("y_call",.1),zt("Tap to go to him",1/0),await et(()=>de.tapped,9),de.see=!1,Ht(),ct.armTo=0,await N(.9),await vt("within",1.5),Rt(.8,1),Qe("zinc",.9,1),de.found=!0,Object.assign(Ke,{on:!1}),E.medicAt.set(1.6,1.7,-2.4),E.medicAim.set(.42,.3,1),E.medicOn=.35,E.beamTo=.62,await vt("kneel",1.7),await Te(_.late?"Ravi was under the telephone. He was still holding it.":"Ravi. His eyes were closed.",2.6),de.take=!0,de.tapped=!1,zt("Tap to take his hand",1/0),await et(()=>de.tapped,14),de.take=!1,Ht(),G("cloth",{via:"head",g:.5}),un(()=>({at:ne(.47,.24,.98),up:ne(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),Be(16),await N(1)}var ld=async(n,e=.5,t={})=>{let i=await Cn(n,"Ravi",{at:[.44,.62,1],g:2,wet:.2,ref:1.2,face:!0,...t},e);E.voice=i,await N(i.len+e),E.voice=null},u0=null;function DT(n){let e=j.ravi_sit.geometry.attributes.position;if(!rd.cig){rd.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=e.getZ(t);t>=uy[0]&&t<=uy[1]&&rd.cig.push([t,i,r,s])}}for(let[t,i,r,s]of rd.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,s);e.needsUpdate=!0}var rd={},uy=[7448,7475];function yy(n){DT(n);let e=j.ravi_sit;u0||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(u0.p),e.userData.y=u0.y,e.userData.turn=0)}async function NT(){my(1.6),await N(.05),yy(!0),Ti("sit"),E.brow=-.4,E.tilt=-.1,E.arm=-.5,E.nod=.25,Nn(),vt("face",.7),E.medicAt.set(1.7,1.5,-1.2),E.medicAim.set(.42,.55,1),E.medicOn=.32,E.beamTo=.55,await N(1.4),E.nod=0,E.smile=.35,await ld("r_slow",.7),await Zc("y_sorry",.6),E.smile=.5,await ld("r_later",.8),E.smile=.1;let n=[.6,1.6,-1.6];await lt("s_there",n,.1,{ref:2}),E.glance=-.3;let e=!1;N(7).then(()=>{e||lt("s_there",n,.1,{ref:2})}),await Bn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),e=!0,E.glance=0,await Zc("y_sure",.5),await Te("This time I was sure.",2.4),await UT(),await FT(),await _y(),await by()}async function UT(){let n=0;Object.assign(Se,{on:!0,k:1,open:0,bare:!1,pull:[-.9,-.9],show:[!1,!1]}),Se.hold=()=>{let e=to(n,!0),t=e.arm;Se.at.copy(e.at).addScaledVector(t,-.018),Se.arm.copy(t),Se.up.copy(ne(0,1,0)).addScaledVector(t,-t.y).normalize().applyAxisAngle(t,p0*.94*de.roll)},de.roll=0,G("cloth",{at:[.44,.5,.9],g:.5});for(let e=1;e<=24;e++)n=dt(e/24),await N(.03);E.nod=.25,await Te("His other hand was shut.",2);for(let e=1;e<=22;e++)de.roll=dt(e/22),await N(.03);de.open=!0,de.tapped=!1,zt("Tap his hand to open it",1/0),await et(()=>de.tapped,14),de.open=!1,Ht(),Se.show=[!0,!1];for(let e=1;e<=26;e++)Se.open=dt(e/26),await N(.03);Be(14),G("tap",{g:.4,rate:1.8}),await Te("His match. The short one.",2.2),fy(!0),await N(1.2),await Te("It was as long as mine.",2.8),E.nod=0,_.knows||(await Zc("y_broke",.5),E.smile=.3,await ld("r_carry",1)),fy(!1);for(let e=25;e>=0;e--)Se.open=dt(e/26),de.roll=dt(e/26),await N(.02);Se.show=[!1,!1]}var fy=n=>{if(!n){E.stick=0,Nn();return}E.stick=1;let e=()=>Se.at.clone().addScaledVector(Se.arm,-.085).add(ne(.02,.055,-.02));un(()=>{let t=ne(-.9,.25,0).transformDirection(ae.matrixWorld);return E.at.copy(e()),E.base=E.at.clone().addScaledVector(t,-.046),{at:E.base,up:ne(.6,1,.3).transformDirection(ae.matrixWorld),sx:.16,sy:-.42,sz:-.05}},"pinch","i")};async function FT(){G("mud0",{at:[1.2,.1,-1],g:1}),G("clack",{at:[1,.2,-.4],g:.8,rate:.7,delay:.5}),E.medicOn=.7;let n=[1.1,1,.1],e=async(f,h=.3)=>{let d=await Cn(f,"Medic",{at:n,g:1.9,wet:.4,ref:1.4},h);await N(d.len+h)};de.hold=!0,de.held=!1;let t=()=>He.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";zt(t(),1/0);let i=0,r=pe.now,s=!1,a=0,o=0,l=0,c=pe.now,u=()=>un(()=>({at:Se.at.clone().addScaledVector(Se.arm,-.05).add(ne(0,.035,0)),up:ne(0,1,.2),sx:.26,sy:-.42,sz:-.12}),"grip","m");for(;i<8.5&&de.on;){await N(.04);let f=pe.now,h=f-r;r=f,de.held?(s||(s=!0,u(),Ht(),E.nod=0,E.brow=.3,Be(14),a=0),i+=h,i>1.2&&o<1&&(o=1,Zc("q_sun",.2).then(async()=>{E.smile=.6,await ld("r_plates",.3),E.smile=.2})),i>2.4&&o<2&&(o=2,G("drag",{at:[.6,.1,.5],g:1,rate:.9}),Yt("(The stretcher slides under him.)","",2.4,2)),i>6.2&&o<3&&(o=3,G("drag",{at:[.6,.1,.5],g:1,rate:.8}))):(s&&(s=!1,Nn(),Be(10)),a+=h,E.nod=py(.5,a*.22),E.brow=-.6,a>1.6&&f-l>6&&f-c>3&&(l=f,await e("d_hold",.1),r=pe.now,zt(t(),1/0)),f-c>26&&i<1&&(de.held=!0))}Ht(),await e("d_lift",.1),w.jolt=.5,G("grip",{at:[.5,.4,.8],g:.8}),Be([20,40,60]),de.hold=!1,await Ut(1,.9),Nn(),Se.hold=null,Se.on=!1,Se.k=0,to(0),yy(!1),Ti("")}async function _y(){E.medicOn=0,E.medic=0,E.handset=!1,hn("outside"),Rt(1,.8),Qe("zinc",.7,.6),x0(...Ir,-2.3),ct.bow=ct.bowTo=1,ct.arm=ct.armTo=0,Object.assign(Ke,{on:!0,x:-2.6,y:1.45,z:-4.3}),Ke.k=1,v0({moon:.5}),E.beamTo=.9,await Ut(0,1.2),await Te("They carried Ravi to the jeep. The boy was still standing in the rain.",3.4);let n=[-2.5,1.55,-4.2];await lt("s_rahim",n,1.1,{g:2,ref:2.2}),ct.bowTo=0,await N(1.8),await lt("s_together",n,1.2,{g:2,ref:2.2}),await xl(Xc(-2.4-Fe.it.x,-4.2-Fe.it.z),1.6);let e=!1;(async()=>{for(let t=0;!e;t++)G("mud"+t%3,{at:[Fe.it.x,.1,Fe.it.z],g:.9}),await N(.62)})();for(let t=0;t<6.5;t+=.03)Fe.it.x-=.03*.52,Fe.it.z-=.03*.2,Fe.it.y=.012*TT(ca(t*5)),t>2&&(Ke.x-=.03*.56,Ke.z-=.03*.2,Ke.y=1.45+.04*ca(t*5)),t>4.6&&!de.dark&&(de.dark=!0,Ut(1,1.8)),await N(.03);e=!0,await N(.3)}var mn=null,sd="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function kT(){mn=new li;let n=(t,i,r,s,a=0,o=0)=>(t.position.set(i,r,s),t.rotation.set(o,a,0),t.layers.set(1),t.frustumCulled=!1,mn.add(t),t);n(new Ue(Nt(7,2.2),Mn(sd+"uniform float pass,lx;void main(){float x=T.x*7.+time*5.5,y=T.y*2.2;float t=.75+.55*n(x*.9)+.25*n(x*2.7)+.10*n(x*7.);vec3 c=mix(vec3(.0016,.0026,.0030),vec3(.0058,.0085,.0125),smoothstep(t,t+.10,y));float r=T.x*430.+T.y*16.,k=floor(r);c+=vec3(.010,.013,.017)*(1.+7.*pass)*step(.80,h(k))*smoothstep(.5,.1,abs(fract(r)-.5))*(.3+.7*fract(T.y*1.3+time*(2.+h(k+3.))+h(k)));c+=vec3(1.,.72,.40)*pass*exp(-pow((T.x-lx)*3.2,2.)*3.)*(.006+.06*exp(-pow((T.y-.80)*4.,2.)));c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}",{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e=Mn(sd+"uniform float pass;void main(){float f=.5+.5*n(P.x*9.+P.y*3.)+.2*n(P.y*21.);vec3 c=vec3(.020,.026,.016)*f*(.5+2.6*pass*max(0.,1.-abs(P.z+1.1)));o=vec4(grade(c*.42),1.);}",{pass:{value:0}});n(new Ue(Nt(7,.75),e),0,.52,-1.98),n(new Ue(Nt(7,1.2),e),0,2.62,-1.96);for(let t of[-1.18,1.18])n(new Ue(Nt(.09,2.2),e),t,1.5,-1.95);mn.cloth=e,mn.view=mn.children[0].material,n(new Ue(Nt(3.2,.46),Mn(sd+"uniform float pass,wetk;void main(){vec2 q=(T-vec2(.5,.45))*vec2(5.2,1.7);float d=length(q)+.25*n(T.x*30.)+.12*n(T.y*40.+T.x*9.);float w=smoothstep(.95,.7,d)*wetk;vec3 c=vec3(.030,.034,.024)*(.6+.5*n(T.x*40.))*(.5+3.*pass);c=mix(c,vec3(.006),w*.8);float g=exp(-pow((T.x-.5)*7.,2.))*exp(-pow((T.y-.62)*4.5,2.))*(.45+.55*n(T.x*34.+3.*n(T.y*12.)));c+=w*g*mix(vec3(.10,.15,.22)*.30,vec3(1.,.80,.5)*.55,pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0},wetk:{value:0}})),.05,.66,-1.38,0,-1.25),mn.seat=mn.children[mn.children.length-1].material,n(new Ue(Nt(3.4,.62),Mn(sd+"uniform float pass;void main(){float b=smoothstep(.0,.35,T.y)*smoothstep(1.,.7,T.y);vec3 c=vec3(.034,.040,.026)*(.4+.6*b)*(.7+.3*n(T.x*23.+n(T.y*9.)*2.))*(.5+2.6*pass);o=vec4(grade(c*.42),1.);}",{pass:{value:0}})),0,.6,-.86,0,-1.1),mn.bed=mn.children[mn.children.length-1].material,mn.position.set(60,0,0),$e.add(mn)}async function OT(n){for(let e=0;e<n;e++)G("jeep",{via:"head",g:.8}),await N(3.7)}async function by(){mn||kT(),mn.visible=!0,Rt(.5,.6),Qe("zinc",.4,.6),g0(!1),E.beam=0,E.expo=2.6,v0({moon:.2,spill:0,amb:.7}),Ke.on=!1,Ke.k=0,hn("jeep"),ct.bow=ct.bowTo=.15,x0(60.05,-1.42,.9,{y:-.4,gain:.4,lit:.5});let n=!0,e=!1,t=0;(async()=>{for(;n;)G("jeep",{via:"head",g:.85}),await N(3.6)})(),(async()=>{for(;n;)w.shake=dy(w.shake,.05+ad()*.07),await N(.35+ad()*.5)})();let i=s=>{for(let a of[mn.view,mn.cloth,mn.seat,mn.bed])a.uniforms.pass.value=s},r=async(s=1)=>{for(let a=0;a<=1;a+=.022)t=s*ca(a*p0)**2,i(t),mn.view.uniforms.lx.value=-.1+1.2*a,E.beamAt.set(58.7+2.7*a,1.75,-.55),E.beamAim.set(60.05,1.12,-1.42),E.beam=E.beamTo=t*.8,await N(.03);i(0),E.beam=E.beamTo=0};mn.seat.uniforms.wetk.value=0,await Ut(0,1.2),Te("In the jeep, nobody said anything.",3),await r(),await N(1.2),xl(1.6,3),await r(),await N(.6),await Te("The medical centre was past our bunk.",2.8),Fe.it.on=!1,mn.seat.uniforms.wetk.value=1,G("drip",{at:[60,.6,-1.3],g:1}),await r(1.1),G("drip",{at:[60,.6,-1.3],g:1}),await Te("When I looked at him again, his seat was empty. And wet.",3.6),await Ut(1,1.4),n=!1,mn.visible=!1,await N(.4)}async function BT(){await Te("It was cold.",2.2),Qe("night",.1,1),await lt("s_there",[.6,1.6,-1.6],.4,{ref:2}),await Bn([{t:"\u201CHe\u2019s here, Sergeant.\u201D",id:"here"}]),await N(1.4),await Te("I couldn\u2019t say it.",2.8),await Te("The medic held his wrist for a long time. Then he took off his beret.",4),Nn();let e=ne(.117,.112,1.107),t=ne(.62,.42,.62).normalize(),i=ne(0,1,0);i.addScaledVector(t,-i.dot(t)).normalize();let r=a=>{Se.arm.copy(t),Se.at.copy(e).addScaledVector(t,-.018),Se.up.copy(i).applyAxisAngle(t,a)},s=j.ravi_slump.geometry;s.setDrawRange(0,s.parts[1]),Object.assign(Se,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),r(0),E.beamTo=.5,vt("other",1.6),await Te("His other hand was shut.",2.6);for(let a=1;a<=26;a++)r(p0*.94*dt(a/26)),await N(.03);Se.show=[!0,!1],de.open=!0,de.tapped=!1,zt("Tap his hand to open it",1/0),await et(()=>de.tapped,14),de.open=!1,Ht();for(let a=1;a<=34;a++)Se.open=dt(a/34),await N(.03);Be(14),await N(.8),await Te("His match. It was as long as mine.",3.2),await Te("He never broke one. He wanted me to go first.",4),await Ut(1,1.8),Se.on=!1,Se.k=0,s.setDrawRange(0,s.parts[0])}var{random:ar,abs:zT,max:VT,min:GT,PI:y0,atan2:_0,hypot:lP}=Math;Gv(Be);var rs=(...n)=>e=>En(e,n);async function My(){for(;;){if(!_.ringing||M.held){M.ring=0,await N(.12);continue}G("ring",{at:Hc,g:.85,wet:.6}),Yt("(The phone.)","",2,2),M.ring=1;let n=()=>M.held||!_.ringing;await et(n,1.65),M.ring=0,await et(n,1.2)}}async function Ty(){for(;;)await N(20),(_.phase==="night"||_.phase==="call")&&M.minutes++,_.breaths.length>20&&_.breaths.splice(0,10)}async function HT(){for(;;)await N(22+ar()*34),_.phase==="night"&&!_.still&&fd(ar()<.5?.5:.9)}function fd(n=1){ve.flash.value=n,lo(.11,()=>{ve.flash.value=n*.8}),G("thunder"+(ar()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}function Ay(){xy(),ty(),ho(),kv(),Tv(),zv(),Ff(),Gx(),Xx(),ia(),e0(),Object.assign(M,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(M.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Xo([]),j.receiver.visible=!0,j.ravicover.visible=j.kitbag.visible=!0,j.ravioff.visible=j.ravishape.visible=!1,ve.sat.value=1,ve.shut.value=0,ve.hut.value=0,_.breaths=[],ki(0),Rt(1,.5),Qe("fan",1,.5)}var dd=()=>Vm([1,1,1,1,1,1,1,1]);function bl(){Ay(),gf(),_.breaths=[],_.phase="title",Ya(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,Yo([dd(),hc()[0]]),hn("cover"),zt(He.atRoll?"Tap to begin \xB7 Bunk 44, 2230":He.resume?.at==="phone"?"Tap to resume \xB7 2350":He.resume?.at==="range"?"Tap to resume \xB7 The range road":He.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),oo()}iy(bl);var w0=()=>{let n=Ye.sheets[0];n.f=n.to=1,n.bend(),Ye.top=1},S0=async()=>{},Ey=n=>{S0=n};ot.title=async()=>{if(_.phase!=="title"||_.opening)return;_.opening=!0,Ht(),S0(),et(()=>On.missing,40).then(t=>t&&zt("Some sounds could not load. Captions are on.",6)),G("cover",{at:[1.4,.78,.5],g:.9}),Be(14),Da(1),Ya(!0),My(),Ty(),HT();let n=!1;oo().then(()=>{n=!0});let e=He.resume;if(await N(1),await Ut(1,.8),await et(()=>n,15),e?.at==="phone")return _.tin=!!e.tin,md(!0);if(e?.at==="range")return Object.assign(_,{late:!!e.late,knows:!!e.knows,tin:!!e.tin}),T0();e||He.atRoll?(delete He.atRoll,await WT()):(await jf(),He.resume={at:"bunk"},bi()),Ry()};async function WT(){await gi("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),await Te("I\u2019d carried his machine gun the whole day, because of his right shoulder.",3.8),await Te("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await Te("Behind me, the plank broke. He shouted my name two times. I was scared. I ran.",4.4),await Te("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6)}Si.chapter=n=>{Cv(n),bl(),n&&ot.title()};Si.begin=()=>ot.title();Si.again=()=>{He.resume=null,bi(),bl()};Si.task=()=>_.phase==="hut"?ze.strike?"Swipe across the matchbox to light a match.":ze.draw?"Pull out one match.":"You\u2019re Lee. Listen to your buddy Ravi.":_.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":_.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":_.phase==="call"?_.truth?"Tell them the truth.":_.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":"The phone is ringing. Only the range hut can call it.":_.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";var Jc=n=>al.find(e=>e.n===n).at,yl={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},zi=(n,e,t=1.1,i=5)=>{M.beam||={at:ne(...n),to:ne(...e),k:0},M.beam.at.set(...n),M.beam.to.set(...e),M.beam.k=t,M.beam.speed=i,Object.assign(Ke,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function _l(n,e,t,i={}){for(let r=0;r<n;r++){let s=r/VT(1,n-1);G("boot"+r%3,{at:e.map((a,o)=>a+(t[o]-a)*s),g:i.g??.75}),await N(i.gap??.42)}}async function Ry(){_.phase="roll",M.minutes=1350,M.T.lamp=M.L.lamp=0,M.T.tube=0,Yo([dd(),hc()[0]]),w0(),Ye.sheets.forEach(s=>s.bend()),hn("parade"),tr(""),sn("sit",{follow:!1}),F.glance=0,ve.sat.value=.94,Rt(.7,.5),zi([.45,1.55,5],[2.3,.8,5.5],1.1),F.eyes=1,He.nights||await gi("2230","Bunk 44. Lights out.",2.6),await Ut(0,1.4),await Te("He always checked every face himself.",2.6);let n=["tan","wee","hafiz","lim","kumar","goh"];for(let[s,a]of n.entries()){let o=Jc(a);w.grab||Mt((o[0]+yl[a][0])*.5+o[0]*.12,1.2,(o[2]+yl[a][2])/2,s?.55:.8),zi(yl[a],[o[0],o[1]+.1,o[2]],1.2,7),await N(s?.28:.6),lt("s_"+a,yl[a],.05),await N(.62);let l=await Cn("r_"+a,"",{at:[o[0]*.85,o[1],o[2]],g:1.7,wet:.7},.05);await N(l.len+(s<2?.4:.12)),s%2&&G("boot"+s%3,{at:[0,.1,yl[a][2]-.5],g:.7})}let e=[.62,1.58,2.05];_l(3,[.1,.1,3],[.5,.1,2.2]),zi(e,[w.p.x,1.5,w.p.z],1.3,6),w.grab||Mt(...e,1.4),await N(.9),await lt("s_lee",e,.1),await Bn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await $t("present",.3);let t=Vn();zi([.7,1.58,1.72],t.toArray(),1.15,4),w.grab||Mt(t.x,t.y,t.z,1.3),await lt("s_ravi",[.7,1.58,1.72],.1),Qe("fan",.4,.8),Rt(.4,.8),F.stare=1,F.glance=0;let i=ne(.7,1.58,1.72),r=_0(i.x-F.x,i.z-F.z)-_0(.727,.687);F.glance=Math.atan2(Math.sin(r-F.yaw),Math.cos(r-F.yaw)),await N(3.2),F.voice=await Cn("r_ravi","Ravi",{at:t.toArray(),g:1.7,wet:.5,face:1},.1),await N(F.voice.len+1.5),F.voice=null,await lt("s_correct",[.7,1.58,1.72],.4),Rt(.8,1),zi([.75,1.5,1],[1.4,.78,.48],1,6),G("cover",{at:[1.4,.78,.5],g:.9}),await N(.4),await lt("s_watch",[.4,1.6,.8],.2),zi([.1,1.5,.55],[0,1,-.6],1,6),G("latch",{at:[-.4,1,0],g:.9}),M.doorTo=1.15,M.T.spill=.55,G("door_open",{at:[0,1,0],g:.7,rate:1.1}),await _l(4,[.2,.1,.5],[.3,.1,-1.6]),M.beam.k=0,Ke.on=!1,M.doorTo=0,await N(.7),G("doorold",{at:[0,1,0],g:.6}),M.T.spill=0,await N(.6),M.beam=null,F.stare=0,F.follow=!1,F.glance=.25,M.T.lamp=1.2,G("tap",{at:[1.2,1,.3],g:.5}),await vt("him",1.6),await $t("y_heard",.6),await Vi("i_relax",.9),await $t("y_scold",.8),F.follow=!0,await Vi("i_thanks",.9),await Te("Ravi always scolds me.",2.6),await Ut(1,.7),sn("lie",{eyes:0,turned:.4}),M.T.lamp=1.5,hn("desk"),tr("desk"),await Te("After a night march, nothing wakes you. In two minutes everybody was asleep, except the two of us.",4.8),Cy()}async function Vi(n,e=.4,t="Ravi",i={}){let r=await Cn(n,t,{at:Vn().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);F.voice=r,await N(r.len+e),F.voice===r&&(F.voice=null)}var pd=(n,...e)=>F.state==="gone"?null:Vi(n,...e);async function Cy(){_.phase="night",_.found=new Set,_.busy=!1,M.torch=M.torchOn=!0,Rt(1,1.4),Qe("fan",1,1),al.forEach((n,e)=>{e!==1&&e!==4&&Hx(n.at,e%3,()=>_.phase==="night")}),await Ut(0,1.2),qT(),XT(),zt("Drag to look. Tap things to check them.",6)}var As=n=>{_.found.has(n)||(_.found.add(n),_.foundAt=pe.now)};async function qT(){let n=0,e=pe.now;for(;_.phase==="night";){if(await N(.15),_.busy||_.hold)continue;let t=_.found.size;F.state==="lie"?n===0&&F.unseen>1&&(t>=1||pe.now-e>22)?(n=1,F.eyes=1):n===1&&F.unseen>1.6&&(t>=2||pe.now-e>45)?(n=2,F.turned=1,F.turn=1,F.stare=1,G("bed2",{at:Jf,g:.5})):n===2&&F.unseen>1.6&&t>=4&&(n=3,b0()):F.state==="sit"&&Jt(.7)&&!_.told&&pe.now-(_.sat||0)>6&&t>=3?(_.told=!0,await N(.8),_.phase==="night"&&!_.busy&&pd("i_keep",.3)):F.state==="stand"&&F.unseen>1.4&&b0()}}function b0(n={}){sn("sit",{stare:1,...n}),F.stare=1,_.sat=pe.now,G("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function XT(){if(await et(()=>_.phase!=="night"||_.found.size>=3||pe.now-(_.foundAt||_.t0||pe.now)>40,34),_.phase==="night"){for(let n=0;_.phase==="night"&&n<3;n++){if(await et(()=>!_.busy&&Zf()||_.phase!=="night",60),_.phase!=="night")return;zt("Done looking? Tap your bunk, above his.",7),await N(30)}await et(()=>!_.busy||_.phase!=="night",60),_.phase==="night"&&(_.busy=!0,await Te("I couldn\u2019t keep my eyes open any more.",2.4),md(!1))}}var sr=()=>_.phase==="night"&&!_.busy,Pr=n=>async e=>{if(sr()){_.busy=!0,Ht();try{await n(e)}finally{_.busy=!1}}},YT=[1.95,1.62,2.52,1.95,.62,1.02];Qs([{id:"myBunk",when:sr,hit:rs(...YT),tap:Pr(async()=>{if(Ht(),_.found.size===0&&!_.sure){_.sure=!0,await Te("My bunk. I could sleep now. Or look around first.",3);return}md(!1)})},{id:"him",when:()=>sr()&&F.state!=="gone",hit:n=>{let e=Vn();return F.state==="stand"?En(n,[F.x,1,F.z,.6,1.7,.5]):F.state==="sit"?En(n,[F.x,.8,F.z,.8,1.1,.7]):En(n,[2,.72,2.5,1.9,.5,1])},tap:Pr($T)},{id:"tin",when:()=>sr()&&zT(M.lockRavi)>1,at:["lockRavi","tin"],hit:n=>En(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:Pr(ZT)},{id:"third",when:sr,hit:rs(-2.98,1.05,1.36,.1,2.1,.95),tap:Pr(JT)},{id:"second",when:sr,hit:rs(2.98,1.05,1.46,.1,2.1,.95),tap:Pr(async()=>{w.at!=="desk"&&await vt("desk"),Mt(2.9,1.2,1.4,1.2),As("second"),await Te("The way out. It was pouring.",2.6)})},{id:"first",when:sr,hit:rs(0,1.05,0,.95,2.1,.08),tap:Pr(async()=>{await vt("door"),As("first"),G("rattle",{at:[-.35,1,.04],g:.6}),await Te("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>sr()&&Ee.boots.visible,hit:rs(1.26,.1,1.8,.5,.3,.5),tap:Pr(async()=>{await vt("boots",1.1),As("boots"),G("drip",{at:[1.3,.1,1.8],g:.8}),zn(ne(1.18,.115,1.8),"point","i",1),await Te("His boots. Soaking wet.",2.6),await pd("i_fell",.4)})},{id:"phoneLook",when:sr,hit:rs(1.72,.92,.24,.36,.4,.3),tap:Pr(async()=>{await vt("cradle",1),As("phone"),zn(ne(1.7,.9,.3),"palm","p",.8),await Te("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>sr()&&["desk","cradle","cover"].includes(w.at),hit:rs(1.585,.785,.545,.13,.06,.12),tap:Pr(async()=>{As("match"),zn(ne(1.585,.7735,.545),"pinch","i",1.1,ne(.3,1,.2)),await Te("My match. The long one.",2.2),await Te("Ravi had the short one.",2.2)})},{id:"bookLook",when:()=>sr()&&w.at!=="cover",hit:rs(1.4,.78,.475,.27,.06,.37),tap:Pr(async()=>{await vt("cover",1),As("book"),await Te("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:sr,hit:n=>{for(let e of al){let t=En(n,e.box);if(t!=null)return _.who=e,t}return null},tap:Pr(async()=>{let n=_.who;w.at!=="aisle"&&n.at[2]>4&&await vt("aisle"),Mt(...n.at,1.2),await Te({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function ZT(){if(await vt("tin",1),_.tin||(zn(ne(-.95,1.73,.42),"grip","m",.8),G("tap",{at:[-.95,1.7,.4],g:.9,rate:.8}),Ee.lidTo=1,await N(.8)),_.tin){await Te("Still one left.",1.8);return}_.tin=!0,As("tin"),_.hold=!0,await Te("Pineapple tarts, from his mum. One left.",3),await Te("We fight over the last one every time.",2.8),_.busy=!0,(F.state==="stand"||Jt(1))&&await et(()=>!Jt(1),3),b0(),G("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),Yt("(Behind you, wet cloth moves.)","",2.8,2),Rt(.45,.6),lo(1.4,()=>{Jt(.8)||zt("Turn around",6)}),await et(()=>Jt(.72),6)||(Mt(...Vn().toArray(),1.5),await et(()=>Jt(.72),3)),Ht(),Be([12,50,12]),await N(1.5),await pd("i_looking",.5),_.sat=pe.now,Rt(1,1),_.hold=!1}async function JT(){await vt("third",1.5),As("third"),G("rattle",{at:[-2.9,.95,1.5],g:.8}),Be([10,40,10]),await Te("The third door. Locked.",2),await Te("Somebody scratched a name in the paint, a long time ago.",3),_.hold=!0,await et(()=>!Jt(1.05),2),Jt(1.05)||(sn("stand",{x:-.45,z:1.62,stare:1}),F.stare=1),G("step0",{at:[-.4,.1,1.6],g:.7}),Rt(.35,.5),await N(.6),await pd("i_touch",.2),lo(.5,()=>{Jt(.75)||zt("Turn around",6)}),await et(()=>Jt(.7),5.5)||Mt(...Vn().toArray(),1.5),await et(()=>Jt(.7),3),Ht(),Be([14,60,14]),await N(1.8),Rt(1,1),_.hold=!1}async function $T(){for(F.state==="lie"?(F.turned=1,await vt("asleep",1.2)):F.state==="sit"?await vt("him",1.1):Mt(...Vn().toArray()),As("him");;){let n=[];if(_.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),_.tin&&!_.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),_.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await Te(F.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await Bn(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(_.askedShoulder=!0,await $t("y_shoulder",.5),F.eyes=1,await Vi("i_pain",.5),G("cloth",{at:Vn().toArray(),g:.6}),await Te("He rubbed it. The left one.",2.8)),e==="tart"&&(_.askedTart=!0,await $t("y_tart",.6),F.eyes=1,await Vi("i_tart",.6),await Te("He\u2019s never said no to that before.",2.6)),e==="torch"){_.shone=!0;let t=Vn();G("torch",{g:.7}),M.beam={at:ne(w.p.x-.1,w.p.y-.12,w.p.z),to:t.clone(),k:1.25,speed:40},Be(10),await N(.35),F.eyes=1,await Vi("i_eyes",.4),F.stare=1,await N(1.6),await Te("It\u2019s Ravi. His face was still wet. It had been more than an hour.",3.8),G("torch",{g:.6}),M.beam.k=0,await N(.5),M.beam=null,F.stare=0}}}async function md(n){if(_.phase==="call")return;if(_.phase="call",_.busy=!0,Ht(),M.torch=M.torchOn=!1,n?(Yo([dd(),hc()[0]]),w0(),Ye.sheets.forEach(t=>t.bend()),tr("desk"),await gi("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await vt("him",1),await Ut(1,.9),He.resume={at:"phone",tin:!!_.tin},bi(),await gi("2350","Bunk 44",2)),M.minutes=1430,M.T.lamp=1.35,hn("top"),sn("lie",{eyes:1}),Wx(),Rt(.8,1),_.ringing=!0,await Ut(0,1.1),await N(1.6),Yt("The label says RANGE HUT. The range is closed.","",3.4,0),await N(3.2),await Vi("i_take",.3,"Ravi, below you"),await Bn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return Py(1);Ht(),await vt("desk",2.2),await Iy(),Ly()}async function Iy(){M.held||Ar(),await N(.7),_.ringing=!1}async function Py(n){if(await N(.3),G("bed2",{at:Jf,g:.9}),sn("stand",{x:1.02,z:2.02,yaw:y0,follow:!1}),F.onStep=()=>{G("step"+(F.foot=1-(F.foot||0)),{at:[F.x,.05,F.z],g:.8}),G("drip",{at:[F.x,.05,F.z],g:.6,delay:.12})},w.grab||Mt(1.4,1.1,.8),await ul(1.34,1.04,.5),F.follow=!1,F.yaw=y0*.93,await N(.4),_.ringing=!1,G("pick",{at:Hc,g:.9}),j.receiver.visible=!1,await N(.7),G("p_lee",{at:Hc,g:.55,lp:1500}),Yt("(A small voice in the receiver. Too far to hear the words.)","",3.6,2),await N(4.8),n>1&&await N(1),await Vi("i_every",.5),G("clack",{at:Hc,g:.8}),j.receiver.visible=!0,await N(.9),await $t("y_whowas",.5),F.follow=!0,F.stare=1,await N(1.4),await Vi(n>1?"i_wrong2":"i_wrong",.8),n>1)return Kc("present");if(await N(.6),await Ut(1,1),sn("lie",{eyes:0}),_.late=!0,await gi("0020","Half an hour later",2),M.minutes=1460,_.ringing=!0,await Ut(0,1),await N(1.8),await Vi("i_take",.3,"Ravi, below you"),await Bn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return Py(2);await vt("desk",2.2),await Iy(),Fy()}var or=[.74,.77];async function M0(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=0;for(F.path=n;_.live&&!_.beside;){if(await et(()=>!_.live||_.beside||F.unseen>2.2&&!_.hold,60),!_.live||_.beside)return;if(F.unseen<=2.2)continue;let[t,i,r]=n[GT(e,n.length-1)];e<n.length&&(sn(t,{x:i,z:r,stare:1}),F.stare=1,G("step0",{at:[i,.05,r],g:.35}),G("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),F.unseen=0,await N(3)}}var Sn=(n,e=.4,t)=>i0(n,e,{who:"On the phone",...t}),si=(n,e=.4)=>Vi(n,e,_.beside?"Ravi, next to you":"Ravi, behind you"),uo=(n=1.1)=>{w.grab||Mt(...Vn().toArray(),n)},$c=()=>{w.grab||Mt(1.7,.95,.25,1)};async function Ly(){er("open"),await $t("y_bunk",.3),Rt(.55,1),await Sn("p_lee",.3),await Sn("p_leg",.5),G("bed2",{at:Jf,g:1.2}),sn("sit",{stare:0}),await N(.5),_.live=!0,await si("i_who",.5),lo(.2,()=>{Jt(.8)||zt("Drag to look behind you",5)}),await $t("y_hes",.7),uo(),await et(()=>Jt(.8),1.6),await si("i_dont",.4),await $t("y_why",.4),Ht(),await si("i_forgot",.5),await Sn("p_who",.8),await Sn("p_voice",.5),await Sn("p_notme",.3),await si("i_good",.4),M0(),Dy()}var wy={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await Sn("p_sun",.3),await si("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await Sn("p_gun",.35),await si("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await Sn("p_plank",.4),await si("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await Sn("p_sho",.4),await si("i_sho",.6),await $t("y_sho",.4),await si("i_sho2",.5)}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>_.tin,run:async()=>{await Sn("p_tart",.4),await si("i_tart2",.5),await $t("y_tart2",.4),await si("i_tart3",.5)}}};async function Dy(){_.asked||=new Set;let n="top",e=()=>pe.now-_.idle;for(_.idle=pe.now,KT();_.live;){let t=Object.entries(wy).filter(([o,l])=>!_.asked.has(o)&&(!l.when||l.when())),i=t.length&&_.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})),{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire out",id:"wire",act:!0}];if(_.want)return _.want=!1,Sy();if(_.scare){await et(()=>!_.scare);continue}let s=await Bn(r);if(!_.live)return;if(s==="wait"||!s){await et(()=>!_.scare);continue}if(s==="ask"||s==="back"){n=s==="ask"?"ask":"top";continue}if(s==="sergeant")return gd();if(s==="down")return hd();if(s==="wire")return QT();if(s==="match")return Sy();n="top",_.talking=!0;let a=wy[s];_.asked.add(s),await $t(a.ask,.35),await a.run(),_.asked.size>=3&&await Sn("p_nomore",.5),_.talking=!1,_.idle=pe.now,_.asked.size>=2&&!_.both&&await Ny()}}async function KT(){let n=0;for(;_.live;){if(await N(.5),!_.live)return;if(_.talking||_.scare||!wf()){_.idle=pe.now;continue}let e=pe.now-_.idle;if(e>9&&n<1&&(n=1,Sn("p_still",.3)),e>17&&!_.both&&(Zs("wait"),await Ny(),n=1),e>40&&_.both)return Zs("wait"),jT()}}async function Ny(){if(_.both=_.scare=!0,!M.held){_.scare=!1;return}$c(),Rt(.15,.5),await N(.5),i0("p_listen",.2,{who:"On the phone"}),await N(.34),G("i_listen",{at:Vn().toArray(),g:1.6,wet:.4}),await N(1.7),F.state!=="gone"&&Jt(1)&&await et(()=>!Jt(1),2.2),F.y=-9,sn("stand",{x:or[0],z:or[1],gain:.72,stare:1}),F.y=-9,w.grab||Mt(1.5,.9,2.3,1.3),Yt("(His bed is empty.)","",2,2),await N(1.7),await Sn("p_down",.35),w.glance=null,_.beside=!0;let n=ne(-.17,-.02,.03).applyMatrix4(ae.matrixWorld);G("i_down",{at:n.toArray(),g:1.3,wet:0,ref:.5,lp:3600}),Yt("Put down.","In your other ear",2.4,0),Be([10,30,60]),await N(.9),F.y=0,sn("stand",{x:or[0],z:or[1],gain:.72,stare:1}),F.stare=1,await et(()=>Jt(.6),1.6)||Mt(...Vn().toArray(),1.6),await et(()=>Jt(.6),2.6),ki(.35,.3),w.shake=.22,Be([30,40,80]),Uy(),await N(1.7),ki(.08,2),$c(),await N(.8),_.live&&await Te("They both knew everything we\u2019d said out loud.",3),_.scare=!1,_.idle=pe.now}async function Uy(){for(Oi.drops=[];_.beside&&(_.live||_.truth)&&!F.boy;){let n=Vn();if(n.y-=.1,n.x+=.3,n.z-=.16,await N(1.3+ar()*1.6),!_.beside||F.boy)return;Dx(n,.782,()=>{G("drip",{at:[1.35,.78,.5],g:.9}),Oi.drops.push([650+(ar()-.5)*74,628+(ar()-.5)*60,12+ar()*20]),Oi.drops.length>14&&Oi.drops.shift(),js()})}}async function Sy(){for(_.talking=!0,zn(ne(1.585,.7735,.545),"pinch","i",1.2,ne(.3,1,.2)),G("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),tr(""),Be(10),await N(.5),await $t("q_match",.4),await si("i_match",.6),await Sn("p_match",.9),await Sn("p_long",.6),await $t("y_cannot",.5),await Sn("p_both",.8),_.beside||(_.beside=!0,sn("stand",{x:or[0],z:or[1],gain:.72,stare:1})),uo(1.3),await et(()=>Jt(.7),2),_.stop=!0,Rt(.2,.5),await $t("y_both",.4),F.stare=1,Rt(0,.25),Qe("fan",0,.3),await N(2.2),await si("i_how",1.6),await $t("y_how",.4),await N(2.8),await si("i_please",.9),Rt(.5,1.2),Qe("fan",1,1.5),_.caught=!0,_.talking=!1,$c();;)if(await Bn([{t:"\u201CSergeant!\u201D",id:"sergeant"}])==="sergeant")return gd()}async function hd(){if(_.live=!1,Ht(),Ms(),Rt(.8,1),await N(1),uo(),await et(()=>Jt(.8),2),await si("i_sleep",.6),await Te("He was right there. So the one on the phone had to be the ghost.",4),_.late)return Kc("nobody");if(await Ut(1,.9),_.beside=!1,sn("sit",{eyes:1}),_.late=!0,hn("desk"),await gi("0020","Half an hour later",2.2),M.minutes=1460,_.ringing=!0,await Ut(0,.9),await N(1.4),zt("Tap the phone to answer",9),_.canLift=!0,await et(()=>M.held||_.gaveUp,26),_.canLift=!1,Ht(),!M.held)return _.ringing=!1,Kc("nobody");_.ringing=!1,await N(.6),Fy()}async function jT(){return _.live=!1,Yt("(A wet hand closes over yours, and puts the phone down.)","",3.4,0),Be([40,60,90]),w.shake=.3,await N(.7),Ms(),await N(1.8),hd()}async function QT(){_.live=!1,$c(),await vt("cradle",.8),zn(ne(1.86,.74,.05),"grip","m",1),await N(.55),Ee.cut=!0,Ee.wire.visible=!1,G("rattle",{at:[1.86,.6,.05],g:1}),G("crackle",{via:"phone",g:.9}),Be([30,30,60]),w.jolt=.7,await N(.8),er(null),Ms(),Rt(.7,1),await N(1.1),await vt("desk",.8),uo(),await et(()=>Jt(.8),2.4),await si("i_sleep",.7),await Te("He was right there. So the one on the phone had to be the ghost.",3.8),await Te("I slept very well.",2.4),Kc("wrong")}async function Fy(){er("open"),Rt(.5,1),await $t("y_bunk",.4),await Sn("p_weak",1),await Sn("p_weak2",.6),_.live=!0,F.state!=="sit"&&sn("sit",{}),_.late=!0,M0();let n=0,e=et(()=>!_.live,30).then(t=>{!t&&_.live&&Zs("down")});for(;;){let t=await Bn([{t:"\u201CSergeant!\u201D",id:"sergeant"},{t:"Put the phone down",id:"down",act:!0}]);if(t==="sergeant")return gd();if(t==="down"||++n>6)return hd()}}async function gd(){_.live=!1,_.truth=!0,Ht(),Rt(.6,.6),ki(0,.6),await $t("y_wake",.3),_.beside||(_.beside=!0,Jt(1)&&await et(()=>!Jt(1),1.5),sn("stand",{x:or[0],z:or[1],gain:.72,stare:1})),F.stare=1,Uy();for(let a of["tan","hafiz","lim"])G("blanket",{at:Jc(a),g:.8,delay:ar()*.6});for(let a=0;a<6;a++)G("step"+a%2,{at:[0,.05,3.6-a*.6],g:.8,delay:.5+a*.2});await Cn("t_who","Tan",{at:Jc("tan"),g:2.2,wet:.7},.3).then(a=>N(a.len+.5)),_.late?(await $t("y_ravi",.8),Yt("(Only rain.)","",2.4,2),await N(2.2),await Te("Somebody shouted, here. This time it was me.",3.4)):($c(),await Sn("p_tell",.5),await Bn([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await $t("y_said",1.8),await Sn("p_lee3",.5),await $t("y_what",.5),await Sn("p_story",1.4),await Sn("p_rahim",.9));let n=[.05,1.55,.35];G("latch",{at:[-.4,1,0],g:1.1}),M.doorTo=1.15,M.T.spill=.6,G("door_open",{at:[0,1,0],g:1,rate:1.25});for(let a=0;a<5;a++)G("boot"+a%3,{at:[.1,.1,-1.6+a*.4],g:.9,delay:a*.2});zi(n,[w.p.x,1.2,w.p.z],1.3,9),w.grab||Mt(...n,1.5),await N(1);let e=[.95,1.62,1.66];await lt("s_medic",[.02,1.6,.5],.3);for(let a=0;a<6;a++)G("boot"+a%3,{at:[.2-a*.3,.1,-.8-a*.4],g:.8-a*.1,delay:a*.22});for(let a=0;a<4;a++)G("boot"+a%3,{at:[.1+a*.25,.1,.6+a*.3],g:1,delay:a*.3});for(let a=1;a<=12;a++)lo(a*.1,()=>{let o=a/12;zi([.05+.9*o,1.58,.35+1.31*o],[w.p.x,1.2,w.p.z],1.3,9)});w.grab||N(.7).then(()=>Mt(...e,1)),await N(1.3),await lt("s_who",e,.4),uo(1.3),await Vi("i_nobody",.5,"Ravi, next to you");let t=Vn();zi(e,t.toArray(),1,5),await N(1.9),zi(e,[w.p.x,w.p.y-.05,w.p.z],1.1,4),w.grab||Mt(...e,1),await N(1.4),zi(e,t.toArray(),1,4),uo(1),await N(1.5),F.stare=1,await lt("s_first",e,.4),await Bn([{t:"\u201CI said first, Sergeant. Then I looked.\u201D",id:"first"}]),await $t("y_said2",.7),await $t("y_nothere",.4),uo(1.5),await et(()=>Jt(.8),1.5),M.beam.k=0,Ke.on=!1;for(let a of[.1,1,0])ve.lamp.value.multiplyScalar(a),M.T.lamp=a,M.L.lamp=a,await N(.07);M.T.lamp=M.L.lamp=0,Rt(0,.1),await N(.75),G("gasp",{at:Jc("tan"),g:1.6,rate:1.15}),sn("stand",{x:or[0],z:or[1],boy:!0,stare:1}),F.boy=!0,F.stare=1,zi(e,ne(F.x,1.46,F.z).toArray(),1,40),M.beam.now=.9,M.T.lamp=.55,Be([40,60,140]),w.shake=.4,ki(.4,.15),_.beside=!1,await N(2.6),ki(.05,2.5),Rt(.4,2);let i=()=>[F.x,1.45,F.z];await ud("a_out",.5),await ud("a_nobody",1.3),await lt("s_rahim",e,1.2,{g:1.7}),await lt("s_know",e,.8,{g:1.7}),G("rattle",{at:[-2.9,1,1.4],g:1}),G("doorold",{at:[-2.9,1,1.4],g:1.2,rate:.8,delay:.5}),Ee.thirdTo=1,Qe("rainOut",2.2,.8),Qe("rain",1.6,1),M.T.moon=1.3,await N(.7),fd(.8),F.follow=!1,w.grab||Mt(-2.9,1.2,1.4,1.1),F.onStep=()=>G("step"+(F.foot=1-(F.foot||0)),{at:[F.x,.05,F.z],g:.9});let r=[],s=ul(-1.2,1.42,.62);for(let a=0;a<6;a++)lo(.4+a*.5,()=>{r.push([a%2,.55-a*.32,.95+a*.09+(a%2?.07:-.07),-y0/2]),Xo(r)});await s,await ul(-2.72,1.36,.62),await ul(-3.7,1.36,.62),ia(),j.ravioff.visible=Ee.stain.visible=!0,j.ravicover.visible=j.kitbag.visible=!1,zi([-.6,1.6,1],[-2.9,1,1.36],1.2,5),await lt("s_wait",[-.6,1.6,1],.6,{g:2.6}),G("ring",{at:[-6,1,-4],g:0}),await lt("s_stay",[-.4,1.6,1],.4),await _l(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),await Ut(1,.8),_.knows=!!_.caught,He.resume={at:"range",late:!!_.late,knows:_.knows,tin:!!_.tin},bi(),T0()}async function T0(n){_.live=_.truth=!1,M.held=!1,er(null),M.beam=null,Ke.on=!1,ia(),await gy(n),_.phase="end",Ya(!0),_.late?await By():await Oy(),pl(_.late?"both":"seven")}var ud=async(n,e)=>{let t=await Cn(n,"The boy",{at:[F.x,1.45,F.z],g:1.8,wet:.6,ref:1.3},e);await N(t.len+e)};async function Kc(n){_.phase="end",Ht(),_.live=_.truth=!1,ve.shut.value<.9&&await Ut(1,.9),M.beam=null,Ke.on=!1,er(null),n==="wrong"&&await eA(),n==="nobody"&&await tA(),n==="present"&&await nA(),pl(n)}async function eA(){ia(),Rt(0,.6),Qe("fan",.5,1),await gi("Sunday","Ravi\u2019s house. A table full of food.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ae.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]];(async()=>{for(;_.phase==="end"&&!_.hushed;)G(ar()<.5?"tap":"clack",{at:i([ar()*1.4-.7,.8,-.8]),g:.22,rate:1.7+ar()*.6}),await N(.5+ar()*1.1)})();let s=async(l,c)=>{let u=await Cn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await N(u.len+c)},a=l=>$t(l,.4);await s("m_eat",.5),await a("y_wash"),await s("m_wah",.4),await a("y_promise"),Yt("(She laughs.)","",1.8,2),await N(1.6),await s("m_quiet",.7),await s("m_nice",1.4);let o=await Cn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await N(o.len+.4),_.hushed=!0,Qe("fan",0,.4),await N(1.3),Yt("(She stops chewing.)","",2,2),await N(1.6);for(let l=0;l<5;l++)G("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||Yt("(Water is dripping from his chair.)","",3.4,2),await N(.95-l*.1);await N(.6)}async function tA(){ia(),M.dawn=1,M.T.lamp=0,M.T.tube=0,M.T.moon=.9,await Te("In the morning I told Tan a ghost called me. He laughed. Ravi laughed also.",4.4),await Te("So I told myself I\u2019d been right.",2.8),j.ravicover.visible=j.kitbag.visible=j.ravishape.visible=!1,j.ravioff.visible=Ee.stain.visible=!0,hn("him"),Xo([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),Rt(.4,.5),Qe("rain",0,.5),Qe("rainOut",0,.5),await gi("Monday","Bunk 44",2.2),await Ut(0,1.4),G("drip",{at:[1.6,.1,2.1],g:1}),Yt("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await N(1),G("drip",{at:[1.5,.1,2.1],g:1}),await N(2.8);let n=[.2,1.3,1.9];await lt("s_opened",n,.7,{g:1.6}),await lt("s_died",n,.9,{g:1.6}),await lt("s_counted",n,1.2,{g:1.6}),G("drip",{at:[1.6,.1,2.1],g:1}),await lt("s_call",n,1.6,{g:1.6}),await Ut(1,1.2)}async function nA(){await Te("I was so tired. I was asleep before I thought about it.",3.4),M.dawn=1,M.T.lamp=0,Rt(.35,.5),Qe("rain",0,.5),Qe("rainOut",0,.5),hn("top"),sn("stand",{x:1,z:1.15,follow:!0,stare:1}),F.stare=1,M.minutes=360,G("koel",{at:[2,3,12],g:.5,ref:4}),await gi("0600","Roll call",2),await Ut(0,1.4),await N(.8);let n=[.1,1.6,.7];await lt("s_ravi",n,.8,{g:1.8}),await Vi("r_ravi",.7),await lt("s_correct",n,1.4,{g:1.8}),await Ut(1,1.2)}async function ky(n,e){ia(),e0(),Xo([]),Ff(),M.held=!1,j.receiver.visible=!0,M.door=M.doorTo=0,M.dawn=n,Object.assign(M.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:.9,amb:1.2}),Object.assign(M.L,M.T),M.tubeF=1,ve.sat.value=1,M.minutes=360,Rt(.35,.5),Qe("rain",n<1?.8:0,.5),Qe("rainOut",n<1?.8:0,.5),Qe("fan",.6,.6),j.ravicover.visible=j.kitbag.visible=j.ravishape.visible=!1,j.ravioff.visible=Ee.stain.visible=!0,hn("parade"),n===1&&G("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),await gi("0600",e,3);let t=yl.kumar;_l(2,[.2,.1,4],[-.2,.1,3.2]),Ut(0,1.6),await N(.5);for(let r of["kumar","goh"]){await lt("s_"+r,t,.1);let s=Jc(r),a=await Cn("r_"+r,"",{at:[s[0]*.85,s[1],s[2]],g:1.7,wet:.7},.05);await N(a.len+.4)}let i=[.45,1.6,2.2];return _l(2,[.1,.1,3],[.45,.1,2.3]),w.grab||Mt(...i,1),await lt("s_lee",i,.1),await Bn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await $t("present",.6),w.grab||Mt(1.9,.7,2.4,.9),await lt("s_ravi",i,.5),i}var cd=[-2.35,1.36];async function Oy(){let n=await ky(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;N(8).then(()=>{e||lt("s_ravi2",n,.1)}),await Bn([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await $t("y_hosp",.6),await lt("s_seven",n,.7),G("cover",{at:[n[0],1.2,n[2]],g:.9}),await N(1),await Te("He closed the book. He didn\u2019t leave.",2.6),await lt("s_rec",n,1),Rt(.12,1),Qe("fan",.1,1),await N(2.4),sn("stand",{x:cd[0],z:cd[1],boy:!0,follow:!1,bright:.85}),ct.bow=ct.bowTo=.8,await lt("s_rec2",n,1.4),await ud("a_here",.4),Be([12,50,20]),w.grab||Mt(cd[0],1.35,cd[1],1.2),await et(()=>Jt(.8),3),await N(1.2);let t=[-.9,1.55,1.9];_l(3,[.4,.1,2.2],[-.9,.1,1.9],{gap:.55}),await N(1.4),await lt("s_nine",t,.8,{g:1.9}),await lt("s_bed",t,.9,{g:1.9}),await lt("s_batch",t,1.6,{g:1.9}),await lt("s_sorry",t,1.8,{g:1.9}),ct.bowTo=0,await N(1.6),await ud("a_home",1.1),await lt("s_can",t,.9,{g:1.9}),G("rattle",{at:[-2.9,1,1.4],g:.8}),G("doorold",{at:[-2.9,1,1.4],g:1.1,rate:.8,delay:.4}),Ee.thirdTo=1,M.T.moon=1.5,M.T.spill=.5,G("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await N(1.8),F.onStep=()=>G("step"+(F.foot=1-(F.foot||0)),{at:[F.x,.05,F.z],g:.6}),await ul(-3.6,1.36,.5),ia(),await N(.6),await Te("For the first time, there was sun outside.",3.4),await Ut(1,1.8),ho()}async function By(){let n=await ky(.3,"It was still raining. Nobody had slept.");await N(2.6),await Te("Nobody said he was here.",2.6),Rt(.2,.6),G("rattle",{at:[-2.9,1,1.4],g:1}),Be([20,40,60]),await N(.9),M.stay=!0,ct.bow=ct.bowTo=.5;let e=[[Fe.it,-2.55,1.74,"fig_it"],[Fe.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,s,a]of e)Object.assign(r,{on:!0,x:s,z:a,yaw:_0(w.p.x-s,w.p.z-a),y:0,lit:1,warm:0,rx:0,rz:0,gain:r===Fe.it?.8:.95});G("doorold",{at:[-2.9,1,1.4],g:1.2,rate:.75}),Ee.thirdTo=1,Qe("rainOut",2.2,.8),M.T.moon=1.2,w.grab||Mt(-2.6,1.25,1.42,1.1),await N(2.6),G("drip",{at:[-2.5,1,1.5],g:1}),await Te("Two boys were standing at the third door. One of them was Ravi.",3.4),await lt("s_shout",[-.6,1.55,2.2],1.4,{g:1.9}),ct.bowTo=0,await N(1.2),await Bn([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await $t("y_sorry2",1.6);let i=await Cn("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await N(i.len+1.8),await Ut(1,.35),Fe.it.on=Fe.ravi.on=!1,M.stay=!1,Qe("rain",0,1.2),Qe("rainOut",0,1.2),M.dawn=1,ho(),await N(.8),await Ut(0,.8),G("drip",{at:[-2.5,.1,1.5],g:1}),await Te("The rain stopped. When I looked again, there was nobody there.",3.8),await Ut(1,1.6)}function iA(){if(_.canLift&&!M.held){Ar();return}if(!(!M.held||pe.now-M.liftedAt<2.4)&&!(!_.live||_.talking||_.scare||!wf())){if(!(pe.now<M.hangAsk)){M.hangAsk=pe.now+3.2,zt("Tap once more to put it down",3);return}M.hangAsk=0,Zs("down")}}Qs([{id:"matchLive",when:()=>_.live&&M.held&&!_.scare&&!_.late&&!_.caught,hit:rs(1.585,.785,.545,.16,.09,.15),tap:()=>{Be(8),wf()&&!_.talking?Zs("match"):_.want=!0}},{id:"phoneLive",when:()=>_.phase==="call"&&(M.held||_.canLift),hit:rs(1.72,.87,.26,.34,.26,.3),tap:iA},{id:"title",when:()=>_.phase==="title",hit:()=>0,tap:()=>ot.title()}]);Hm(["myBunk","him","tin","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","openHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);var zy=async(n,e={})=>{Ay(),gf(),Object.assign(_,e),Ya(!0),document.querySelector("#chapters").hidden=!0,Yo([dd(),hc()[0]]),w0(),Ye.sheets.forEach(t=>t.bend()),S0(),My(),Ty(),await oo(),n==="look"&&(sn("lie",{eyes:0,turned:.4}),M.T.lamp=1.5,hn("desk"),tr("desk"),Cy()),n==="phone"&&md(!0),n==="rescue"&&(ve.shut.value=1,T0(e.from)),(n==="seven"||n==="both")&&(ve.shut.value=1,_.phase="end",(n==="seven"?Oy:By)().then(()=>pl(n))),n==="hut"&&ny(e.part).then(()=>{e.part<4&&Ry()}),n==="call"&&(tr("desk"),sn("lie",{eyes:1}),M.T.lamp=1.35,_.phase="call",_.busy=!0,hn("desk"),Ar(),N(.4).then(Ly)),n==="ask"&&(tr("desk"),M.T.lamp=1.35,_.phase="call",_.busy=!0,hn("desk"),Ar(),sn("sit",{stare:0}),_.live=!0,N(2.6).then(()=>{M0(),Dy()})),n==="truth"&&(_.phase="call",_.busy=!0,M.T.lamp=1.35,hn("desk"),Ar(),_.beside=!0,sn("stand",{x:or[0],z:or[1],gain:.72,stare:1}),N(.4).then(gd)),["wrong","nobody","present"].includes(n)&&Kc(n)};var Vy=n=>document.querySelector(n);function jc(n){Mv(n),Yf(n),Ym(n),M.expo=He.bright,Qp(n),um(n),ly(n),Ax(n),Nx(n,ae),Kv(n),qx(n),ev(n),Ko(n),Fv(n)}var vd=0;function Gy(n){if(requestAnimationFrame(Gy),window.HOLD){vd=n;return}let e=(n-vd)/1e3;gt.half&&e<.0265||(vd=n,!qa.on&&(jc(Math.min(.05,e)),Xn.render($e,ae),H1(e)))}function rA(){ms.addEventListener("pointerdown",n=>{n.preventDefault();try{ms.setPointerCapture(n.pointerId)}catch{}yf(),Wm(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),ms.addEventListener("pointermove",n=>qm(n.pointerId,n.clientX,n.clientY)),ms.addEventListener("pointerup",n=>Xm(n.pointerId)),ms.addEventListener("pointercancel",n=>ol(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>On.ctx&&yf(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||W1());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])ms.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function sA(){let n=Vy("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Xn.getContext())throw Error("webgl");Lv(),await Promise.all([V1(r=>t(r*.95)),Q1(),rv(),iv()]),hm(),$v(),Lx();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,ol()),Ho(),zm(),qa.on&&(Qp(0),Xn.render($e,ae))}),Ho(),Si.release=()=>ol(),Ey(async()=>{await yf(),bf(He.sound)}),bl(),jc(1/60),Xn.compile($e,ae);for(let r in j)j[r].userData.v=j[r].visible,j[r].visible=!0;Xn.render($e,ae);for(let r in j)j[r].visible=j[r].userData.v;jc(1/60),Xn.render($e,ae),t(1),rA(),ms.addEventListener("webglcontextlost",r=>{r.preventDefault(),location.reload()}),Vy("#load").classList.add("gone"),requestAnimationFrame(r=>{vd=r,Gy(r)}),oo()}catch(i){console.error(i),$u("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={R:de,boy:ct,poseBoy:id,armParts:cy,H:E,E:ze,fist:Se,him:F,put:sn,headAt:Vn,seen:Jt,loadHim:oo,finish:pl,P:Ee,headOf:tl,jump:zy,go:vt,turnTo:Mt,match:{lay:tr,slide:Rf,carry:Qv},hut:{show:ea,pose:Ti,chest:no,evening:jf,recruit:Gf},glare:Ke,reach:un,drop:Nn,G:_,W:M,U:ve,rig:w,reset:hn,ST:_t,world:mm,obj:j,hand:It,cam:ae,perf:gt,clock:pe,touch:Zm,saved:He,save:bi,play:G,A:On,fig:Fe,lightning:fd,frame:jc,title:bl,gl:Xn,scene:$e,async run(n,e=1/30){for(let t=0;t<n;t+=e)jc(e),await 0,await 0,await 0,await 0},draw:()=>Xn.render($e,ae)});sA();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
