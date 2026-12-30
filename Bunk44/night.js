(()=>{var Ay=Object.defineProperty;var ud=(n,e)=>{for(var t in e)Ay(n,t,{get:e[t],enumerable:!0})};var rg=0,Hd=1,sg=2;var Rl=1,ag=2,To=3,Os=0,hi=1,ui=2,da=0,Ao=1,pa=2,Gd=3,Wd=4,og=5;var ma=100,lg=101,cg=102,hg=103,ug=104,fg=200,dg=201,pg=202,mg=203,qd=204,Xd=205,gg=206,vg=207,xg=208,yg=209,_g=210,wg=211,bg=212,Sg=213,Mg=214,wh=0,bh=1,Sh=2,mo=3,Mh=4,Th=5,Ah=6,Eh=7,Yd=0,Tg=1,Ag=2,kr=0,Zd=1,Jd=2,$d=3,Kd=4,jd=5,Qd=6,ep=7;var tp=300,as=301,Bs=302,Cl=303,Il=304,go=1e3,Rr=1001,Rh=1002,un=1003,$h=1004;var np=1005;var Gn=1006,Eg=1007;var Nr=1008;var Di=1009,ip=1010,rp=1011,Eo=1012,Kh=1013,fr=1014,Yi=1015,dr=1016,jh=1017,Qh=1018,ga=1020,sp=35902,ap=35899,op=1021,lp=1022,ki=1023,Ir=1026,Ur=1027,cp=1028,eu=1029,zs=1030,tu=1031;var nu=1033,Pl=33776,Ll=33777,Dl=33778,kl=33779,iu=35840,ru=35841,su=35842,au=35843,ou=36196,lu=37492,cu=37496,hu=37488,uu=37489,Nl=37490,fu=37491,du=37808,pu=37809,mu=37810,gu=37811,vu=37812,xu=37813,yu=37814,_u=37815,wu=37816,bu=37817,Su=37818,Mu=37819,Tu=37820,Au=37821,Eu=36492,Ru=36494,Cu=36495,Iu=36283,Pu=36284,Ul=36285,Lu=36286;var ul=2300,Ch=2301,yh=2302,Nd=2303,Ud=2400,Fd=2401,Od=2402;var Rg=3200;var hp=0,Cg=1,Zi="",Ii="srgb",ca="srgb-linear",fl="linear",Ht="srgb";var _h=7680;var Ig=519,Pg=512,Lg=513,Dg=514,up=515,kg=516,Ng=517,fp=518,dp=519,Ug=35044;var Vs="300 es",qi=2e3,dl=2001;function Ey(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ry={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ry.Float16Array=Float16Array);function Cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fg(){let n=pl("canvas");return n.style.display="block",n}var L0={},vo=null;function pp(...n){let e="THREE."+n.shift();vo?vo("log",e,...n):console.log(e,...n)}function Og(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=Og(n);let e="THREE."+n.shift();if(vo)vo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Og(n);let e="THREE."+n.shift();if(vo)vo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Cr(...n){let e=n.join(" ");e in L0||(L0[e]=!0,st(...n))}function Bg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var zg={[wh]:wh,[Sh]:Ah,[Mh]:Mh,[mo]:Th,[bh]:bh,[Ah]:Sh,[Eh]:Eh,[Th]:mo},Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fd=Math.PI/180,Ih=180/Math.PI;function Fl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function Iy(n,e){return(n%e+e)%e}function dd(n,e,t){return(1-t)*n+t*e}function Du(n){return Math.pow(2,Math.floor(Math.log2(n)))}function mp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Py(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=mp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ly(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=mp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var _p=class _p{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_p.prototype.isVector2=!0;var Tt=_p,jt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,l){let c=i[r+0],h=i[r+1],f=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],b=s[a+3];if(d!==b||c!==u||h!==p||f!==g){let m=c*u+h*p+f*g+d*b;m<0&&(u=-u,p=-p,g=-g,b=-b,m=-m);let v=1-l;if(m<.9995){let T=Math.acos(m),P=Math.sin(T);v=Math.sin(v*T)/P,l=Math.sin(l*T)/P,c=c*v+u*l,h=h*v+p*l,f=f*v+g*l,d=d*v+b*l}else{c=c*v+u*l,h=h*v+p*l,f=f*v+g*l,d=d*v+b*l;let T=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=T,h*=T,f*=T,d*=T}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let l=i[r],c=i[r+1],h=i[r+2],f=i[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=l*g+f*d+c*p-h*u,e[t+1]=c*g+f*u+h*d-l*p,e[t+2]=h*g+f*p+l*u-c*d,e[t+3]=f*g-l*d-c*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(i/2),f=l(r/2),d=l(s/2),u=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"YZX":this._x=u*f*d+h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d-u*p*g;break;case"XZY":this._x=u*f*d-h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d+u*p*g;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],h=t[2],f=t[6],d=t[10],u=i+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>l&&i>d){let p=2*Math.sqrt(1+i-l-d);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(l>d){let p=2*Math.sqrt(1+l-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-l);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,h=t._z,f=t._w;return this._x=i*f+a*l+r*h-s*c,this._y=r*f+a*c+s*l-i*h,this._z=s*f+a*h+i*c-r*l,this._w=a*f-i*l-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let c=1-t;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wp=class wp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(D0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(D0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*r-l*i),f=2*(l*t-s*r),d=2*(s*i-a*t);return this.x=t+c*h+a*d-l*f,this.y=i+c*f+l*h-s*d,this.z=r+c*d+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pd.copy(this).projectOnVector(e),this.sub(pd)}reflect(e){return this.sub(pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wp.prototype.isVector3=!0;var H=wp,pd=new H,D0=new jt,bp=class bp{constructor(e,t,i,r,s,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,h)}set(e,t,i,r,s,a,l,c,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=l,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[3],c=i[6],h=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],b=r[0],m=r[3],v=r[6],T=r[1],P=r[4],C=r[7],L=r[2],E=r[5],y=r[8];return s[0]=a*b+l*T+c*L,s[3]=a*m+l*P+c*E,s[6]=a*v+l*C+c*y,s[1]=h*b+f*T+d*L,s[4]=h*m+f*P+d*E,s[7]=h*v+f*C+d*y,s[2]=u*b+p*T+g*L,s[5]=u*m+p*P+g*E,s[8]=u*v+p*C+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*l*h-i*s*f+i*l*c+r*s*h-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],h=e[7],f=e[8],d=f*a-l*h,u=l*c-f*s,p=h*s-a*c,g=t*d+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=d*b,e[1]=(r*h-f*i)*b,e[2]=(l*i-r*a)*b,e[3]=u*b,e[4]=(f*t-r*c)*b,e[5]=(r*s-l*t)*b,e[6]=p*b,e[7]=(i*c-h*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,l){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*l)+a+e,-r*h,r*c,-r*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return Cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(md.makeScale(e,t)),this}rotate(e){return Cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(md.makeRotation(-e)),this}translate(e,t){return Cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(md.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bp.prototype.isMatrix3=!0;var at=bp,md=new at,k0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dy(){let n={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ht&&(r.r=is(r.r),r.g=is(r.g),r.b=is(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(r.r=po(r.r),r.g=po(r.g),r.b=po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?fl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ca]:{primaries:e,whitePoint:i,transfer:fl,toXYZ:k0,fromXYZ:N0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ii},outputColorSpaceConfig:{drawingBufferColorSpace:Ii}},[Ii]:{primaries:e,whitePoint:i,transfer:Ht,toXYZ:k0,fromXYZ:N0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ii}}}),n}var Mt=Dy();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var eo,Ph=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{eo===void 0&&(eo=pl("canvas")),eo.width=e.width,eo.height=e.height;let r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=eo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=is(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(is(t[i]/255)*255):t[i]=is(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ky=0,xo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=Fl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(gd(r[a].image)):s.push(gd(r[a]))}else s=gd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function gd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var Ny=0,vd=new H,Wn=class n extends Pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rr,r=Rr,s=Gn,a=Nr,l=ki,c=Di,h=n.DEFAULT_ANISOTROPY,f=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=Fl(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vd).x}get height(){return this.source.getSize(vd).y}get depth(){return this.source.getSize(vd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case go:e.x=e.x-Math.floor(e.x);break;case Rr:e.x=e.x<0?0:1;break;case Rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case go:e.y=e.y-Math.floor(e.y);break;case Rr:e.y=e.y<0?0:1;break;case Rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=tp;Wn.DEFAULT_ANISOTROPY=1;var Sp=class Sp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],f=c[4],d=c[8],u=c[1],p=c[5],g=c[9],b=c[2],m=c[6],v=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(h+1)/2,C=(p+1)/2,L=(v+1)/2,E=(f+u)/4,y=(d+b)/4,R=(g+m)/4;return P>C&&P>L?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=E/i,s=y/i):C>L?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=E/r,s=R/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=y/s,r=R/s),this.set(i,r,s,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(u-f)*(u-f));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-b)/T,this.z=(u-f)/T,this.w=Math.acos((h+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sp.prototype.isVector4=!0;var Qt=Sp,Lh=class extends Pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Wn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ml=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dh=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jh=class Jh{constructor(e,t,i,r,s,a,l,c,h,f,d,u,p,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,h,f,d,u,p,g,b,m)}set(e,t,i,r,s,a,l,c,h,f,d,u,p,g,b,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=l,v[13]=c,v[2]=h,v[6]=f,v[10]=d,v[14]=u,v[3]=p,v[7]=g,v[11]=b,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/to.setFromMatrixColumn(e,0).length(),s=1/to.setFromMatrixColumn(e,1).length(),a=1/to.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*d,g=l*f,b=l*d;t[0]=c*f,t[4]=-c*d,t[8]=h,t[1]=p+g*h,t[5]=u-b*h,t[9]=-l*c,t[2]=b-u*h,t[6]=g+p*h,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,g=h*f,b=h*d;t[0]=u+b*l,t[4]=g*l-p,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-l,t[2]=p*l-g,t[6]=b+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,g=h*f,b=h*d;t[0]=u-b*l,t[4]=-a*d,t[8]=g+p*l,t[1]=p+g*l,t[5]=a*f,t[9]=b-u*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=l*f,b=l*d;t[0]=c*f,t[4]=g*h-p,t[8]=u*h+b,t[1]=c*d,t[5]=b*h+u,t[9]=p*h-g,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*h,g=l*c,b=l*h;t[0]=c*f,t[4]=b-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-l*f,t[2]=-h*f,t[6]=p*d+g,t[10]=u-b*d}else if(e.order==="XZY"){let u=a*c,p=a*h,g=l*c,b=l*h;t[0]=c*f,t[4]=-d,t[8]=h*f,t[1]=u*d+b,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=l*f,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uy,e,Fy)}lookAt(e,t,i){let r=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Rs.crossVectors(i,Ri),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Rs.crossVectors(i,Ri)),Rs.normalize(),Zc.crossVectors(Ri,Rs),r[0]=Rs.x,r[4]=Zc.x,r[8]=Ri.x,r[1]=Rs.y,r[5]=Zc.y,r[9]=Ri.y,r[2]=Rs.z,r[6]=Zc.z,r[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[4],c=i[8],h=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],b=i[6],m=i[10],v=i[14],T=i[3],P=i[7],C=i[11],L=i[15],E=r[0],y=r[4],R=r[8],z=r[12],N=r[1],B=r[5],J=r[9],V=r[13],X=r[2],K=r[6],ie=r[10],Y=r[14],oe=r[3],$=r[7],le=r[11],ke=r[15];return s[0]=a*E+l*N+c*X+h*oe,s[4]=a*y+l*B+c*K+h*$,s[8]=a*R+l*J+c*ie+h*le,s[12]=a*z+l*V+c*Y+h*ke,s[1]=f*E+d*N+u*X+p*oe,s[5]=f*y+d*B+u*K+p*$,s[9]=f*R+d*J+u*ie+p*le,s[13]=f*z+d*V+u*Y+p*ke,s[2]=g*E+b*N+m*X+v*oe,s[6]=g*y+b*B+m*K+v*$,s[10]=g*R+b*J+m*ie+v*le,s[14]=g*z+b*V+m*Y+v*ke,s[3]=T*E+P*N+C*X+L*oe,s[7]=T*y+P*B+C*K+L*$,s[11]=T*R+P*J+C*ie+L*le,s[15]=T*z+P*V+C*Y+L*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],h=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],b=e[7],m=e[11],v=e[15],T=c*p-h*u,P=l*p-h*d,C=l*u-c*d,L=a*p-h*f,E=a*u-c*f,y=a*d-l*f;return t*(b*T-m*P+v*C)-i*(g*T-m*L+v*E)+r*(g*P-b*L+v*y)-s*(g*C-b*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10];return t*(a*f-l*h)-i*(s*f-l*c)+r*(s*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],h=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],b=e[13],m=e[14],v=e[15],T=t*l-i*a,P=t*c-r*a,C=t*h-s*a,L=i*c-r*l,E=i*h-s*l,y=r*h-s*c,R=f*b-d*g,z=f*m-u*g,N=f*v-p*g,B=d*m-u*b,J=d*v-p*b,V=u*v-p*m,X=T*V-P*J+C*B+L*N-E*z+y*R;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return e[0]=(l*V-c*J+h*B)*K,e[1]=(r*J-i*V-s*B)*K,e[2]=(b*y-m*E+v*L)*K,e[3]=(u*E-d*y-p*L)*K,e[4]=(c*N-a*V-h*z)*K,e[5]=(t*V-r*N+s*z)*K,e[6]=(m*C-g*y-v*P)*K,e[7]=(f*y-u*C+p*P)*K,e[8]=(a*J-l*N+h*R)*K,e[9]=(i*N-t*J-s*R)*K,e[10]=(g*E-b*C+v*T)*K,e[11]=(d*C-f*E-p*T)*K,e[12]=(l*z-a*B-c*R)*K,e[13]=(t*B-i*z+r*R)*K,e[14]=(b*P-g*L-m*T)*K,e[15]=(f*L-d*P+u*T)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,l=e.y,c=e.z,h=s*a,f=s*l;return this.set(h*a+i,h*l-r*c,h*c+r*l,0,h*l+r*c,f*l+i,f*c-r*a,0,h*c-r*l,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,h=s+s,f=a+a,d=l+l,u=s*h,p=s*f,g=s*d,b=a*f,m=a*d,v=l*d,T=c*h,P=c*f,C=c*d,L=i.x,E=i.y,y=i.z;return r[0]=(1-(b+v))*L,r[1]=(p+C)*L,r[2]=(g-P)*L,r[3]=0,r[4]=(p-C)*E,r[5]=(1-(u+v))*E,r[6]=(m+T)*E,r[7]=0,r[8]=(g+P)*y,r[9]=(m-T)*y,r[10]=(1-(u+b))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=to.set(r[0],r[1],r[2]).length(),l=to.set(r[4],r[5],r[6]).length(),c=to.set(r[8],r[9],r[10]).length();s<0&&(a=-a),or.copy(this);let h=1/a,f=1/l,d=1/c;return or.elements[0]*=h,or.elements[1]*=h,or.elements[2]*=h,or.elements[4]*=f,or.elements[5]*=f,or.elements[6]*=f,or.elements[8]*=d,or.elements[9]*=d,or.elements[10]*=d,t.setFromRotationMatrix(or),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,r,s,a,l=qi,c=!1){let h=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,b;if(c)g=s/(a-s),b=a*s/(a-s);else if(l===qi)g=-(a+s)/(a-s),b=-2*a*s/(a-s);else if(l===dl)g=-a/(a-s),b=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,l=qi,c=!1){let h=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,b;if(c)g=1/(a-s),b=a/(a-s);else if(l===qi)g=-2/(a-s),b=-(a+s)/(a-s);else if(l===dl)g=-1/(a-s),b=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jh.prototype.isMatrix4=!0;var Ot=Jh,to=new H,or=new Ot,Uy=new H(0,0,0),Fy=new H(1,1,1),Rs=new H,Zc=new H,Ri=new H,U0=new Ot,F0=new jt,Ls=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],h=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return F0.setFromEuler(this),this.setFromQuaternion(F0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Oy=0,O0=new H,no=new jt,Kr=new Ot,Jc=new H,ol=new H,By=new H,zy=new jt,B0=new H(1,0,0),z0=new H(0,1,0),V0=new H(0,0,1),H0={type:"added"},Vy={type:"removed"},io={type:"childadded",child:null},xd={type:"childremoved",child:null},yd=!0,_d=!0,Lr=class n extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ls,i=new jt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new at}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=yd,this.matrixWorldAutoUpdate=_d,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(B0,e)}rotateY(e){return this.rotateOnAxis(z0,e)}rotateZ(e){return this.rotateOnAxis(V0,e)}translateOnAxis(e,t){return O0.copy(e).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(B0,e)}translateY(e){return this.translateOnAxis(z0,e)}translateZ(e){return this.translateOnAxis(V0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jc.copy(e):Jc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kr.lookAt(ol,Jc,this.up):Kr.lookAt(Jc,ol,this.up),this.quaternion.setFromRotationMatrix(Kr),r&&(Kr.extractRotation(r.matrixWorld),no.setFromRotationMatrix(Kr),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H0),io.child=e,this.dispatchEvent(io),io.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vy),xd.child=e,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H0),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,zy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(l){let c=[];for(let h in l){let f=l[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d=e}};Lr.DEFAULT_UP=new H(0,1,0);var ns=class extends Lr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hy={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),v=this._getHandJoint(h,b);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ns;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},ra={h:0,s:0,l:0};function wd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var kt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=Iy(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=wd(a,s,e+1/3),this.g=wd(a,s,e),this.b=wd(a,s,e-1/3)}return Mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ii){function i(s){s!==void 0&&parseFloat(s)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ii){let i=Vg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ii){return Mt.workingToColorSpace(ii.copy(this),e),Math.round(Ct(ii.r*255,0,255))*65536+Math.round(Ct(ii.g*255,0,255))*256+Math.round(Ct(ii.b*255,0,255))}getHexString(e=Ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(ii.copy(this),t);let i=ii.r,r=ii.g,s=ii.b,a=Math.max(i,r,s),l=Math.min(i,r,s),c,h,f=(l+a)/2;if(l===a)c=0,h=0;else{let d=a-l;switch(h=f<=.5?d/(a+l):d/(2-a-l),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=Ii){Mt.workingToColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,r=ii.b;return e!==Ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(ra),lr.s===0&&(lr.h=ra.h),ra.s===0&&(ra.h=lr.h);let i=dd(lr.h,ra.h,t),r=dd(lr.s,ra.s,t),s=dd(lr.l,ra.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new kt;kt.NAMES=Vg;var gl=class extends Lr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cr=new H,jr=new H,bd=new H,Qr=new H,ro=new H,so=new H,G0=new H,Sd=new H,Md=new H,Td=new H,Ad=new Qt,Ed=new Qt,Rd=new Qt,vl=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),cr.subVectors(e,t),r.cross(cr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){cr.subVectors(r,t),jr.subVectors(i,t),bd.subVectors(e,t);let a=cr.dot(cr),l=cr.dot(jr),c=cr.dot(bd),h=jr.dot(jr),f=jr.dot(bd),d=a*h-l*l;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*c-l*f)*u,g=(a*f-l*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qr)===null?!1:Qr.x>=0&&Qr.y>=0&&Qr.x+Qr.y<=1}static getInterpolation(e,t,i,r,s,a,l,c){return this.getBarycoord(e,t,i,r,Qr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qr.x),c.addScaledVector(a,Qr.y),c.addScaledVector(l,Qr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ad.setScalar(0),Ed.setScalar(0),Rd.setScalar(0),Ad.fromBufferAttribute(e,t),Ed.fromBufferAttribute(e,i),Rd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ad,s.x),a.addScaledVector(Ed,s.y),a.addScaledVector(Rd,s.z),a}static isFrontFacing(e,t,i,r){return cr.subVectors(i,t),jr.subVectors(e,t),cr.cross(jr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cr.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),cr.cross(jr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,l;ro.subVectors(r,i),so.subVectors(s,i),Sd.subVectors(e,i);let c=ro.dot(Sd),h=so.dot(Sd);if(c<=0&&h<=0)return t.copy(i);Md.subVectors(e,r);let f=ro.dot(Md),d=so.dot(Md);if(f>=0&&d<=f)return t.copy(r);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(ro,a);Td.subVectors(e,s);let p=ro.dot(Td),g=so.dot(Td);if(g>=0&&p<=g)return t.copy(s);let b=p*h-c*g;if(b<=0&&h>=0&&g<=0)return l=h/(h-g),t.copy(i).addScaledVector(so,l);let m=f*g-p*d;if(m<=0&&d-f>=0&&p-g>=0)return G0.subVectors(s,r),l=(d-f)/(d-f+(p-g)),t.copy(r).addScaledVector(G0,l);let v=1/(m+b+u);return a=b*v,l=u*v,t.copy(i).addScaledVector(ro,a).addScaledVector(so,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ds=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,hr):hr.fromBufferAttribute(s,a),hr.applyMatrix4(e.matrixWorld),this.expandByPoint(hr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$c.copy(i.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hr),hr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ll),Kc.subVectors(this.max,ll),ao.subVectors(e.a,ll),oo.subVectors(e.b,ll),lo.subVectors(e.c,ll),!Cd(Gy,ao,oo,lo,Kc)))return!1;Cs.subVectors(oo,ao),Is.subVectors(lo,oo),sa.subVectors(ao,lo);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-sa.z,sa.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,sa.z,0,-sa.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-sa.y,sa.x,0];return Cd(t,ao,oo,lo,Kc)?(jc.crossVectors(Cs,Is),t=[jc.x,jc.y,jc.z],Cd(t,ao,oo,lo,Kc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new H,new H,new H,new H,new H,new H,new H,new H],hr=new H,$c=new Ds,ao=new H,oo=new H,lo=new H,Cs=new H,Is=new H,sa=new H,ll=new H,Kc=new H,jc=new H,aa=new H,Gy=[1,0,0,0,1,0,0,0,1];function Cd(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){aa.fromArray(n,s);let l=r.x*Math.abs(aa.x)+r.y*Math.abs(aa.y)+r.z*Math.abs(aa.z),c=e.dot(aa),h=t.dot(aa),f=i.dot(aa);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>l)return!1}return!0}var Rn=new H,Qc=new Tt,Wy=0,Jt=class extends Pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ug,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=e!==void 0?mp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qc.fromBufferAttribute(this,t),Qc.applyMatrix3(e),this.setXY(t,Qc.x,Qc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Py(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ly(e,this.array)}};var xl=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yl=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xi=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},qy=new Ds,cl=new H,Id=new H,wo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);let t=cl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(cl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(Id)),this.expandByPoint(cl.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xy=0,Wi=new Ot,Pd=new Lr,co=new H,Ci=new Ds,hl=new Ds,Ar=new H,eh=new H,th=new H,wi=class n extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=Fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ey(e)?yl:xl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ci.setFromBufferAttribute(s),this.morphTargetsRelative?(eh.addVectors(this.boundingBox.min,Ci.min),th.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(eh),this.boundingBox.expandByPoint(th)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];hl.setFromBufferAttribute(l),this.morphTargetsRelative?(eh.addVectors(Ci.min,hl.min),th.addVectors(Ci.max,hl.max),Ci.expandByPoint(eh),Ci.expandByPoint(th)):(Ci.expandByPoint(hl.min),Ci.expandByPoint(hl.max))}Ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ar.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ar));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],c=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)Ar.fromBufferAttribute(l,h),c&&(co.fromBufferAttribute(e,h),Ar.add(co)),r=Math.max(r,i.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(i.count);for(let z=0;z<i.count;z++)l[z]=new H,c[z]=new H;let f=new H,d=new H,u=new H,p=new Tt,g=new Tt,b=new Tt,m=new H,v=new H;function T(z,N,B){h[z]=h[N]=h[B]=1,f.fromBufferAttribute(i,z),d.fromBufferAttribute(i,N),u.fromBufferAttribute(i,B),p.fromBufferAttribute(s,z),g.fromBufferAttribute(s,N),b.fromBufferAttribute(s,B),d.sub(f),u.sub(f),g.sub(p),b.sub(p);let J=1/(g.x*b.y-b.x*g.y);isFinite(J)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(u,-g.y).multiplyScalar(J),v.copy(u).multiplyScalar(g.x).addScaledVector(d,-b.x).multiplyScalar(J),l[z].add(m),l[N].add(m),l[B].add(m),c[z].add(v),c[N].add(v),c[B].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let z=0,N=P.length;z<N;++z){let B=P[z],J=B.start,V=B.count;for(let X=J,K=Math.min(e.count,J+V);X<K;X+=3)T(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let C=new H,L=new H,E=new H,y=new H;function R(z){E.fromBufferAttribute(r,z),y.copy(E);let N=l[z];C.copy(N),C.sub(E.multiplyScalar(E.dot(N))).normalize(),C.lengthSq()===0&&(Math.abs(y.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(y,C).normalize()),L.crossVectors(y,N);let J=L.dot(c[z])<0?-1:1;a.setXYZW(z,C.x,C.y,C.z,J)}for(let z=0,N=i.count;z<N;++z)h[z]&&R(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new H,s=new H,a=new H,l=new H,c=new H,h=new H,f=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,m),l.add(f),c.add(f),h.add(f),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function e(l,c){let h=l.array,f=l.itemSize,d=l.normalized,u=new h.constructor(c.length*f),p=0,g=0;for(let b=0,m=c.length;b<m;b++){l.isInterleavedBufferAttribute?p=c[b]*l.data.stride+l.offset:p=c[b]*f;for(let v=0;v<f;v++)u[g++]=h[p++]}return new Jt(u,f,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=e(c,i);t.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,d=h.length;f<d;f++){let u=h[f],p=e(u,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ld=new H,Yy=new H,Zy=new at,ur=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ld.subVectors(i,t).cross(Yy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ld),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zy.getNormalMatrix(e),r=this.coplanarPoint(Ld).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jy=0,ha=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Fl(),this.name="",this.type="Material",this.blending=Ao,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Xd,this.blendEquation=ma,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_h,this.stencilZFail=_h,this.stencilZPass=_h,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ur().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new H,Dd=new H,nh=new H,ih=new H,_l=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Dd.copy(e).add(t).multiplyScalar(.5),nh.copy(t).sub(e).normalize(),ih.copy(this.origin).sub(Dd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(nh),l=ih.dot(this.direction),c=-ih.dot(nh),h=ih.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*c-l,u=a*l-c,g=s*f,d>=0)if(u>=-g)if(u<=g){let b=1/f;d*=b,u*=b,p=d*(d+a*u+2*l)+u*(a*d+u+2*c)+h}else u=s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+h;else u=-s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+h;else u<=-g?(d=Math.max(0,-(-a*s+l)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+h):(d=Math.max(0,-(a*s+l)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Dd).addScaledVector(nh,u),p}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),r=ts.dot(ts)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,l,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(l=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,l=this.direction,c=l.x,h=l.y,f=l.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,v=i.x-a.x,T=i.y-a.y,P=i.z-a.z,C=Math.abs(c),L=Math.abs(h),E=Math.abs(f),y,R,z,N,B,J,V,X,K,ie,Y,oe;if(C>=L&&C>=E?(z=c,J=d,K=g,oe=v,c>=0?(y=h,R=f,N=u,B=p,V=b,X=m,ie=T,Y=P):(y=f,R=h,N=p,B=u,V=m,X=b,ie=P,Y=T)):L>=E?(z=h,J=u,K=b,oe=T,h>=0?(y=f,R=c,N=p,B=d,V=m,X=g,ie=P,Y=v):(y=c,R=f,N=d,B=p,V=g,X=m,ie=v,Y=P)):(z=f,J=p,K=m,oe=P,f>=0?(y=c,R=h,N=d,B=u,V=g,X=b,ie=v,Y=T):(y=h,R=c,N=u,B=d,V=b,X=g,ie=T,Y=v)),z===0)return null;let $=y/z,le=R/z,ke=1/z,Oe=N-$*J,ft=B-le*J,ne=V-$*K,Me=X-le*K,Be=ie-$*oe,Ze=Y-le*oe,Re=Be*Me-Ze*ne,lt=Oe*Ze-ft*Be,gn=ne*ft-Me*Oe;if(r){if(Re<0||lt<0||gn<0)return null}else if((Re<0||lt<0||gn<0)&&(Re>0||lt>0||gn>0))return null;let je=Re+lt+gn;if(je===0)return null;let Ut=ke*(Re*J+lt*K+gn*oe);return(je>0?Ut<0:Ut>0)?null:this.at(Ut/je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ua=class extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},W0=new Ot,oa=new _l,rh=new wo,q0=new H,sh=new H,ah=new H,oh=new H,X0=new H,Y0=new H,Z0=new H,lh=new Tt,ch=new Tt,hh=new Tt,kd=new Qt,uh=new Qt,J0=new H,fh=new H,nt=class extends Lr{constructor(e=new wi,t=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],l=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){uh.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=c[h];d!==0&&(kd.fromBufferAttribute(a[h],t),l?uh.addScaledVector(kd,d):uh.addScaledVector(kd.sub(i),d))}i.add(uh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rh.copy(i.boundingSphere),rh.applyMatrix4(s),oa.copy(e.ray).recast(e.near),!(rh.containsPoint(oa.origin)===!1&&(oa.intersectSphere(rh,q0)===null||oa.origin.distanceToSquared(q0)>(e.far-e.near)**2))&&(W0.copy(s).invert(),oa.copy(e.ray).applyMatrix4(W0),!(i.boundingBox!==null&&oa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oa)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],v=a[m.materialIndex],T=Math.max(m.start,p.start),P=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let C=T,L=P;C<L;C+=3){let E=l.getX(C),y=l.getX(C+1),R=l.getX(C+2);r=dh(this,v,e,i,h,f,d,E,y,R),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,v=b;m<v;m+=3){let T=l.getX(m),P=l.getX(m+1),C=l.getX(m+2);r=dh(this,a,e,i,h,f,d,T,P,C),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],v=a[m.materialIndex],T=Math.max(m.start,p.start),P=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let C=T,L=P;C<L;C+=3){let E=C,y=C+1,R=C+2;r=dh(this,v,e,i,h,f,d,E,y,R),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,v=b;m<v;m+=3){let T=m,P=m+1,C=m+2;r=dh(this,a,e,i,h,f,d,T,P,C),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function $y(n,e,t,i,r,s,a,l){let c;if(e.side===hi?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===Os,l),c===null)return null;fh.copy(l),fh.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(fh);return h<t.near||h>t.far?null:{distance:h,point:fh.clone(),object:n}}function dh(n,e,t,i,r,s,a,l,c,h){n.getVertexAttribute("position",l,sh),n.getVertexAttribute("position",c,ah),n.getVertexAttribute("position",h,oh);let f=$y(n,e,t,i,sh,ah,oh,J0);if(f){let d=new H;vl.getBarycoord(J0,sh,ah,oh,d),r&&(n.getVertexAttribute("uv",l,lh),n.getVertexAttribute("uv",c,ch),n.getVertexAttribute("uv",h,hh),f.uv=new Tt().addScaledVector(lh,d.x).addScaledVector(ch,d.y).addScaledVector(hh,d.z)),s&&(n.getVertexAttribute("uv1",l,lh),n.getVertexAttribute("uv1",c,ch),n.getVertexAttribute("uv1",h,hh),f.uv1=new Tt().addScaledVector(lh,d.x).addScaledVector(ch,d.y).addScaledVector(hh,d.z)),a&&(n.getVertexAttribute("normal",l,X0),n.getVertexAttribute("normal",c,Y0),n.getVertexAttribute("normal",h,Z0),f.normal=new H().addScaledVector(X0,d.x).addScaledVector(Y0,d.y).addScaledVector(Z0,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:l,b:c,c:h,normal:new H,materialIndex:0};vl.getNormal(sh,ah,oh,u.normal),f.face=u,f.barycoord=d}return f}var bo=class extends Wn{constructor(e=null,t=1,i=1,r,s,a,l,c,h=un,f=un,d,u){super(null,a,l,c,h,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var la=new wo,Ky=new Tt(.5,.5),ph=new H,fa=class{constructor(e=new ur,t=new ur,i=new ur,r=new ur,s=new ur,a=new ur){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi,i=!1){let r=this.planes,s=e.elements,a=s[0],l=s[1],c=s[2],h=s[3],f=s[4],d=s[5],u=s[6],p=s[7],g=s[8],b=s[9],m=s[10],v=s[11],T=s[12],P=s[13],C=s[14],L=s[15];if(r[0].setComponents(h-a,p-f,v-g,L-T).normalize(),r[1].setComponents(h+a,p+f,v+g,L+T).normalize(),r[2].setComponents(h+l,p+d,v+b,L+P).normalize(),r[3].setComponents(h-l,p-d,v-b,L-P).normalize(),i)r[4].setComponents(c,u,m,C).normalize(),r[5].setComponents(h-c,p-u,v-m,L-C).normalize();else if(r[4].setComponents(h-c,p-u,v-m,L-C).normalize(),t===qi)r[5].setComponents(h+c,p+u,v+m,L+C).normalize();else if(t===dl)r[5].setComponents(c,u,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),la.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),la.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(la)}intersectsSprite(e){la.center.set(0,0,0);let t=Ky.distanceTo(e.center);return la.radius=.7071067811865476+t,la.applyMatrix4(e.matrixWorld),this.intersectsSphere(la)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ph.x=r.normal.x>0?e.max.x:e.min.x,ph.y=r.normal.y>0?e.max.y:e.min.y,ph.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ph)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$0=new Ot,kh=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];$0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new fa),i[r].setFromProjectionMatrix($0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fa),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wl=class extends Wn{constructor(e=[],t=as,i,r,s,a,l,c,h,f){super(e,t,i,r,s,a,l,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ks=class extends Wn{constructor(e,t,i,r,s,a,l,c,h){super(e,t,i,r,s,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Wn{constructor(e,t,i=fr,r,s,a,l=un,c=un,h,f=Ir,d=1){if(f!==Ir&&f!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,l,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bl=class extends rs{constructor(e,t=fr,i=as,r,s,a=un,l=un,c,h=Ir){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},So=class n extends wi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Xi(h,3)),this.setAttribute("normal",new Xi(f,3)),this.setAttribute("uv",new Xi(d,2));function g(b,m,v,T,P,C,L,E,y,R,z){let N=C/y,B=L/R,J=C/2,V=L/2,X=E/2,K=y+1,ie=R+1,Y=0,oe=0,$=new H;for(let le=0;le<ie;le++){let ke=le*B-V;for(let Oe=0;Oe<K;Oe++){let ft=Oe*N-J;$[b]=ft*T,$[m]=ke*P,$[v]=X,h.push($.x,$.y,$.z),$[b]=0,$[m]=0,$[v]=E>0?1:-1,f.push($.x,$.y,$.z),d.push(Oe/y),d.push(1-le/R),Y+=1}}for(let le=0;le<R;le++)for(let ke=0;ke<y;ke++){let Oe=u+ke+K*le,ft=u+ke+K*(le+1),ne=u+(ke+1)+K*(le+1),Me=u+(ke+1)+K*le;c.push(Oe,ft,Me),c.push(ft,ne,Me),oe+=6}l.addGroup(p,oe,z),p+=oe,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ml=class n extends wi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,l=Math.floor(i),c=Math.floor(r),h=l+1,f=c+1,d=e/l,u=t/c,p=[],g=[],b=[],m=[];for(let v=0;v<f;v++){let T=v*u-a;for(let P=0;P<h;P++){let C=P*d-s;g.push(C,-T,0),b.push(0,0,1),m.push(P/l),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let T=0;T<l;T++){let P=T+h*v,C=T+h*(v+1),L=T+1+h*(v+1),E=T+1+h*v;p.push(P,C,E),p.push(C,L,E)}this.setIndex(p),this.setAttribute("position",new Xi(g,3)),this.setAttribute("normal",new Xi(b,3)),this.setAttribute("uv",new Xi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function va(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(K0(r))r.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(K0(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ri(n){let e={};for(let t=0;t<n.length;t++){let i=va(n[t]);for(let r in i)e[r]=i[r]}return e}function K0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Hg={clone:va,merge:ri},Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dr=class extends ha{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=e_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new at().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ss=class extends Dr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nh=class extends ha{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uh=class extends ha{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let l=t[1];e<l&&(i=2,s=l);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fh=class extends Ns{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ud,endingEnd:Ud}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,l=r[s],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case Fd:s=e,l=2*t-i;break;case Od:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fd:a=e,c=2*i-t;break;case Od:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),b=g*g,m=b*g,v=-u*m+2*u*b-u*g,T=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,P=(-1-p)*m+(1.5+p)*b+.5*g,C=p*m-p*b;for(let L=0;L!==l;++L)s[L]=v*a[f+L]+T*a[h+L]+P*a[c+L]+C*a[d+L];return s}},Oh=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,f=(i-t)/(r-t),d=1-f;for(let u=0;u!==l;++u)s[u]=a[h+u]*d+a[c+u]*f;return s}},Bh=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zh=class extends Ns{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(r-t),b=1-g;for(let m=0;m!==l;++m)s[m]=a[h+m]*b+a[c+m]*g;return s}let u=l*2,p=e-1;for(let g=0;g!==l;++g){let b=a[h+g],m=a[c+g],v=p*u+g*2,T=d[v],P=d[v+1],C=e*u+g*2,L=f[C],E=f[C+1],y=n_(i,t,T,L,r);s[g]=Gg(y,b,P,E,m)}return s}};function Gg(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function t_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function n_(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let l=Gg(s,e,t,i,r)-n;if(Math.abs(l)<1e-10)break;let c=t_(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}var Li=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),mh(e.settings)&&(i.settings={inTangents:ho(e.settings.inTangents,Array),outTangents:ho(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ul:t=this.InterpolantFactoryMethodDiscrete;break;case Ch:t=this.InterpolantFactoryMethodLinear;break;case yh:t=this.InterpolantFactoryMethodSmooth;break;case Nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return st("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return yh;case this.InterpolantFactoryMethodBezier:return Nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;mh(this.settings)&&(j0(this.settings.inTangents,e),j0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;mh(this.settings)&&(Q0(this.settings.inTangents,e),Q0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(r!==void 0&&Cy(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){Qe("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===yh,s=e.length-1,a=1;for(let l=1;l<s;++l){let c=!1,h=e[l],f=e[l+1];if(h!==f&&(l!==1||h!==e[0]))if(r)c=!0;else{let d=l*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let b=t[d+g];if(b!==t[u+g]||b!==t[p+g]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let d=l*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let l=s*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,mh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function j0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Q0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Ch;var Us=class extends Li{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=ul;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Vh.prototype.ValueTypeName="color";var Hh=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Hh.prototype.ValueTypeName="number";var Gh=class extends Ns{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t),h=e*l;for(let f=h+l;h!==f;h+=4)jt.slerpFlat(s,0,a,h-l,a,h,c);return s}},Tl=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Li{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ul;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends Li{constructor(e,t,i,r){super(e,t,i,r)}};Wh.prototype.ValueTypeName="vector";var qh=class{constructor(e,t,i){let r=this,s=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,l),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],g=h[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wg=new qh,Xh=class{constructor(e){this.manager=e!==void 0?e:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var gh=new H,vh=new jt,Er=new H,Al=class extends Lr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gh,vh,Er),Er.x===1&&Er.y===1&&Er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,vh,Er.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(gh,vh,Er),Er.x===1&&Er.y===1&&Er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,vh,Er.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ps=new H,eg=new Tt,tg=new Tt,ci=class extends Al{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ih*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ih*2*Math.atan(Math.tan(fd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,eg,tg),t.subVectors(tg,eg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fd*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yh=class extends Al{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var uo=-90,fo=1,Mo=class extends Lr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ci(uo,fo,e,t);r.layers=this.layers,this.add(r);let s=new ci(uo,fo,e,t);s.layers=this.layers,this.add(s);let a=new ci(uo,fo,e,t);a.layers=this.layers,this.add(a);let l=new ci(uo,fo,e,t);l.layers=this.layers,this.add(l);let c=new ci(uo,fo,e,t);c.layers=this.layers,this.add(c);let h=new ci(uo,fo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,l,c]=t;for(let h of t)this.remove(h);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,h,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zh=class extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vp="\\[\\]\\.:\\/",i_=new RegExp("["+vp+"]","g"),xp="[^"+vp+"]",r_="[^"+vp.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",xp),a_=/(WCOD+)?/.source.replace("WCOD",r_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xp),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xp),c_=new RegExp("^"+s_+a_+o_+l_+"$"),h_=["material","materials","bones","map"],xh=["__proto__","constructor","prototype"],Bd=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);h_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(xh.includes(i)||xh.includes(t.objectIndex)||xh.includes(r)||xh.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Bd;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rA=new Float32Array(1);var ng=new Ot,El=class{constructor(e,t,i=0,r=1/0){this.ray=new _l(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ng.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ng),this}intersectObject(e,t=!0,i=[]){return zd(e,this,i,t),i.sort(ig),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)zd(e[r],this,i,t);return i.sort(ig),i}};function ig(n,e){return n.distance-e.distance}function zd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,l=s.length;a<l;a++)zd(s[a],e,t,!0)}}var Mp=class Mp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Mp.prototype.isMatrix2=!0;var Vd=Mp;function yp(n,e,t,i){let r=u_(i);switch(t){case op:return n*e;case cp:return n*e/r.components*r.byteLength;case eu:return n*e/r.components*r.byteLength;case zs:return n*e*2/r.components*r.byteLength;case tu:return n*e*2/r.components*r.byteLength;case lp:return n*e*3/r.components*r.byteLength;case ki:return n*e*4/r.components*r.byteLength;case nu:return n*e*4/r.components*r.byteLength;case Pl:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ru:case au:return Math.max(n,16)*Math.max(e,8)/4;case iu:case su:return Math.max(n,8)*Math.max(e,8)/2;case ou:case lu:case hu:case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cu:case Nl:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Eu:case Ru:case Cu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Iu:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ul:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u_(n){switch(n){case Di:case ip:return{byteLength:1,components:1};case Eo:case rp:case dr:return{byteLength:2,components:1};case jh:case Qh:return{byteLength:2,components:4};case fr:case Kh:case Yi:return{byteLength:4,components:1};case sp:case ap:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function f1(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function d_(n){let e=new WeakMap;function t(c,h){let f=c.array,d=c.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,h,f){let d=h.array,u=h.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,d);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let b=u[p],m=u[g];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,b=u.length;g<b;g++){let m=u[g];n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:s,remove:a,update:l}}var p_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m_=`#ifdef USE_ALPHAHASH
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
#endif`,g_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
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
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,S_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,R_=`#ifdef USE_BUMPMAP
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
} // validated`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ew=`#ifdef USE_GRADIENTMAP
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
}`,tw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sw=`#ifdef USE_ANISOTROPY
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
#endif`,aw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ow=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hw=`PhysicalMaterial material;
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
#endif`,uw=`uniform sampler2D dfgLUT;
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
}`,fw=`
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
#endif`,dw=`#if defined( RE_IndirectDiffuse )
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
#endif`,pw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_w=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ww=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sw=`#if defined( USE_POINTS_UV )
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
#endif`,Mw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Aw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ew=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cw=`#ifdef USE_MORPHTARGETS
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
#endif`,Iw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uw=`#ifdef USE_NORMALMAP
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
#endif`,Fw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ow=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ww=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$w=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jw=`float getShadowMask() {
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
}`,Qw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pb=`uniform sampler2D t2D;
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`uniform float backgroundBlurriness;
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
}`,vb=`varying vec3 vWorldDirection;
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
}`,yb=`#include <common>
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
}`,wb=`#define DISTANCE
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,Ib=`#define LAMBERT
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
}`,Pb=`#define MATCAP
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
}`,Lb=`#define MATCAP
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
}`,Db=`#define NORMAL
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
}`,kb=`#define NORMAL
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
}`,Ob=`#define STANDARD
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
}`,Bb=`#define TOON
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
}`,zb=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Wb=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:p_,alphahash_pars_fragment:m_,alphamap_fragment:g_,alphamap_pars_fragment:v_,alphatest_fragment:x_,alphatest_pars_fragment:y_,aomap_fragment:__,aomap_pars_fragment:w_,batching_pars_vertex:b_,batching_vertex:S_,begin_vertex:M_,beginnormal_vertex:T_,bsdfs:A_,iridescence_fragment:E_,bumpmap_pars_fragment:R_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:I_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:L_,color_fragment:D_,color_pars_fragment:k_,color_pars_vertex:N_,color_vertex:U_,common:F_,defaultnormal_vertex:O_,displacementmap_pars_vertex:B_,displacementmap_vertex:z_,emissivemap_fragment:V_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:W_,envmap_fragment:q_,envmap_common_pars_fragment:X_,envmap_pars_fragment:Y_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:sw,envmap_vertex:J_,fog_vertex:$_,fog_pars_vertex:K_,fog_fragment:j_,fog_pars_fragment:Q_,gradientmap_pars_fragment:ew,lightmap_pars_fragment:tw,lights_lambert_fragment:nw,lights_lambert_pars_fragment:iw,lights_pars_begin:rw,lights_toon_fragment:aw,lights_toon_pars_fragment:ow,lights_phong_fragment:lw,lights_phong_pars_fragment:cw,lights_physical_fragment:hw,lights_physical_pars_fragment:uw,lights_fragment_begin:fw,lights_fragment_maps:dw,lights_fragment_end:pw,lightprobes_pars_fragment:mw,logdepthbuf_fragment:gw,logdepthbuf_pars_fragment:vw,logdepthbuf_pars_vertex:xw,logdepthbuf_vertex:yw,map_fragment:_w,map_pars_fragment:ww,map_particle_fragment:bw,map_particle_pars_fragment:Sw,metalnessmap_fragment:Mw,metalnessmap_pars_fragment:Tw,morphinstance_vertex:Aw,morphcolor_vertex:Ew,morphnormal_vertex:Rw,morphtarget_pars_vertex:Cw,morphtarget_vertex:Iw,normal_fragment_begin:Pw,normal_fragment_maps:Lw,normal_pars_fragment:Dw,normal_pars_vertex:kw,normal_vertex:Nw,normalmap_pars_fragment:Uw,clearcoat_normal_fragment_begin:Fw,clearcoat_normal_fragment_maps:Ow,clearcoat_pars_fragment:Bw,iridescence_pars_fragment:zw,opaque_fragment:Vw,packing:Hw,premultiplied_alpha_fragment:Gw,project_vertex:Ww,dithering_fragment:qw,dithering_pars_fragment:Xw,roughnessmap_fragment:Yw,roughnessmap_pars_fragment:Zw,shadowmap_pars_fragment:Jw,shadowmap_pars_vertex:$w,shadowmap_vertex:Kw,shadowmask_pars_fragment:jw,skinbase_vertex:Qw,skinning_pars_vertex:eb,skinning_vertex:tb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:rb,tonemapping_fragment:sb,tonemapping_pars_fragment:ab,transmission_fragment:ob,transmission_pars_fragment:lb,uv_pars_fragment:cb,uv_pars_vertex:hb,uv_vertex:ub,worldpos_vertex:fb,background_vert:db,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:vb,cube_frag:xb,depth_vert:yb,depth_frag:_b,distance_vert:wb,distance_frag:bb,equirect_vert:Sb,equirect_frag:Mb,linedashed_vert:Tb,linedashed_frag:Ab,meshbasic_vert:Eb,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:Ib,meshmatcap_vert:Pb,meshmatcap_frag:Lb,meshnormal_vert:Db,meshnormal_frag:kb,meshphong_vert:Nb,meshphong_frag:Ub,meshphysical_vert:Fb,meshphysical_frag:Ob,meshtoon_vert:Bb,meshtoon_frag:zb,points_vert:Vb,points_frag:Hb,shadow_vert:Gb,shadow_frag:Wb,sprite_vert:qb,sprite_frag:Xb},zl=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new So(5,5,5),s=new Dr({name:"CubemapFromEquirect",uniforms:va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:da});s.uniforms.tEquirect.value=t;let a=new nt(r,s),l=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Gn),new Mo(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Uu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new nt(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===as||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fu(n,e,t){return new zl(n,{minFilter:Nr,generateMipmaps:e,type:dr,colorSpace:ca,depthBuffer:t})}function Co(n,e,t){return new Dr({name:n,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:hi,blending:da,depthTest:!1,depthWrite:!1})}function qg(n){return Co(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xg(n){return Co(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yb=256,Yg=256,Zb=512,Ep=class{constructor(e){this._cubeMapGenerator=new Uu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Du(6/s),16),Yb),l=Math.min(2*a,Yg),c=2/l,h=2/a,f=Math.max(Math.sqrt(Math.max(s*s-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fu(a,!1,!1),i.texture.minFilter=Gn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jb());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===as||e.mapping===Bs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Du(r),Yg),Zb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jb(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Or={basic:{uniforms:ri([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:ri([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:ri([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:ri([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:ri([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new kt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:ri([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:ri([De.points,De.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:ri([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:ri([De.common,De.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:ri([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:ri([De.sprite,De.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:ri([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:ri([De.lights,De.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Or.physical={uniforms:ri([Or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var ku={r:0,b:0,g:0},$b=new Ot,d1=new at;d1.set(-1,0,0,0,1,0,0,0,1);function Kb(n,e,t,i,r,s){let a=new kt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null,p=new WeakMap,g=null;function b(L){let E=L.isScene===!0?L.background:null;if(E&&E.isTexture){let y=E.mapping;(y===as||y===Bs||y===Cl||y===Il)&&L.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(L):E=e.get(E)}return E}function m(L){let E=L.background,y=p.get(L);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(L,y));let R=L.backgroundBlurriness;if(y.texture!==E||y.version!==E.pmremVersion||y.blurriness!==R){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;g===null&&(g=new Ep(n)),y.renderTarget=g.fromTexture(E,R,y.renderTarget),y.texture!==E&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),E.addEventListener("dispose",y.onTextureDispose),y.texture=E),y.version=E.pmremVersion,y.blurriness=R}return y.renderTarget.texture}function v(L){let E=!1,y=b(L);y===null?P(a,l):y&&y.isColor&&(P(y,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(L,E){let y=b(E);y&&y.isCubeTexture?(h===void 0&&(h=new nt(new So(1,1,1),new Dr({name:"BackgroundCubeMaterial",uniforms:va(Or.backgroundCube.uniforms),vertexShader:Or.backgroundCube.vertexShader,fragmentShader:Or.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,z,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($b.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(d1),h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ht,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new nt(new Ml(2,2),new Dr({name:"BackgroundMaterial",uniforms:va(Or.background.uniforms),vertexShader:Or.background.vertexShader,fragmentShader:Or.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null))}function P(L,E){L.getRGB(ku,gp(n)),t.buffers.color.setClear(ku.r,ku.g,ku.b,E,s)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(L,E=1){a.set(L),l=E,P(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,P(a,l)},render:v,addToRenderList:T,dispose:C}}function jb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function l(B,J,V,X,K){let ie=!1,Y=d(B,X,V,J);s!==Y&&(s=Y,h(s.object)),ie=p(B,X,V,K),ie&&g(B,X,V,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,C(B,J,V,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function h(B){return n.bindVertexArray(B)}function f(B){return n.deleteVertexArray(B)}function d(B,J,V,X){let K=X.wireframe===!0,ie=i[J.id];ie===void 0&&(ie={},i[J.id]=ie);let Y=B.isInstancedMesh===!0?B.id:0,oe=ie[Y];oe===void 0&&(oe={},ie[Y]=oe);let $=oe[V.id];$===void 0&&($={},oe[V.id]=$);let le=$[K];return le===void 0&&(le=u(c()),$[K]=le),le}function u(B){let J=[],V=[],X=[];for(let K=0;K<t;K++)J[K]=0,V[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:V,attributeDivisors:X,object:B,attributes:{},index:null}}function p(B,J,V,X){let K=s.attributes,ie=J.attributes,Y=0,oe=V.getAttributes();for(let $ in oe)if(oe[$].location>=0){let ke=K[$],Oe=ie[$];if(Oe===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(Oe=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(Oe=B.instanceColor)),ke===void 0||ke.attribute!==Oe||Oe&&ke.data!==Oe.data)return!0;Y++}return s.attributesNum!==Y||s.index!==X}function g(B,J,V,X){let K={},ie=J.attributes,Y=0,oe=V.getAttributes();for(let $ in oe)if(oe[$].location>=0){let ke=ie[$];ke===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(ke=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(ke=B.instanceColor));let Oe={};Oe.attribute=ke,ke&&ke.data&&(Oe.data=ke.data),K[$]=Oe,Y++}s.attributes=K,s.attributesNum=Y,s.index=X}function b(){let B=s.newAttributes;for(let J=0,V=B.length;J<V;J++)B[J]=0}function m(B){v(B,0)}function v(B,J){let V=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;V[B]=1,X[B]===0&&(n.enableVertexAttribArray(B),X[B]=1),K[B]!==J&&(n.vertexAttribDivisor(B,J),K[B]=J)}function T(){let B=s.newAttributes,J=s.enabledAttributes;for(let V=0,X=J.length;V<X;V++)J[V]!==B[V]&&(n.disableVertexAttribArray(V),J[V]=0)}function P(B,J,V,X,K,ie,Y){Y===!0?n.vertexAttribIPointer(B,J,V,K,ie):n.vertexAttribPointer(B,J,V,X,K,ie)}function C(B,J,V,X){b();let K=X.attributes,ie=V.getAttributes(),Y=J.defaultAttributeValues;for(let oe in ie){let $=ie[oe];if($.location>=0){let le=K[oe];if(le===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(le=B.instanceColor)),le!==void 0){let ke=le.normalized,Oe=le.itemSize,ft=e.get(le);if(ft===void 0)continue;let ne=ft.buffer,Me=ft.type,Be=ft.bytesPerElement,Ze=Me===n.INT||Me===n.UNSIGNED_INT||le.gpuType===Kh;if(le.isInterleavedBufferAttribute){let Re=le.data,lt=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,gn=le.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let je=0;je<$.locationSize;je++)v($.location+je,Re.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let je=0;je<$.locationSize;je++)m($.location+je);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let je=0;je<$.locationSize;je++)P($.location+je,Oe/$.locationSize,Me,ke,lt*Be,(gn+Oe/$.locationSize*je)*Be,Ze)}else{if(le.isInstancedBufferAttribute){for(let Re=0;Re<$.locationSize;Re++)v($.location+Re,le.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<$.locationSize;Re++)m($.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Re=0;Re<$.locationSize;Re++)P($.location+Re,Oe/$.locationSize,Me,ke,Oe*Be,Oe/$.locationSize*Re*Be,Ze)}}else if(Y!==void 0){let ke=Y[oe];if(ke!==void 0)switch(ke.length){case 2:n.vertexAttrib2fv($.location,ke);break;case 3:n.vertexAttrib3fv($.location,ke);break;case 4:n.vertexAttrib4fv($.location,ke);break;default:n.vertexAttrib1fv($.location,ke)}}}}T()}function L(){z();for(let B in i){let J=i[B];for(let V in J){let X=J[V];for(let K in X){let ie=X[K];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete X[K]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;let J=i[B.id];for(let V in J){let X=J[V];for(let K in X){let ie=X[K];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete X[K]}}delete i[B.id]}function y(B){for(let J in i){let V=i[J];for(let X in V){let K=V[X];if(K[B.id]===void 0)continue;let ie=K[B.id];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete K[B.id]}}}function R(B){for(let J in i){let V=i[J],X=B.isInstancedMesh===!0?B.id:0,K=V[X];if(K!==void 0){for(let ie in K){let Y=K[ie];for(let oe in Y)f(Y[oe].object),delete Y[oe];delete K[ie]}delete V[X],Object.keys(V).length===0&&delete i[J]}}}function z(){N(),a=!0,s!==r&&(s=r,h(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:z,resetDefaultState:N,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:T}}function Qb(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function l(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function e2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==ki&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let R=y===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Di&&y!==Yi&&!R&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(st("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:T,maxVaryings:P,maxFragmentUniforms:C,maxSamples:L,samples:E}}function t2(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ur,l=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,v=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?f(null):h();else{let T=s?0:i,P=T*4,C=v.clippingState||null;c.value=C,C=f(g,u,P,p);for(let L=0;L!==P;++L)C[L]=t[L];v.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let v=p+b*4,T=u.matrixWorldInverse;l.getNormalMatrix(T),(m===null||m.length<v)&&(m=new Float32Array(v));for(let P=0,C=p;P!==b;++P,C+=4)a.copy(d[P]).applyMatrix4(T,l),a.normal.toArray(m,C),m[C+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Zg=256,n2=3,i2=20,p1=256,m1=16,r2=3,s2=new H,a2=new kt,Ou=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:l=s2}=s,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(a2));let m=new Mo(i,r,f);return m.position.copy(l),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=b,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zg,Du(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Bs?this._setSize(e.image.length===0?Zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Fu(e,!1,!1),i=Math.log2(e)-n2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=o2(),this._integrationMaterial=l2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/m1);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-r2)s.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(p1*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function o2(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p1}u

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
	`)}function l2(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m1}},`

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
	`)}function c2(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i2}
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
	`)}function h2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===Cl||p===Il)if(e.has(u)){let g=e.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let b=new zl(g.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",h),l(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Cl||p===Il,b=p===as||p===Bs;if(g||b){let m=t.get(u),v=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return i===null&&(i=new Ou(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let T=u.image;return g&&T&&T.height>0||b&&T&&c(T)?(i===null&&(i=new Ou(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function l(u,p){return p===Cl?u.mapping=as:p===Il&&(u.mapping=Bs),u}function c(u){let p=0,g=6;for(let b=0;b<g;b++)u[b]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function u2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Cr("WebGLRenderer: "+i+" extension not supported."),r}}}function f2(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function l(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete r[g.id],a.unregister(g);let b=s.get(g);b&&(e.remove(b),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,b){return r[b.id]!==void 0||(b.addEventListener("dispose",l),r[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function f(g){let b=g.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function d(g){let b=g.index,m=g.attributes.position,v=0;if(m===void 0)return;let T=b!==null?b.count:m.count-1,P=m.count>=65535?yl:xl,C=new P(Math.ceil(T/3)*6,1),L=C.array;if(b!==null){let y=b.array;v=b.version;for(let R=0,z=0;R<T;R+=3){let N=y[R+0],B=y[R+1],J=y[R+2];L[z++]=N,L[z++]=B,L[z++]=B,L[z++]=J,L[z++]=J,L[z++]=N}}else{v=m.version;for(let y=0,R=0;y<T;y+=3){let z=y+0,N=y+1,B=y+2;L[R++]=z,L[R++]=N,L[R++]=N,L[R++]=B,L[R++]=B,L[R++]=z}}C.version=v;let E=s.get(g);E&&e.remove(E),s.set(g,C)}function u(g){let b=s.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in r){let b=r[g].deref();b!==void 0&&c(b)}}return{get:h,update:f,getWireframeAttribute:u,dispose:p}}function d2(n,e,t){let i;function r(d){i=d}let s,a;function l(d){s=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let b=0;for(let m=0;m<p;m++)b+=u[m];t.update(b,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function p2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function m2(n,e,t){let i=new WeakMap,r=new Qt;function s(a,l,c){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(l);if(u===void 0||u.count!==d){let z=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],P=0;p===!0&&(P=1),g===!0&&(P=2),b===!0&&(P=3);let C=l.attributes.position.count*P,L=1;C>e.maxTextureSize&&(L=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let E=new Float32Array(C*L*4*d),y=new ml(E,C,L,d);y.type=Yi,y.needsUpdate=!0;let R=P*4;for(let N=0;N<d;N++){let B=m[N],J=v[N],V=T[N],X=C*L*4*N;for(let K=0;K<B.count;K++){let ie=K*R;p===!0&&(r.fromBufferAttribute(B,K),E[X+ie+0]=r.x,E[X+ie+1]=r.y,E[X+ie+2]=r.z,E[X+ie+3]=0),g===!0&&(r.fromBufferAttribute(J,K),E[X+ie+4]=r.x,E[X+ie+5]=r.y,E[X+ie+6]=r.z,E[X+ie+7]=0),b===!0&&(r.fromBufferAttribute(V,K),E[X+ie+8]=r.x,E[X+ie+9]=r.y,E[X+ie+10]=r.z,E[X+ie+11]=V.itemSize===4?r.w:1)}}u={count:d,texture:y,size:new Tt(C,L)},i.set(l,u),l.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<h.length;b++)p+=h[b];let g=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function g2(n,e,t,i,r){let s=new WeakMap;function a(h){let f=r.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function l(){s=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}var v2={[Zd]:"LINEAR_TONE_MAPPING",[Jd]:"REINHARD_TONE_MAPPING",[$d]:"CINEON_TONE_MAPPING",[Kd]:"ACES_FILMIC_TONE_MAPPING",[Qd]:"AGX_TONE_MAPPING",[ep]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};function x2(n,e,t,i,r,s){let a=new Pi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,f=new wi;f.setAttribute("position",new Xi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Xi([0,2,0,0,2,0],2));let d=new ss({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(f,d),p=new Yh(-1,1,1,-1,0,1),g=null,b=null,m=!1,v,T=null,P=[],C=!1,L=performance.now();this.setSize=function(E,y){a.setSize(E,y),l!==null&&l.setSize(E,y),c!==null&&c.setSize(E,y);for(let R=0;R<P.length;R++){let z=P[R];z.setSize&&z.setSize(E,y)}},this.setEffects=function(E){P=E,C=P.length>0&&P[0].isRenderPass===!0;let y=a.width,R=a.height;P.length>0&&l===null&&(l=new Pi(y,R,{type:dr,depthBuffer:!1,stencilBuffer:!1}),c=new Pi(y,R,{type:dr,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&P.some(N=>N.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&h===null&&(h=new rs(y,R),s===!0&&(h.format=Ur,h.type=ga)),a.dispose(),a.depthTexture=z?h:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let N=0;N<P.length;N++){let B=P[N];B.setSize&&B.setSize(y,R),z&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(E,y){if(m||E.toneMapping===kr&&P.length===0)return!1;if(T=y,y!==null){let R=y.width,z=y.height;(a.width!==R||a.height!==z)&&this.setSize(R,z)}return C===!1&&E.setRenderTarget(a),v=E.toneMapping,E.toneMapping=kr,!0},this.hasRenderPass=function(){return C},this.end=function(E){E.toneMapping=v,m=!0;let y=performance.now(),R=(y-L)/1e3;L=y;let z=a,N=l;for(let B=0;B<P.length;B++){let J=P[B];J.enabled!==!1&&(J.render(E,N,z,R),J.needsSwap!==!1&&(z=N,N=N===l?c:l))}if(g!==E.outputColorSpace||b!==E.toneMapping){g=E.outputColorSpace,b=E.toneMapping,d.defines={},Mt.getTransfer(g)===Ht&&(d.defines.SRGB_TRANSFER="");let B=v2[b];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(T),E.render(u,p),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}var g1=new Wn,v1=new rs(1,1),x1=new bl(1),y1=new ml,_1=new Dh,w1=new wl,Jg=[],$g=[],Kg=new Float32Array(16),jg=new Float32Array(9),Qg=new Float32Array(4);function Io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Jg[r];if(s===void 0&&(s=new Float32Array(r),Jg[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(s,l)}return s}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zu(n,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function w2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function S2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;Qg.set(i),n.uniformMatrix2fv(this.addr,!1,Qg),Ln(t,i)}}function M2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;jg.set(i),n.uniformMatrix3fv(this.addr,!1,jg),Ln(t,i)}}function T2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,i))return;Kg.set(i),n.uniformMatrix4fv(this.addr,!1,Kg),Ln(t,i)}}function A2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function R2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function C2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function I2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function L2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function D2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function Vu(n){return n.version===0&&(n.compareFunction=dp,n.needsUpdate=!0),n}function k2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Vu(v1):s=g1,t.setTexture2D(e||s,r)}function N2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_1,r)}function U2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Vu(x1):s=w1,t.setTextureCube(e||s,r)}function F2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||y1,r)}function O2(n){switch(n){case 5126:return y2;case 35664:return _2;case 35665:return w2;case 35666:return b2;case 35674:return S2;case 35675:return M2;case 35676:return T2;case 5124:case 35670:return A2;case 35667:case 35671:return E2;case 35668:case 35672:return R2;case 35669:case 35673:return C2;case 5125:return I2;case 36294:return P2;case 36295:return L2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return k2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return F2}}function B2(n,e){n.uniform1fv(this.addr,e)}function z2(n,e){let t=Io(e,this.size,2);n.uniform2fv(this.addr,t)}function V2(n,e){let t=Io(e,this.size,3);n.uniform3fv(this.addr,t)}function H2(n,e){let t=Io(e,this.size,4);n.uniform4fv(this.addr,t)}function G2(n,e){let t=Io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function W2(n,e){let t=Io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function q2(n,e){let t=Io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X2(n,e){n.uniform1iv(this.addr,e)}function Y2(n,e){n.uniform2iv(this.addr,e)}function Z2(n,e){n.uniform3iv(this.addr,e)}function J2(n,e){n.uniform4iv(this.addr,e)}function $2(n,e){n.uniform1uiv(this.addr,e)}function K2(n,e){n.uniform2uiv(this.addr,e)}function j2(n,e){n.uniform3uiv(this.addr,e)}function Q2(n,e){n.uniform4uiv(this.addr,e)}function eS(n,e,t){let i=this.cache,r=e.length,s=zu(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vu(v1):a=g1;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||a,s[l])}function tS(n,e,t){let i=this.cache,r=e.length,s=zu(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_1,s[a])}function nS(n,e,t){let i=this.cache,r=e.length,s=zu(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vu(x1):a=w1;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||a,s[l])}function iS(n,e,t){let i=this.cache,r=e.length,s=zu(t,r);Pn(i,s)||(n.uniform1iv(this.addr,s),Ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||y1,s[a])}function rS(n){switch(n){case 5126:return B2;case 35664:return z2;case 35665:return V2;case 35666:return H2;case 35674:return G2;case 35675:return W2;case 35676:return q2;case 5124:case 35670:return X2;case 35667:case 35671:return Y2;case 35668:case 35672:return Z2;case 35669:case 35673:return J2;case 5125:return $2;case 36294:return K2;case 36295:return j2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return eS;case 35679:case 36299:case 36307:return tS;case 35680:case 36300:case 36308:case 36293:return nS;case 36289:case 36303:case 36311:case 36292:return iS}}var Rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=O2(t.type)}},Cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rS(t.type)}},Ip=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(e,t[l.id],i)}}},Tp=/(\w+)(\])?(\[|\.)?/g;function e1(n,e){n.seq.push(e),n.map[e.id]=e}function sS(n,e,t){let i=n.name,r=i.length;for(Tp.lastIndex=0;;){let s=Tp.exec(i),a=Tp.lastIndex,l=s[1],c=s[2]==="]",h=s[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){e1(t,h===void 0?new Rp(l,n,e):new Cp(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new Ip(l),e1(t,d)),t=d}}}var Ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);sS(l,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function t1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var aS=37297,oS=0;function lS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var n1=new at;function cS(n){Mt._getMatrix(n1,Mt.workingColorSpace,n);let e=`mat3( ${n1.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case fl:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function i1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+lS(n.getShaderSource(e),l)}else return s}function hS(n,e){let t=cS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uS={[Zd]:"Linear",[Jd]:"Reinhard",[$d]:"Cineon",[Kd]:"ACESFilmic",[Qd]:"AgX",[ep]:"Neutral",[jd]:"Custom"};function fS(n,e){let t=uS[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nu=new H;function dS(){Mt.getLuminanceCoefficients(Nu);let n=Nu.x.toFixed(4),e=Nu.y.toFixed(4),t=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bl).join(`
`)}function mS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Bl(n){return n!==""}function r1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(n){return n.replace(vS,xS)}function xS(n,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pp(t)}var yS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a1(n){return n.replace(yS,_S)}function _S(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function o1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var wS={[Rl]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function bS(n){return wS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SS={[Bs]:"ENVMAP_MODE_REFRACTION"};function MS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":SS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TS={[Yd]:"ENVMAP_BLENDING_MULTIPLY",[Tg]:"ENVMAP_BLENDING_MIX",[Ag]:"ENVMAP_BLENDING_ADD"};function AS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":TS[n.combine]||"ENVMAP_BLENDING_NONE"}function ES(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,c=bS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=MS(t),d=AS(t),u=pS(t),p=mS(s),g=r.createProgram(),b,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bl).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Bl).join(`
`),m.length>0&&(m+=`
`)):(b=[o1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bl).join(`
`),m=[o1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?wt.tonemapping_pars_fragment:"",t.toneMapping!==kr?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,hS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bl).join(`
`)),a=Pp(a),a=r1(a,t),a=s1(a,t),l=Pp(l),l=r1(l,t),l=s1(l,t),a=a1(a),l=a1(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Vs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=v+b+a,P=v+m+l,C=t1(r,r.VERTEX_SHADER,T),L=t1(r,r.FRAGMENT_SHADER,P);r.attachShader(g,C),r.attachShader(g,L),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(N){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(g)||"",J=r.getShaderInfoLog(C)||"",V=r.getShaderInfoLog(L)||"",X=B.trim(),K=J.trim(),ie=V.trim(),Y=!0,oe=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,C,L);else{let $=i1(r,C,"vertex"),le=i1(r,L,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+$+`
`+le)}else X!==""?st("WebGLProgram: Program Info Log:",X):(K===""||ie==="")&&(oe=!1);oe&&(N.diagnostics={runnable:Y,programLog:X,vertexShader:{log:K,prefix:b},fragmentShader:{log:ie,prefix:m}})}r.deleteShader(C),r.deleteShader(L),y=new Ro(r,g),R=gS(r,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(g,aS)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=L,this}var RS=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dp(e),t.set(e,i)),i}},Dp=class{constructor(e){this.id=RS++,this.code=e,this.usedTimes=0}};function CS(n){return n===zs||n===Nl||n===Ul}function IS(n,e,t,i,r,s){let a=new yo,l=new Lp,c=new Set,h=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,R,z,N,B,J){let V=N.fog,X=B.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,ie=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||K,ie),oe=u[y.type],$=i.precision;y.precision!==null&&($=i.getMaxPrecision(y.precision),$!==y.precision&&st("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ke=le!==void 0?le.length:0,Oe=0;X.morphAttributes.position!==void 0&&(Oe=1),X.morphAttributes.normal!==void 0&&(Oe=2),X.morphAttributes.color!==void 0&&(Oe=3);let ft,ne,Me,Be;if(oe){let Ie=Or[oe];ft=Ie.vertexShader,ne=Ie.fragmentShader}else{ft=y.vertexShader,ne=y.fragmentShader;let Ie=l.getVertexShaderStage(y),_t=l.getFragmentShaderStage(y);l.update(y,Ie,_t),Me=Ie.id,Be=_t.id}let Ze=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),lt=B.isInstancedMesh===!0,gn=B.isBatchedMesh===!0,je=!!y.map,Ut=!!y.matcap,qt=!!Y,Et=qt&&Y.isPMREMTexture===!0,Vn=!!y.aoMap,vn=!!y.lightMap,zi=!!y.bumpMap&&y.wireframe===!1,nn=!!y.normalMap,rr=!!y.displacementMap,Hn=!!y.emissiveMap,Ei=!!y.metalnessMap,Vi=!!y.roughnessMap,Hi=y.anisotropy>0,O=y.clearcoat>0,Gi=y.diffuseRoughness>0,rn=y.dispersion>0,sn=y.retroreflectivity>0,_e=y.iridescence>0,Cn=y.sheen>0,et=y.transmission>0,ct=Hi&&!!y.anisotropyMap,I=O&&!!y.clearcoatMap,w=O&&!!y.clearcoatNormalMap,G=O&&!!y.clearcoatRoughnessMap,he=Gi&&!!y.diffuseRoughnessMap,re=_e&&!!y.iridescenceMap,ve=_e&&!!y.iridescenceThicknessMap,we=Cn&&!!y.sheenColorMap,ee=Cn&&!!y.sheenRoughnessMap,te=!!y.specularMap,ye=!!y.specularColorMap,ze=!!y.specularIntensityMap,k=et&&!!y.transmissionMap,Q=et&&!!y.thicknessMap,ue=!!y.gradientMap,me=!!y.alphaMap,Ae=y.alphaTest>0,Ce=!!y.alphaHash,tt=!!y.extensions,fe=kr;y.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(fe=n.toneMapping);let xt=Et?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ye={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:ft,fragmentShader:ne,defines:y.defines,customVertexShaderID:Me,customFragmentShaderID:Be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:gn,batchingColor:gn&&B._colorsTexture!==null,instancing:lt,instancingColor:lt&&B.instanceColor!==null,instancingMorph:lt&&B.morphTexture!==null,outputColorSpace:Ze===null?n.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:je,matcap:Ut,envMap:qt,envMapMode:qt&&Y.mapping,envMapPMREM:Et,envMapMaxLod:Et?xt.length-1:null,envMapSize:Et?xt[0].width:null,aoMap:Vn,lightMap:vn,bumpMap:zi,normalMap:nn,displacementMap:rr,emissiveMap:Hn,normalMapObjectSpace:nn&&y.normalMapType===Cg,normalMapTangentSpace:nn&&y.normalMapType===hp,packedNormalMap:nn&&y.normalMapType===hp&&CS(y.normalMap.format),metalnessMap:Ei,roughnessMap:Vi,anisotropy:Hi,anisotropyMap:ct,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Gi,diffuseRoughnessMap:he,dispersion:rn,retroreflection:sn,iridescence:_e,iridescenceMap:re,iridescenceThicknessMap:ve,sheen:Cn,sheenColorMap:we,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ye,specularIntensityMap:ze,transmission:et,transmissionMap:k,thicknessMap:Q,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Ao&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:Ae,alphaHash:Ce,combine:y.combine,mapUv:je&&p(y.map.channel),aoMapUv:Vn&&p(y.aoMap.channel),lightMapUv:vn&&p(y.lightMap.channel),bumpMapUv:zi&&p(y.bumpMap.channel),normalMapUv:nn&&p(y.normalMap.channel),displacementMapUv:rr&&p(y.displacementMap.channel),emissiveMapUv:Hn&&p(y.emissiveMap.channel),metalnessMapUv:Ei&&p(y.metalnessMap.channel),roughnessMapUv:Vi&&p(y.roughnessMap.channel),anisotropyMapUv:ct&&p(y.anisotropyMap.channel),clearcoatMapUv:I&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(y.sheenRoughnessMap.channel),specularMapUv:te&&p(y.specularMap.channel),specularColorMapUv:ye&&p(y.specularColorMap.channel),specularIntensityMapUv:ze&&p(y.specularIntensityMap.channel),transmissionMapUv:k&&p(y.transmissionMap.channel),thicknessMapUv:Q&&p(y.thicknessMap.channel),alphaMapUv:me&&p(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(nn||Hi),vertexNormals:!!X.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(je||me),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||X.attributes.normal===void 0&&nn===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:Oe,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:je&&y.map.isVideoTexture===!0&&Mt.getTransfer(y.map.colorSpace)===Ht,decodeVideoTextureEmissive:Hn&&y.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(y.emissiveMap.colorSpace)===Ht,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ui,flipSided:y.side===hi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||gn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function b(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)R.push(z),R.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(m(R,y),v(R,y)),R.push(y.customProgramCacheKey),R.join()}function m(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function v(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function T(y){let R=u[y.type],z;if(R){let N=Or[R];z=Hg.clone(N.uniforms)}else z=y.uniforms;return z}function P(y,R){let z=f.get(R);return z!==void 0?++z.usedTimes:(z=new ES(n,R,y,r),h.push(z),f.set(R,z)),z}function C(y){if(--y.usedTimes===0){let R=h.indexOf(y);h[R]=h[h.length-1],h.pop(),f.delete(y.cacheKey),y.destroy()}}function L(y){l.remove(y)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:T,acquireProgram:P,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:E}}function PS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,c){n.get(a)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function LS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function l1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function c1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,b,m,v){let T=n[e];return T===void 0?(T={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:v},n[e]=T):(T.id=u.id,T.object=u,T.geometry=p,T.material=g,T.materialVariant=a(u),T.groupOrder=b,T.renderOrder=u.renderOrder,T.z=m,T.group=v),e++,T}function c(u,p,g,b,m,v,T){T.reversedDepth===!0&&(m=-m);let P=l(u,p,g,b,m,v);g.transmission>0?i.push(P):g.transparent===!0?r.push(P):t.push(P)}function h(u,p,g,b,m,v){let T=l(u,p,g,b,m,v);g.transmission>0?i.unshift(T):g.transparent===!0?r.unshift(T):t.unshift(T)}function f(u,p){t.length>1&&t.sort(u||LS),i.length>1&&i.sort(p||l1),r.length>1&&r.sort(p||l1)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:h,finish:d,sort:f}}function DS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new c1,n.set(i,[a])):r>=s.length?(a=new c1,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new kt};break;case"SpotLight":t={position:new H,direction:new H,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new kt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":t={color:new kt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function NS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var US=0;function FS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function OS(n){let e=new kS,t=NS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new H,s=new Ot,a=new Ot;function l(h){let f=0,d=0,u=0,p=0,g=0,b=0,m=0,v=0,T=0,P=0,C=0,L=0,E=0,y=0,R=0,z=0;h.sort(FS);for(let B=0,J=h.length;B<J;B++){let V=h[B],X=V.color,K=V.intensity,ie=V.distance,Y=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===zs?Y=V.shadow.map.texture:Y=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)f+=X.r*K,d+=X.g*K,u+=X.b*K;else if(V.isSunLight){let oe=e.get(V);if(oe.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let $=V.shadow,le=t.get(V);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=le,i.sunShadowMap[g]=Y;let ke=$.getViewportCount();for(let Oe=0;Oe<ke;Oe++)i.sunShadowMatrix[b+Oe]=$.getMatrix(Oe),i.sunShadowCascade[b+Oe]=$._cascadeData[Oe];b+=ke,g++}i.sun[p]=oe,p++}else if(V.isDirectionalLight){let oe=e.get(V);if(oe.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let $=V.shadow,le=t.get(V);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=V.shadow.matrix,L++}i.directional[m]=oe,m++}else if(V.isSpotLight){let oe=e.get(V);oe.position.setFromMatrixPosition(V.matrixWorld),oe.color.copy(X).multiplyScalar(K),oe.distance=ie,oe.coneCos=Math.cos(V.angle),oe.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),oe.decay=V.decay,i.spot[T]=oe;let $=V.shadow;if(V.map&&(i.spotLightMap[R]=V.map,R++,$.updateMatrices(V),V.castShadow&&z++),i.spotLightMatrix[T]=$.matrix,V.castShadow){let le=t.get(V);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,i.spotShadow[T]=le,i.spotShadowMap[T]=Y,y++}T++}else if(V.isRectAreaLight){let oe=e.get(V);oe.color.copy(X).multiplyScalar(K),oe.halfWidth.set(V.width*.5,0,0),oe.halfHeight.set(0,V.height*.5,0),i.rectArea[P]=oe,P++}else if(V.isPointLight){let oe=e.get(V);if(oe.color.copy(V.color).multiplyScalar(V.intensity),oe.distance=V.distance,oe.decay=V.decay,V.castShadow){let $=V.shadow,le=t.get(V);le.shadowIntensity=$.intensity,le.shadowBias=$.bias,le.shadowNormalBias=$.normalBias,le.shadowRadius=$.radius,le.shadowMapSize=$.mapSize,le.shadowCameraNear=$.camera.near,le.shadowCameraFar=$.camera.far,i.pointShadow[v]=le,i.pointShadowMap[v]=Y,i.pointShadowMatrix[v]=V.shadow.matrix,E++}i.point[v]=oe,v++}else if(V.isHemisphereLight){let oe=e.get(V);oe.skyColor.copy(V.color).multiplyScalar(K),oe.groundColor.copy(V.groundColor).multiplyScalar(K),i.hemi[C]=oe,C++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==v||N.spotLength!==T||N.rectAreaLength!==P||N.hemiLength!==C||N.numSunShadows!==g||N.numDirectionalShadows!==L||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=T,i.rectArea.length=P,i.point.length=v,i.hemi.length=C,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+R-z,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=z,N.sunLength=p,N.directionalLength=m,N.pointLength=v,N.spotLength=T,N.rectAreaLength=P,N.hemiLength=C,N.numSunShadows=g,N.numDirectionalShadows=L,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=R,i.version=US++)}function c(h,f){let d=0,u=0,p=0,g=0,b=0,m=0,v=f.matrixWorldInverse;for(let T=0,P=h.length;T<P;T++){let C=h[T];if(C.isSunLight){let L=i.sun[d];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(v),d++}else if(C.isDirectionalLight){let L=i.directional[u];L.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(v),u++}else if(C.isSpotLight){let L=i.spot[g];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(v),g++}else if(C.isRectAreaLight){let L=i.rectArea[b];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(v),a.identity(),s.copy(C.matrixWorld),s.premultiply(v),a.extractRotation(s),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),b++}else if(C.isPointLight){let L=i.point[p];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(v),p++}else if(C.isHemisphereLight){let L=i.hemi[m];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(v),m++}}}return{setup:l,setupView:c,state:i}}function h1(n){let e=new OS(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function l(d){i.push(d)}function c(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function BS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),l;return a===void 0?(l=new h1(n),e.set(r,[l])):s>=a.length?(l=new h1(n),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var zS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VS=`uniform sampler2D shadow_pass;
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
}`,HS=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],GS=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],u1=new Ot,Ol=new H,Ap=new H;function WS(n,e,t){let i=new fa,r=new Tt,s=new Tt,a=new Qt,l=new Nh,c=new Uh,h={},f=t.maxTextureSize,d={[Os]:hi,[hi]:Os,[ui]:ui},u=new Dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:zS,fragmentShader:VS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new wi;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let v=this.type;this.render=function(E,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===ag&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rl);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),J=n.state;J.setBlending(da),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let V=v!==this.type;V&&y.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=E.length;X<K;X++){let ie=E[X],Y=ie.shadow;if(Y===void 0){st("WebGLShadowMap:",ie,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let oe=Y.getFrameExtents();r.multiply(oe),s.copy(Y.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/oe.x),r.x=s.x*oe.x,Y.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/oe.y),r.y=s.y*oe.y,Y.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||V===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===To){if(ie.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Pi(r.x,r.y,{format:zs,type:dr,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),Y.map.texture.name=ie.name+".shadowMap",Y.map.depthTexture=new rs(r.x,r.y,Yi),Y.map.depthTexture.name=ie.name+".shadowMapDepth",Y.map.depthTexture.format=Ir,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=un,Y.map.depthTexture.magFilter=un}else ie.isPointLight?(Y.map=new zl(r.x),Y.map.depthTexture=new bl(r.x,fr)):(Y.map=new Pi(r.x,r.y),Y.map.depthTexture=new rs(r.x,r.y,fr)),Y.map.depthTexture.name=ie.name+".shadowMap",Y.map.depthTexture.format=Ir,this.type===Rl?(Y.map.depthTexture.compareFunction=$?fp:up,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=un,Y.map.depthTexture.magFilter=un);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();ie.isPointLight!==!0&&Y.updateMatrices(ie,R);let ke=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:R.layers;for(let Oe=0;Oe<le;Oe++){let ft=Y.getCamera(Oe);if(ie.isPointLight){let ne=Y.camera,Me=Y.matrix,Be=ie.distance||ne.far;Be!==ne.far&&(ne.far=Be,ne.updateProjectionMatrix()),Ol.setFromMatrixPosition(ie.matrixWorld),ne.position.copy(Ol),Ap.copy(ne.position),Ap.add(HS[Oe]),ne.up.copy(GS[Oe]),ne.lookAt(Ap),ne.updateMatrixWorld(),Me.makeTranslation(-Ol.x,-Ol.y,-Ol.z),u1.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(u1,ne.coordinateSystem,ne.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Oe),n.clear();else{Oe===0&&(n.setRenderTarget(Y.map),n.clear());let ne=Y.getViewport(Oe);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),J.viewport(a)}i=Y.getFrustum(Oe),C(y,R,ft,ie,ke,this.type)}Y.isPointLightShadow!==!0&&this.type===To&&T(Y,R),Y.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(z,N,B)};function T(E,y){let R=e.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Pi(r.x,r.y,{format:zs,type:dr}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,R,u,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,R,p,b,null)}function P(E,y,R,z){let N=null,B=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)N=B;else if(N=R.isPointLight===!0?c:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let J=N.uuid,V=y.uuid,X=h[J];X===void 0&&(X={},h[J]=X);let K=X[V];K===void 0&&(K=N.clone(),X[V]=K,y.addEventListener("dispose",L)),N=K}if(N.visible=y.visible,N.wireframe=y.wireframe,z===To?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:d[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,R.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let J=n.properties.get(N);J.light=R}return N}function C(E,y,R,z,N,B){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===To)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let X=e.update(E),K=E.material;if(Array.isArray(K)){let ie=X.groups;for(let Y=0,oe=ie.length;Y<oe;Y++){let $=ie[Y],le=K[$.materialIndex];if(le&&le.visible){let ke=P(E,le,z,B);E.onBeforeShadow(n,E,y,R,X,ke,$),n.renderBufferDirect(R,null,X,ke,E,$),E.onAfterShadow(n,E,y,R,X,ke,$)}}}else if(K.visible){let ie=P(E,K,z,B);E.onBeforeShadow(n,E,y,R,X,ie,null),n.renderBufferDirect(R,null,X,ie,E,null),E.onAfterShadow(n,E,y,R,X,ie,null)}}let V=E.children;for(let X=0,K=V.length;X<K;X++)C(V[X],y,R,z,N,B)}function L(E){E.target.removeEventListener("dispose",L);for(let R in h){let z=h[R],N=E.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function qS(n,e){function t(){let k=!1,Q=new Qt,ue=null,me=new Qt(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!k&&(n.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){k=Ae},setClear:function(Ae,Ce,tt,fe,xt){xt===!0&&(Ae*=fe,Ce*=fe,tt*=fe),Q.set(Ae,Ce,tt,fe),me.equals(Q)===!1&&(n.clearColor(Ae,Ce,tt,fe),me.copy(Q))},reset:function(){k=!1,ue=null,me.set(-1,0,0,0)}}}function i(){let k=!1,Q=!1,ue=null,me=null,Ae=null;return{setReversed:function(Ce){if(Q!==Ce){let tt=e.get("EXT_clip_control");Ce?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),Q=Ce;let fe=Ae;Ae=null,this.setClear(fe)}},getReversed:function(){return Q},setTest:function(Ce){Ce?Re(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!k&&(n.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(Q&&(Ce=zg[Ce]),me!==Ce){switch(Ce){case wh:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case Sh:n.depthFunc(n.LESS);break;case mo:n.depthFunc(n.LEQUAL);break;case Mh:n.depthFunc(n.EQUAL);break;case Th:n.depthFunc(n.GEQUAL);break;case Ah:n.depthFunc(n.GREATER);break;case Eh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ce}},setLocked:function(Ce){k=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,Q&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){k=!1,ue=null,me=null,Ae=null,Q=!1}}}function r(){let k=!1,Q=null,ue=null,me=null,Ae=null,Ce=null,tt=null,fe=null,xt=null;return{setTest:function(Ye){k||(Ye?Re(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(Ye){Q!==Ye&&!k&&(n.stencilMask(Ye),Q=Ye)},setFunc:function(Ye,Ie,_t){(ue!==Ye||me!==Ie||Ae!==_t)&&(n.stencilFunc(Ye,Ie,_t),ue=Ye,me=Ie,Ae=_t)},setOp:function(Ye,Ie,_t){(Ce!==Ye||tt!==Ie||fe!==_t)&&(n.stencilOp(Ye,Ie,_t),Ce=Ye,tt=Ie,fe=_t)},setLocked:function(Ye){k=Ye},setClear:function(Ye){xt!==Ye&&(n.clearStencil(Ye),xt=Ye)},reset:function(){k=!1,Q=null,ue=null,me=null,Ae=null,Ce=null,tt=null,fe=null,xt=null}}}let s=new t,a=new i,l=new r,c={},h=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],b=null,m=!1,v=null,T=null,P=null,C=null,L=null,E=null,y=null,R=new kt(0,0,0),z=0,N=!1,B=null,J=null,V=null,X=null,K=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=oe>=2);let le=null,ke={},Oe=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),ne=new Qt().fromArray(Oe),Me=new Qt().fromArray(ft);function Be(k,Q,ue,me){let Ae=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(k,Ce),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<ue;tt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(Q+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Ce}let Ze={};Ze[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ze[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ze[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Re(n.DEPTH_TEST),a.setFunc(mo),nn(!1),rr(Hd),Re(n.CULL_FACE),vn(da);function Re(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function lt(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function gn(k,Q){return k===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Q&&u[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),u[n.DRAW_FRAMEBUFFER]=Q,u[n.READ_FRAMEBUFFER]=Q,!0):u[k]===Q?!1:(n.bindFramebuffer(k,Q),u[k]=Q,!0)}function je(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),u[k]||null}function Ut(k,Q){let ue=g,me=!1;if(k){ue=p.get(Q),ue===void 0&&(ue=[],p.set(Q,ue));let Ae=k.textures;if(ue.length!==Ae.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,tt=Ae.length;Ce<tt;Ce++)ue[Ce]=n.COLOR_ATTACHMENT0+Ce;ue.length=Ae.length,me=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,me=!0);me&&n.drawBuffers(ue)}function qt(k){return b!==k?(n.useProgram(k),b=k,!0):!1}let Et={[ma]:n.FUNC_ADD,[lg]:n.FUNC_SUBTRACT,[cg]:n.FUNC_REVERSE_SUBTRACT};Et[hg]=n.MIN,Et[ug]=n.MAX;let Vn={[fg]:n.ZERO,[dg]:n.ONE,[pg]:n.SRC_COLOR,[qd]:n.SRC_ALPHA,[_g]:n.SRC_ALPHA_SATURATE,[xg]:n.DST_COLOR,[gg]:n.DST_ALPHA,[mg]:n.ONE_MINUS_SRC_COLOR,[Xd]:n.ONE_MINUS_SRC_ALPHA,[yg]:n.ONE_MINUS_DST_COLOR,[vg]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[bg]:n.ONE_MINUS_CONSTANT_COLOR,[Sg]:n.CONSTANT_ALPHA,[Mg]:n.ONE_MINUS_CONSTANT_ALPHA};function vn(k,Q,ue,me,Ae,Ce,tt,fe,xt,Ye){if(k===da){m===!0&&(lt(n.BLEND),m=!1);return}if(m===!1&&(Re(n.BLEND),m=!0),k!==og){if(k!==v||Ye!==N){if((T!==ma||L!==ma)&&(n.blendEquation(n.FUNC_ADD),T=ma,L=ma),Ye)switch(k){case Ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",k);break}else switch(k){case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",k);break}P=null,C=null,E=null,y=null,R.set(0,0,0),z=0,v=k,N=Ye}return}Ae=Ae||Q,Ce=Ce||ue,tt=tt||me,(Q!==T||Ae!==L)&&(n.blendEquationSeparate(Et[Q],Et[Ae]),T=Q,L=Ae),(ue!==P||me!==C||Ce!==E||tt!==y)&&(n.blendFuncSeparate(Vn[ue],Vn[me],Vn[Ce],Vn[tt]),P=ue,C=me,E=Ce,y=tt),(fe.equals(R)===!1||xt!==z)&&(n.blendColor(fe.r,fe.g,fe.b,xt),R.copy(fe),z=xt),v=k,N=!1}function zi(k,Q){k.side===ui?lt(n.CULL_FACE):Re(n.CULL_FACE);let ue=k.side===hi;Q&&(ue=!ue),nn(ue),k.blending===Ao&&k.transparent===!1?vn(da):vn(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let me=k.stencilWrite;l.setTest(me),me&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ei(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nn(k){B!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),B=k)}function rr(k){k!==rg?(Re(n.CULL_FACE),k!==J&&(k===Hd?n.cullFace(n.BACK):k===sg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),J=k}function Hn(k){k!==V&&(Y&&n.lineWidth(k),V=k)}function Ei(k,Q,ue){k?(Re(n.POLYGON_OFFSET_FILL),(X!==Q||K!==ue)&&(X=Q,K=ue,a.getReversed()&&(Q=-Q,ue=-ue),n.polygonOffset(Q,ue))):lt(n.POLYGON_OFFSET_FILL)}function Vi(k){k?Re(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function Hi(k){k===void 0&&(k=n.TEXTURE0+ie-1),le!==k&&(n.activeTexture(k),le=k)}function O(k,Q,ue){ue===void 0&&(le===null?ue=n.TEXTURE0+ie-1:ue=le);let me=ke[ue];me===void 0&&(me={type:void 0,texture:void 0},ke[ue]=me),(me.type!==k||me.texture!==Q)&&(le!==ue&&(n.activeTexture(ue),le=ue),n.bindTexture(k,Q||Ze[k]),me.type=k,me.texture=Q)}function Gi(){let k=ke[le];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rn(){try{n.compressedTexImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function sn(){try{n.compressedTexImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function _e(){try{n.texSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function Cn(){try{n.texSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function ct(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function I(){try{n.texStorage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function G(){try{n.texImage2D(...arguments)}catch(k){Qe("WebGLState:",k)}}function he(){try{n.texImage3D(...arguments)}catch(k){Qe("WebGLState:",k)}}function re(k){return d[k]!==void 0?d[k]:n.getParameter(k)}function ve(k,Q){d[k]!==Q&&(n.pixelStorei(k,Q),d[k]=Q)}function we(k){ne.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function ee(k){Me.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function te(k,Q){let ue=h.get(Q);ue===void 0&&(ue=new WeakMap,h.set(Q,ue));let me=ue.get(k);me===void 0&&(me=n.getUniformBlockIndex(Q,k.name),n.uniformBlockBinding(Q,me,me),ue.set(k,me))}function ye(k,Q,ue){let Ae=h.get(Q).get(k);c[Ae]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ue),c[Ae]=ue)}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},le=null,ke={},u={},c={},p=new WeakMap,g=[],b=null,m=!1,v=null,T=null,P=null,C=null,L=null,E=null,y=null,R=new kt(0,0,0),z=0,N=!1,B=null,J=null,V=null,X=null,K=null,ne.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Re,disable:lt,bindFramebuffer:gn,getBoundFramebuffer:je,drawBuffers:Ut,useProgram:qt,setBlending:vn,setMaterial:zi,setFlipSided:nn,setCullFace:rr,setLineWidth:Hn,setPolygonOffset:Ei,setScissorTest:Vi,activeTexture:Hi,bindTexture:O,unbindTexture:Gi,compressedTexImage2D:rn,compressedTexImage3D:sn,texImage2D:G,texImage3D:he,pixelStorei:ve,getParameter:re,updateUBOMapping:te,uniformBlockBinding:ye,texStorage2D:I,texStorage3D:w,texSubImage2D:_e,texSubImage3D:Cn,compressedTexSubImage2D:et,compressedTexSubImage3D:ct,scissor:we,viewport:ee,reset:ze}}function XS(n,e,t,i,r,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,b=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,w){return m?new OffscreenCanvas(I,w):pl("canvas")}function T(I,w,G){let he=1,re=ct(I);if((re.width>G||re.height>G)&&(he=G/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ve=Math.floor(he*re.width),we=Math.floor(he*re.height);u===void 0&&(u=v(ve,we));let ee=w?v(ve,we):u;return ee.width=ve,ee.height=we,ee.getContext("2d").drawImage(I,0,0,ve,we),st("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ve+"x"+we+")."),ee}else return"data"in I&&st("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function P(I){return I.type===Yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function C(I){n.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,w,G,he,re,ve=!1){if(I!==null){if(n[I]!==void 0)return n[I];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let we;he&&(we=e.get("EXT_texture_norm16"),we||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===n.RED&&(G===n.FLOAT&&(ee=n.R32F),G===n.HALF_FLOAT&&(ee=n.R16F),G===n.UNSIGNED_BYTE&&(ee=n.R8),G===n.UNSIGNED_SHORT&&we&&(ee=we.R16_EXT),G===n.SHORT&&we&&(ee=we.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.R8UI),G===n.UNSIGNED_SHORT&&(ee=n.R16UI),G===n.UNSIGNED_INT&&(ee=n.R32UI),G===n.BYTE&&(ee=n.R8I),G===n.SHORT&&(ee=n.R16I),G===n.INT&&(ee=n.R32I)),w===n.RG&&(G===n.FLOAT&&(ee=n.RG32F),G===n.HALF_FLOAT&&(ee=n.RG16F),G===n.UNSIGNED_BYTE&&(ee=n.RG8),G===n.UNSIGNED_SHORT&&we&&(ee=we.RG16_EXT),G===n.SHORT&&we&&(ee=we.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RG8UI),G===n.UNSIGNED_SHORT&&(ee=n.RG16UI),G===n.UNSIGNED_INT&&(ee=n.RG32UI),G===n.BYTE&&(ee=n.RG8I),G===n.SHORT&&(ee=n.RG16I),G===n.INT&&(ee=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),G===n.UNSIGNED_INT&&(ee=n.RGB32UI),G===n.BYTE&&(ee=n.RGB8I),G===n.SHORT&&(ee=n.RGB16I),G===n.INT&&(ee=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),G===n.UNSIGNED_INT&&(ee=n.RGBA32UI),G===n.BYTE&&(ee=n.RGBA8I),G===n.SHORT&&(ee=n.RGBA16I),G===n.INT&&(ee=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&we&&(ee=we.RGB16_EXT),G===n.SHORT&&we&&(ee=we.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),w===n.RGBA){let te=ve?fl:Mt.getTransfer(re);G===n.FLOAT&&(ee=n.RGBA32F),G===n.HALF_FLOAT&&(ee=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ee=te===Ht?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&we&&(ee=we.RGBA16_EXT),G===n.SHORT&&we&&(ee=we.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(I,w){let G;return I?w===null||w===fr||w===ga?G=n.DEPTH24_STENCIL8:w===Yi?G=n.DEPTH32F_STENCIL8:w===Eo&&(G=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fr||w===ga?G=n.DEPTH_COMPONENT24:w===Yi?G=n.DEPTH_COMPONENT32F:w===Eo&&(G=n.DEPTH_COMPONENT16),G}function R(I,w){return P(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==Gn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function z(I){let w=new WeakRef(I);i.get(I).__ref=w,g.add(w),b.register(I,w,w)}function N(I){let w=i.get(I).__ref;w!==void 0&&(g.delete(w),b.unregister(w))}function B(I){V(I.target)}function J(I){X(I.target)}function V(I){I.removeEventListener("dispose",B),N(I),ie(I),I.isVideoTexture&&f.delete(I),I.isHTMLTexture&&d.delete(I)}function X(I){I.removeEventListener("dispose",J),N(I),oe(I)}function K(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?X(w):V(w))}g.clear(),d.clear()}function ie(I){let w=i.get(I);if(w.__webglInit===void 0)return;let G=I.source,he=p.get(G);if(he){let re=he[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(I),Object.keys(he).length===0&&p.delete(G)}i.remove(I)}function Y(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let G=I.source,he=p.get(G);delete he[w.__cacheKey],a.memory.textures--}function oe(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&V(G),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let ve=0;ve<w.__webglFramebuffer[re].length;ve++)n.deleteFramebuffer(w.__webglFramebuffer[re][ve]);else n.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)n.deleteFramebuffer(w.__webglFramebuffer[re]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=I.textures;for(let re=0,ve=he.length;re<ve;re++){let we=i.get(he[re]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(he[re])}i.remove(I)}let $=0;function le(){$=0}function ke(){return $}function Oe(I){$=I}function ft(){let I=$;return I>=r.maxTextures&&st("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,I}function ne(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Me(I,w){let G=i.get(I);if(I.isVideoTexture&&Cn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let he=I.image;if(he===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{vn(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function Be(I,w){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){vn(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function Ze(I,w){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){vn(G,I,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function Re(I,w){let G=i.get(I);if(I.version>0&&G.__version!==I.version){zi(G,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let lt={[go]:n.REPEAT,[Rr]:n.CLAMP_TO_EDGE,[Rh]:n.MIRRORED_REPEAT},gn={[un]:n.NEAREST,[$h]:n.NEAREST_MIPMAP_NEAREST,[np]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Eg]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},je={[Pg]:n.NEVER,[dp]:n.ALWAYS,[Lg]:n.LESS,[up]:n.LEQUAL,[Dg]:n.EQUAL,[fp]:n.GEQUAL,[kg]:n.GREATER,[Ng]:n.NOTEQUAL};function Ut(I,w){let G=w.magFilter,he=w.minFilter;if(w.type===Yi&&w.format!==Ir&&w.format!==Ur&&e.has("OES_texture_float_linear")===!1&&((G!==un||he!==un&&he!==$h)&&Cr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=un,he=he!==un&&he!==Gn&&w.mipmaps.length>0?$h:un),n.texParameteri(I,n.TEXTURE_WRAP_S,lt[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,lt[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,lt[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,gn[G]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,gn[he]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,je[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===un||w.minFilter!==np&&w.minFilter!==Nr||w.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function qt(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",B),z(w));let he=w.source,re=p.get(he);re===void 0&&(re={},p.set(he,re));let ve=ne(w);if(ve!==I.__cacheKey){re[ve]===void 0&&(re[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ve].usedTimes++;let we=re[I.__cacheKey];we!==void 0&&(re[I.__cacheKey].usedTimes--,we.usedTimes===0&&Y(w)),I.__cacheKey=ve,I.__webglTexture=re[ve].texture}return G}function Et(I,w,G){return Math.floor(Math.floor(I/G)/w)}function Vn(I,w,G,he){let ve=I.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,he,w.data);else{ve.sort((ze,k)=>ze.start-k.start);let we=0;for(let ze=1;ze<ve.length;ze++){let k=ve[we],Q=ve[ze],ue=k.start+k.count,me=Et(Q.start,w.width,4),Ae=Et(k.start,w.width,4);Q.start<=ue+1&&me===Ae&&Et(Q.start+Q.count-1,w.width,4)===me?k.count=Math.max(k.count,Q.start+Q.count-k.start):(++we,ve[we]=Q)}ve.length=we+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ze=0,k=ve.length;ze<k;ze++){let Q=ve[ze],ue=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),Ae=ue%w.width,Ce=Math.floor(ue/w.width),tt=me,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Ce,tt,fe,G,he,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function vn(I,w,G){let he=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=n.TEXTURE_3D);let re=qt(I,w),ve=w.source;t.bindTexture(he,I.__webglTexture,n.TEXTURE0+G);let we=i.get(ve);if(ve.version!==we.__version||re===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=Mt.getPrimaries(Mt.workingColorSpace),xt=w.colorSpace===Zi?null:Mt.getPrimaries(w.colorSpace),Ye=w.colorSpace===Zi||fe===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let te=T(w.image,!1,r.maxTextureSize);te=et(w,te);let ye=s.convert(w.format,w.colorSpace),ze=s.convert(w.type),k=E(w.internalFormat,ye,ze,w.normalized,w.colorSpace,w.isVideoTexture);Ut(he,w);let Q,ue=w.mipmaps,me=w.isVideoTexture!==!0,Ae=we.__version===void 0||re===!0,Ce=ve.dataReady,tt=R(w,te);if(w.isDepthTexture)k=y(w.format===Ur,w.type),Ae&&(me?t.texStorage2D(n.TEXTURE_2D,1,k,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,k,te.width,te.height,0,ye,ze,null));else if(w.isDataTexture)if(ue.length>0){me&&Ae&&t.texStorage2D(n.TEXTURE_2D,tt,k,ue[0].width,ue[0].height);for(let fe=0,xt=ue.length;fe<xt;fe++)Q=ue[fe],me?Ce&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,ye,ze,Q.data):t.texImage2D(n.TEXTURE_2D,fe,k,Q.width,Q.height,0,ye,ze,Q.data);w.generateMipmaps=!1}else me?(Ae&&t.texStorage2D(n.TEXTURE_2D,tt,k,te.width,te.height),Ce&&Vn(w,te,ye,ze)):t.texImage2D(n.TEXTURE_2D,0,k,te.width,te.height,0,ye,ze,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,k,ue[0].width,ue[0].height,te.depth);for(let fe=0,xt=ue.length;fe<xt;fe++)if(Q=ue[fe],w.format!==ki)if(ye!==null)if(me){if(Ce)if(w.layerUpdates.size>0){let Ye=yp(Q.width,Q.height,w.format,w.type);for(let Ie of w.layerUpdates){let _t=Q.data.subarray(Ie*Ye/Q.data.BYTES_PER_ELEMENT,(Ie+1)*Ye/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ie,Q.width,Q.height,1,ye,_t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,te.depth,ye,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,k,Q.width,Q.height,te.depth,0,Q.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Q.width,Q.height,te.depth,ye,ze,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,k,Q.width,Q.height,te.depth,0,ye,ze,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{me&&Ae&&t.texStorage2D(n.TEXTURE_2D,tt,k,ue[0].width,ue[0].height);for(let fe=0,xt=ue.length;fe<xt;fe++)Q=ue[fe],w.format!==ki?ye!==null?me?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,ye,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,k,Q.width,Q.height,0,Q.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ce&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Q.width,Q.height,ye,ze,Q.data):t.texImage2D(n.TEXTURE_2D,fe,k,Q.width,Q.height,0,ye,ze,Q.data)}else if(w.isDataArrayTexture)if(me){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,k,te.width,te.height,te.depth),Ce)if(w.layerUpdates.size>0){let fe=yp(te.width,te.height,w.format,w.type);for(let xt of w.layerUpdates){let Ye=te.data.subarray(xt*fe/te.data.BYTES_PER_ELEMENT,(xt+1)*fe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,te.width,te.height,1,ye,ze,Ye)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,ze,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,te.width,te.height,te.depth,0,ye,ze,te.data);else if(w.isData3DTexture)me?(Ae&&t.texStorage3D(n.TEXTURE_3D,tt,k,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,ze,te.data)):t.texImage3D(n.TEXTURE_3D,0,k,te.width,te.height,te.depth,0,ye,ze,te.data);else if(w.isFramebufferTexture){if(Ae)if(me)t.texStorage2D(n.TEXTURE_2D,tt,k,te.width,te.height);else{let fe=te.width,xt=te.height;for(let Ye=0;Ye<tt;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,k,fe,xt,0,ye,ze,null),fe>>=1,xt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==fe){fe.appendChild(te),d.add(w),fe.onpaint=_t=>{let En=_t.changedElements;for(let sr of d)En.includes(sr.image)&&(sr.needsUpdate=!0)},fe.requestPaint();return}let xt;try{xt=fe.getElementImageDefaultSize(te)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;fe.requestPaint();return}let Ye=Math.ceil(xt.width),Ie=Math.ceil(xt.height);if(Ye===0||Ie===0)return;(Ae||I.__width!==Ye||I.__height!==Ie)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ye,Ie,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ye,I.__height=Ie),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Ye,height:Ie}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(me&&Ae){let fe=ct(ue[0]);t.texStorage2D(n.TEXTURE_2D,tt,k,fe.width,fe.height)}for(let fe=0,xt=ue.length;fe<xt;fe++)Q=ue[fe],me?Ce&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ye,ze,Q):t.texImage2D(n.TEXTURE_2D,fe,k,ye,ze,Q);w.generateMipmaps=!1}else if(me){if(Ae){let fe=ct(te);t.texStorage2D(n.TEXTURE_2D,tt,k,fe.width,fe.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,ze,te)}else t.texImage2D(n.TEXTURE_2D,0,k,ye,ze,te);P(w)&&w.mipmapsAutoUpdate===!0&&C(he),we.__version=ve.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function zi(I,w,G){if(w.image.length!==6)return;let he=qt(I,w),re=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let ve=i.get(re);if(re.version!==ve.__version||he===!0){t.activeTexture(n.TEXTURE0+G);let we=Mt.getPrimaries(Mt.workingColorSpace),ee=w.colorSpace===Zi?null:Mt.getPrimaries(w.colorSpace),te=w.colorSpace===Zi||we===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,ze=w.image[0]&&w.image[0].isDataTexture,k=[];for(let Ie=0;Ie<6;Ie++)!ye&&!ze?k[Ie]=T(w.image[Ie],!0,r.maxCubemapSize):k[Ie]=ze?w.image[Ie].image:w.image[Ie],k[Ie]=et(w,k[Ie]);let Q=k[0],ue=s.convert(w.format,w.colorSpace),me=s.convert(w.type),Ae=E(w.internalFormat,ue,me,w.normalized,w.colorSpace),Ce=w.isVideoTexture!==!0,tt=ve.__version===void 0||he===!0,fe=re.dataReady,xt=R(w,Q);Ut(n.TEXTURE_CUBE_MAP,w);let Ye;if(w.isDepthTexture){if(Ae=y(w.format===Ur,w.type),tt)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,Q.width,Q.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,Q.width,Q.height,0,ue,me,null)}else if(ye){Ce&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Ae,Q.width,Q.height);for(let Ie=0;Ie<6;Ie++){Ye=k[Ie].mipmaps;for(let _t=0;_t<Ye.length;_t++){let En=Ye[_t];w.format!==ki?ue!==null?Ce?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,0,0,En.width,En.height,ue,En.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,Ae,En.width,En.height,0,En.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,0,0,En.width,En.height,ue,me,En.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t,Ae,En.width,En.height,0,ue,me,En.data)}}}else{if(Ye=w.mipmaps,Ce&&tt){Ye.length>0&&xt++;let Ie=ct(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Ae,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(ze){Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,k[Ie].width,k[Ie].height,ue,me,k[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,k[Ie].width,k[Ie].height,0,ue,me,k[Ie].data);for(let _t=0;_t<Ye.length;_t++){let sr=Ye[_t].image[Ie].image;Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,0,0,sr.width,sr.height,ue,me,sr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,Ae,sr.width,sr.height,0,ue,me,sr.data)}}else{Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ue,me,k[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,ue,me,k[Ie]);for(let _t=0;_t<Ye.length;_t++){let En=Ye[_t];Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,0,0,ue,me,En.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,_t+1,Ae,ue,me,En.image[Ie])}}}P(w)&&w.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),ve.__version=re.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function nn(I,w,G,he,re,ve){let we=s.convert(G.format,G.colorSpace),ee=s.convert(G.type),te=E(G.internalFormat,we,ee,G.normalized,G.colorSpace),ye=i.get(w),ze=i.get(G);if(ze.__renderTarget=w,!ye.__hasExternalTextures){let k=Math.max(1,w.width>>ve),Q=Math.max(1,w.height>>ve);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ve,te,k,Q,w.depth,0,we,ee,null):t.texImage2D(re,ve,te,k,Q,0,we,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),_e(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,re,ze.__webglTexture,0,sn(w)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,re,ze.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rr(I,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let he=w.depthTexture,re=he&&he.isDepthTexture?he.type:null,ve=y(w.stencilBuffer,re),we=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,sn(w),ve,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,sn(w),ve,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ve,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,I)}else{let he=w.textures;for(let re=0;re<he.length;re++){let ve=he[re],we=s.convert(ve.format,ve.colorSpace),ee=s.convert(ve.type),te=E(ve.internalFormat,we,ee,ve.normalized,ve.colorSpace);_e(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,sn(w),te,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,sn(w),te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Hn(I,w,G){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(w.depthTexture);re.__renderTarget=w;let ve=he?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||ve.width!==w.width||ve.height!==w.height)&&(ve.width=w.width,ve.height=w.height,w.depthTexture.needsUpdate=!0),he?Re(w.depthTexture,0):Me(w.depthTexture,0);let we=re.__webglTexture,ee=sn(w),te=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ye=w.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ir)_e(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,te,we,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ye,te,we,0);else if(w.depthTexture.format===Ur)_e(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,te,we,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ye,te,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ei(I){let w=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=he}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let he=0;he<6;he++)Hn(w.__webglFramebuffer[he],I,he);else I.texture.mipmaps.length>0?Hn(w.__webglFramebuffer[0],I,0):Hn(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=n.createRenderbuffer(),rr(w.__webglDepthbuffer[he],I,!1);else{let re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ve)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),rr(w.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vi(I,w,G){let he=i.get(I);w!==void 0&&nn(he.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ei(I)}function Hi(I){let w=I.texture,G=i.get(I),he=i.get(w);I.addEventListener("dispose",J),z(I);let re=I.textures,ve=I.isWebGLCubeRenderTarget===!0,we=re.length>1;if(we||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=w.version,a.memory.textures++),ve){G.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){G.__webglFramebuffer[ee]=[];for(let te=0;te<w.mipmaps.length;te++)G.__webglFramebuffer[ee][te]=n.createFramebuffer()}else G.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)G.__webglFramebuffer[ee]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(we)for(let ee=0,te=re.length;ee<te;ee++){let ye=i.get(re[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&_e(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let te=re[ee];G.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);let ye=s.convert(te.format,te.colorSpace),ze=s.convert(te.type),k=E(te.internalFormat,ye,ze,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Q=sn(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,k,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),rr(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)nn(G.__webglFramebuffer[ee][te],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else nn(G.__webglFramebuffer[ee],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);P(w)?C(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ee=0,te=re.length;ee<te;ee++){let ye=re[ee],ze=i.get(ye),k=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,ze.__webglTexture),Ut(k,ye),nn(G.__webglFramebuffer,I,ye,n.COLOR_ATTACHMENT0+ee,k,0),P(ye)&&C(k)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,he.__webglTexture),Ut(ee,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)nn(G.__webglFramebuffer[te],I,w,n.COLOR_ATTACHMENT0,ee,te);else nn(G.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,ee,0);P(w)?C(ee):w.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ei(I)}function O(I){let w=I.textures;for(let G=0,he=w.length;G<he;G++){let re=w[G];if(P(re)&&re.mipmapsAutoUpdate===!0){let ve=L(I),we=i.get(re).__webglTexture;t.bindTexture(ve,we),C(ve),t.unbindTexture()}}}let Gi=[];function rn(I){if(I.samples>0){if(_e(I)===!1){let w=I.textures,G=I.width,he=I.height,re=n.COLOR_BUFFER_BIT,ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(I),ee=w.length>1;if(ee)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let ze=i.get(w[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,G,he,0,0,G,he,re,n.NEAREST),c===!0&&(Gi.length=0,Gi.push(n.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Gi.push(ve),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,we.__webglColorRenderbuffer[ye]);let ze=i.get(w[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function sn(I){return Math.min(r.maxSamples,I.samples)}function _e(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Cn(I){let w=a.render.frame;f.get(I)!==w&&(f.set(I,w),I.update())}function et(I,w){let G=I.colorSpace,he=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ca&&G!==Zi&&(Mt.getTransfer(G)===Ht?(he!==ki||re!==Di)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",G)),w}function ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=ft,this.resetTextureUnits=le,this.getTextureUnits=ke,this.setTextureUnits=Oe,this.setTexture2D=Me,this.setTexture2DArray=Be,this.setTexture3D=Ze,this.setTextureCube=Re,this.rebindTextures=Vi,this.setupRenderTarget=Hi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Ei,this.setupFrameBufferTexture=nn,this.useMultisampledRTT=_e,this.dispose=K}function YS(n,e){function t(i,r=Zi){let s,a=Mt.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===jh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ap)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ip)return n.BYTE;if(i===rp)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===Kh)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===Yi)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===op)return n.ALPHA;if(i===lp)return n.RGB;if(i===ki)return n.RGBA;if(i===Ir)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===cp)return n.RED;if(i===eu)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===tu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===Pl||i===Ll||i===Dl||i===kl)if(a===Ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ll)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===iu||i===ru||i===su||i===au)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===iu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ru)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===su)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===au)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ou||i===lu||i===cu||i===hu||i===uu||i===Nl||i===fu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ou||i===lu)return a===Ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hu)return s.COMPRESSED_R11_EAC;if(i===uu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Nl)return s.COMPRESSED_RG11_EAC;if(i===fu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===du||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===_u||i===wu||i===bu||i===Su||i===Mu||i===Tu||i===Au)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===du)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_u)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Su)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Au)return a===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eu||i===Ru||i===Cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Eu)return a===Ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Iu||i===Pu||i===Ul||i===Lu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Iu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JS=`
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

}`,kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dr({vertexShader:ZS,fragmentShader:JS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ml(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Np=class extends Pr{constructor(e,t){super();let i=this,r=null,s=1,a=null,l="local-floor",c=1,h=null,f=null,d=null,u=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new kp,v={},T=t.getContextAttributes(),P=null,C=null,L=[],E=[],y=new Tt,R=null,z=null,N=new ci;N.viewport=new Qt;let B=new ci;B.viewport=new Qt;let J=[N,B],V=new Zh,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Me=L[ne];return Me===void 0&&(Me=new _o,L[ne]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ne){let Me=L[ne];return Me===void 0&&(Me=new _o,L[ne]=Me),Me.getGripSpace()},this.getHand=function(ne){let Me=L[ne];return Me===void 0&&(Me=new _o,L[ne]=Me),Me.getHandSpace()};function ie(ne){let Me=E.indexOf(ne.inputSource);if(Me===-1)return;let Be=L[Me];Be!==void 0&&(Be.update(ne.inputSource,ne.frame,h||a),Be.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",oe);for(let ne=0;ne<L.length;ne++){let Me=E[ne];Me!==null&&(E[ne]=null,L[ne].disconnect(Me))}X=null,K=null,m.reset();for(let ne in v)delete v[ne];if(e.setRenderTarget(P),p=null,u=null,d=null,r=null,C=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(y.width,y.height,!1),z!==null){let ne=z.camera;ne.fov=z.fov,ne.zoom=z.zoom,ne.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){l=ne,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",oe),T.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ze=null,Re=null;T.depth&&(Re=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=T.stencil?Ur:Ir,Ze=T.stencil?ga:fr);let lt={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(lt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),C=new Pi(u.textureWidth,u.textureHeight,{format:ki,type:Di,depthTexture:new rs(u.textureWidth,u.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Be={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Pi(p.framebufferWidth,p.framebufferHeight,{format:ki,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),ft.setContext(r),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(ne){for(let Me=0;Me<ne.removed.length;Me++){let Be=ne.removed[Me],Ze=E.indexOf(Be);Ze>=0&&(E[Ze]=null,L[Ze].disconnect(Be))}for(let Me=0;Me<ne.added.length;Me++){let Be=ne.added[Me],Ze=E.indexOf(Be);if(Ze===-1){for(let lt=0;lt<L.length;lt++)if(lt>=E.length){E.push(Be),Ze=lt;break}else if(E[lt]===null){E[lt]=Be,Ze=lt;break}if(Ze===-1)break}let Re=L[Ze];Re&&Re.connect(Be)}}function $(ne,Me){Me===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Me.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let Me=ne.near,Be=ne.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),V.near=B.near=N.near=Me,V.far=B.far=N.far=Be,(X!==V.near||K!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),X=V.near,K=V.far),V.layers.mask=ne.layers.mask|6,N.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;let Ze=ne.parent,Re=V.cameras;$(V,Ze);for(let lt=0;lt<Re.length;lt++)$(Re[lt],Ze);V.projectionMatrix.copy(N.projectionMatrix),V.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&ne.isPerspectiveCamera&&(z={camera:ne,fov:ne.fov,zoom:ne.zoom}),le(ne,V,Ze)};function le(ne,Me,Be){Be===null?ne.matrix.copy(Me.matrixWorld):(ne.matrix.copy(Be.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Me.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Me.projectionMatrix),ne.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ih*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(ne){return v[ne]};let ke=null;function Oe(ne,Me){if(f=Me.getViewerPose(h||a),g=Me,f!==null){let Be=f.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let Ze=!1;Be.length!==V.cameras.length&&(V.cameras.length=0,Ze=!0);for(let je=0;je<Be.length;je++){let Ut=Be[je],qt=null;if(p!==null)qt=p.getViewport(Ut);else{let Vn=d.getViewSubImage(u,Ut);qt=Vn.viewport,je===0&&(e.setRenderTargetTextures(C,Vn.colorTexture,Vn.depthStencilTexture),e.setRenderTarget(C))}let Et=J[je];Et===void 0&&(Et=new ci,Et.layers.enable(je),Et.viewport=new Qt,J[je]=Et),Et.matrix.fromArray(Ut.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Ut.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(qt.x,qt.y,qt.width,qt.height),je===0&&(V.matrix.copy(Et.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ze===!0&&V.cameras.push(Et)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let je=d.getDepthInformation(Be[0]);je&&je.isValid&&je.texture&&m.init(je,r.renderState)}if(Re&&Re.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let je=0;je<Be.length;je++){let Ut=Be[je].camera;if(Ut){let qt=v[Ut];qt||(qt=new Sl,v[Ut]=qt);let Et=d.getCameraImage(Ut);qt.sourceTexture=Et}}}}for(let Be=0;Be<L.length;Be++){let Ze=E[Be],Re=L[Be];Ze!==null&&Re!==void 0&&Re.update(Ze,Me,h||a)}ke&&ke(ne,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),g=null}let ft=new f1;ft.setAnimationLoop(Oe),this.setAnimationLoop=function(ne){ke=ne},this.dispose=function(){}}},$S=new Ot,b1=new at;b1.set(-1,0,0,0,1,0,0,0,1);function KS(n,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function i(m,v){v.color.getRGB(m.fogColor.value,gp(n)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function r(m,v,T,P,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(m,v):v.isMeshLambertMaterial?(s(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(m,v),d(m,v)):v.isMeshPhongMaterial?(s(m,v),f(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(m,v),u(m,v),v.isMeshPhysicalMaterial&&p(m,v,C)):v.isMeshMatcapMaterial?(s(m,v),g(m,v)):v.isMeshDepthMaterial?s(m,v):v.isMeshDistanceMaterial?(s(m,v),b(m,v)):v.isMeshNormalMaterial?s(m,v):v.isLineBasicMaterial?(a(m,v),v.isLineDashedMaterial&&l(m,v)):v.isPointsMaterial?c(m,v,T,P):v.isSpriteMaterial?h(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===hi&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===hi&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let T=e.get(v),P=T.envMap,C=T.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4($S.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(b1),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function a(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function l(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function c(m,v,T,P){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*T,m.scale.value=P*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function f(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function d(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function u(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function p(m,v,T){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===hi&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,v){v.matcap&&(m.matcap.value=v.matcap)}function b(m,v){let T=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jS(n,e,t,i){let r={},s={};function a(T,P){let C=P.program;i.uniformBlockBinding(T,C,r[T.id])}function l(T,P){let C=r[T.id];C===void 0&&(g(T),C=c(T),r[T.id]=C,T.addEventListener("dispose",m));let L=P.program;i.updateUBOMapping(T,L);let E=e.render.frame;s[T.id]!==E&&(h(T),s[T.id]=E)}function c(T){let P=n.createBuffer(),C=T.__size,L=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,C,L),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function h(T){let P=r[T.id],C=T.uniforms,L=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let E=0,y=C.length;E<y;E++){let R=C[E];if(Array.isArray(R))for(let z=0,N=R.length;z<N;z++)f(R[z],E,z,L);else f(R,E,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,P,C,L){if(u(T,P,C,L)===!0){let E=T.__offset,y=T.value;if(Array.isArray(y)){let R=0;for(let z=0;z<y.length;z++){let N=y[z],B=b(N,!0);d(N,T.__data,R),R+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,T.__data)}}function d(T,P,C){typeof T=="number"||typeof T=="boolean"?P[C]=T:T.isMatrix3?(P[C]=T.elements[0],P[C+1]=T.elements[1],P[C+2]=T.elements[2],P[C+3]=0,P[C+4]=T.elements[3],P[C+5]=T.elements[4],P[C+6]=T.elements[5],P[C+7]=0,P[C+8]=T.elements[6],P[C+9]=T.elements[7],P[C+10]=T.elements[8],P[C+11]=0):ArrayBuffer.isView(T)?P.set(T.subarray(0,P.length-C),C):T.toArray(P,C)}function u(T,P,C,L){let E=T.value,y=P+"_"+C;if(Array.isArray(E)){L[y]===void 0&&(L[y]=[]);let R=L[y],z=!1;for(let N=0;N<E.length;N++)p(E[N],R,N)===!0&&(z=!0);return z}return p(E,L,y)}function p(T,P,C){if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:ArrayBuffer.isView(T)?P[C]=T.slice():P[C]=T.clone(),!0;{let L=P[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return P[C]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(L.equals(T)===!1)return L.copy(T),!0}}return!1}function g(T){let P=T.uniforms,C=0,L=16;for(let y=0,R=P.length;y<R;y++){let z=Array.isArray(P[y])?P[y]:[P[y]];for(let N=0,B=z.length;N<B;N++){let J=z[N],V=Array.isArray(J.value)?J.value:[J.value],X=Array.isArray(P[y])||Array.isArray(J.value),K=C;for(let Y=0,oe=V.length;Y<oe;Y++){let $=V[Y],le=b($,X),ke=C%L,Oe=ke%le.boundary,ft=ke+Oe;C+=Oe,ft!==0&&L-ft<le.storage&&(C+=L-ft),Y===0&&(K=C),C+=le.storage}let ie=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ie((C-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let E=C%L;return E>0&&(C+=L-E),T.__size=C,T.__cache={},this}function b(T,P){let C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=16,C.storage=48):T.isMatrix4?(C.boundary=16,C.storage=64):T.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(C.boundary=16,C.storage=T.byteLength):st("WebGLRenderer: Unsupported uniform value type.",T),P===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(T){let P=T.target;P.removeEventListener("dispose",m),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function v(){for(let T in r)n.deleteBuffer(r[T]);r={},s={}}return{bind:a,update:l,dispose:v}}var QS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fr=null;function eM(){return Fr===null&&(Fr=new bo(QS,16,16,zs,dr),Fr.name="DFG_LUT",Fr.minFilter=Gn,Fr.magFilter=Gn,Fr.wrapS=Rr,Fr.wrapT=Rr,Fr.generateMipmaps=!1,Fr.needsUpdate=!0),Fr}var Bu=class{constructor(e={}){let{canvas:t=Fg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Di}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=p,m=new Set([nu,tu,eu]),v=new Set([Di,fr,Eo,ga,jh,Qh]),T=new Uint32Array(4),P=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,E=null,y=[],R=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,B=!1,J=null,V=null,X=null,K=null;this._outputColorSpace=Ii;let ie=0,Y=0,oe=null,$=-1,le=null,ke=new Qt,Oe=new Qt,ft=null,ne=new kt(0),Me=0,Be=t.width,Ze=t.height,Re=1,lt=null,gn=null,je=new Qt(0,0,Be,Ze),Ut=new Qt(0,0,Be,Ze),qt=!1,Et=new fa,Vn=new kh,vn=!1,zi=!1,nn=new Ot,rr=new H,Hn=new Qt,Ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vi=!1;function Hi(){return oe===null?Re:1}let O=i;function Gi(S,F){return t.getContext(S,F)}let rn,sn,_e,Cn,et,ct,I,w,G,he,re,ve,we,ee,te,ye,ze,k,Q,ue,me,Ae,Ce;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),O===null){let F="webgl2";if(O=Gi(F,S),O===null)throw Gi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(S){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Qe("WebGLRenderer: "+S.message),S}function tt(){rn=new u2(O),rn.init(),me=new YS(O,rn),sn=new e2(O,rn,e,me),_e=new qS(O,rn),sn.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),V=O.createFramebuffer(),X=O.createFramebuffer(),K=O.createFramebuffer(),Cn=new p2(O),et=new PS,ct=new XS(O,rn,_e,et,sn,me,Cn),I=new h2(N),w=new d_(O),Ae=new jb(O,w),G=new f2(O,w,Cn,Ae),he=new g2(O,G,w,Ae,Cn),k=new m2(O,sn,ct),te=new t2(et),re=new IS(N,I,rn,sn,Ae,te),ve=new KS(N,et),we=new DS,ee=new BS(rn),ze=new Kb(N,I,_e,he,g,c),ye=new WS(N,he,sn),Ce=new jS(O,Cn,sn,_e),Q=new Qb(O,rn,Cn),ue=new d2(O,rn,Cn),Cn.programs=re.programs,N.capabilities=sn,N.extensions=rn,N.properties=et,N.renderLists=we,N.shadowMap=ye,N.state=_e,N.info=Cn}b!==Di&&(z=new x2(b,t.width,t.height,l,r,s));let fe=new Np(N,O);this.xr=fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=rn.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=rn.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(S){S===void 0||S===Re||(Re=S,this.setSize(Be,Ze,!1))},this.getSize=function(S){return S.set(Be,Ze)},this.setSize=function(S,F,Z=!0){if(fe.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=S,Ze=F,t.width=Math.floor(S*Re),t.height=Math.floor(F*Re),Z===!0&&(t.style.width=S+"px",t.style.height=F+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Be*Re,Ze*Re).floor()},this.setDrawingBufferSize=function(S,F,Z){Be=S,Ze=F,Re=Z,t.width=Math.floor(S*Z),t.height=Math.floor(F*Z),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(b===Di){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ke)},this.getViewport=function(S){return S.copy(je)},this.setViewport=function(S,F,Z,W){S.isVector4?je.set(S.x,S.y,S.z,S.w):je.set(S,F,Z,W),_e.viewport(ke.copy(je).multiplyScalar(Hi()).round())},this.getScissor=function(S){return S.copy(Ut)},this.setScissor=function(S,F,Z,W){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,F,Z,W),_e.scissor(Oe.copy(Ut).multiplyScalar(Hi()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(S){_e.setScissorTest(qt=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){gn=S},this.getClearColor=function(S){return S.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Z=!0){let W=0;if(S){let q=!1;if(oe!==null){let be=oe.texture.format;q=m.has(be)}if(q){let be=oe.texture.type,Ge=v.has(be),Se=ze.getClearColor(),Ue=ze.getClearAlpha(),Je=Se.r,rt=Se.g,Rt=Se.b;Ge?(T[0]=Je,T[1]=rt,T[2]=Rt,T[3]=Ue,O.clearBufferuiv(O.COLOR,0,T)):(P[0]=Je,P[1]=rt,P[2]=Rt,P[3]=Ue,O.clearBufferiv(O.COLOR,0,P))}else W|=O.COLOR_BUFFER_BIT}F&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),J=S},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),z!==null&&z.dispose(),ze.dispose(),we.dispose(),ee.dispose(),ct.dispose(),et.dispose(),I.dispose(),he.dispose(),G.dispose(),Ae.dispose(),Ce.dispose(),re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",b0),fe.removeEventListener("sessionend",S0),ta.stop()};function xt(S){S.preventDefault(),pp("WebGLRenderer: Context Lost."),B=!0}function Ye(){pp("WebGLRenderer: Context Restored."),B=!1;let S=Cn.autoReset,F=ye.enabled,Z=ye.autoUpdate,W=ye.needsUpdate,q=ye.type;tt(),Cn.autoReset=S,ye.enabled=F,ye.autoUpdate=Z,ye.needsUpdate=W,ye.type=q}function Ie(S){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _t(S){let F=S.target;F.removeEventListener("dispose",_t),En(F)}function En(S){sr(S),et.remove(S)}function sr(S){let F=et.get(S).programs;F!==void 0&&(F.forEach(function(Z){re.releaseProgram(Z)}),(S.isShaderMaterial||S.isNodeMaterial)&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Z,W,q,be){F===null&&(F=Ei);let Ge=q.isMesh&&q.matrixWorld.determinantAffine()<0,Se=Sy(S,F,Z,W,q);_e.setMaterial(W,Ge);let Ue=Z.index,Je=1;if(W.wireframe===!0){if(Ue=G.getWireframeAttribute(Z),Ue===void 0)return;Je=2}let rt=Z.drawRange,Rt=Z.attributes.position,Xe=rt.start*Je,St=(rt.start+rt.count)*Je;be!==null&&(Xe=Math.max(Xe,be.start*Je),St=Math.min(St,(be.start+be.count)*Je)),Ue!==null?(Xe=Math.max(Xe,0),St=Math.min(St,Ue.count)):Rt!=null&&(Xe=Math.max(Xe,0),St=Math.min(St,Rt.count));let xn=St-Xe;if(xn<0||xn===1/0)return;Ae.setup(q,W,Se,Z,Ue);let Zt,Xt=Q;if(Ue!==null&&(Zt=w.get(Ue),Xt=ue,Xt.setIndex(Zt)),q.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*Hi()),Xt.setMode(O.LINES)):Xt.setMode(O.TRIANGLES);else if(q.isLine){let ei=W.linewidth;ei===void 0&&(ei=1),_e.setLineWidth(ei*Hi()),q.isLineSegments?Xt.setMode(O.LINES):q.isLineLoop?Xt.setMode(O.LINE_LOOP):Xt.setMode(O.LINE_STRIP)}else q.isPoints?Xt.setMode(O.POINTS):q.isSprite&&Xt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(rn.get("WEBGL_multi_draw"))Xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ei=q._multiDrawStarts,We=q._multiDrawCounts,li=q._multiDrawCount,Ft=Ue?w.get(Ue).bytesPerElement:1,na=et.get(W).currentProgram.getUniforms();for(let ti=0;ti<li;ti++)na.setValue(O,"_gl_DrawID",ti),Xt.render(ei[ti]/Ft,We[ti])}else if(q.isInstancedMesh)Xt.renderInstances(Xe,xn,q.count);else if(Z.isInstancedBufferGeometry){let ei=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,We=Math.min(Z.instanceCount,ei);Xt.renderInstances(Xe,xn,We)}else Xt.render(Xe,xn)};function w0(S,F,Z,W){J!==null&&S.isNodeMaterial&&J.setObject(W,S),vn===!0&&te.setState(S,Z,!1),S.transparent===!0&&S.side===ui&&S.forceSinglePass===!1?(S.side=hi,S.needsUpdate=!0,al(S,F,W),S.side=Os,S.needsUpdate=!0,al(S,F,W),S.side=ui):al(S,F,W)}this.compile=function(S,F,Z=null){Z===null&&(Z=S),J!==null&&J.renderStart(S,F,Z),E=ee.get(Z),E.init(F),R.push(E),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),S!==Z&&S.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),J!==null&&J.updateLights(E.state.lightsArray),zi=this.localClippingEnabled,vn=te.init(this.clippingPlanes,zi),vn===!0&&te.setGlobalState(this.clippingPlanes,F),J!==null&&ye.render(E.state.shadowsArray,Z,F);let W=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let be=q.material;if(be)if(Array.isArray(be))for(let Ge=0;Ge<be.length;Ge++){let Se=be[Ge];w0(Se,Z,F,q),W.add(Se)}else w0(be,Z,F,q),W.add(be)}),E=R.pop(),J!==null&&J.renderEnd(),W},this.compileAsync=function(S,F,Z=null){let W=this.compile(S,F,Z);return new Promise(q=>{function be(){if(W.forEach(function(Ge){let Ue=et.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&W.delete(Ge)}),W.size===0){q(S);return}setTimeout(be,10)}rn.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let cd=null;function wy(S){cd&&cd(S)}function b0(){ta.stop()}function S0(){ta.start()}let ta=new f1;ta.setAnimationLoop(wy),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(S){cd=S,fe.setAnimationLoop(S),S===null?ta.stop():ta.start()},fe.addEventListener("sessionstart",b0),fe.addEventListener("sessionend",S0),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;J!==null&&J.renderStart(S,F);let Z=fe.enabled===!0&&fe.isPresenting===!0,W=z!==null&&(oe===null||Z)&&z.begin(N,oe);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,F,oe),E=ee.get(S,R.length),E.init(F),E.state.textureUnits=ct.getTextureUnits(),R.push(E),nn.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Vn.setFromArrayCamera(F):Et.setFromProjectionMatrix(nn,qi,F.reversedDepth),zi=this.localClippingEnabled,vn=te.init(this.clippingPlanes,zi),L=we.get(S,y.length),L.init(),y.push(L),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ge=N.xr.getDepthSensingMesh();Ge!==null&&hd(Ge,F,-1/0,N.sortObjects)}hd(S,F,0,N.sortObjects),L.finish(),J!==null&&J.updateLights(E.state.lightsArray),N.sortObjects===!0&&L.sort(lt,gn),Vi=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Vi&&ze.addToRenderList(L,S),this.info.autoReset===!0&&this.info.reset(),vn===!0&&te.beginShadows();let q=E.state.shadowsArray;if(ye.render(q,S,F),vn===!0&&te.endShadows(),(W&&z.hasRenderPass())===!1){let Ge=L.opaque,Se=L.transmissive;if(E.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Se.length>0)for(let Je=0,rt=Ue.length;Je<rt;Je++){let Rt=Ue[Je];T0(Ge,Se,S,Rt)}Vi&&ze.render(S);for(let Je=0,rt=Ue.length;Je<rt;Je++){let Rt=Ue[Je];M0(L,S,Rt,Rt.viewport)}}else Se.length>0&&T0(Ge,Se,S,F),Vi&&ze.render(S),M0(L,S,F)}oe!==null&&Y===0&&(ct.updateMultisampleRenderTarget(oe),ct.updateRenderTargetMipmap(oe)),W&&z.end(N),S.isScene===!0&&S.onAfterRender(N,S,F),Ae.resetDefaultState(),$=-1,le=null,R.pop(),R.length>0?(E=R[R.length-1],ct.setTextureUnits(E.state.textureUnits),vn===!0&&te.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?L=y[y.length-1]:L=null,J!==null&&J.renderEnd()};function hd(S,F,Z,W){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Ge=F.isArrayCamera?Vn:Et;if(!S.frustumCulled||S.intersectsFrustum(Ge)){W&&Hn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(nn);let Se=he.update(S),Ue=S.material;Ue.visible&&L.push(S,Se,Ue,Z,Hn.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Ge=F.isArrayCamera?Vn:Et;if(!S.frustumCulled||S.intersectsFrustum(Ge)){let Se=he.update(S),Ue=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Hn.copy(S.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Hn.copy(Se.boundingSphere.center)),Hn.applyMatrix4(S.matrixWorld).applyMatrix4(nn)),Array.isArray(Ue)){let Je=Se.groups;for(let rt=0,Rt=Je.length;rt<Rt;rt++){let Xe=Je[rt],St=Ue[Xe.materialIndex];St&&St.visible&&L.push(S,Se,St,Z,Hn.z,Xe,F)}}else Ue.visible&&L.push(S,Se,Ue,Z,Hn.z,null,F)}}}let be=S.children;for(let Ge=0,Se=be.length;Ge<Se;Ge++)hd(be[Ge],F,Z,W)}function M0(S,F,Z,W){let{opaque:q,transmissive:be,transparent:Ge}=S;E.setupLightsView(Z),vn===!0&&te.setGlobalState(N.clippingPlanes,Z),W&&_e.viewport(ke.copy(W)),q.length>0&&Xc(q,F,Z),be.length>0&&Xc(be,F,Z),Ge.length>0&&Xc(Ge,F,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function T0(S,F,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Xe=rn.has("EXT_color_buffer_half_float")||rn.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Pi(1,1,{generateMipmaps:!0,type:Xe?dr:Di,minFilter:Nr,samples:Math.max(4,sn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let be=E.state.transmissionRenderTarget[W.id],Ge=W.viewport||ke;be.setSize(Ge.z*N.transmissionResolutionScale,Ge.w*N.transmissionResolutionScale);let Se=N.getRenderTarget(),Ue=N.getActiveCubeFace(),Je=N.getActiveMipmapLevel();N.setRenderTarget(be),N.getClearColor(ne),Me=N.getClearAlpha(),Me<1&&N.setClearColor(16777215,.5),N.clear(),Vi&&ze.render(Z);let rt=N.toneMapping;N.toneMapping=kr;let Rt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),vn===!0&&te.setGlobalState(N.clippingPlanes,W),Xc(S,Z,W),ct.updateMultisampleRenderTarget(be),ct.updateRenderTargetMipmap(be),rn.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let St=0,xn=F.length;St<xn;St++){let Zt=F[St],{object:Xt,geometry:ei,material:We,group:li}=Zt;if(We.side===ui&&Xt.layers.test(W.layers)){let Ft=We.side;We.side=hi,We.needsUpdate=!0,A0(Xt,Z,W,ei,We,li),We.side=Ft,We.needsUpdate=!0,Xe=!0}}Xe===!0&&(ct.updateMultisampleRenderTarget(be),ct.updateRenderTargetMipmap(be))}N.setRenderTarget(Se,Ue,Je),N.setClearColor(ne,Me),Rt!==void 0&&(W.viewport=Rt),N.toneMapping=rt}function Xc(S,F,Z){let W=F.isScene===!0?F.overrideMaterial:null;for(let q=0,be=S.length;q<be;q++){let Ge=S[q],{object:Se,geometry:Ue,group:Je}=Ge,rt=Ge.material;rt.allowOverride===!0&&W!==null&&(rt=W),Se.layers.test(Z.layers)&&A0(Se,F,Z,Ue,rt,Je)}}function A0(S,F,Z,W,q,be){J!==null&&q.isNodeMaterial&&J.setObject(S,q),S.onBeforeRender(N,F,Z,W,q,be),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(N,F,Z,W,S,be),q.transparent===!0&&q.side===ui&&q.forceSinglePass===!1?(q.side=hi,q.needsUpdate=!0,N.renderBufferDirect(Z,F,W,q,S,be),q.side=Os,q.needsUpdate=!0,N.renderBufferDirect(Z,F,W,q,S,be),q.side=ui):N.renderBufferDirect(Z,F,W,q,S,be),S.onAfterRender(N,F,Z,W,q,be)}function E0(S){let F=0;for(let Z of S)Z.texture!==null&&F++;return F}function al(S,F,Z){F.isScene!==!0&&(F=Ei);let W=et.get(S),q=E.state.lights,be=E.state.shadowsArray,Ge=q.state.version,Se=re.getParameters(S,q.state,be,F,Z,E.state.lightProbeGridArray),Ue=re.getProgramCacheKey(Se),Je=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let rt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=I.get(S.envMap||W.environment,rt),W.envMapRotation=W.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Je===void 0&&(S.addEventListener("dispose",_t),Je=new Map,W.programs=Je,W.programVariants=new Map);let Rt=Je.get(Ue);if(Rt!==void 0){if(W.currentProgram===Rt&&W.lightsStateVersion===Ge)return C0(S,Se),Rt}else Se.uniforms=re.getUniforms(S),J!==null&&S.isNodeMaterial&&J.build(S,Z,Se),S.onBeforeCompile(Se,N),Rt=re.acquireProgram(Se,Ue),Je.set(Ue,Rt),W.uniforms=Se.uniforms;let Xe=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Xe.clippingPlanes=te.uniform),C0(S,Se),W.needsLights=Ty(S),W.lightsStateVersion=Ge,W.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.sunLights.value=q.state.sun,Xe.sunLightShadows.value=q.state.sunShadow,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.sunShadowMatrix.value=q.state.sunShadowMatrix,Xe.sunShadowCascade.value=q.state.sunShadowCascade,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=E0(E.state.lightProbeGridArray),W.currentProgram=Rt,W.uniformsList=null,Rt}function by(S,F,Z,W,q){let be=et.get(S),Ge=be.currentProgram.id+","+W+","+q,Se=be.programVariants.get(Ge);return Se===void 0?(Se=al(S,F,Z),be.programVariants.set(Ge,Se)):(be.currentProgram=Se,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=q),Se}function R0(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Ro.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function C0(S,F){let Z=et.get(S);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Sy(S,F,Z,W,q){F.isScene!==!0&&(F=Ei),ct.resetTextureUnits();let be=F.fog,Ge=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,Se=oe===null?N.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Mt.workingColorSpace,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Je=I.get(W.envMap||Ge,Ue),rt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Rt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Xe=!!Z.morphAttributes.position,St=!!Z.morphAttributes.normal,xn=!!Z.morphAttributes.color,Zt=kr;W.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Zt=N.toneMapping);let Xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ei=Xt!==void 0?Xt.length:0,We=et.get(W),li=E.state.lights;if(vn===!0&&(zi===!0||S!==le)){let $t=S===le&&W.id===$;te.setState(W,S,$t)}let Ft=!1,na=!1;W.version===We.__version?We.needsLights&&We.lightsStateVersion!==li.state.version||q.isBatchedMesh&&We.batching===!1||!q.isBatchedMesh&&We.batching===!0||q.isBatchedMesh&&We.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&We.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&We.instancing===!1||!q.isInstancedMesh&&We.instancing===!0||q.isSkinnedMesh&&We.skinning===!1||!q.isSkinnedMesh&&We.skinning===!0||q.isInstancedMesh&&We.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&We.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&We.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&We.instancingMorph===!1&&q.morphTexture!==null||We.envMap!==Je||W.fog===!0&&We.fog!==be||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==te.numPlanes||We.numIntersection!==te.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==Rt||We.morphTargets!==Xe||We.morphNormals!==St||We.morphColors!==xn||We.morphTargetsCount!==ei||We.numLightProbeGrids!==E0(E.state.lightProbeGridArray)?Ft=!0:(We.outputColorSpace!==Se||We.toneMapping!==Zt)&&(na=!0):(Ft=!0,We.__version=W.version);let ti=We.currentProgram;(Ft===!0||na===!0)&&(ti=na===!0?by(W,F,q,Se,Zt):al(W,F,q),J&&W.isNodeMaterial&&J.onUpdateProgram(W,ti,We));let Yc=!1,Es=!1,ia=!1,Dt=ti.getUniforms(),Fn=We.uniforms;if(_e.useProgram(ti.program)&&(Yc=!0,Es=!0,ia=!0),W.id!==$&&($=W.id,Es=!0),Yc||le!==S){_e.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Dt.setValue(O,"projectionMatrix",S.projectionMatrix),Dt.setValue(O,"viewMatrix",S.matrixWorldInverse);let In=Dt.map.cameraPosition;In!==void 0&&In.setValue(O,rr.setFromMatrixPosition(S.matrixWorld)),sn.logarithmicDepthBuffer&&Dt.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Dt.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),le!==S&&(le=S,Es=!0,ia=!0)}if(We.needsLights&&(li.state.sunShadowMap.length>0&&Dt.setValue(O,"sunShadowMap",li.state.sunShadowMap,ct),li.state.directionalShadowMap.length>0&&Dt.setValue(O,"directionalShadowMap",li.state.directionalShadowMap,ct),li.state.spotShadowMap.length>0&&Dt.setValue(O,"spotShadowMap",li.state.spotShadowMap,ct),li.state.pointShadowMap.length>0&&Dt.setValue(O,"pointShadowMap",li.state.pointShadowMap,ct)),q.isSkinnedMesh){Dt.setOptional(O,q,"bindMatrix"),Dt.setOptional(O,q,"bindMatrixInverse");let $t=q.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Dt.setValue(O,"boneTexture",$t.boneTexture,ct))}q.isBatchedMesh&&(Dt.setOptional(O,q,"batchingTexture"),Dt.setValue(O,"batchingTexture",q._matricesTexture,ct),Dt.setOptional(O,q,"batchingIdTexture"),Dt.setValue(O,"batchingIdTexture",q._indirectTexture,ct),Dt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(O,"batchingColorTexture",q._colorsTexture,ct));let ar=Z.morphAttributes;if((ar.position!==void 0||ar.normal!==void 0||ar.color!==void 0)&&k.update(q,Z,ti),(Es||We.receiveShadow!==q.receiveShadow)&&(We.receiveShadow=q.receiveShadow,Dt.setValue(O,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=eM()),Es){if(Dt.setValue(O,"toneMappingExposure",N.toneMappingExposure),We.needsLights&&My(Fn,ia),be&&W.fog===!0&&ve.refreshFogUniforms(Fn,be),ve.refreshMaterialUniforms(Fn,W,Re,Ze,E.state.transmissionRenderTarget[S.id]),We.needsLights&&We.numLightProbeGrids>0){let $t=C,In=0;for(let Tr of E.state.lightProbeGridArray)Tr.texture!==null&&($t.textures[In]=Tr.texture,$t.min[In]=Tr.boundingBox.min,$t.max[In]=Tr.boundingBox.max,$t.resolution[In]=Tr.resolution,$t.intensity[In]=Tr.intensity,In++);for(let Tr in $t)$t[Tr].length=In;Fn.probesSH.value=$t.textures,Fn.probesMin.value=$t.min,Fn.probesMax.value=$t.max,Fn.probesResolution.value=$t.resolution,Fn.probesIntensity.value=$t.intensity}Ro.upload(O,R0(We),Fn,ct)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ro.upload(O,R0(We),Fn,ct),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Dt.setValue(O,"center",q.center),Dt.setValue(O,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(O,"normalMatrix",q.normalMatrix),Dt.setValue(O,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let $t=W.uniformsGroups;for(let In=0,Tr=$t.length;In<Tr;In++){let P0=$t[In];Ce.update(P0,ti),Ce.bind(P0,ti)}}return ti}function My(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Ty(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(S,F,Z){let W=et.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),et.get(S.texture).__webglTexture=F,et.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let Z=et.get(S);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,Z=0){oe=S,ie=F,Y=Z;let W=null,q=!1,be=!1;if(S){let Se=et.get(S);if(Se.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),ke.copy(S.viewport),Oe.copy(S.scissor),ft=S.scissorTest,_e.viewport(ke),_e.scissor(Oe),_e.setScissorTest(ft),$=-1;return}else if(Se.__webglFramebuffer===void 0)ct.setupRenderTarget(S);else if(Se.__hasExternalTextures)ct.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let rt=S.depthTexture;if(Se.__boundDepthTexture!==rt){if(rt!==null&&et.has(rt)&&(S.width!==rt.image.width||S.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(S)}}let Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(be=!0);let Je=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?W=Je[F][Z]:W=Je[F],q=!0):S.samples>0&&ct.useMultisampledRTT(S)===!1?W=et.get(S).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[Z]:W=Je,ke.copy(S.viewport),Oe.copy(S.scissor),ft=S.scissorTest}else ke.copy(je).multiplyScalar(Re).round(),Oe.copy(Ut).multiplyScalar(Re).round(),ft=qt;if(Z!==0&&(W=V),_e.bindFramebuffer(O.FRAMEBUFFER,W)&&_e.drawBuffers(S,W),_e.viewport(ke),_e.scissor(Oe),_e.setScissorTest(ft),q){let Se=et.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,Z)}else if(be){let Se=F;for(let Ue=0;Ue<S.textures.length;Ue++){let Je=et.get(S.textures[Ue]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ue,Je.__webglTexture,Z,Se)}}else if(S!==null&&Z!==0){let Se=et.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,Z)}$=-1};function I0(S){let F=et.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=sn.textureFormatReadable(S.format),F.__typeReadable=sn.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,Z,W,q,be,Ge,Se=0){if(!(S&&S.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Je=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Ue);try{let rt=S.textures[Se],Rt=rt.format,Xe=rt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);let St=I0(rt);if(St.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-W&&Z>=0&&Z<=S.height-q&&O.readPixels(F,Z,W,q,me.convert(Rt),me.convert(Xe),be)}finally{_e.bindFramebuffer(O.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(S,F,Z,W,q,be,Ge,Se=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(F>=0&&F<=S.width-W&&Z>=0&&Z<=S.height-q){let Je=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Ue);let rt=S.textures[Se],Rt=rt.format,Xe=rt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);let St=I0(rt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xn),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(F,Z,W,q,me.convert(Rt),me.convert(Xe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(O.READ_FRAMEBUFFER,Je);let Zt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bg(O,Zt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(xn),O.deleteSync(Zt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(S.image.width*W),be=Math.floor(S.image.height*W),Ge=F!==null?F.x:0,Se=F!==null?F.y:0;ct.setTexture2D(S,0),_e.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ge,Se,q,be),_e.unbindTexture()},this.copyTextureToTexture=function(S,F,Z=null,W=null,q=0,be=0){let Ge,Se,Ue,Je,rt,Rt,Xe,St,xn,Zt=S.isCompressedTexture?S.mipmaps[be]:S.image;if(Z!==null)Ge=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Ue=Z.isBox3?Z.max.z-Z.min.z:1,Je=Z.min.x,rt=Z.min.y,Rt=Z.isBox3?Z.min.z:0;else{let Dt=Math.pow(2,-q);Ge=Math.floor(S.width*Dt),Se=Math.floor(S.height*Dt),S.isDataArrayTexture?Ue=Zt.depth:S.isData3DTexture?Ue=Math.floor(Zt.depth*Dt):Ue=1,Je=0,rt=0,Rt=0}W!==null?(Xe=W.x,St=W.y,xn=W.z):(Xe=0,St=0,xn=0);let Xt=me.convert(F.format),ei=me.convert(F.type),We;F.isData3DTexture?(ct.setTexture3D(F,0),We=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ct.setTexture2DArray(F,0),We=O.TEXTURE_2D_ARRAY):(ct.setTexture2D(F,0),We=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let li=_e.getParameter(O.UNPACK_ROW_LENGTH),Ft=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),na=_e.getParameter(O.UNPACK_SKIP_PIXELS),ti=_e.getParameter(O.UNPACK_SKIP_ROWS),Yc=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Zt.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Zt.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Je),_e.pixelStorei(O.UNPACK_SKIP_ROWS,rt),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,Rt);let Es=S.isDataArrayTexture||S.isData3DTexture,ia=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let Dt=et.get(S),Fn=et.get(F),ar=et.get(Dt.__renderTarget),$t=et.get(Fn.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,ar.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let In=0;In<Ue;In++)Es&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.get(S).__webglTexture,q,Rt+In),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.get(F).__webglTexture,be,xn+In)),O.blitFramebuffer(Je,rt,Je+Ge,rt+Se,Xe,St,Xe+Ge,St+Se,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||et.has(S)){let Dt=et.get(S),Fn=et.get(F);_e.bindFramebuffer(O.READ_FRAMEBUFFER,X),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,K);for(let ar=0;ar<Ue;ar++)Es?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,q,Rt+ar):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,q),ia?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fn.__webglTexture,be,xn+ar):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fn.__webglTexture,be),q!==0?O.blitFramebuffer(Je,rt,Je+Ge,rt+Se,Xe,St,Xe+Ge,St+Se,O.COLOR_BUFFER_BIT,O.NEAREST):ia?O.copyTexSubImage3D(We,be,Xe,St,xn+ar,Je,rt,Ge,Se):O.copyTexSubImage2D(We,be,Xe,St,Je,rt,Ge,Se);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ia?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(We,be,Xe,St,xn,Ge,Se,Ue,Xt,ei,Zt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(We,be,Xe,St,xn,Zt.width,Zt.height,Ue,Xt,Zt.data):O.texSubImage3D(We,be,Xe,St,xn,Ge,Se,Ue,Xt,ei,Zt):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,Xe,St,Ge,Se,Xt,ei,Zt.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,Xe,St,Zt.width,Zt.height,Xt,Zt.data):O.texSubImage2D(O.TEXTURE_2D,be,Xe,St,Ge,Se,Xt,ei,Zt);_e.pixelStorei(O.UNPACK_ROW_LENGTH,li),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ft),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,na),_e.pixelStorei(O.UNPACK_SKIP_ROWS,ti),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,Yc),be===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(We),_e.unbindTexture()},this.initRenderTarget=function(S){et.get(S).__webglFramebuffer===void 0&&ct.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ct.setTextureCube(S,0):S.isData3DTexture?ct.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ct.setTexture2DArray(S,0):ct.setTexture2D(S,0),_e.unbindTexture()},this.resetState=function(){ie=0,Y=0,oe=null,_e.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Ni=Uint8Array,Po=Uint16Array,tM=Int32Array,S1=new Ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),M1=new Ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),nM=new Ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),T1=function(n,e){for(var t=new Po(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new tM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},A1=T1(S1,2),E1=A1.b,iM=A1.r;E1[28]=258,iM[258]=28;var R1=T1(M1,0),rM=R1.b,Y5=R1.r,Op=new Po(32768);for(Bt=0;Bt<32768;++Bt)os=(Bt&43690)>>1|(Bt&21845)<<1,os=(os&52428)>>2|(os&13107)<<2,os=(os&61680)>>4|(os&3855)<<4,Op[Bt]=((os&65280)>>8|(os&255)<<8)>>1;var os,Bt,Vl=(function(n,e,t){for(var i=n.length,r=0,s=new Po(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Po(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var l;if(t){l=new Po(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],f=e-n[r],d=a[n[r]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)l[Op[d]>>c]=h}else for(l=new Po(i),r=0;r<i;++r)n[r]&&(l[r]=Op[a[n[r]-1]++]>>15-n[r]);return l}),Hl=new Ni(288);for(Bt=0;Bt<144;++Bt)Hl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)Hl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)Hl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)Hl[Bt]=8;var Bt,C1=new Ni(32);for(Bt=0;Bt<32;++Bt)C1[Bt]=5;var Bt;var sM=Vl(Hl,9,1);var aM=Vl(C1,5,1),Up=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},pr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Fp=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},oM=function(n){return(n+7)/8|0},lM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ni(n.subarray(e,t))};var cM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],mr=function(n,e,t){var i=new Error(e||cM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,mr),!t)throw i;return i},hM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ni(0);var a=!t,l=a||e.i!=2,c=e.i;a&&(t=new Ni(r*3));var h=function(je){var Ut=t.length;if(je>Ut){var qt=new Ni(Math.max(Ut*2,je));qt.set(t),t=qt}},f=e.f||0,d=e.p||0,u=e.b||0,p=e.l,g=e.d,b=e.m,m=e.n,v=r*8;do{if(!p){f=pr(n,d,1);var T=pr(n,d+1,3);if(d+=3,T)if(T==1)p=sM,g=aM,b=9,m=5;else if(T==2){var E=pr(n,d,31)+257,y=pr(n,d+10,15)+4,R=E+pr(n,d+5,31)+1;d+=14;for(var z=new Ni(R),N=new Ni(19),B=0;B<y;++B)N[nM[B]]=pr(n,d+B*3,7);d+=y*3;for(var J=Up(N),V=(1<<J)-1,X=Vl(N,J,1),B=0;B<R;){var K=X[pr(n,d,V)];d+=K&15;var P=K>>4;if(P<16)z[B++]=P;else{var ie=0,Y=0;for(P==16?(Y=3+pr(n,d,3),d+=2,ie=z[B-1]):P==17?(Y=3+pr(n,d,7),d+=3):P==18&&(Y=11+pr(n,d,127),d+=7);Y--;)z[B++]=ie}}var oe=z.subarray(0,E),$=z.subarray(E);b=Up(oe),m=Up($),p=Vl(oe,b,1),g=Vl($,m,1)}else mr(1);else{var P=oM(d)+4,C=n[P-4]|n[P-3]<<8,L=P+C;if(L>r){c&&mr(0);break}l&&h(u+C),t.set(n.subarray(P,L),u),e.b=u+=C,e.p=d=L*8,e.f=f;continue}if(d>v){c&&mr(0);break}}l&&h(u+131072);for(var le=(1<<b)-1,ke=(1<<m)-1,Oe=d;;Oe=d){var ie=p[Fp(n,d)&le],ft=ie>>4;if(d+=ie&15,d>v){c&&mr(0);break}if(ie||mr(2),ft<256)t[u++]=ft;else if(ft==256){Oe=d,p=null;break}else{var ne=ft-254;if(ft>264){var B=ft-257,Me=S1[B];ne=pr(n,d,(1<<Me)-1)+E1[B],d+=Me}var Be=g[Fp(n,d)&ke],Ze=Be>>4;Be||mr(3),d+=Be&15;var $=rM[Ze];if(Ze>3){var Me=M1[Ze];$+=Fp(n,d)&(1<<Me)-1,d+=Me}if(d>v){c&&mr(0);break}l&&h(u+131072);var Re=u+ne;if(u<$){var lt=s-$,gn=Math.min($,Re);for(lt+u<0&&mr(3);u<gn;++u)t[u]=i[lt+u]}for(;u<Re;++u)t[u]=t[u-$]}}e.l=p,e.p=Oe,e.b=u,e.f=f,p&&(f=1,e.m=b,e.d=g,e.n=m)}while(!f);return u!=t.length&&a?lM(t,0,u):t.subarray(0,u)};var uM=new Ni(0);var fM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&mr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},dM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Hu(n,e){var t=fM(n);return t+8>n.length&&mr(6,"invalid gzip data"),hM(n.subarray(t,-8),{i:2},e&&e.out||new Ni(dM(n)),e&&e.dictionary)}var pM=typeof TextDecoder<"u"&&new TextDecoder,mM=0;try{pM.decode(uM,{stream:!0}),mM=1}catch{}async function gr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let h=await a.blob();return clearTimeout(r),h}let l=[],c=a.body.getReader();for(;;){let{done:h,value:f}=await c.read();if(h)break;s(),l.push(f)}return clearTimeout(r),new Blob(l,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(l=>setTimeout(l,500*t))}}}function Gu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}Mt.enabled=!1;var cs=document.querySelector("canvas"),qn=(()=>{try{return new Bu({canvas:cs,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw Gu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();qn.outputColorSpace=ca;var vt=new gl,de=new ci(66,.5,.012,60);de.rotation.order="YXZ";vt.add(de);var fi=(n=0,e=0,t=0)=>new H(n,e,t),Pe={lamp:{value:fi()},corr:{value:fi()},moon:{value:fi()},tube:{value:fi()},spill:{value:fi()},amb:{value:fi()},lampAt:{value:fi(1.162,1.07,.292)},torchAt:{value:fi()},torchTo:{value:fi(0,0,-1)},torch:{value:0},medicAt:{value:fi()},medicTo:{value:fi(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:fi()},feet:{value:new H(-3,-3,0)},gap:{value:0},sil:{value:new H(9,0,.1)},glow:{value:fi(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:fi(1,1,0)},res:{value:new H(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},qu=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,Xu=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Yu=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,gM=qu+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Xu+`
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
  o=vec4(grade(col*gain),1.);}`,vM=qu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Xu+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,xM=qu+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Xu+`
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
  o=vec4(grade(c),1.);}`,Zu=n=>{let e={};for(let t in Pe)e[t]=Pe[t];return Object.assign(e,n)};function wn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:l,out:c=n==="C",hut:h=n==="D"||n==="Q",gain:f=1,probe:d=[.1,.1,.3]}){let u={};i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),l&&(u.MORPH=1),c&&(u.OUT=1),h&&(u.HUT=1),n==="Q"&&(u.HFIG=1);let p=n?Wu[n]:{};return new ss({glslVersion:Vs,vertexShader:Yu,fragmentShader:gM,defines:u,side:ui,uniforms:Zu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:fi(...d)}})})}var yM=()=>new ss({glslVersion:Vs,vertexShader:Yu,fragmentShader:vM,side:ui,uniforms:Zu({})}),Gl=n=>new ss({glslVersion:Vs,vertexShader:Yu,fragmentShader:xM,side:ui,uniforms:Zu({side:{value:n}})}),ls=(n,e={},t={})=>new ss({glslVersion:Vs,vertexShader:Yu,fragmentShader:qu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Xu+n,side:ui,uniforms:Zu(e),...t}),Wu={};function Wl(n,e){return gr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Wn(t);return i.flipY=!1,i.colorSpace=Zi,i.anisotropy=4,i.needsUpdate=!0,i})}function P1(n){let e=new ks(n);return e.colorSpace=Zi,e.anisotropy=8,e.minFilter=Nr,e}function _M(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let d=Float32Array.from({length:f*f},t);return(u,p,g=f)=>{u*=f,p*=g;let b=Math.floor(u),m=Math.floor(p),v=u-b,T=p-m;v=v*v*(3-2*v),T=T*T*(3-2*T);let P=(C,L)=>d[(C%f+f)%f+(L%g+g)%g*f];return(P(b,m)*(1-v)+P(b+1,m)*v)*(1-T)+(P(b,m+1)*(1-v)+P(b+1,m+1)*v)*T}},r=i(8),s=i(31),a=i(97),l=i(211),c=i(256);for(let f=0,d=0;f<512;f++)for(let u=0;u<512;u++,d+=4){let p=u/512,g=f/512,b=s(p,g)*.16+a(p,g)*.4+l(p,g)*.44;e[d]=255*Math.min(1,Math.max(0,.5+(b-.5)*1.5+(r(p,g)-.5)*.1));let m=Math.sin(u*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[d+1]=255*Math.min(1,Math.max(0,.5+m+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[d+2]=255*Math.min(1,Math.max(0,.5+(l(p,g)-.5)*.5+(c(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[d+3]=255*Math.min(1,Math.max(0,.5+(c(p,g,8)-.5)*.9+(l(p,g,13)-.5)*.5))}let h=new bo(e,512,512,ki);return h.wrapS=h.wrapT=go,h.minFilter=Nr,h.magFilter=Gn,h.generateMipmaps=!0,h.needsUpdate=!0,h}var ae={},hs={};function di(n,e,t,i,r){let s=new wi;return s.setAttribute("position",new Jt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Jt(e,4,!0):new Jt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Jt(t,2,!0):new Jt(t,2)),i&&s.setAttribute("prop",new Jt(i,4,!0)),s.setIndex(new Jt(r,1)),s}var Bp=n=>n[0]===31&&n[1]===139?Hu(n):n;function zp(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let l=new Uint16Array(t,s+a.pos,a.nv*4),c=new Float32Array(a.nv*3);for(let d=0;d<a.nv;d++)for(let u=0;u<3;u++)c[d*3+u]=a.min[u]+l[d*4+u]/65535*a.ext[u];let h=di(c,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new nt(h,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,vt.add(f),ae[a.name]=f}return r}async function L1(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([gr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Wl(n+r,e))]);return Wu.D={col:i[0],l1:i[1],l2:i[2]},Wu.Q={col:i[3]},zp(Bp(new Uint8Array(t)),r=>wn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function D1(){let n=Bp(new Uint8Array(await(await gr("assets/men.bin.gz")).arrayBuffer())),e={};return zp(n,()=>{let t=wn({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=ae[t],vt.remove(ae[t]),delete ae[t]}),e}var I1={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function k1(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Pe.tDet.value=_M();let s=gr(r+"bunk.bin.gz").then(c=>c.arrayBuffer()).then(c=>(i(),Bp(new Uint8Array(c)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([c,h,f])=>{let d=await Wl(r+f,i);(Wu[c]||={})[h]=d}));let l=zp(await s,c=>c.name in I1?ls(`void main(){o=vec4(grade(${I1[c.name]}*2.6+vec3(.01)),1.);}`):c.atlas==="N"?c.name==="bulb"?ls("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):yM():wn({atlas:c.atlas,live:c.atlas==="P"?1:0,fig:c.atlas==="P",floor:c.name==="staticA"}));for(let c in l.pics)hs[c]=l.pics[c]}function bn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r*2),c=new Uint8Array(r*4).fill(255),h=[];for(let f=0,d=0;f<=i;f++)for(let u=0;u<=t;u++,d++)s.set([(u/t-.5)*n,(.5-f/i)*e,0],d*3),a.set([0,0,1],d*3),l.set([u/t,1-f/i],d*2),f<i&&u<t&&h.push(d,d+t+1,d+1,d+1,d+t+1,d+t+2);return di(s,a,l,c,new Uint16Array(h))}function N1(n,e){let t=e.rot,i=new Ot().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var dt={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Lo(){let n=innerWidth,e=innerHeight;qn.setPixelRatio(dt.scale),qn.setSize(n,e,!1),de.aspect=n/e,de.userData.wide=n>e,Pe.res.value.set(qn.domElement.width,qn.domElement.height,1),de.updateProjectionMatrix()}function U1(n){if(n>.2||dt.lock)return;dt.ms+=(n*1e3-dt.ms)*.06,dt.fps=1e3/dt.ms;let e=dt.half?36:21.5,t=Math.abs(dt.ms-33.3)<1.6;if(dt.ms>e){if(dt.good=0,++dt.bad<46)return;if(dt.bad=0,t&&dt.step?.at30){dt.scale=dt.step.scale,dt.half=!0,dt.step=null,Lo();return}dt.scale>.95?(dt.step={scale:dt.scale,at30:t},dt.scale=Math.max(.9,dt.scale*.84),Lo()):dt.half||(dt.half=!0,dt.ms=33)}else dt.bad=0,!dt.half&&dt.ms<17.4&&dt.scale<dt.max&&++dt.good>600&&(dt.good=0,dt.scale=Math.min(dt.max,dt.scale*1.1),Lo())}function F1(){Object.assign(dt,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Br,cos:iC,PI:vr,abs:Vp,min:O1,max:ql,exp:us,hypot:Hp,atan2:B1,asin:z1,sqrt:rC}=Math,ot=(n,e=0,t=1)=>ql(e,O1(t,n)),pt=n=>(n=ot(n),n*n*(3-2*n)),Ji=(n,e,t)=>n+(e-n)*t,$e={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18]},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},Gp=n=>B1(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),Wp=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return z1(e[1]/Hp(...e))},_={at:"cover",p:new H(...$e.cover.p),yaw:Gp($e.cover),pitch:Wp($e.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new H,lock:0,stepped:0},V1=(n,e)=>{let t=(n-e)%(2*vr);return e+(t>vr?t-2*vr:t<-vr?t+2*vr:t)};function Ke(n,e){if(_.at===n&&_.t>=1)return _.ox*=.999,Promise.resolve(!0);_.glance=null;let t=$e[n],i=_.p.clone(),r=new H(...t.p),s=Hp(i.x-r.x,i.z-r.z),a=_.yaw+_.ox,l=V1(Gp(t),a);if(_.from={a:i,b:r,yaw:a,pitch:_.pitch+_.oy,y1:l,p1:Wp(t),mid:null,d:s,fov:_.fov,f1:t.fov||0},t.hut)t.mid&&(_.from.mid=new H(...t.mid));else if(i.z<-.3!=r.z<-.3)_.from.mid=new H(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let c=i.clone().lerp(r,.5);c.x=Ji(c.x,.1,ql(i.z,r.z)>1.9?.9:.25),c.y=ql(i.y,r.y,1.5),_.from.mid=c}return _.dur=e||ot(.55+s*.62,.6,t.out?3.6:3),_.t=0,_.at=n,_.ox=_.oy=_.vx=_.vy=0,_.stepped=0,_.onArrive?.(!1),new Promise(c=>_.onArrive=c)}function Xl(n,e){let t=1.62/Math.max(480,innerHeight);_.ox+=n*t,_.oy+=e*t*.8,_.vx=ot(n*t,-.039,.039),_.glance=null}function It(n,e,t,i=1){let[r,s,a]=$e[_.at].look,l=r<5,c=V1(B1(-(n-_.p.x),-(t-_.p.z)),_.yaw+_.ox)-_.yaw,h=z1(ot((e-_.p.y)/Hp(n-_.p.x,e-_.p.y,t-_.p.z),-1,1))-_.pitch;l&&(c=ot(c,-r*.8,r*.8),h=ot(h,-a*.8,s*.8)),_.glance={yaw:c,pitch:h,k:i,t:l?1.2:3}}var H1=()=>Ju()*(de.aspect>1?.8:1),Ju=()=>de.aspect>1?60:ot(66+(.46-de.aspect)*60,60,74);function qp(n){let e=$e[_.at];if(_.phase+=n,_.t<1){let P=_.from;_.t=O1(1,_.t+n/_.dur);let C=pt(_.t);if(P.mid){let E=1-C;_.p.set(0,0,0).addScaledVector(P.a,E*E).addScaledVector(P.mid,2*E*C).addScaledVector(P.b,C*C)}else _.p.lerpVectors(P.a,P.b,C);let L=pt(_.t*(P.mid?1.05:1.25));if(_.yaw=Ji(P.yaw,P.y1,L),_.pitch=Ji(P.pitch,P.p1,pt(_.t*1.1-.1))-(P.d>1?.1*Br(vr*_.t):0),_.fov=C===1?P.f1:P.fov||P.f1?Ji(P.fov||Ju(),P.f1||Ju(),C):0,P.d>.8){let E=ql(1,Math.round(P.d/.68)),y=_.t*E;_.bob=Br(vr*(y%1))*.026*Br(vr*ot(_.t*1.15)),Math.floor(y)>_.stepped&&(_.stepped=Math.floor(y),_.onStep?.())}if(_.t===1){let E=_.onArrive;_.onArrive=null,_.bob=0,E?.(!0)}}if(_.glance&&(_.glance.t-=n)<0&&(_.glance=null),_.glance&&!_.grab){let P=_.glance,C=1-us(-n*2.6*P.k);_.ox+=(P.yaw-_.ox)*C,_.oy+=(P.pitch-_.oy)*C,Vp(P.yaw-_.ox)<.03&&(_.glance=null)}_.grab&&(_.glance=null),_.vx*=us(-n*12);let[t,i,r]=e.look,s=1-us(-n*9),a=_.t<1?_.from.p1:_.pitch,l=t<5?-r:-r-a,c=t<5?i:i-a;if(t<5&&Vp(_.ox)>t&&(_.ox=Ji(_.ox,Math.sign(_.ox)*t,s)),_.oy>c&&(_.oy=Ji(_.oy,c,s)),_.oy<l&&(_.oy=Ji(_.oy,l,s)),t<5){let P=us(-n*(_.grab?0:.9));_.ox*=P,_.oy*=P}let h=_.at==="upper"?0:_.breath,f=_.phase,d=Br(f*1.45)*h,u=Br(f*.61+1)*.6+Br(f*.37)*.4;_.shake*=us(-n*4.2),_.jolt*=us(-n*7),_.roll+=(_.rollTo-_.roll)*(1-us(-n*3));let p=_.shake,g=_.yaw+_.ox+.0065*u+p*.02*Br(f*47),b=_.pitch+_.oy+.0042*d+p*.024*Br(f*53)-_.jolt*.03;de.position.copy(_.p).add(_.extra),de.position.y+=.0042*d-_.bob+p*.006*Br(f*61),de.position.x+=.004*u+Br(vr*_.stepped)*_.bob,de.rotation.set(b,g,_.roll+.004*u-_.vx*.22,"YXZ");let m=(_.fov||Ju())*(de.aspect>1?.8:1),v=_.at==="draw"&&!_.drawn?pt((_.t-.23)/.69):0;_.drawZoom=Ji(_.drawZoom||0,v,1-us(-n*8)),m=Ji(m,ot(360/vr*Math.atan(innerHeight*335e-6),15,46),_.drawZoom),_.scanZoom=(_.scanZoom||0)+((_.at==="field"||_.at==="choice"?1:0)-(_.scanZoom||0))*(1-us(-n*5));let T=360/vr*Math.atan(.405/de.aspect);m+=ql(0,T-m)*_.scanZoom,Vp(de.fov-m)>.01&&(de.fov=m,de.updateProjectionMatrix()),de.updateMatrixWorld(),Pe.eye.value.copy(de.position)}function pi(n){let e=$e[n];_.at=n,_.t=1,_.p.set(...e.p),_.yaw=Gp(e),_.pitch=Wp(e),_.ox=_.oy=_.vx=_.vy=_.bob=0,_.drawn=!1,_.drawZoom=_.scanZoom=0,_.grab=!1,_.fov=e.fov||0,_.roll=_.rollTo=0,_.glance=null,_.onArrive=null,_.extra.set(0,0,0)}var At={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new H(0,.4,1),q:new jt,tips:{},tap:0},$i,fs,Hs;async function Y1(){let n=new Uint8Array(await(await gr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Hu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Hs=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Hs.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Hs.poses.length*i*6/4)*4+i*4,Hs.tri*3),$i={},fs={},Hs.poses.forEach((c,h)=>{let f=new Int16Array(e,s+h*i*6,i*3),d=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)d[p]=f[p]/32767*Hs.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,b=r[p+1]*3,m=r[p+2]*3,v=d[b]-d[g],T=d[b+1]-d[g+1],P=d[b+2]-d[g+2],C=d[m]-d[g],L=d[m+1]-d[g+1],E=d[m+2]-d[g+2],y=T*E-P*L,R=P*C-v*E,z=v*L-T*C;for(let N of[g,b,m])u[N]+=y,u[N+1]+=R,u[N+2]+=z}for(let p=0;p<i*3;p+=3){let g=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=g,u[p+1]/=g,u[p+2]/=g}$i[c]=d,fs[c]=u});let a=new Uint8Array(e,s+Math.ceil(Hs.poses.length*i*6/4)*4,i*4);[a,r]=wM(a,r),i=a.length/4;let l=di($i.relax.slice(),fs.relax.slice(),new Float32Array(i*2),a,r);At.mesh=new nt(l,wn({vcol:!0,live:1,probe:[.12,.08,.3]})),At.mesh.frustumCulled=!1,At.mesh.visible=!1,At.tips=Hs.tips,vt.add(At.mesh)}function wM(n,e){let t=n.length/4,i=$i.relax,r=new Map,s=new Int32Array(t),a=new Map,l=[];for(let v=0;v<t;v++){let T=[0,1,2].map(P=>Math.round(i[v*3+P]*2e4)).join();r.has(T)||r.set(T,v),s[v]=r.get(T)}for(let v=0;v<e.length;v+=3)for(let T=0;T<3;T++){let P=e[v+T],C=e[v+(T+1)%3],L=s[P]<s[C]?s[P]+"_"+s[C]:s[C]+"_"+s[P];a.has(L)?a.set(L,null):a.set(L,[P,C])}let c=[...a.values()].filter(Boolean),h=Math.max(...c.map(([v])=>i[v*3+2]));c=c.filter(([v,T])=>i[v*3+2]>h-.065&&i[T*3+2]>h-.065);let f=[...new Set(c.flat())],d=new Map(f.map((v,T)=>[v,T])),u=At.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+u*p.length,b=[...e];c.forEach(([v,T])=>{let P=[v,T],C=L=>L;p.forEach((L,E)=>{let y=N=>t+E*u+d.get(N),R=E?t+(E-1)*u+d.get(v):v,z=E?t+(E-1)*u+d.get(T):T;b.push(z,R,y(v),z,y(v),y(T))})});for(let v in $i){let T=new Float32Array(g*3),P=new Float32Array(g*3),C=[0,0,0];T.set($i[v]),P.set(fs[v]);for(let L of f)for(let E=0;E<3;E++)C[E]+=$i[v][L*3+E]/u;p.forEach(([L,E],y)=>f.forEach((R,z)=>{let N=(t+y*u+z)*3;for(let B=0;B<3;B++)T[N+B]=C[B]+($i[v][R*3+B]-C[B])*(B<2?E:0)+(B===2?L:0),P[N+B]=fs[v][R*3+B]})),$i[v]=T,fs[v]=P}let m=new Uint8Array(g*4);return m.set(n),p.forEach((v,T)=>f.forEach((P,C)=>m.set(n.subarray(P*4,P*4+4),(t+T*u+C)*4))),[m,new Uint16Array(b)]}var G1=new H,Yl=new H,Gs=new H,W1=new Ot,xa=new H,q1=new H,$u=new jt,X1=new H;function en(n,e,t="i"){At.mesh&&(At.pose!==e&&(bM(),At.pose=e,At.blend=0),At.target=n,At.tip=t,!At.on&&At.k<.02&&(At.k=0,At.fresh=!0),At.on=!0)}At.gripPose=()=>({p:$i.grip,n:fs.grip});At.poses=()=>({P:$i,N:fs});var Xn=()=>{At.on=!1},Ku,Xp;function bM(){let n=At.mesh.geometry;Ku=n.attributes.position.array.slice(),Xp=n.attributes.normal.array.slice()}function Z1(n){let e=At;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Ku){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,l=a.attributes.position.array,c=a.attributes.normal.array,h=$i[e.pose],f=fs[e.pose],d=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<l.length;u++)l[u]=Ku[u]+(h[u]-Ku[u])*d,c[u]=Xp[u]+(f[u]-Xp[u])*d;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();xa.copy(t.at),X1.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(de.matrixWorld),t.arm?Gs.copy(t.arm):Gs.copy(X1).sub(xa),Gs.normalize(),Yl.copy(t.up||de.up),Yl.addScaledVector(Gs,-Yl.dot(Gs)).normalize(),G1.crossVectors(Yl,Gs),W1.makeBasis(G1,Yl,Gs),$u.setFromRotationMatrix(W1);let i=e.tips[e.pose][e.tip];q1.set(i[0],i[1],i[2]).applyQuaternion($u),xa.sub(q1);let r=1-e.k;xa.addScaledVector(Gs,r*.34+e.tap*.035),xa.y-=r*.16,e.fresh&&(e.pos.copy(xa),e.q.copy($u),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(xa,s),e.q.slerp($u,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var SM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},$1=[],K1=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{$1[e]=await createImageBitmap(await gr(`assets/${n}.jpg`))})),j1=()=>Promise.all(Object.entries(SM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),J1=11,tn=()=>(J1=Math.imul(J1,1664525)+1013904223>>>0)/4294967296,nf="#1b2450";var ef="#8c2420";function Do(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let l=0;l<46*i;l++){let c=tn()*n,h=tn()*e,f=(.05+tn()*.3)*n,d=s.createRadialGradient(c,h,0,c,h,f);d.addColorStop(0,`rgba(${tn()<.5?"96,70,36":"225,215,185"},${.05*i})`),d.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=d,s.fillRect(0,0,n,e)}for(let l=0;l<90*i;l++)s.fillStyle=`rgba(80,55,30,${tn()*.22})`,s.beginPath(),s.arc(tn()*n,tn()*e,tn()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function it(n,e,t,i,r,s="lee",a=nf,l=0){if(n.save(),n.translate(t,i),n.rotate(l+(s==="form"?0:(tn()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let c=0;for(let h of e.split(" "))n.globalAlpha=.82+tn()*.18,n.fillText(h,c,(tn()-.5)*r*.07),c+=n.measureText(h+" ").width}n.restore()}var Ki=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function tf(n,e,t,i,r=nf,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(tn()+.3)+(a/9%s-s/2)*2);n.stroke()}function ko(n,e,t,i=1,r=nf,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}var Yn=768,Zl=1040,Zp=[Yn,Zl],MM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],ds=n=>330+n*62;function Jl(n,e,t=!0){let[i,r]=Do(Yn,Zl);if(t)for(let s of[Yn*.3,Yn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return it(r,n,56,122,40,"form","#22262c"),it(r,e,56,164,25,"form","#3b3f45"),Ki(r,50,182,Yn-50,182,4),[i,r]}function Q1(n=[],e=!1){let[t,i]=Jl("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return it(i,"DATE",56,232,24,"form","#3b3f45"),it(i,e?"29 Aug 96":"28 Aug 96",134,232,36),it(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),it(i,e?"0600 h":"2230 h",582,232,36),it(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),it(i,"PRESENT",596,282,23,"form","#3b3f45"),MM.forEach((r,s)=>{Ki(i,50,ds(s)+18,Yn-50,ds(s)+18,1.5,"rgba(40,50,60,.35)"),it(i,s+1+"",66,ds(s),29,"form","#22262c"),it(i,"REC "+r,126,ds(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,ds(s)-32,40,40)}),Ki(i,50,840,Yn-50,840,4),it(i,"STRENGTH",56,898,28,"form","#22262c"),it(i,"PRESENT",300,898,28,"form","#22262c"),it(i,"ABSENT",540,898,28,"form","#22262c"),it(i,"8",212,902,50),it(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Ki(i,250,984,Yn-60,984,1.5),it(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&ko(i,650,ds(s)-12)),t}var Jp=(n,e,t,i,r,s,a)=>e.forEach(l=>{if(l){let[c,...h]=Array.isArray(l)?l:[l];if(it(n,c,60,t,r,i,a),h[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(c).width;tf(n,56,t-r*.28,f,a),tf(n,60,t-r*.18,f-10,a,3)}}t+=s});function ev(n=!1){let[e,t]=Jl("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let i=0;i<12;i++)Ki(t,50,250+i*62,Yn-50,250+i*62,1.2,"rgba(60,80,110,.3)");return Jp(t,["2230  Last parade. 8 present.","2240  Lights out.",...n?["2245  Reported Ravi missing.","2245  No jeep. Roll says 8.","2246  Voice from his bed."]:[["2245  Call for stretcher.","x"],"2245  Guardroom. No report.","2246  Ravi back in bed."]],244,"lee",37,62,nf),e}function tv(){let[n,e]=Jl("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)Ki(e,50,250+t*62,Yn-50,250+t*62,1.2,"rgba(60,80,110,.3)");Jp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)it(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return it(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",ef,-.05),n}function nv(){let[n,e]=Jl("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)Ki(e,50,250+t*62,Yn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return Jp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function $l(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Jl(n,e);for(let r=0;r<12;r++)Ki(i,50,250+r*62,Yn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function iv(){let[n,e]=Do(Yn,Zl,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(tn()*Yn,tn()*Zl,1+tn()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),it(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),it(e,"A COY",160,700,27,"form","#3b3f45"),it(e,"P. TEKONG",430,700,27,"form","#3b3f45"),it(e,"From  Jan 87",160,768,40),it(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Yn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Yn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${tn()*.7})`,e.beginPath(),e.ellipse(tn()*Yn,tn()*Zl*.5,tn()*9,tn()*3,tn()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var xr=(n,e,t,i,r=1)=>{let[s,a]=Do(n,e,t,r);return i(a,n,e),s},Zn={p_orders:n=>xr(512,708,"#d2ccb8",(e,t)=>{it(e,"STANDING ORDERS",60,70,43,"form","#20242a"),it(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),Ki(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])it(e,r,36,i,31,"form","#262a30"),i+=53;Ki(e,86,i-40,470,i-40,4,ef)}),p_card:()=>xr(512,711,"#d8d2bd",(n,e)=>{it(n,"TELEPHONE",120,84,50,"form",ef),Ki(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{it(n,t,40,220+r*118,47,"form","#22262c"),it(n,i+"",418,226+r*118,72,"form","#22262c"),Ki(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>xr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=ef,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>Qu("REC RAVI"),p_nameLee:()=>Qu("REC LEE W M"),p_bunk1:()=>Qu("LEE"),p_bunk2:()=>Qu("RAVI"),p_torch:()=>xr(384,82,"#b9ae8c",n=>it(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>xr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>ju(44),p_out42:()=>ju(42),p_out43:()=>ju(43),p_out44:()=>ju(44),p_str42:()=>Yp(42,"7","1"),p_str43:()=>Yp(43,"8","-"),p_str44:()=>Yp(44,"8","-"),p_note:()=>xr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>it(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),it(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>xr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),it(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),it(e,"Amma",128,396,64,"ravi","#5b1f2c"),it(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?it(e,"Lee",236,488,46,"lee","#1b2450"):it(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>xr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},ju=n=>xr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),Yp=(n,e,t)=>xr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],l)=>{let c=168+l*104;i.fillStyle="#b8b296",i.fillText(s,34,c),i.fillRect(34,c+26,r-68,2),it(i,a,262,c+8,78,"lee","#e9e6da")}),t==="1"&&it(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(tn()*r,100+tn()*340),i.rotate(-.4+tn()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Qu=n=>xr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function rv(){let[n,e]=Do(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function sv(){let[n,e]=Do(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Ws(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Ws=n=>(62+n*29.5)*Math.PI/180;function av(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Ws(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Ws(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var zr=n=>P1(n);function ov(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function lv(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+tn()*.3})`,e.fillRect(0,t,64,1);return n}function rf(n){let[e,t]=Do(360,522,"#e4dfd0",.4),i=$1[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),it(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var nm={};ud(nm,{V:()=>se,W:()=>x,across:()=>Uo,book:()=>Ve,build:()=>Qp,closeBook:()=>RM,dialAt:()=>rc,dialPoint:()=>tm,fig:()=>Nt,flip:()=>ms,hitBox:()=>Ui,holdPencil:()=>Aa,nearest:()=>ic,onPlane:()=>Hr,pagePoint:()=>_r,pages:()=>Ta,pic:()=>fn,rayAt:()=>On,screen:()=>gs,track:()=>df,update:()=>em});var{sin:an,cos:Si,PI:gi,abs:nc,min:qs,max:yr,exp:si,atan2:TM,hypot:jp}=Math,se=(n,e,t)=>new H(n,e,t),x={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},fn={},jl={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},Ve={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Jn(n,e,t,i=1,r=!1){let s=hs[n],a=new nt(bn(s.w,s.h),wn({tex:zr(e),pic:!0,live:i,probe:t,out:r}));return N1(a,s),n==="p_dial"&&a.translateZ(.0032),vt.add(a),fn[n]=a,a}var ff=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=zr(e),this.mesh=new nt(bn(Ve.w*(i?1.04:1),Ve.h*(i?1.03:1),1,r),wn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(Ve.x,Ve.y+.013-t*.0012,Ve.z-Ve.h/2),this.mesh.frustumCulled=!1,vt.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=Ve.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,l=Ve.w/2*(this.stiff?1.04:1),c=this.stiff?0:.012*(this.l||0);for(let h=0;h<=s;h++){let f=h/s,d=this.stiff?this.f*gi*.985:gi*.985*pt(ot(this.f*1.7-.7*(1-f)))+c*f*f*3;for(let u=0;u<2;u++)e.position.setXYZ(h*2+u,u?l:-l,i+this.f*(this.i*.0024),r),e.normal.setXYZ(h*2+u,0,Si(d),-an(d));i+=an(d)*a,r+=Si(d)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&Ve.top===this.i?1:0;t!==(this.l||0)&&(this.l=nc(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-si(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-si(-e*30)):nc(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-si(-e*7.5)),this.bend())}},_r=(n,e,t=.002)=>se(Ve.x+(n-.5)*Ve.w,Ve.y+.013+t,Ve.z-Ve.h/2+e*Ve.h),uf,Ma,fv,dv,wa,Xs,sf,Kp,ba;function AM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,l,c,h=0)=>{e.beginPath(),e.ellipse(s,a,l,c,h,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,l=s?-1:1;r(a+3*l,76,31,50,.06*l),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,l])=>r(s,a,l,l*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function df(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,l,c,h=.3],f)=>{let d=s===3?.2:.125,u=Si(c),p=an(c);for(let[g,b]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=g*d,v=b*h;e.push(a-m*u+v*p,.003+f*2e-5,l+m*p+v*u),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+b)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),ba.geometry.dispose(),ba.geometry=di(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),ba.visible=n.length>0}function EM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,l)=>{let c=e.createRadialGradient(r,s,0,r,s,a);c.addColorStop(0,`rgba(0,0,0,${l})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new nt(bn(.78,1.05),new ua({map:new ks(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-gi/2,i.visible=!1,vt.add(i),i}function Qp(){let n=new nt(bn(34,14),Gl(1));n.position.set(0,3,13),n.rotation.y=gi,vt.add(n);let e=new nt(bn(150,40),Gl(-1));e.position.set(0,3,-7),vt.add(e),Jn("p_orders",Zn.p_orders(),[.35,.08,.4]),Jn("p_card",Zn.p_card(),[.25,.05,.4]),Jn("p_calendar",Zn.p_calendar(),[.3,.1,.4]),Jn("p_44",Zn.p_44(),[.05,.15,.4]),Jn("p_nameRavi",Zn.p_nameRavi(),[.12,.2,.4]),Jn("p_nameLee",Zn.p_nameLee(),[.12,.2,.4]),Jn("p_bunk1",Zn.p_bunk1(),[.05,.25,.4]),Jn("p_bunk2",Zn.p_bunk2(),[.05,.25,.4]),Jn("p_torch",Zn.p_torch(),[.2,.05,.4]),Jn("p_cig",Zn.p_cig(),[.02,.1,.2]),Jn("p_clock",rv(),[.6,.2,.5]),Jn("p_note",Zn.p_note(),[.1,.1,.2]),Jn("p_birthday",Zn.p_birthday(),[.02,.08,.15]),Jn("p_photo",rf(),[.1,.1,.2]),hs.p_bag&&(Jn("p_bag",Zn.p_bag(),[.05,.15,.5]),ae.kitbag.attach(fn.p_bag),fn.p_bag.rotateZ(gi),x.bagY=ae.kitbag.position.y);let t=(u,p,g)=>{let b=bn(u,p);b.translate(0,p*.42,0);let m=new nt(b,ls("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+g),vt.add(m),m};fv=t(.01,.058,0),dv=t(.007,.086,6e-4);let i=(u,p,g,b)=>{ae[p].attach(u),u.position.set(g,b,-.0112),u.rotation.set(0,gi,0)};i(fn.p_note,"lockRavi",-.155,.47),i(fn.p_photo,"lockRavi",-.125,.28),ae.lockRavi.attach(fn.p_nameRavi),ae.lockLee.attach(fn.p_nameLee),fn.p_nameRavi.position.set(-.138,.63,.0092),fn.p_nameLee.position.set(-.138,.63,.0092),ae.door.attach(ae.bolt),ae.door.attach(ae.handle),ae.door.attach(fn.p_44),ae.torch.attach(fn.p_torch),x.boltX=ae.bolt.position.x;let r=Jn("p_dial",sv(),[.2,.04,.4]);uf=new nt(bn(.114,.114),wn({tex:zr(av()),pic:!0,live:1,probe:[.2,.04,.4]})),uf.position.z=.0022,r.add(uf),sf=new nt(bn(.03,.006),wn({tex:zr(ov()),pic:!0,live:1})),sf.position.set(Si(-.24)*.048,an(-.24)*.048,.0034),sf.rotation.z=-.24,r.add(sf),Ma=new nt(PM(),ls("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),Ma.frustumCulled=!1,vt.add(Ma);let s=new nt(CM(Ve.w*1.04,.012,Ve.h*1.03),wn({tex:zr(lv()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(Ve.x,Ve.y+2e-4,Ve.z),vt.add(s),Ve.board=s,wa=new ns;let a=new nt(IM(),wn({vcol:!0,live:1}));wa.add(a),wa.visible=!1,vt.add(wa);let l=At.mesh.geometry.clone(),c=At.gripPose(),h=l.attributes.position.array,f=l.attributes.normal.array;for(let u=0;u<h.length;u+=3)h[u]=-c.p[u],h[u+1]=c.p[u+1],h[u+2]=c.p[u+2],f[u]=-c.n[u],f[u+1]=c.n[u+1],f[u+2]=c.n[u+2];let d=l.index.array;for(let u=0;u<d.length;u+=3){let p=d[u];d[u]=d[u+1],d[u+1]=p}Xs=new nt(l,wn({vcol:!0,live:1,probe:[.11,.07,.24]})),Xs.frustumCulled=!1,Xs.visible=!1,vt.add(Xs);for(let u of[42,43,44])for(let p of["p_out","p_str"]){let g=Jn(p+u,Zn[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&ae.door.attach(g)}ba=new nt(bn(.01,.01),new ua({map:new ks(AM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),ba.frustumCulled=!1,ba.visible=!1,vt.add(ba),ae.strayboot.visible=!1,x.home={recv:{p:ae.receiver.position.clone(),q:ae.receiver.quaternion.clone()},torch:{p:ae.torch.position.clone(),q:ae.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])ae[u].visible=!1;Kp=EM()}function Ta(n){for(let e of Ve.sheets)vt.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();Ve.top=0,Ve.sheets=[new ff(iv(),0,!0),...n.map((e,t)=>new ff(e,t+1))],Ve.top=0}function ms(n){let e=Ve,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function RM(){for(let n of Ve.sheets)n.to=0;Ve.top=0}function CM(n,e,t){let i=bn(1,1),r=[],s=[],a=[],l=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([h,f,d,u],p)=>{for(let[g,b]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(h[0]+f[0]*g+d[0]*b,h[1]+f[1]*g+d[1]*b,h[2]+f[2]*g+d[2]*b),s.push(...u),a.push(g+.5,b+.5);l.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),di(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(l))}function IM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,l,c],h)=>{for(let f=0;f<s;f++){let d=f/s*2*gi;if(e.push(a*Si(d),l,a*an(d)),t.push(Si(d),0,an(d)),i.push(...c.map(u=>(u/255)**2*255),255),h){let u=(h-1)*s+f,p=(h-1)*s+(f+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),di(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var _a=300,mi=5;function PM(){let n=[];for(let e=0;e<_a-1;e++)for(let t=0;t<mi;t++){let i=e*mi+t,r=e*mi+(t+1)%mi;n.push(i,i+mi,r,r,i+mi,r+mi)}return di(new Float32Array(_a*mi*3),new Float32Array(_a*mi*3),new Float32Array(_a*mi*2),new Uint8Array(_a*mi*4),new Uint16Array(n))}var af=se(),of=se(),Ql=se(),lf=se(),cv=se(),ec=se(),cf=se(),hf=se(),$p=se(),ya=se();function LM(){af.set(1.625+.235*pt(x.recv),.778,.19+.05*x.recv),of.set(-.098,-.03,0).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position);let n=af.distanceTo(of);Ql.addVectors(af,of).multiplyScalar(.5),Ql.y-=yr(.02,.42-n*.5),Ql.z-=.02,Ql.x-=.16-.26*x.recv;let e=Ma.geometry.attributes.position,t=Ma.geometry.attributes.normal,i=(a,l)=>l.set(0,0,0).addScaledVector(af,(1-a)*(1-a)).addScaledVector(Ql,2*a*(1-a)).addScaledVector(of,a*a),r=.0068,s=40;for(let a=0;a<_a;a++){let l=a/(_a-1);i(l,lf),i(qs(1,l+.01),cv),cf.subVectors(cv,i(yr(0,l-.01),ec)).normalize(),hf.set(0,0,1).cross(cf).normalize(),$p.crossVectors(cf,hf);let c=l*s*2*gi,h=r*pt(l*14)*pt((1-l)*14);lf.y=yr(lf.y,.7725),ec.copy(lf).addScaledVector(hf,Si(c)*h).addScaledVector($p,an(c)*h);for(let f=0;f<mi;f++){let d=f/mi*2*gi;ya.set(0,0,0).addScaledVector(hf,Si(c)*Si(d)).addScaledVector($p,an(c)*Si(d)).addScaledVector(cf,an(d)),e.setXYZ(a*mi+f,ec.x+ya.x*.0021,ec.y+ya.y*.0021,ec.z+ya.z*.0021),t.setXYZ(a*mi+f,ya.x,ya.y,ya.z)}}e.needsUpdate=t.needsUpdate=!0}var tc=new jt,ps=se(),pv=new Ot,Vr=se(),Sa=se(),No=se(),DM=(n,e,t,i)=>(Vr.copy(e).normalize(),Sa.copy(t).addScaledVector(Vr,-t.dot(Vr)).normalize(),No.crossVectors(Vr,Sa),n.setFromRotationMatrix(pv.makeBasis(Vr,Sa,No))),Nt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},bi=0;function em(n,e){bi+=n,Pe.time.value=bi;for(let y in x.L)x.L[y]+=(x.T[y]-x.L[y])*(1-si(-n*(y==="spill"?9:5)));let t=x.L,i=1-.05*(an(bi*31)>.93?1:0)-.02*an(bi*7.3),r=x.flicker>0?an(bi*43)+an(bi*71)>.1?1:.12:1;x.flicker=yr(0,x.flicker-n),Pe.lamp.value.set(...jl.lamp).multiplyScalar(t.lamp*(1+.012*an(bi*13))*r),Pe.corr.value.set(...jl.corr).lerp(ps.set(1,.8,.58),x.dawn).multiplyScalar(t.corr*i*(x.corrF??1)*(x.dip>0?.03:1)),x.dip=yr(0,(x.dip||0)-n);let s=Pe.flash.value;Pe.moon.value.set(...jl.moon).lerp(ps.set(1,.93,.82),x.dawn).multiplyScalar(t.moon+s*(x.hut?.25:5)),Pe.tube.value.set(...jl.tube).multiplyScalar(t.tube*(x.tubeF??1)),Pe.spill.value.set(...jl.spill).multiplyScalar(t.spill*i),Pe.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Pe.moon.value,.012),Pe.dawn.value=x.dawn,Pe.away.value.set(yr(0,t.corr)*i*(x.midF??1)*(x.dip>0?.03:1),yr(0,t.corr)*i*(x.farF??1)*(x.dip>0?.03:1),pt(nc(x.door)/1.2)),Pe.gap.value=t.corr*.95*i*(1-pt(x.door*3)),Pe.flash.value*=si(-n*7);let a=-an(de.rotation.y)*Si(de.rotation.x),l=-Si(de.rotation.y)*Si(de.rotation.x),c=1.35-de.position.x,h=.25-de.position.z,f=jp(c,h),d=pt(((a*c+l*h)/f-.35)/.5)*pt((3.2-f)/2)*qs(1,t.lamp);d=yr(d,pt(-de.rotation.x*1.4-.5)*(f<1?1:0),qs(1,t.tube),qs(1,t.spill*1.4)*(_.at==="open"?.85:.7),x.torch&&x.torchOn?.55:0),de.position.z<-.1&&(d=.3+.55*qs(1,de.position.x>-3.6?x.corrF??1:de.position.x>-9?x.midF??1:x.farF??1));let u=x.hut?x.hut*x.expo:x.expo*Ji(4.1,1,d)*(!x.torch&&["lockRavi","lockLee","low"].includes(_.at)?1.7:1);Pe.expo.value+=(u-Pe.expo.value)*(1-si(-n*(u<Pe.expo.value?4:1.3))),x.door+=(x.doorTo-x.door)*(1-si(-n*3.4)),x.rattle*=si(-n*7),ae.door.material?.uniforms&&(ae.door.material.uniforms.gain.value=Ji(1,.26,pt(nc(x.door)/1.2))),ae.door.rotation.y=x.door+x.rattle*.012*an(bi*58),ae.bolt.position.x=x.boltX+x.bolt*.083+x.rattle*.002*an(bi*77),ae.bolt.rotation.x=-x.boltTurn||0,ae.handle.rotation.z=-x.handle*.62-x.rattle*.03*an(bi*49);for(let y of["lockRavi","lockLee"])x[y]+=(x[y+"To"]-x[y])*(1-si(-n*5)),ae[y].rotation.y=x[y];x.fanV+=(x.fan-x.fanV)*(1-si(-n*.7)),x.fanA=(x.fanA||0)+n*4.4*x.fanV,ae.fan0.rotation.y=x.fanA,ae.fan1.rotation.y=-x.fanA*.93+1;let p=x.home.recv,g=ae.receiver;x.recv+=((x.held?1:0)-x.recv)*(1-si(-n*7));let b=pt(x.recv),m=de.aspect>1,v=_.at==="dial"?.022:0;ps.set((m?.125:.07)+v,-.047-v,-.128).applyMatrix4(de.matrixWorld),DM(tc,Vr.set(-.2,-.62,-.74).transformDirection(de.matrixWorld).clone(),Sa.set(.85,-.42,.1).transformDirection(de.matrixWorld).clone()),g.position.lerpVectors(p.p,ps,b),g.position.y+=an(b*gi)*.05,g.quaternion.slerpQuaternions(p.q,tc,b),x.ring&&!x.held&&(g.position.y+=nc(an(bi*95))*.0016*x.ring,g.rotation.z+=an(bi*88)*.006*x.ring),g.material.uniforms.live.value=b,g.material.uniforms.probe.value.set(.15,.08,.3),(b>.002||x.ring||!Ma.done)&&(LM(),Ma.done=b<=.002&&!x.ring),fn.p_dial.material.uniforms.live.value=1,uf.rotation.z=-x.dial;for(let y of Ve.sheets)y.step(n);dv.rotation.z=-x.minutes/60*2*gi,fv.rotation.z=-x.minutes/720*2*gi;let T=ae.torch,P=x.home.torch;x.torchK=(x.torchK||0)+((x.torch?1:0)-(x.torchK||0))*(1-si(-n*6));let C=pt(x.torchK);x.low=(x.low||0)+((["desk","book","dial","gap"].includes(_.at)||x.stow?1:0)-(x.low||0))*(1-si(-n*5)),ps.set((m?-.21:-.098)-.06*x.low,-.158-.17*x.low+.01*an(bi*1.4),-.335).applyMatrix4(de.matrixWorld);let L=Sa.set(.02,.1,-1).transformDirection(de.matrixWorld).clone();if(x.aim||=L.clone(),x.aim.lerp(L,1-si(-n*9)).normalize(),No.copy(x.aim),Vr.set(0,1,0).cross(No).normalize(),Sa.crossVectors(No,Vr),tc.setFromRotationMatrix(pv.makeBasis(Vr,Sa,No)),C>.001){let y=x.torchFix||=NM();tc.multiply(y),T.position.lerpVectors(P.p,ps,C),T.quaternion.slerpQuaternions(P.q,tc,C)}T.material.uniforms.live.value=C,T.material.uniforms.probe.value.set(.04,.03,.12),Pe.torch.value+=((x.torch&&x.torchOn?1.25*(1-.75*x.low):0)*(x.torchF??1)-Pe.torch.value)*(1-si(-n*22)),x.torchSelf&&!x.torch?(Pe.torch.value+=(.9*(x.torchF??1)-Pe.torch.value)*(1-si(-n*30)),Pe.torchAt.value.set(1.93,.83,.6),Pe.torchTo.value.set(-.02,-.015,1).normalize()):(Pe.torchTo.value.copy(x.aim),Pe.torchAt.value.copy(ps.set(-.1,-.09,-.34).applyMatrix4(de.matrixWorld))),Xs.visible=C>.5,Xs.visible&&(Xs.position.set((m?-.245:-.128)-.06*x.low,-.222-.17*x.low+.01*an(bi*1.4),-.215).applyMatrix4(de.matrixWorld),Xs.quaternion.copy(de.quaternion).multiply(kM));let E=Nt.it.on?Nt.it:Nt.ravi.on?Nt.ravi:null;Kp.visible=!!E&&E.z>-2,E&&Kp.position.set(E.x,.006,E.z+.27);for(let y in Nt){let R=Nt[y],z=ae["fig_"+y];z.visible=R.on,R.on&&(z.position.set(R.x,R.y||0,R.z),z.rotation.set(R.rx||0,R.yaw,R.rz||0),z.material.uniforms.probe.value.set(R.lit??1.1,.06,R.warm||0),z.material.uniforms.gain.value=y==="it"?.07:.5)}}var kM=new jt().setFromAxisAngle(se(1,0,0),.38).multiply(new jt().setFromAxisAngle(se(0,0,1),.95)).multiply(new jt().setFromAxisAngle(se(0,1,0),-.22));function NM(){return new jt().setFromAxisAngle(se(0,1,0),34*gi/180).multiply(new jt().setFromAxisAngle(se(1,0,0),gi/2)).invert()}function Aa(n,e,t=!0){wa.visible=t,n&&(wa.position.copy(n),wa.quaternion.setFromUnitVectors(ps.set(0,1,0),Vr.copy(e).normalize()))}var hv=new El,uv=new Tt,wC=se();function On(n,e){return uv.set(n/innerWidth*2-1,1-e/innerHeight*2),hv.setFromCamera(uv,de),hv.ray}function Hr(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,se()):null}function Ui(n,[e,t,i,r,s,a]){let l=0,c=99;for(let[h,f,d,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(d-u/2-h)*p,b=(d+u/2-h)*p;if(g>b&&([g,b]=[b,g]),l=yr(l,g),c=qs(c,b),l>c)return null}return l}function gs(n){let e=n.clone().project(de);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Uo=(n,e)=>e*innerHeight/(2*Math.tan(de.fov*gi/360)*yr(.05,n.distanceTo(de.position)));function ic(n,e,t){let i=t.map(gs),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],l=i[s+1]||a,c=l.x-a.x,h=l.y-a.y,f=c*c+h*h,d=f?yr(0,qs(1,((n-a.x)*c+(e-a.y)*h)/f)):0;a.front&&l.front&&(r=qs(r,jp(n-a.x-c*d,e-a.y-h*d)))}return r}function rc(n,e,t=On(n,e)){let i=fn.p_dial,r=se(0,0,1).applyQuaternion(i.quaternion),s=ps.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,se()),l=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:TM(l.y,l.x),r:jp(l.x,l.y),p:a}}var tm=(n,e)=>{let t=Ws(n)-e;return se(Si(t)*.0383,an(t)*.0383,.004).applyQuaternion(fn.p_dial.quaternion).add(fn.p_dial.position)};var Fo=[],j={now:0},A=n=>new Promise(e=>Fo.push({at:j.now+n,ok:e})),Ee=(n,e=1/0)=>new Promise(t=>Fo.push({test:n,at:j.now+e,ok:t}));function mv(n){j.now+=n;let e=Fo;Fo=[];for(let t of e)t.test?.()?t.ok(!0):j.now>=t.at?t.ok(!1):Fo.push(t)}var im=()=>{Fo=[]};var vv=["present","wrong","nobody","two","seven"],xv=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",rm=2,yv=()=>{try{return JSON.parse(localStorage.getItem(xv))||{}}catch{return{}}},pf=()=>({nights:0,found:[],resume:null,met:!1}),sc=new URLSearchParams(location.search),sm=sc.has("range")||sc.has("bunk")||sc.has("roll"),Ea=sm,am=yv();Ea&&Object.assign(am,pf(),{rhythm:null});var ge=Object.assign({captions:2,bright:1,sound:1,sway:1,assist:0},pf(),am,am.edition===rm?null:pf(),{edition:rm});sc.has("bunk")?ge.resume={real:"range"}:sc.has("roll")&&(ge.atRoll=!0);var gv=JSON.stringify(ge);function _v(n){if(n)Ea=!0,Object.assign(ge,pf(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{real:"range"}:null});else{Ea=sm;let e=sm?JSON.parse(gv):yv();for(let t of Object.keys(ge))delete ge[t];Object.assign(ge,JSON.parse(gv),e.edition===rm?e:{})}}var wr=()=>{try{Ea||localStorage.setItem(xv,JSON.stringify(ge))}catch{}};function ac(){let n=ge.rhythm;return Array.isArray(n)&&n.length===2&&n.every(e=>Number.isFinite(e)&&e>=.06&&e<=.96)?n:null}var o={};function om(n){for(let e in o)delete o[e];Object.assign(o,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}om("range");var wv={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var He,vs,cc,lc,um,Ys,Pa,Oo,lm,La={},gf={},mf=new Set,Bn={ready:!1,vol:1,muffle:0,inside:0},cm={},bv=["voice","fx","rain","air","night","fan","dread","zinc"],UM={rain(){Ra("rain",.19,{at:[0,2,9]}),Ra("rain",.11,{via:um,at:[0,1.5,-2.4],rate:.93})},night(){Ra("night",.1,{at:[0,1.5,10]})},zinc(){Ra("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Ra("air",.1,{})},fan(){Ra("fan",.07,{at:[0,2.7,2.6]})},dread(){Ra("dread",0,{},"dread")}},Sv=n=>Promise.all(bv.map(e=>gr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{cm[e]=t,n?.(),Mv(e)}).catch(()=>{Bn.missing=!0})));async function Mv(n){let e=cm[n];!He||!e||(cm[n]=null,await new Promise(t=>{He.decodeAudioData(e,r=>{La[n]=r,t()},t)?.catch?.(t)}),La[n]&&UM[n]?.())}async function vf(){if(He){He.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}He=new(window.AudioContext||window.webkitAudioContext),Bn.ctx=He,He.resume();let n=He.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,vs=He.createGain(),vs.gain.value=0,vs.gain.linearRampToValueAtTime(1,He.currentTime+1.2),vs.connect(n);let e=He.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(He.destination),Bn.out=n,cc=He.createGain(),cc.connect(vs),lc=He.createConvolver(),lc.buffer=FM(1.25,3.1,3600);let t=He.createGain();t.gain.value=.55,lc.connect(t),t.connect(vs),Ys=He.createBiquadFilter(),Ys.type="lowpass",Ys.frequency.value=900,Ys.Q.value=.3,Pa=He.createGain(),Pa.gain.value=.8,um=Ys,Ys.connect(Pa),Pa.connect(cc);let i=He.createGain();i.gain.value=.5,Pa.connect(i),i.connect(lc),Oo=He.createBiquadFilter(),Oo.type="highpass",Oo.frequency.value=420;let r=He.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=He.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=He.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*2.6)*.7),lm=He.createGain();let l=He.createStereoPanner?He.createStereoPanner():He.createGain();l.pan&&(l.pan.value=.72),Oo.connect(r),r.connect(s),s.connect(a),a.connect(lm),lm.connect(l),l.connect(vs),bv.forEach(Mv),Bn.ready=!0}function FM(n,e,t){let i=He.sampleRate*n|0,r=He.createBuffer(2,i,He.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),l=0;for(let c=0;c<i;c++){let h=c/i,f=Math.exp(-2*Math.PI*(t*(1-.75*h))/He.sampleRate);l=l*f+(Math.random()*2-1)*(1-f),a[c]=l*Math.pow(1-h,e)*(c<300?c/300:1)*2.4}for(let c of[.011,.019,.027,.036])a[c*(1+s*.13)*He.sampleRate|0]+=.22}return r}function Tv(n,e=1.1,t=1.15){let i=He.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Av(i,n),i}var Av=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function D(n,e={}){let t=wv[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!He||!t||!La[t[0]?"fx":"voice"])return r;let s=He.createBufferSource(),a=He.createGain(),l=a,c,h=He.currentTime+(e.delay||0)+.003;if(s.buffer=La[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let d=He.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,a.connect(d),l=d}if(e.at&&(c=Tv(e.at,e.ref,e.roll),l.connect(c),l=c),e.via==="phone")l.connect(Oo);else if(e.via==="out")l.connect(um);else{l.connect(cc);let d=e.wet??(e.via==="head"?0:.5);if(d){let u=He.createGain();u.gain.value=d,(e.at?c:l).connect(u),u.connect(lc)}}s.start(h,t[1],t[2]+.03);let f={len:i,stop(d=.08){try{a.gain.setTargetAtTime(0,He.currentTime,d/3),s.stop(He.currentTime+d)}catch{}},move(d){c&&Av(c,d)},gain(d,u=.1){a.gain.setTargetAtTime(d,He.currentTime,u)}};if(e.face&&s.buffer.copyFromChannel){let d=new Float32Array(960),u=s.buffer;f.energy=()=>{let p=He.currentTime-h;if(p<0||p>=i||!mf.has(f))return 0;let g=Math.floor((t[1]+p)*u.sampleRate);if(g+d.length>u.length)return 0;u.copyFromChannel(d,0,g);let b=0;for(let m=0;m<d.length;m+=4)b+=d[m]**2;return Math.min(1,Math.sqrt(b/(d.length/4))*7)}}return mf.add(f),s.onended=()=>{mf.delete(f),s.disconnect(),a.disconnect(),c?.disconnect()},f}function Ra(n,e,t,i){if(!La[n])return;let r=He.createBufferSource(),s=He.createGain(),a=s;if(r.buffer=La[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let c=Tv(t.at,3,.8);s.connect(c),a=c}a.connect(t.via||cc),r.start(0,Math.random()*La[n].duration);let l=i||n+(t.via?"Out":"");hm[l]!=null&&(s.gain.value=e*hm[l]),gf[l]={v:s,g:e,s:r}}var hm={zinc:0},mt=(n,e,t=.8)=>{hm[n]=e;let i=gf[n];i&&i.v.gain.setTargetAtTime(e*i.g,He.currentTime,t)},Pt=(n,e=1.6)=>{let t=gf.dread;t&&t.v.gain.setTargetAtTime(n,He.currentTime,e)};function Yt(n=0,e=.25,t=0){if(!He)return;let i=He.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=gf[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var oc;function zt(n){if(!He)return;if(oc){let h=oc;oc=null,h.g.gain.setTargetAtTime(0,He.currentTime,.01),setTimeout(()=>{h.o.stop(),h.n?.stop()},90)}if(!n)return;let e=He.createGain(),t=He.createOscillator();t.frequency.value=425;let i=He.currentTime,r=He.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Oo),n==="ring"){r.gain.setValueAtTime(0,i);for(let h=0;h<12;h++)for(let[f,d]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+h*3+f),r.gain.setValueAtTime(0,i+.5+h*3+d)}if(n==="busy")for(let h=0;h<40;h++)r.gain.setValueAtTime(.055,i+h*1.5),r.gain.setValueAtTime(0,i+h*1.5+.75);t.start(),oc={g:e,o:t};let s=He.createBufferSource(),a=He.sampleRate*2,l=He.createBuffer(1,a,He.sampleRate),c=l.getChannelData(0);for(let h=0;h<a;h++)c[h]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=l,s.loop=!0,s.connect(e),s.start(),oc.n=s}var Ca=new H,Ia=new H;function Ev(n){if(!He)return;let e=He.listener,t=de.position;Ca.set(0,0,-1).applyQuaternion(de.quaternion),Ia.set(0,1,0).applyQuaternion(de.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Ca.x,e.forwardY.value=Ca.y,e.forwardZ.value=Ca.z,e.upX.value=Ia.x,e.upY.value=Ia.y,e.upZ.value=Ia.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Ca.x,Ca.y,Ca.z,Ia.x,Ia.y,Ia.z));let i=850+1700*Bn.muffle+9e3*Bn.inside,r=1-Math.exp(-n*8);Ys.frequency.value+=(i-Ys.frequency.value)*r,Pa.gain.value+=(.8+.55*Bn.muffle+.3*Bn.inside-Pa.gain.value)*r}var xf=n=>{He&&(n?He.suspend():He.resume())},fm=()=>{for(let n of mf)n.stop(.05);zt(null)},yf=n=>{Bn.vol=n,vs&&vs.gain.setTargetAtTime(n,He.currentTime,.1)};var vi=n=>document.querySelector(n),ji=vi("#cap"),Da=vi("#hint"),hc=vi("#card"),ka=vi("#mark"),zo=vi("#form"),mm=0,gm=0;function ce(n,e="",t=2.6,i=1){if(ge.captions<i)return;if(ji.innerHTML="",e){let s=document.createElement("b");s.textContent=e,ji.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",ji.append(r),ji.className="on",mm=j.now+t}async function Le(n,e=4){ce(n,"",e-.25,0),await A(e)}var Cv=()=>{mm=0,ji.className=""};function qe(n,e=6){Da.textContent=n,Da.className="on",gm=j.now+e}var ht=()=>{gm=0,Da.className=""};async function Fi(n,e,t=4.2){hc.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,hc.append(s)}hc.className="on",await A(t),hc.className="",await A(1.1)}var Mi=null;function yt(n,e=1.2){return Mi={a:Pe.shut.value,b:n,t:0,d:e},A(e)}function Bo(n){let e=innerWidth>innerHeight,t=_.at==="cradle"||_.at==="dial"?"phone":_.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(_.at)||["edge","bedside"].includes(_.at)&&e?"top":"";t!==Bo.place&&(Bo.place=t,Da.toggleAttribute("data-phone",t==="phone"),Da.dataset.place=ji.dataset.place=t);let i=innerHeight<510&&e&&(_.at==="book"||_.at==="orders");if(i!==Bo.reading&&(Bo.reading=i,ji.style.top=i?"env(safe-area-inset-top, 0px)":"",ji.style.bottom=i?"auto":"",ji.style.left=ji.style.right=i?"max(58px, env(safe-area-inset-right))":""),j.now>mm&&(ji.className=""),j.now>gm&&(Da.className=""),Mi){Mi.t=Math.min(1,Mi.t+n/Mi.d);let r=Mi.t*Mi.t*(3-2*Mi.t);Pe.shut.value=Mi.a+(Mi.b-Mi.a)*r,Mi.t===1&&(Mi=null)}}var Iv=()=>{vi("#glint").hidden=!0,ji.className=Da.className=hc.className="",Mi=null},Rv=0,Pv=n=>{clearTimeout(Rv),ka.classList.remove("rest"),Rv=setTimeout(()=>ka.classList.add("rest"),n)},xs=n=>{ka.hidden=!n,n&&(vi("#chapters").hidden=!0,Pv(9e3))};addEventListener("pointerdown",n=>{!ka.hidden&&n.clientY<innerHeight*.16&&Pv(4e3)},!0);var Na={on:!1},br={again(){},release(){}},OM=[["Captions",()=>["off","voices","voices and sounds"][ge.captions],()=>{ge.captions=(ge.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((ge.bright-.75)/.25)]||"normal",()=>{ge.bright=ge.bright>=1.5?.75:ge.bright+.25}],["Sound",()=>["off","half","full"][Math.round(ge.sound*2)],()=>{ge.sound=ge.sound>=1?0:ge.sound+.5,yf(ge.sound)}],["Head movement",()=>ge.sway?"natural":"steady",()=>{ge.sway=ge.sway?0:1}],["Touch",()=>ge.assist?"tap anywhere":"on the object",()=>{ge.assist=ge.assist?0:1}]];function Lv(){vi("#task").textContent=br.task?.()||"Listen to Ravi.";let n=zo.querySelector("ul");n.innerHTML="";for(let[e,t,i]of OM){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),wr(),Lv()},r.append(s),n.append(r)}vi("#leaveChapter").hidden=!Ea,vi("#found").textContent=(Ea?"Chapter replay \xB7 ":"Nights on record \xB7 ")+ge.found.length+" of "+vv.length}function Fa(n){Na.on!==n&&(n&&br.release(),Na.on=n,zo.hidden=!n,xf(n),n&&Lv())}var Ua=vi("#contents"),pm=vi("#chapters");function _f(n){Ua.hidden=!n,pm.hidden=n,n?Ua.querySelector("button").focus():pm.focus()}pm.onclick=()=>_f(!0);vi("#closeContents").onclick=()=>_f(!1);Ua.onclick=n=>{n.target===Ua&&_f(!1)};for(let n of Ua.querySelectorAll("[data-start]"))n.onclick=()=>{Ua.hidden=!0,br.chapter(n.dataset.start)};vi("#leaveChapter").onclick=()=>{Fa(!1),br.chapter(null)};ka.onclick=()=>Fa(!0);zo.querySelector("#back").onclick=()=>Fa(!1);zo.querySelector("#again").onclick=()=>{Fa(!1),br.again()};zo.addEventListener("click",n=>{n.target===zo&&Fa(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!ka.hidden?Fa(!0):document.hidden?xf(!0):Na.on||xf(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&(Ua.hidden?ka.hidden||Fa(!Na.on):_f(!1))});var dm=/[?&]fps/.test(location.search)?vi("#fps"):null;dm&&(dm.hidden=!1,setInterval(()=>{dm.textContent=`${Math.round(dt.fps)} fps  ${dt.ms.toFixed(1)} ms  x${dt.scale.toFixed(2)}${dt.half?"  steady 30":""}`},400));var Fm={};ud(Fm,{FOOT:()=>Am,SLEEPERS:()=>js,addTargets:()=>Pm,bookPoint:()=>Xo,boxAt:()=>Qi,buzz:()=>xe,cancel:()=>Zo,choiceAt:()=>Rf,coverAt:()=>ys,down:()=>Lm,drawRoll:()=>Qn,frameRow:()=>Cm,hangUp:()=>kn,holeMax:()=>wc,inspect:()=>yc,lean:()=>Sc,lift:()=>xc,move:()=>Dm,newRoll:()=>Yo,on:()=>Te,pen:()=>Ne,penHold:()=>ws,penRest:()=>oi,pencilAt:()=>Zv,pick:()=>ex,putBack:()=>Va,reframe:()=>Im,resetTouch:()=>Um,rollPage:()=>Nn,stepTouch:()=>Nm,touch:()=>Dn,up:()=>km,walk:()=>jn,writeTick:()=>Ks});var{PI:Fv,cos:fc,sin:Ho,exp:BM}=Math,Zs=(n,e,t)=>new H(n,e,t);function Dv([n,e],t,i){let r=[],s=[],a=[],l=[],c=6;for(let[h,f]of[[n[1],0],[e[1],c]])for(let d=0;d<c;d++){let u=d/c*2*Fv;if(r.push(fc(u)*t,h,Ho(u)*t),s.push(fc(u),0,Ho(u)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(d+1)%c;l.push(d,d+c,p,p,d+c,p+c)}}return new nt(di(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(l)),wn({vcol:!0,live:1}))}var pc=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function bf(){let n=Dv([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Dv([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var vm=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Fe={on:!1,at:Zs(0,0,0),arm:Zs(0,0,-1),up:Zs(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},$n,wm,Oa,bm,wf,Ov,uc=[],dc=[];function zM(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([l,c,h],f)=>{for(let d=0;d<s;d++){let u=d*2*Fv/s,p=fc(u),g=Ho(u),b=Ho(5*u+14*l)*.003+fc(8*u-6*l)*.001;e.push(.009+.16*(l-.09)+p*(c+b),-.007-.06*(l-.09)+g*(c+b),l+.003*Ho(3*u)),t.push(p,g,f<2?-.9:0);let m=h*(.94+b*40);if(i.push(20*m,24*m,14*m,255),f){let v=f*s+d,T=f*s+(d+1)%s;r.push(v-s,T-s,v,T-s,T,v)}}});let a=di(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new nt(a,wn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function Bv(){let{P:n,N:e}=At.poses(),t=At.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let l=0;l<i.length;l+=4)i[l]*=xm[0],i[l+1]*=xm[1],i[l+2]*=xm[2];for(let l=0;l<r.length;l+=3){let c=r[l];r[l]=r[l+1],r[l+1]=c}let s=(l,c)=>{l=l.slice();let h=0,f=0,d=0;if(c)for(let u=0;u<l.length;u+=3)Math.abs(l[u+2]-ym+.006)<.006&&(h-=l[u],f+=l[u+1],d++);for(let u=0;u<l.length;u+=3)if(l[u]=-l[u],c&&l[u+2]>ym){let p=l[u]-h/d,g=l[u+1]-f/d,b=Math.min(1,.02/Math.hypot(p,g));l[u+2]=ym,l[u]=h/d+p*b,l[u+1]=f/d+g*b}return l},a=l=>{l=s(l);let c=At.ring*3;return l.copyWithin(l.length-c,l.length-2*c,l.length-c),l};Oa=[s(n.fist,!0),s(e.fist),a(n.fist)],bm=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(Oa[0]),t.attributes.normal.array.set(Oa[1]),Ov=wn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),wf=wn({vcol:!0,live:1}),pc(wf),$n=vm(new nt(t,wf)),$n.visible=!1,vt.add($n),wm=zM(),$n.add(wm);for(let l=0;l<2;l++){let c=vm(bf());vm(c.head),c.visible=!1,vt.add(c),uc.push(c)}for(let l=0;l<2;l++){let c=bf();c.visible=!1,c.frustumCulled=!1,vt.add(c),dc.push(c)}}var kv=-1,xm=[.4,.47,.58],ym=.045,Nv=Zs(),_m=Zs(),Vo=Zs(),Uv=new Ot,Ba=Zs(),Sf=Zs(0,1,0),VM=[[.04,-.026,-.047],[.04,-.012,-.05]],HM=[.018,-.033,-.062];function zv(n){wm.visible=!!Fe.bare,$n.visible=Fe.on||Fe.k>.02,Fe.k+=((Fe.on?1:0)-Fe.k)*(1-BM(-n*5));for(let e of uc)e.visible=!1;if($n.visible){$n.material=Pe.bare.value?wf:Ov;for(let e of uc)e.material=e.head.material=$n.material;if(Fe.hold?.(),Fe.open+(Fe.bare?2:0)!==kv){kv=Fe.open+(Fe.bare?2:0);let e=Fe.bare?2:0,t=$n.geometry.attributes.position,i=$n.geometry.attributes.normal,r=Fe.open*Fe.open*(3-2*Fe.open);for(let s=0;s<t.array.length;s++)t.array[s]=Oa[e][s]+(bm[e][s]-Oa[e][s])*r,i.array[s]=Oa[1][s]+(bm[1][s]-Oa[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Vo.copy(Fe.arm).normalize(),_m.copy(Fe.up).addScaledVector(Vo,-Fe.up.dot(Vo)).normalize(),Nv.crossVectors(_m,Vo),Uv.makeBasis(Nv,_m,Vo),$n.quaternion.setFromRotationMatrix(Uv),$n.position.copy(Fe.at).addScaledVector(Vo,Fe.hold?0:(1-Fe.k)*.3),$n.updateMatrixWorld(),uc.forEach((e,t)=>{if(!Fe.show[t])return;if(e.visible=!0,Fe.open>.5){e.position.copy(Ba.set(...HM)).applyMatrix4($n.matrixWorld),e.quaternion.setFromUnitVectors(Sf,Ba.set(-.9,0,-.42).normalize().transformDirection($n.matrixWorld));return}let i=Ba.set(1,(Fe.hold?.48:.1)*(t?1:-1),-.12).normalize().transformDirection($n.matrixWorld).clone();e.quaternion.setFromUnitVectors(Sf,i),e.position.copy(Ba.set(...VM[t])).applyMatrix4($n.matrixWorld).addScaledVector(i,-.03+.016+(Fe.hold&&!t?.009:0)+.034*Fe.pull[t])})}}var Mf=n=>uc[n].head.localToWorld(Ba.set(0,.042,0)).clone(),Go=[1.585,.7735,.545],Vv=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Sf,Ba.set(Ho(r),0,fc(r)))};function Sr(n){for(let e of dc)e.visible=!1;n==="desk"&&Vv(dc[0],...Go,2.2)}function Hv(n,e){let t=dc[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Sf,Ba.copy(e).normalize())}function Js(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=dc[s];a.visible=s<n,s<n&&Vv(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Vt,min:Mr,max:Xr,exp:qo,hypot:za,PI:bc,floor:KC}=Math,Te={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},xe=n=>{try{navigator.vibrate?.(n)}catch{}},Em=se(0,1,0),Rm={sx:.2,sy:-.42,sz:-.3},ai=0;function Dn(n,e,t,i=.55,r=Em){en(()=>({at:n,up:r}),e,t),ai=j.now+i}var xi=(n=.12)=>{ai=j.now+n};async function jn(n){o.hunt&&n==="d42"&&_.at!=="d43"&&(n="d43");let e=$e[_.at].out,t=$e[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(_.at)&&!await jn("d44")||n!=="open"&&!await jn("open"))||t&&!e&&!["door","open"].includes(_.at)&&!await jn("open"))return!1;x.held&&!["desk","dial"].includes(n)&&kn(),o.lifted&&Va(),_.at!==n&&(($e[n].stand||$e[_.at].stand)&&D("cloth",{g:.25}),Xn(),Te.look(n));let i=await Ke(n);return i&&e&&n==="open"&&_.at==="open"&&o.phase==="night"&&Te.returned(),i&&n==="book"&&_.at==="book"&&o.phase==="night"&&Te.page(Ve.top),i}var GM=n=>!n.at||n.at.includes(_.at)&&_.t>.8;function xc(){x.held||(x.held=!0,x.ring=0,D("pick",{at:[1.72,.9,.25],g:.8}),xe(12),en(()=>({at:se(.012,.012,.022).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position),up:se(1,.3,.55).transformDirection(de.matrixWorld)}),"grip","m"),ai=1/0,Te.lift())}function kn(){x.held&&(x.held=!1,zt(null),D("clack",{at:[1.72,.85,.25],g:.7}),xi(.4),Te.hang())}var Wr=null,wc=n=>Ws(n)+.24;function WM(n,e){return Wr={i:n,turn:0,full:!1,back:!1,last:0},ai=1/0,en(()=>({at:tm(n,x.dial),up:se(0,1,.3),...Rm}),"point","i"),{move(t,i){let{a:r,r:s}=rc(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Xv(ot(Wr.turn+a,0,wc(n)))}e=r},up(t){if(t.cancelled)Wr.full=!1;else if(!t.moved){Wr.auto=!0;return}Wr.back=!0,xi(.2)}}}function Xv(n){let e=Wr;e.turn=n,x.dial=n,Vt(n-e.last)>.13&&(e.last=n,D("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>wc(e.i)-.07&&(e.full=!0,D("tap",{at:[1.71,.85,.33],g:.9}),xe(10))}function qM(n){let e=Wr;if(e&&(e.auto&&(Xv(Mr(wc(e.i),e.turn+n*7)),e.full&&e.turn>=wc(e.i)-.001&&(e.auto=!1,e.back=!0,xi(.1))),e.back&&(e.turn=Xr(0,e.turn-n*5.6),x.dial=e.turn,Vt(e.turn-e.last)>.24&&(e.last=e.turn,D("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Wr=null,e.full&&Te.digit(t)}}var qr=Zp[0],_s=Zp[1],Qi=n=>({x:650,y:ds(n)-12}),Xo=n=>{let e=Hr(n,1,Ve.y+.015);return e&&{u:(e.x-Ve.x)/Ve.w+.5,v:(e.z-Ve.z)/Ve.h+.5,p:e}},Nn={base:null,page:null,ticks:[],smudge:0,seven:0},mc=628,gc=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function Cm(){let n=innerWidth>innerHeight,e=Math.tan(H1()*bc/360),t=Ve.w/qr,i,r,s,a;if(n)i=.54,a=0,r=Mr(Xr(innerWidth*.32,150+gc("l")),innerWidth-748*i-gc("r")),s=innerHeight-24-gc("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let p=62+gc("t"),g=innerHeight-88-gc("b");i=Mr(innerWidth/668,(g-p)/850),a=384,r=innerWidth/2,s=g-.35*Xr(0,g-p-860*i)}let l=1.351,c=se(0,-Math.sin(l),-Math.cos(l)),h=se(0,Math.cos(l),-Math.sin(l)),f=t*innerHeight/(2*e*i),d=c.clone().addScaledVector(se(1,0,0),(r/innerWidth*2-1)*e*de.aspect).addScaledVector(h,(1-2*s/innerHeight)*e),u=_r(a/qr,898/_s).addScaledVector(d,-f);$e.decide={p:u.toArray(),at:u.clone().add(c).toArray(),look:[.05,.06,.05]}}var Sc=(n=1.2)=>(Cm(),Ke("decide",n));function Im(){_.at==="decide"&&(Cm(),_.p.set(...$e.decide.p),_.ox=_.oy=0,_.from&&_.from.b.copy(_.p))}function Rf(n,e,t=0){let i=Xo(On(n,e));if(!i)return"";let r=(h,f)=>gs(_r(h/qr,f/_s)),s=(h,f,d)=>za(h.x-f.x,h.y-f.y)/d,a=s(r(600,mc),r(700,mc),100),l=s(r(650,mc-50),r(650,mc+50),100),c=i.u*qr;return Vt(i.v*_s-mc)*l>Mr(24,62*l*.72)+t?"":c>650-Xr(34,23/a)-t/a&&c<qr+6?"box":c>44&&c<482+t/a?"name":""}var $s={on:""};function Sm(n){if($s.on!==n)if($s.on=n,Qn(),n){let e=n==="box"?[654,624]:[470,634];ws(),Ne.tu=e[0]/qr,Ne.tv=e[1]/_s,Ne.tup=.004}else oi()}var Yv=()=>o.deciding&&!o.verdict||o.paradeChoice&&!o.morningAnswer;function XM(n){let e=Rf(n.x0,n.y0),t=!!e;return t&&(Sm(e),xe(8),D("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&Rf(i,r,9)!==e&&(t=!1,Sm(""))},up(i){Sm(""),!(!t||i?.cancelled||!Yv())&&(o.paradeChoice?o.morningAnswer=e==="name"?"ask":"tick":o.verdict=e==="name"?"missing":"present",xe(18))}}}var YM=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Yo(n,e=!1){let t=Nn;return t.base=Q1([],e),t.total=n.every(i=>i),t.page=YM(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,Qn(),t.page}function Qn(n=-1,e=1){let t=Nn,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(o.deciding||o.paradeChoice)&&(i.save(),i.fillStyle=$s.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),$s.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),$s.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=$s.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=$s.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),o.secondMark&&ko(i,578,Qi(5).y,o.secondMark,"#342b26"),o.phase==="roll"&&o.verdict==="missing"&&it(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let l=Qi(a);ko(i,l.x,l.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=Qi(5);ko(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&ko(i,s.x,s.y)}t.total&&(it(i,"8",440,904,54,"lee","#1b2450"),t.seven||it(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&tf(i,432,886,44,"#3a3836",5),it(i,"7",486,904,54,"lee","#3a3836"),it(i,"1",658,904,50,"lee","#3a3836"));let r=Ve.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var Ef=se(.8,.46,.6).normalize();function Zv(n,e,t=.002,i=!1){let r=_r(n,e,t);return i?Aa(r.clone().addScaledVector(Ef,.1695),Ef.clone().negate()):Aa(r,Ef),r}var Ne={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function ws(n=!0){Ne.on=n,n?(Ne.lay=!1,en(()=>({at:Ne.p.clone().addScaledVector(Ef,Ne.rub?.07:.06),up:se(-.45,1,.25),...Rm}),"pinch","i"),ai=1/0):xi(0)}function oi(){Ne.on=!1,Ne.lay=!0,xi(0)}var _c=null;function ZM(){let n=o.phase==="night"&&!o.busy&&!o.corrected&&_.at==="book"&&_.t>=1&&Ve.top===1&&Ve.sheets[1]?.f<.05&&(o.reveal||o.read.has("faizal"))&&!Ti?.h&&!Kn;if(n&&!Ne.on){let e=Qi(5);Ne.offer=Ne.rub=!0,Ne.tu=e.x/qr+.02,Ne.tv=e.y/_s+.03,Ne.tup=.012,ws()}else!n&&Ne.offer&&(Ne.offer=!1,Ti?.h?o.rubbing||(Ne.on=Ne.rub=!1,Ne.lay=!0):(Ne.rub=!1,oi()))}function Ks(n){_c={i:n,k:0},D("tick",{at:[1.46,.78,.45],g:.8})}function JM(n){Kn?.alone&&(_.at==="book"&&Ve.top===1?$v(n):If()),ZM();let e=1-qo(-n*13);if(Ne.u+=(Ne.tu-Ne.u)*e,Ne.v+=(Ne.tv-Ne.v)*e,Ne.up+=(Ne.tup-Ne.up)*e,_c){let t=_c;t.k=Mr(1,t.k+n*2.6);let i=Qi(t.i),r=Mr(1,t.k*2.6),s=Xr(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),l=i.y-2+20*r-46*s;Ne.u=Ne.tu=a/qr,Ne.v=Ne.tv=l/_s,Ne.up=6e-4,Ne.tup=6e-4,Qn(t.i,t.k),t.k===1&&(Nn.ticks[t.i]=1,Qn(),_c=null,Ne.tup=.018)}if(Ne.on)Ne.p=Zv(Ne.u,Ne.v,Ne.up,Ne.rub);else if(Ne.lay){let t=Ve.sheets[Ve.top];t&&t.canvas===Nn.page&&t.f<.05?Aa(_r(_.at==="decide"?.915:.93,.86,.005),se(-.04,.012,-1)):Aa(_r(1.1,.86,-.012),se(.06,.01,-1))}else Aa(null,Em,!1)}var Kn=null;function $M(n){let e=n.x0,t=n.y0,i=j.now,r=0,s=null,a=Qi(5),l={u:a.x/qr,v:a.y/_s};return Ne.offer=!1,Kn={at:{...l},home:l,begun:!1,sound:0,alone:!1},o.rubbing=Ne.rub=!0,ws(),Ne.tup=.001,Ne.tu=l.u,Ne.tv=l.v,{step(c){!s&&(Kn?.begun||j.now-i>.4)&&$v(c)},move(c,h){if(s)return s.move(c,h);if(!Kn)return;let f=Xo(On(c,h)),d=za(c-e,h-t);if(e=c,t=h,r+=d,!f)return;let u=Vt(f.u-l.u)>.15||Vt(f.v-l.v)>.075;if(u&&!Kn.begun)return Kn=null,o.rubbing=Ne.rub=!1,oi(),s=Kv(n),s.move(c,h);Kn.at.u=ot(f.u,l.u-.05,l.u+.05),Kn.at.v=ot(f.v,l.v-.03,l.v+.03),!u&&(Kn.begun||r+(o.scrubs||0)>(Vt(c-n.x0)>Vt(h-n.y0)?12:42))&&Jv(Mr(d,40)/700)},up(c){if(s)return s.up(c);Kn&&(Kn.begun||(o.scrubs=(o.scrubs||0)+r,D("tap",{at:[1.46,.78,.47],g:.3}),Te.dab()),o.rub>.5&&!o.corrected&&!c?.cancelled?Kn.alone=!0:If())}}}function If(){Kn=null,o.rubbing=Ne.rub=!1,o.corrected||oi()}function Jv(n){if(o.corrected||o.busy||o.phase!=="night")return;let e=Kn;e.begun||(e.begun=!0,Te.pull("rub")),o.rub=Mr(o.rubMax??1,o.rub+n),Nn.ticks[5]=0,Nn.smudge=Xr(.1,o.rub),Qn(),j.now>e.sound&&(e.sound=j.now+.17,D("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),o.rub>=1&&(o.corrected=!0,If(),Te.rubbed())}function $v(n){let e=Kn;if(!e)return;if(o.busy||o.phase!=="night"){If();return}let t=j.now*15;Ne.tu=e.at.u+.03*Math.sin(t),Ne.tv=e.at.v+.012*Math.sin(t+.5),Jv(n*(e.alone?.36:.27))}function Kv(n){let e=Ve,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let l=(n.y0-a)/(innerHeight*.34);if(!i&&Vt(l)>.03){if(i=l>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,D("page",{at:[1.4,.78,.45],g:.55,rate:.95}),en(()=>({at:_r(.8,ot(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(bc*ot(r.f))),up:se(-.2,1,.2),...Rm}),"pinch","i"),ai=1/0}r&&(r.to=i>0?ot(l):ot(1+l))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(ms(i),Te.page(e.top)):r.to=i>0?0:1,xi(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Xo(On(s.x,s.y));a&&a.v>.55&&e.top<t?(ms(1),D("page",{at:[1.4,.78,.45],g:.55}),Te.page(e.top)):a&&a.v<.2&&e.top>1&&(ms(-1),D("page",{at:[1.4,.78,.45],g:.55}),Te.page(e.top))}}}}var ut=null,Tm=new H,Gv=new jt;function yc(n){let e=fn[n];if(ut)return;ut={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},vt.attach(e),ut.p1=e.position.clone(),ut.q1=e.quaternion.clone(),o.lifted=n,D("page",{g:.35,rate:1.25});let t=hs[n].w,i=hs[n].h,r=Math.tan(de.fov*bc/360);ut.d=Xr(t/(2*r*de.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),en(()=>({at:se(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:se(.5,.45,.7).transformDirection(de.matrixWorld)}),"pinch","t"),ai=1/0,Te.find(n)}function Va(){!ut||!ut.to||(ut.to=0,xi(.05),D("page",{g:.25,rate:1.1}))}function KM(n){if(!ut)return;ut.k+=(ut.to-ut.k)*(1-qo(-n*8));let e=pt(ut.k),t=ut.m;Tm.set(0,.012+.002*Math.sin(j.now*1.3),-ut.d).applyMatrix4(de.matrixWorld),Gv.copy(de.quaternion),ut.to||(ut.parent.updateWorldMatrix(!0,!1),ut.p1.copy(ut.p0).applyMatrix4(ut.parent.matrixWorld),ut.parent.getWorldQuaternion(ut.q1),ut.q1.multiply(ut.q0)),t.position.lerpVectors(ut.p1,Tm,e),t.quaternion.slerpQuaternions(ut.q1,Gv,e),!ut.to&&ut.k<.02&&(ut.parent.add(t),t.position.copy(ut.p0),t.quaternion.copy(ut.q0),t.material.uniforms.probe.value.copy(ut.pr),ut=null,o.lifted=null)}var jM=(n,e)=>{let t=Hr(On(n,e),2,.006);return t?se(ot(t.x,-.4,.42),ot(t.y,.5,1.95),.004):se(0,1.3,.004)};function QM(n){let e=jM(n.x0,n.y0),t=j.now,i=!1,r=!1;return en(()=>({at:e,up:Em,sx:.22,sy:-.34}),"fist","k"),ai=1/0,{step(){if(!i&&!r&&j.now-t>.34){i=!0,o.pressing=!0,$e.press.p[0]=ot(e.x+.14,-.26,.3),$e.press.at[0]=ot(e.x-.12,-.45,.3);let s=se(ot(e.x,-.36,.3),ot(e.y,1.12,1.42),.032);en(()=>({at:s,up:se(0,.25,1),arm:se(.42,-.75,.55)}),"palm","p"),D("cloth",{g:.3}),Ke("press",.7),Te.press(!0)}},move(s,a,l,c){if(i)Xl(l*.5,c*.5);else if(za(s-n.x0,a-n.y0)>22&&j.now-t<.3)return r=!0,Xn(),"look"},up(s){r=!0,i?(o.pressing=!1,Te.press(!1),xi(.05),_.at==="press"&&(o.choiceReady&&!o.opened&&!o.corrected?Ke("choice",1.35):Ke("door",.6))):_.at==="door"&&!s.cancelled&&(At.tap=1,D("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),x.rattle=Xr(x.rattle,.12),xe(14),xi(.5),Te.knock(j.now))}}}var eT=()=>se(-.385+x.bolt*.083,1.15,.058),Wo={at:[-.38,1.15,.05]};function tT(n){let e=Hr(On(n.x0,n.y0),2,.05)?.x??0,t=x.bolt,i=x.bolt,r=x.bolt,s=0,a=x.bolt,l=j.now;o.bolting=!0,en(()=>({at:eT(),up:se(.1,1,.25)}),"pinch","i"),ai=1/0,D("bolt_move",{...Wo,g:.35,rate:1.2});let c=f=>{let d=x.bolt;x.bolt=f,Vt(f-r)>.16&&(r=f,D("bolt_move",{...Wo,g:.7,rate:.92+Math.random()*.16}),xe(8)),(f===0&&d>0||f===1&&d<1)&&(D("bolt_clack",{...Wo,g:1}),xe(22))},h=!1;return{step(f){if(h||!o.siege||!x.bolt||i>.97||j.now-l<.15)return;let d=Xr(0,x.bolt-.42*f);t-=x.bolt-d,c(d),a=d},move(f){Vt(f-n.x0)>6&&(h=!0);let d=Hr(On(f,n.y0),2,.05);if(!d||!h)return;let u=t+(d.x-e)/.083*.82;!o.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=ot(u,0,o.allowBolt?1:Xr(.46,i)),s*(u-a)>0?a=u:Vt(u-a)>.07&&(s=Math.sign(u-a),a=u),c(u)},up(f){if(o.bolting=!1,xi(.15),!h&&!f?.cancelled&&o.checkDoor&&!o.doorKnows&&!o.reveal&&j.now-l<.34){D("knock_me",{...Wo,g:1}),xe(14),x.rattle=.12,Te.knock(j.now);return}!o.allowBolt&&h&&x.bolt>i&&!f?.cancelled&&(D("rattle",{...Wo,g:.6}),Te.locked("bolt"));let d=x.bolt,u=!o.allowBolt||f?.cancelled?d>.95&&o.allowBolt?1:0:d>.97?1:d<.1||s<=0?0:d>.4?1:0;u!==d&&(D("bolt_clack",{...Wo,g:.9}),xe(18)),x.bolt=u,u||(x.creep=0),u===1&&i<.97&&Te.unbolt()}}}function nT(n){let e=0,t=!1,i=()=>{t||(t=!0,xi(.25),xe(10),Te.push())},r=()=>{Js(1,.3,.16,e)};return r(),en(()=>({at:se(-.022,.012,.335-.14*e),up:se(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ai=1/0,D("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=ot((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function iT(){let n=j.now,e=x.bolt>.9&&o.allowBolt,t=!1,i=0;en(()=>({at:se(-.33,.995-.03*x.handle,.05),up:se(0,.5,1)}),"grip","m"),ai=1/0;let r=()=>{t||(t=!0,Te.open())};return{step(){t||(x.handle=Mr(1,x.handle+.2),e?j.now-n>.3&&r():j.now>i&&(i=j.now+1.1,x.rattle=.7,D("rattle",{at:[-.35,1,.04],g:.7}),xe([10,40,10]),Te.locked()))},move(){},up(s){xi(.3),e&&!s.cancelled&&r()}}}var Gr=null,Am=.98;function ys(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Am+(t-Am)*n.scale.x,n.scale.y=1+.1*Math.sin(e*bc),n===ae.ravicover&&rT(n.visible,e)}function rT(n,e){let t=ae.kitbag;t.position.y=x.bagY-(n?.1*(1-pt(ot(e*1.3))):0),n&&(t.visible=e>.08)}function sT(n){Gr=null;let e=ae.ravishape.visible?ae.ravishape:ae.ravicover,t=0,i=!1;en(()=>({at:se(2.38-1.2*t,.9-.12*t,2.42),up:se(0,1,0)}),"grip","m"),ai=1/0;let r=0,s=Mr(170,innerHeight*.24);function a(){i=!0,xi(.1),ys(e,0),Te.pull(e===ae.ravishape?"shape":"cover")}return{move(l,c){i||(t=ot(za(l-n.x0,c-n.y0)/s),Vt(t-r)>.3&&(r=t,D("blanket",{at:[1.7,.8,2.5],g:.6})),ys(e,pt(t)*.9),t>=1&&a())},up(l){if(!i){if(!l?.cancelled&&t>=.6)return a();l?.cancelled||(Te.tug?.(),t<.3&&(t=.45,D("blanket",{at:[1.7,.8,2.5],g:.55}),ys(e,pt(t)*.9),xe(9))),xi(.1),Gr={o:e,k:pt(t)*.9}}}}}var yn=(...n)=>e=>Ui(e,n),Mm=new jt,Tf=new H,Af=new H,vc=(n,e=.012)=>t=>{let i=fn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Mm).invert(),Tf.copy(t.origin).sub(Tm.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Mm),Af.copy(t.direction).applyQuaternion(Mm);let r=-Tf.z/Af.z;if(!(r>0))return null;let s=Tf.x+Af.x*r,a=Tf.y+Af.y*r;return Vt(s)>=hs[n].w/2+e||Vt(a)>=hs[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},js=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),aT=()=>o.phase!=="hut"&&o.phase!=="title"&&o.phase!=="roll"&&o.phase!=="last"&&o.phase!=="end",bt=()=>aT()&&!o.busy,jv=()=>bt()&&x.door<.15,Wv=()=>jv()||o.morning===1&&x.door<.15,Qv=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function oT(n,e,t){let i=n>=4,r="padlock"+n;if($e[r]||($e[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await jn(r)||!bt())return;Dn(se(e,.99,t),"pinch","i",.54),D("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),xe(14),Te.find("padlock"+n);let s=o.triedLocks||=new Set;if(s.add(n),s.size!==2||o.lockEcho||(o.lockEcho=!0,await A(1.3),!bt()||_.at!==r||o.ringing||o.siege))return;let[a,l]=Qv[[...s][0]];D("rattle",{at:[a,1,l],g:1.4,ref:3,rate:.87}),ce("(The first padlock rattles again.)","",2.5,2)}async function lT(){if(!(!await jn("drawer")||!bt())&&(Dn(se(1.72,.655,.69),"grip","m",.6),D("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),xe([15,65,18]),Te.find("drawer"),_.shake=.12,ce("(The drawer sticks.)","",1.6,2),await A(.82),!(!bt()||_.at!=="drawer"||o.ringing||o.siege)&&!o.drawerEcho)){o.drawerEcho=!0;for(let n=0;n<2;n++)D("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await A(.4);ce("(Two knocks from inside the drawer.)","",2.8,2)}}function cT(n){if(o.watch!=="drop")return null;let e=!1;return{move(){},step(){if(o.watch!=="drop"||n.moved||o.reported)return;let t=j.now-n.t0;t>.32&&!e&&(e=!0,xe(9),qe("Keep holding to report Ravi missing",1/0)),t>=.85&&(o.reported=!0,xe(24))},up(){o.watch!=="drop"||o.reported||(n.cancelled||n.moved||j.now-n.t0>.32?Te.retryCall():kn())}}}var hT=()=>[.125,.055,-.05].map(n=>Fe.at.clone().addScaledVector(Fe.arm,-n)),uT=(n,e)=>{let t=hT();return ic(n,e,t)<ot(Uo(t[1],.062),38,88)};function fT(){ai=1/0,en(()=>({at:Fe.at.clone().addScaledVector(Fe.arm,-.1).addScaledVector(Fe.up,.01),up:se(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var Cf=[{id:"drawer",when:bt,hit:yn(1.72,.65,.675,.43,.13,.055),tap:lT},...Qv.map(([n,e],t)=>({id:"padlock"+t,when:bt,hit:yn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>oT(t,n,e)})),{id:"checkHand",exact:!0,when:()=>o.checkHand,hit:(n,e,t)=>ge.assist||uT(e,t)?.001:null,grab:()=>(o.openingHand=!0,fT(),xe(9),{move(){},up(n){ge.assist&&!n.cancelled||(o.openingHand=!1,xi(.2))}})},{id:"offHand",when:()=>o.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>o.answerNow,hit:()=>0,tap:()=>{o.triedAnswer=!0,o.answerNow=!1,xe(12)}},{id:"watchPhone",when:()=>o.watch==="lift"||o.watch==="drop",hit:yn(1.72,.87,.26,.36,.28,.34),grab:cT,tap:()=>{o.watch==="lift"&&xc()}},{id:"tapping",when:()=>o.tapping&&x.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&o.tapping&&o.taps.length<3&&x.held&&j.now-n.t0>=.8&&(e=!0,xe(18),kn())},up(t){e||t.cancelled||t.moved||!o.tapping||!x.held||o.taps.length>=3||(At.tap=.8,D("tap",{via:"phone",g:1.6,rate:.8}),xe(12),Te.tapped(j.now),qe(["","Two more taps","One more tap","Listen"][o.taps.length],1/0))}}}},{id:"match",when:()=>bt()&&o.phase==="night"&&o.match==="desk"&&(o.tested||["desk","book","dial"].includes(_.at)),hit:n=>Ui(n,[Go[0],Go[1],Go[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(_.at)&&!await jn("desk")||o.opened||o.reveal||o.match!=="desk"||(Dn(se(...Go),"pinch","i",.5,se(.3,1,.2)),Te.take())}},{id:"push",when:()=>bt()&&o.match==="pocket",at:["gap"],hit:()=>.001,grab:nT},{id:"title",when:()=>o.phase==="title",hit:()=>0,tap:()=>Te.title()},{id:"putback",when:()=>ut&&ut.to,hit:()=>0,tap:Va},{id:"decision",exact:!0,when:Yv,at:["decide"],hit:(n,e,t)=>Rf(e,t)?.001:null,grab:XM},{id:"tick",when:()=>o.phase==="roll"||o.phase==="last"&&_.at==="book",at:["book"],hit:n=>{let e=Xo(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*_s+12-ds(0))/62);return t<0||t>7||e.v<.26?null:(Cf.row=t,.01)},tap:()=>Te.tick(Cf.row)},{id:"rub",when:()=>o.phase==="night"&&bt()&&!o.corrected&&Ve.sheets[Ve.top]?.canvas===Nn.page&&Ve.sheets[Ve.top].f<.05,at:["book"],hit:n=>{let e=Xo(n),t=Qi(5);return e&&Vt(e.u-t.x/qr)<.12&&Vt(e.v-t.y/_s)<.052?.01:null},grab:$M},{id:"page",when:()=>bt()&&o.phase!=="last",at:["book"],hit:yn(1.4,.78,.475,.26,.04,.36),grab:Kv},{id:"book",when:()=>bt()&&_.at!=="book",hit:n=>_.at==="choice"?Ui(n,[1.39,.78,.48,.62,.36,.52]):Ui(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(bt()||o.watch==="dial")&&!Wr&&!(o.ringing&&!x.held),at:["dial"],hit:n=>{let{r:e}=rc(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=rc(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Vt(e.a-Ws(r));s=Mr(s,Vt(s-2*bc)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(x.held||xc(),WM(t,e.a))}},{id:"phone",when:bt,hit:yn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(x.held){kn();return}if(_.at==="dial"||o.ringing&&_.at==="desk")xc();else{let n=o.ringing;await jn(n?"desk":"dial")&&(n||o.ringing)&&xc()}}},{id:"torch",when:()=>bt()&&!x.torch,hit:yn(1.94,.77,.48,.17,.12,.22),tap:async()=>{_.at!=="desk"&&_.at!=="dial"&&!await jn("desk")||(x.torch=!0,x.torchOn=!0,D("torch",{g:.7}),D("cloth",{g:.3}),xe(12),Te.find("torch"))}},{id:"leaf",when:()=>bt()&&x.doorTo>.5&&x.door>.7,at:["open","door"],hit:yn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Dn(se(.4,1,.8),"palm","p",.5),Te.shut()}},{id:"follow",at:["hall"],when:()=>bt()&&o.hunt?.state==="lure",hit:n=>Ui(n,[o.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>bt()&&x.door>.7,at:["open","door"],hit:yn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>bt()&&x.door>.7&&$e[_.at].out,hit:yn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:bt,at:["d"+n],hit:vc("p_str"+n,.02),tap:()=>{let e=fn["p_str"+n].position;Dn(se(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),D("tap",{at:[e.x,e.y,e.z],g:.4}),Te.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>bt()&&$e[_.at].out,hit:yn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(_.at!=="d"+n){jn("d"+n);return}let e=$e[_.at].at[0]+.5;Dn(se(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)D("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Te.other(n)}})),{id:"bolt",when:Wv,at:["door"],hit:n=>{let e=Ui(n,[-.385+x.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:tT},{id:"handle",when:Wv,at:["door"],hit:n=>{let e=Ui(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:iT},{id:"switch",when:bt,at:["door","lockRavi","orders"],hit:yn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Dn(se(-.65,1.32,.035),"point","i",.5),D("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Te.switch()}},{id:"gap",when:jv,at:["door"],hit:yn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:bt,at:["door"],hit:n=>x.door<.1?Ui(n,[0,1.15,0,.92,1.8,.03]):null,grab:QM},{id:"knockout",when:()=>o.shutOut,hit:n=>Ui(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=se(ot(On(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Dn(e,"fist","k",.5),D("knock_me",{at:[e.x,1.3,-.1],g:1}),x.rattle=.12,xe(14),Te.knock(j.now)}},{id:"door",when:()=>bt()&&_.at!=="door"&&!$e[_.at].out&&x.door<.7,hit:yn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>bt()&&!["door","open"].includes(_.at)&&!$e[_.at].out&&x.door>.7,hit:yn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>bt()&&!x.held,at:["desk","dial"],hit:vc("p_card",.012),tap:()=>yc("p_card")},{id:"lever",when:bt,at:["desk","dial"],hit:yn(1.575,1.66,.02,.12,.26,.08),tap:()=>{D("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),xe(8),Te.lever()}},{id:"orders",when:bt,hit:yn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>bt()&&Vt(x.lockRavi)>1,at:["lockRavi"],hit:vc(n,.026),tap:()=>yc(n)})),{id:"p_birthday",when:()=>bt()&&Vt(x.lockRavi)>1,at:["lockRavi"],hit:vc("p_birthday",.03),tap:()=>yc("p_birthday")},{id:"p_cig",when:()=>bt()&&Vt(x.lockLee)>1,at:["lockLee"],hit:vc("p_cig",.03),tap:()=>yc("p_cig")},{id:"boots",when:()=>bt()&&Vt(x.lockLee)>1,at:["lockLee","low"],hit:yn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{_.at!=="low"&&!await jn("low")||(Dn(se(-1.52,.2,.46),"point","i",.9),D("drip",{at:[-1.5,.2,.4],g:.8}),Te.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:bt,hit:yn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(_.at!==n){let t=!["lockRavi","lockLee","low"].includes(_.at);if(!await jn(n))return;if(Vt(x[n+"To"])>1||t&&o.found.size<1){n==="lockRavi"&&Vt(x.lockRaviTo)>1&&It(-.76,1.27,.5,.9);return}}Vt(x[n+"To"])<1?dT(n,e):n==="lockRavi"&&(D("page",{g:.25}),It(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>bt()&&!o.bare,at:["bed"],hit:yn(1.95,.68,2.55,1.95,.6,1),grab:sT},{id:"bedRavi",when:bt,hit:yn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...js.map(n=>({id:"sleep",when:bt,hit:yn(...n.box),tap:async()=>{za(de.position.x-n.at[0],de.position.z-n.at[2])>2.9?await jn(n.at[2]>4?"aisle":"bed")&&It(...n.at):Te.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:bt,hit:yn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Pm=n=>Cf.unshift(...n);function dT(n,e){let t=Vt(x[n+"To"])<1;x[n+"To"]=t?2.6*(x.lockSign||1):0,Dn(se(e+.22,1.15,.56),"pinch","i",.5),D(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),xe(12),t&&(Te.find(n),n==="lockRavi"&&It(-.76,1.27,.5,.9))}var pT=["door","lockRavi","lockLee","bed","aisle","window","desk"];function mT(n,e){let t=Hr(On(n,e),1,0);if(t&&$e[_.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Vt(t.x)>2.9)return null;let i=null,r=9;for(let s of pT){let a=za($e[s].p[0]-t.x,$e[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var gT=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function ex(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let l=On(n+r,e+s);for(let c of Cf){if(c.exact&&(r||s)||o.phase==="night"&&$e[_.at].out&&!gT.has(c.id)||c.when&&!c.when()||c.at&&!GM(c))continue;let h=c.hit(l,n+r,e+s);h==null||h!==h||h+a<i&&(i=h+a,t=c)}if(t&&!r&&!s)break}return t}function qv(n){x.held&&kn(),jn(n)}var Ti=null;function Lm(n,e,t,i){if(Te.any(),Ti){if(!i)return;Zo(Ti.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:j.now,moved:!1,h:null,target:null};if(Ti=r,x.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(_.at)){r.target={tap(){x.torchOn=!x.torchOn,D("torch",{g:.6,rate:x.torchOn?1:.92}),xe(8)}};return}r.target=ex(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function Dm(n,e,t){let i=Ti;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,za(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&o.phase!=="title"&&(_.grab=!0,Xl(r,s))}function km(n){let e=Ti;if(!e||e.id!==n)return;if(Ti=null,_.grab=!1,!e.moved&&!e.h&&!o.opened&&["d42","d43"].includes(_.at)&&(o.hunt?.calls||o.hunt?.state==="retreat"||j.now<o.backBy)&&!e.target?.id?.startsWith("count")){jn("open");return}if(e.h){e.h.up(e);return}if(e.moved){let i=$e[_.at].up;i&&_.t>=1&&bt()&&Vt(e.x-e.x0)>innerWidth*.3&&Vt(e.x-e.x0)>Vt(e.y-e.y0)*1.3&&qv(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==_.at&&jn(t.go);else if(bt()){let i=mT(e.x,e.y),r=$e[_.at].up;r?qv(r):x.held?kn():i&&i!==_.at&&jn(i)}}}var Zo=n=>{if(Ti&&(n==null||n===Ti.id)){let e=Ti;Ti=null,_.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Nm(n){Ti?.h?.step?.(n),qM(n),JM(n),KM(n),x.handle>.01&&(x.handle*=qo(-n*5)),Gr&&(Gr.k*=qo(-n*7),ys(Gr.o,Gr.k),Gr.k<.01&&(ys(Gr.o,0),Gr=null)),x.boltTurn=(x.boltTurn||0)+((o.bolting?.5:0)-(x.boltTurn||0))*(1-qo(-n*12)),Bn.muffle+=((o.pressing?1:_.at==="gap"?.7:_.at==="door"?.25:0)-Bn.muffle)*(1-qo(-n*6)),Bn.inside=pt(Vt(x.door)/1.2),j.now>ai&&(Xn(),ai=1/0)}function Um(){Ti=null,$s.on="",Wr=null,_c=null,Gr=null,ai=0,Sr(""),Ne.on=Ne.lay=Ne.rub=Ne.offer=!1,Kn=null,x.dial=0,ut&&(ut.m.material.uniforms.probe.value.copy(ut.pr),ut.parent.add(ut.m),ut.m.position.copy(ut.p0),ut.m.quaternion.copy(ut.q0),ut=null),o.lifted=null,Xn(),x.held=!1}var{abs:Ha,sign:tx,max:vT,min:xT,exp:nx,random:yT,sin:_T}=Math,pe={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Jo=()=>pe.kind==="ravi",ix={it:.7,ravi:.46};function Ga(n,e){Object.assign(pe,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),pe.speed=n==="it"?1.12:.52}var er=()=>{pe.on=!1,Nt.it.on=Nt.ravi.on=!1,Pe.sil.value.y=0,Pe.feet.value.z=0},Om=async(n,e)=>{pe.tx=n,e&&(pe.speed=e),await Ee(()=>Ha(pe.x-pe.tx)<.02)};function wT(){let n=[pe.x,.1,-1],e=pe.quiet?.35:.9;Jo()?pe.foot++%2?D("drag",{at:n,via:"out",g:e*.8,rate:.95+yT()*.1}):D("boot"+pe.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):D("boot"+pe.foot++%3,{at:n,via:"out",g:e,rate:1})}function rx(n){let e=pe,t=Pe.sil.value,i=Pe.feet.value;if(e.on){let r=e.tx-e.x;if(Ha(r)>(o.hunt?1e-4:.02)){let d=xT(Ha(r),e.speed*n);e.x+=tx(r)*d,e.stride+=d,e.stride>ix[e.kind]&&(e.stride=0,wT())}else e.x=e.tx;let s=Ha(r)>(o.hunt?1e-4:.02),a=Jo()?_T(e.stride/ix.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*pt((9-Ha(e.x))/4),.16);let l=s?.06:0,c=e.down?.26:.11;i.set(e.x-c+l,e.x+c-l,Ha(e.x)<1.3?1:0);let h=Nt[e.kind],f=Nt[e.kind==="it"?"ravi":"it"];if(f.on=!1,h.lit=e.kind==="it"&&$e[_.at].out?.4:void 0,h.on=Ha(e.x)<($e[_.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&_.at!=="gap"),$e[_.at].out&&!Jo()&&s&&!o.hunt){let d=Math.floor(e.x/.8)*.8;d!==e.q&&(e.q=d,x.dip=.13)}else e.q=e.x;h.x=e.q+.02,h.z=e.z??($e[_.at].out?-1.15:-.78)-(e.back||0)-(Jo()&&_.at==="gap"?.16:0),h.yaw=s?tx(r)*1.57:e.face??(e.away?3.14:0),h.y=Jo()?-.03:0,h.rz=Jo()?_.at==="gap"?.28:.12:0}else t.y*=nx(-n*6),i.z*=nx(-n*8)}async function bs(n=[.55,.55],e={}){let t=n.length+1;e.silent||ce(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)D(e.sound||"knock"+i%3,{at:[pe.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),x.rattle=vT(x.rattle,.22*(e.g??1)),xe(_.at==="press"||_.at==="door"?18:0),i<t-1&&await A(n[i])}function Pf(n=1){D("thump",{at:[pe.x,1.1,-.1],via:"out",g:n}),x.rattle=1.3*n,_.shake=_.at==="press"?.8*n:_.at==="door"?.4*n:.12,xe([30,30,40])}var _n=(...n)=>new H(...n),Lf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},Df={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function Vm([n,e,t,i]){let r=_n(...t).normalize(),s=_n(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:_n(...n),pivot:_n(...e),axes:new at().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var yi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function bT(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=c=>{for(;i[c]!==c;)c=i[c]=i[i[c]];return c};for(let c=0;c<e.count;c++){let h=Math.round(e.getX(c)*1e4)+","+Math.round(e.getY(c)*1e4)+","+Math.round(e.getZ(c)*1e4);r.has(h)||r.set(h,c),i[c]=r.get(h)}for(let c=0;c<t.length;c+=3){let h=s(t[c]);i[s(t[c+1])]=h,i[s(t[c+2])]=h}let a=new Map;for(let c=0;c<e.count;c++){let h=s(c);a.has(h)||a.set(h,{count:0,at:_n()});let f=a.get(h);f.count++,f.at.add(_n().fromBufferAttribute(e,c))}for(let c of a.values())c.at.divideScalar(c.count);let l=[...a.values()].sort((c,h)=>h.count-c.count);return{at:c=>a.get(s(c)),cloth:l[0],head:l[1]}}var sx={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},Bm=_n(0,1,0);function ST(n,e){let[t,i,r]=sx[e],s=_n(...t),a=i*Math.PI/180,l=g=>g.clone().sub(s).applyAxisAngle(Bm,-a);if(e==="slump")return l;let c=[],h=[],f=[],d=[];for(let g of[-1,1]){let b=c.length/3;for(let m=0;m<=6;m++)for(let v=0;v<=6;v++){let T=m/6,P=v/6,C=g*(.01+.049*T+P*(.052-.018*T)),L=.032*T-.062*P*(1-T)-.018*P*T,E=r-.076*T*T+.011*Math.sin(P*Math.PI)-.014*P*T+.002,y=_n(C,L,E).applyAxisAngle(Bm,a).add(s);if(c.push(...y.toArray()),h.push(P,T),d.push(C,L,E,4),m&&v){let R=b+m*7+v;f.push(R-8,R-7,R,R-8,R,R-1)}}}let u=new wi;u.setAttribute("position",new Jt(new Float32Array(c),3)),u.setAttribute("uv",new Jt(new Float32Array(h),2)),u.setAttribute("prop",new Jt(new Float32Array(c.length/3*4),4)),u.setAttribute("anatomy",new Jt(new Float32Array(d),4)),u.setIndex(f),u.computeVertexNormals();let p=new nt(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),l}var MT=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:_n(...n),x:_n(...e),y:_n(...t),z:_n(...e).cross(_n(...t)).normalize()}));function TT(n,e,t){let{c:i,x:r,y:s,z:a}=MT[e],l=n.clone().sub(i),c=l.dot(s),h=yi(-.006,.075,l.dot(r)),f=t*h*(e?1:.16+.84*yi(.012,.043,c));n.addScaledVector(a,-.034*f).addScaledVector(r,-.021*f).addScaledVector(s,-.26*c*h);let d=(1-yi(-.061,-.034,c))*(1-yi(-.01,.013,l.dot(r)));n.addScaledVector(s,.023*d*t).addScaledVector(r,.012*d*t)}var zm=new WeakMap;function Hm(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(zm.has(r))throw Error("Use makeRecruit for a second character");zm.set(r,{pose:e,positions:a.array.slice()});let{origin:l,axes:c}=Vm(Df[e]),h=c.clone().transpose(),f=ST(n,e),d=bT(r),u=new Float32Array(a.count*4),p=_n(),g=_n(),b=_n();for(let m=0;m<a.count;m++){p.fromBufferAttribute(a,m),g.copy(p).sub(l).applyMatrix3(h);let{x:v,y:T,z:P}=g,C=Math.abs(v),L=d.at(m),E=0;if(L===d.head){E=1;let y=yi(.04,.096,-T),R=yi(-.068,.008,P),z=1-yi(.009,.023,C),N=y*(1-yi(.012,.048,C)),B=(t.jaw-1)*y+(t.cheek-1)*(1-yi(.015,.062,Math.abs(T+.033)));b.set(v*B,-t.chin*N,t.chin*N+(t.nose-1)*Math.max(0,P-.018)*z*(1-yi(.03,.05,Math.abs(T+.032)))+t.brow*(1-yi(.006,.021,Math.abs(T-.02)))),p.addScaledVector(b.applyMatrix3(c),R*yi(-.142,-.112,T))}else if(L===d.cloth){E=2,g.copy(f(p));let y=(1-yi(.12,.22,Math.abs(g.y+.09)))*(1-yi(.16,.25,Math.abs(g.x)))*(1-yi(.13,.21,g.z)),R=.0028*Math.sin(162*g.y+19*g.x+1.5*Math.sin(44*g.x));b.set(g.x*(t.build-1),0,R),p.addScaledVector(b.applyAxisAngle(Bm,sx[e][1]*Math.PI/180),y)}else e==="sit"&&L.count>550&&L.at.z>.32?(E=5,TT(p,L.at.y<.3?1:0,t.fingerCurl)):L.count>500&&L.count<1300&&e!=="slump"?E=5:L.count<100&&Math.abs(T)<.042&&C<.068&&P>-.02&&(E=3);a.setXYZ(m,p.x,p.y,p.z),u.set([g.x,g.y,g.z,E],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Jt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:_n(...t.eyes)},mouthMap:{value:_n(...t.mouth)},complexion:{value:_n(...t.skin)},crop:{value:_n(...t.hair)},hairline:{value:t.hairline},fabric:{value:_n(...t.shirt)}}),s.needsUpdate=!0}function ax(n,e={},t=n.material.uniforms.portrait?.value){let i=zm.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let c of["gaze","gesture","focus","expression","offer"])a.uniforms[c]&&(a.uniforms[c]={value:new Float32Array(a.uniforms[c].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let l=new nt(r,a);return l.layers.mask=n.layers.mask,l.position.copy(n.position),l.quaternion.copy(n.quaternion),Hm(l,i.pose,{...Lf,...e},t),l}var{sin:dn,cos:fx,exp:tr,random:Zr,max:AT,min:bI,PI:jo,abs:SI}=Math,Sn=(n,e,t)=>new H(n,e,t),ox=["lean","sit","fallen","slump"],M={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Sn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Sn(4.42,-1.22,-1.46),beamAim:Sn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Sn(0,0,0),moveTo:Sn(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,medicAt:Sn(5.6,1.1,-1.5),medicAim:Sn(4.3,.07,-2.25),jump:0},Tc={lean:Sn(),sit:Sn()},on={},Nf=[];async function dx(n,e={}){if(!Df[n])throw Error("Unknown recruit pose");if(!await Wa())throw Error("Character assets unavailable");let t=ae[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Wl(e.texture,()=>{}):void 0;return ax(t,e,i)}var Wa=()=>M.ready||=Promise.all([L1(),Wl(Lf.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(Nf=n,ET(e),M.ok=!0,!0)).catch(n=>(console.warn("hut",n),M.ready=null,!1));function Yr(n,e){return n.layers.set(1),n.frustumCulled=!1,vt.add(n),on[e]=n,n}var $o=(n,e)=>ls(n,e,{transparent:!0,depthWrite:!1,blending:pa});function ET(n){for(let l of Nf)ae[l].layers.set(1),ae[l].visible=!0;At.mesh.layers.enable(1);for(let[l,c,h]of[[0,-26,0],[24,0,-jo/2],[-24,0,jo/2]]){let f=new nt(bn(90,40),Gl(-1));f.position.set(l,6,c),f.rotation.y=h,Yr(f,"sky"+h)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[l,c,h]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new nt(bn(h,7),$o(l<-3?e.replace("i<3","i<2"):e,{dense:{value:c}}));f.position.set(0,2.6,l),Yr(f,"rain"+l)}let t=new nt(bn(9,7),$o(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=jo/2,t.position.set(7.5,2.4,-2),Yr(t,"rainside");let i=bf();pc(i.material),pc(i.head.material),Yr(i,"stick"),i.head.layers.set(1),Yr(new nt(bn(.13,.17),$o("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),Yr(new nt(bn(.05,.05),$o("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new nt(DT(.053,.015,.036),wn({tex:zr(LT()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,Yr(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[l,c,h,f]of s){let d=new nt(bn(2.6*f,2.6*f),$o("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));d.position.set(l,c,h),Yr(d,"camp"+l).face=!0}Yr(RT(),"beads").visible=!1;let a=new nt(bn(.07,.07),$o("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-jo/2,Yr(a,"lens");for(let l of["lean","sit"]){let c=ae["ravi_"+l];c.userData.q=c.quaternion.clone(),c.userData.y=c.position.y}ae.extra.userData.far=ae.extra.position.clone(),ae.extra.material.defines.RANGE_VISITOR=1;for(let[l,c]of Object.entries(Df)){let h=ae[l==="door"?"fig_ravi":"ravi_"+l];if(n&&Hm(h,l,Lf,n),l==="slump"||l==="door")continue;let f=h.material;f.defines.RAVI=f.defines["RAVI_"+l.toUpperCase()]=1;let{origin:d,pivot:u,axes:p}=Vm(c);Object.assign(f.uniforms,{eyeMid:{value:d},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}IT(ae.ravi_sit.geometry,lx(ae.ravi_sit.geometry,[.432,.15,.44])),lx(ae.ravi_slump.geometry,[-.346,-.048,-.21]),Tc.lean.set(...hx.lean),Tc.sit.set(...hx.sit)}var Jr=.07,Gm=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];function Ff(n){let e=null;for(let[t,i,r,s,a]of Gm){let l=fx(a),c=dn(a),h=n.x-t,f=n.z-i,d=h*l+f*c,u=f*l-h*c,p=ot(d,-r,r),g=ot(u,-s,s),b=Math.hypot(d-p,u-g);(!e||b<e.off)&&(e={off:b,at:Sn(t+p*l-g*c,Jr,i+g*l+p*c)})}return e}var Ss=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(Gm[0],-1)+e(Gm[1],1))/2},Ko=64,Uf=[],Ac=[[0,1,0],[0,-1,0]],Mc=8;for(let n=0;n<Mc;n++)Ac.push([Math.cos(n*jo*2/Mc),0,Math.sin(n*jo*2/Mc)]);function RT(){let n=Ac.length,e=new Float32Array(Ko*n*3),t=new Float32Array(Ko*n*3),i=new Uint8Array(Ko*n*4),r=[];for(let a=0;a<Ko;a++){let l=3.72+1.12*((a+Zr()*.8)/Ko),c=a%2?1:-1,h=.0032+Zr()*.0042,f=a%3?[112,126,136]:[84,72,55];Uf.push({x:l,z:Ss(l)+c*(.03+Zr()*Zr()*.1),r:h,long:.85+Zr()*.5,v:.45+Zr()*.75,y:0,dy:0}),Ac.forEach((d,u)=>{t.set(u>1?[d[0]*.8,.6,d[2]*.8]:d,(a*n+u)*3),i.set([...f.map(p=>p*(u?.58:1)),255],(a*n+u)*4)});for(let d=0;d<Mc;d++){let u=a*n+2+d,p=a*n+2+(d+1)%Mc;r.push(u,a*n,p,p,a*n+1,u)}}let s=new nt(di(e,t,new Float32Array(Ko*n*2),i,new Uint16Array(r)),wn({vcol:!0,live:1}));return pc(s.material),px(s),s}function px(n){let e=n.geometry.attributes.position,t=Ac.length;Uf.forEach((i,r)=>Ac.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,Jr+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function CT(n){let e=on.beads;if(!e?.visible)return;if(M.jump){for(let i of Uf){let r=Math.abs(i.x-4.36);i.dy=AT(i.dy,i.v*M.jump*tr(-r*1.7))}M.jump=0}let t=!1;for(let i of Uf)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&px(e)}var Wm=n=>{on.beads.visible=n},mx={sit:!0,lean:!0,fallen:!0};function lx(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,l=[];for(let p=0;p<r;p++){let g=[0,1,2].map(b=>Math.round(t[p*3+b]*2e3)).join();a.has(g)||(a.set(g,l.length),l.push(l.length)),s[p]=a.get(g)}let c=p=>{for(;l[p]!==p;)p=l[p]=l[l[p]];return p};for(let p=0;p<i.length;p+=3){let g=c(s[i[p]]);l[c(s[i[p+1]])]=g,l[c(s[i[p+2]])]=g}let h=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<h&&(h=g,f=c(s[p]))}let d=[],u=[];for(let p=0;p<i.length;p+=3)(c(s[i[p]])===f?u:d).push(i[p],i[p+1],i[p+2]);return i.set([...d,...u]),n.index.needsUpdate=!0,n.parts=[i.length,d.length],{p:t,n:r,id:s,par:l,rest:d}}function IT(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],l=new Map,c=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=Sn(e[g*3],e[g*3+1],e[g*3+2]);let h=new Map;for(let g=0;g<s.length;g+=3)for(let b=0;b<3;b++){let m=i[s[g+b]],v=i[s[g+(b+1)%3]],T=Math.min(m,v)*65536+Math.max(m,v);h.set(T,(h.get(T)||0)+1),l.has(m)||l.set(m,[]),l.has(v)||l.set(v,[]),l.get(m).push(v),l.get(v).push(m)}let f=[],d=Sn(.43,.24,.305);for(let[g,b]of h)if(b===1)for(let m of[g%65536,g/65536|0])a[m].distanceTo(d)<.075&&c[m]&&(c[m]=0,f.push(m));for(;f.length;){let g=f.shift();for(let b of l.get(g)){let m=c[g]+a[g].distanceTo(a[b]);m<c[b]-1e-6&&m<.34&&(c[b]=m,f.push(b))}}let u=n.attributes.prop,p=u.array;for(let g=0;g<t;g++)p[g*4+3]=255*pt((.3-c[i[g]])/.14);u.needsUpdate=!0,n.cuffs=c.filter(g=>!g).length}var PT=Sn(.35,.32,.07),qm=Sn(.314,-.275,.909),gx=Sn(.32,.585,.74).normalize(),kf=qm.clone().cross(gx).normalize(),cx=Math.acos(qm.clone().normalize().dot(gx)),Of=(n,e)=>{let t=ae["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function Bf(n,e){let t=ae.ravi_sit,i=t.material.uniforms.offer.value;i[0]=kf.x,i[1]=kf.y,i[2]=kf.z,i[3]=cx*n,Of("sit",e);let r=qm.clone().normalize().applyAxisAngle(kf,cx*n);return t.updateMatrixWorld(),{at:PT.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var hx={lean:[.31,.895,.23],sit:[.3,.99,.31]};function LT(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function DT(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],l=[];return i.forEach(([c,h,f,d,u,p,g,b,m],v)=>{let T=Sn(d,u,p).cross(Sn(g,b,m)).normalize(),P=v===2||v===3;for(let[C,L]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c+d*C+g*L,h+u*C+b*L,f+p*C+m*L),s.push(T.x,T.y,T.z),a.push(P?C+.5:.5+C*.02,P?L+.5:.06);l.push(v*4,v*4+1,v*4+2,v*4,v*4+2,v*4+3)}),di(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(l))}function qa(n){M.on=n,x.hut=n?M.expo:0,de.layers.set(n?1:0),de.far=60,Pe.bare.value=n?1:0,Pe.lampAt.value.set(1.162,1.07,.292),At.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Nt.it.on=Nt.ravi.on=!1,Pe.gap.value=0)}function Oi(n){if(M.pose=n,M.voice=null,M.glance=M.nod=M.tilt=M.brow=M.smile=M.clasp=0,M.arm=-.12,M.blinkAt=Wt+1.35,M.shiftAt=Wt+.6,M.eyeX=M.eyeY=0,M.curl=M.curlTo=M.lift=M.liftTo=0,M.seek=!1,M.move.set(0,0,0),M.moveTo.set(0,0,0),mx[n]){let e=ae["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&Bf(0)}}function kT(n){let e=ae["ravi_"+M.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=M.pose==="fallen",l=M.pose==="sit",c=Wt-M.blinkAt;i[0]=pt(c/.065)*(1-pt((c-.075)/.115)),c>.19&&(M.blinkAt=Wt+(a?1.2:2.4)+Zr()*2.6),Wt>=M.shiftAt&&(M.shiftAt=Wt+.55+Zr()*1.8,M.eyeX=(Zr()-.5)*.003,M.eyeY=(Zr()-.7)*.002);let h=1-tr(-n*4.6),f=1-tr(-n*21),d=M.voice?.energy?.()||0;if(i[1]+=(d-i[1])*(1-tr(-n*(d>i[1]?32:16))),i[2]+=(M.brow+.32*d-i[2])*h,i[3]+=(M.smile-i[3])*h,s[0]+=(M.eyeX+ot(M.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(M.eyeY-.008*M.nod-s[1])*f,t[0]+=(M.glance+.02*dn(Wt*1.6)-t[0])*h,t[1]+=(M.nod+.017*dn(Wt*2.3)+.044*i[1]-t[1])*h,r[0]+=(M.arm+.035*dn(Wt*1.9)-r[0])*(1-tr(-n*3.2)),r[1]+=((M.clasp?.05:.52+.27*dn(Wt*4.3))-r[1])*h,r[2]+=(M.tilt+(a?.013:.009)*dn(Wt*1.23)-r[2])*h,a){let u=e.offer.value,p=1-tr(-n*(M.curlTo>M.curl?15:7));M.curl+=(M.curlTo-M.curl)*p,M.move.lerp(M.moveTo,1-tr(-n*7)),u[0]=M.curl,u[1]=M.move.x+(M.seek?.022*dn(Wt*3.1):0),u[2]=M.move.y+(M.seek?.02+.016*dn(Wt*4.7+1):0),u[3]=M.move.z+(M.seek?.052*dn(Wt*2.3):0),M.lift+=(M.liftTo-M.lift)*(1-tr(-n*5))}if(l){let u=fx(r[0]),p=dn(r[0]);Tc.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),Tc.sit.applyQuaternion(ae.ravi_sit.quaternion).add(ae.ravi_sit.position)}}var NT=Sn(0,1,0),vx=Sn(),ux=Sn(),UT=new jt,Wt=0,Xa=(n,e,t)=>vx.set(n,e,t).applyMatrix4(de.matrixWorld).clone();function xx(n){if(!M.on)return;Wt+=n;for(let i of ox){let r=ae["ravi_"+i];if(r.visible=M.pose===i,r.visible&&r.userData.q){let s=.006*dn(Wt*1.3)+.003*dn(Wt*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*dn(Wt*1.3)}if(i==="fallen"&&r.visible){let s=.01*dn(Wt*2.1)+.006*dn(Wt*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+M.lift}}mx[M.pose]&&kT(n),M.near?ae.extra.position.set(-.18,-.12,-5.4):ae.extra.position.copy(ae.extra.userData.far),ae.extra.visible=M.extra,ae.hutphone.visible=M.handset,ae.morningphone.visible=!M.handset,ae.huttorch.visible=M.torch,on.lens.visible=M.torch;for(let i in on)i.startsWith("rain")&&(on[i].visible=M.rain>.02);for(let i in on)on[i].face&&(on[i].quaternion.copy(de.quaternion),on[i].visible=!M.morning);M.flame+=(M.flameTo-M.flame)*(1-tr(-n*(M.flameTo>M.flame?16:9)));let e=M.flame*(.9+.07*dn(Wt*19)+.05*dn(Wt*31+1)+.03*dn(Wt*47));x.L.lamp=x.T.lamp=0,Pe.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Pe.lampAt.value.copy(M.at).add(vx.set(.002*dn(Wt*23),.022,.002*dn(Wt*17))),on.stick.visible=M.stick>0,on.stick.visible&&(on.stick.position.copy(M.base||=Sn(1,1,.5)),on.stick.quaternion.setFromUnitVectors(NT,ux.copy(M.at).sub(M.base).normalize())),on.flame.visible=M.flame>.02,on.flame.position.copy(M.at).y+=.021,on.flame.quaternion.copy(de.quaternion),on.box.visible=M.box,M.box&&(on.box.position.copy(Xa(-.068,-.145-.2*(1-pt(M.boxK??1)),-.44)),on.box.quaternion.copy(de.quaternion).multiply(UT.setFromAxisAngle(ux.set(1,.25,.1).normalize(),.75)));let t=Tc[M.pose];M.ember+=(M.emberTo-M.ember)*(1-tr(-n*2.4)),on.ember.visible=!!t&&M.ember>.02,t&&(on.ember.position.copy(t),on.ember.quaternion.copy(de.quaternion),on.ember.material.uniforms.k.value=M.ember*(.8+.2*dn(Wt*9))),M.beam+=(M.beamTo-M.beam)*(1-tr(-n*6)),Pe.torch.value=(M.pose==="fallen"?.52:1)*M.beam*(.94+.06*dn(Wt*27)),Pe.torchAt.value.copy(M.beamAt),Pe.torchTo.value.copy(M.beamAim).sub(M.beamAt).normalize(),M.medic+=(M.medicOn-M.medic)*(1-tr(-n*4)),Pe.medic.value=M.medic*(.96+.04*dn(Wt*21)),Pe.medicAt.value.copy(M.medicAt),Pe.medicTo.value.copy(M.medicAim).sub(M.medicAt).normalize(),CT(n);for(let i of ox)ae["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Pe.amb.value.multiplyScalar(1.4),x.hut=M.expo,Pe.gap.value=0}var zf=()=>{let n=de.layers.mask,e={};de.layers.set(1);for(let t of Nf)e[t]=ae[t].visible,ae[t].visible=!0;qn.compile(vt,de),qn.render(vt,de);for(let t of Nf)ae[t].visible=e[t];de.layers.mask=n};var{random:Km,hypot:FT,min:yx,max:Ec,PI:OT,sin:BT}=Math,_x=se(0,1,0),el=[.2,1,.15],Vf=[.8,.45,-.06],Jm=[11,1.5,-6],U={},Rc;U.hold=()=>Ex();var Ax=n=>{Rc=n};async function Mn(n,e=.5,t={}){let i=await Rc(n,"Ravi",{at:U.voice||el,g:2.1,wet:.15,ref:1.2,face:!!M.pose,...t},e);return M.voice=i,await A(i.len+e),M.voice=null,!0}var tl=async(n,e=.4)=>{let t=await Rc(n,"You",{via:"head",g:1},e);await A(t.len+e)},$m=(n,e=!0)=>{Pe.flash.value=n,A(.1).then(()=>{Pe.flash.value=n*.75}),A(.22).then(()=>{Pe.flash.value=Ec(Pe.flash.value,n*.9)}),e&&D("thunder"+(Km()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},zT=n=>{Object.assign(x.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Xm=()=>Xa(-.068+.03*U.k,-.132+.007*U.k,-.43);function Ex(){let n=()=>(U.lit?se(-.42,.9,-.05):se(-.92,.34,-.12)).normalize().transformDirection(de.matrixWorld);M.stick=1,en(()=>{let e=M.at.clone().addScaledVector(n(),-.046);return M.base=e,{at:e,up:U.lit?se(.75,.55,.35).transformDirection(de.matrixWorld):se(-.3,1,.2),sx:U.lit?.44:.3,sy:U.lit?-.56:-.46,sz:U.lit?-.12:-.02}},"pinch","i")}var VT=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!U.strike||(i=Ec(i,Math.hypot(s-n.x0,a-n.y0)/e),U.k=.8-1.65*ot(i),!r&&i>.18&&(r=!0,D("strike",{at:[.95,.95,.45],g:1,rate:.95+Km()*.1}),xe(10)),i>=1&&(t=!0,U.struck=!0))},up(s){t||!U.strike||(U.k=.8,!(s?.cancelled||!r)&&(U.tries++,M.flame=.95,xe(12),qe("Swipe farther across the box",1/0)))}}};function Ym(n,e=26){let t=Hr(n,1,Jr);if(!t)return null;let i=Ff(t);return i.off*Uo(t,1)<=e?i.at:null}var wx=[se(4.4,-.42,-1.735),se(4.335,-.46,-1.7),se(4.26,-.52,-1.665),se(4.19,-.6,-1.62)],HT=(n,e)=>ic(n,e,wx)<ot(Uo(wx[1],.085),40,84);function GT(){if(ge.assist&&U.holding)return{move(){},up(e){e.cancelled||(U.holding=!1)}};let n=j.now;return U.holding=!0,U.slipped=!1,U.misses=0,D("grip",{at:[4.4,-.4,-1.8],g:1}),D("cloth",{at:[4.3,-.5,-1.7],g:.5,delay:.07}),xe([18,30,18]),_.jolt=.55,{move(e,t,i,r){U.rescuing&&(_.grab=!0,U.gazed=j.now,Xl(i*2.1,r*1.1))},up(e){_.grab=!1,!(ge.assist&&!e.cancelled&&j.now-n<.4)&&(U.slipped=!!e.cancelled,U.holding=!1)}}}function bx(n,e){let t=On(n,e),i=Hr(t,1,.05),r=i&&i.distanceTo(de.position)<5.5;U.aimed||(U.aimed=!0,xe(9)),U.to.copy(r?i:t.at(15,se())),U.close=!!r,U.ray=t.direction.clone()}async function WT(){qe("Tap three times on the wood",90);let n=M.beamAim.clone(),e=M.beamTo;M.beamTo=1.15;for(let t=0;t<=34&&U.signal;t++){let i=4.75-1.1*pt(t/34);M.beamAim.set(i,Jr,Ss(i)),await A(.035)}await A(.25),U.signal&&(M.beamAim.copy(n),M.beamTo=e)}function Sx(n,e){if(!U.scan)return;let t=On(n,e);M.beamAt.copy(t.origin),t.at(12,M.beamAim),U.aimed||(U.aimed=!0,ht(),xe(9))}function Gf(n){U.scan=n,n?(U.aimed=!1,M.beamAt.copy(_.p),M.beamAim.set(-5,1,-9),M.beamTo=3.5,D("torch",{via:"head",g:.44}),Ke("field",.88)):(ht(),Ke("talk",.86),M.beam=M.beamTo=0,M.beamAt.set(4.42,-1.22,-1.46),M.beamAim.set(4.02,-.6,-1.78))}Pm([{id:"hutLine",when:()=>M.on&&U.prank&&!U.checked,hit:n=>{let e=ae.hutphone.position;return Ui(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{U.checked=!0;let n=ae.hutphone.position.clone();Dn(n,"grip","m",.58),xe(12),D("pick",{at:n.toArray(),g:.6}),D("ring",{via:"phone",delay:.22,g:.3}),D("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>M.on&&U.scan,hit:()=>.001,grab:n=>(Sx(n.x0,n.y0),{move:Sx,up(){}})},{id:"strike",when:()=>M.on&&U.strike,hit:()=>.001,grab:VT},{id:"crate",when:()=>M.on&&U.knock,hit:()=>.001,tap:n=>{if(U.taps.length>=3)return;U.taps.push(j.now),qe(["","Two more","One more","Listen"][U.taps.length],1/0);let e=On(n.x0,n.y0),t=(Vf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,se()):se(...Vf);Dn(se(ot(i.x,.62,.98),Vf[1],ot(i.z,-.16,.08)),"fist","k",.5),D("knock1",{at:Vf,g:1.2,rate:1.15}),xe(14)}},{id:"draw",when:()=>M.on&&U.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=Mf(s),l=gs(a);return Math.hypot(l.x-n.x0,l.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(U.pick>=0||t[i]>86)return U.pick<0&&qe("Touch either red match head",1/0),{move(){},up(){}};U.pick=i,ZT(i),xe(8),ht();let r=s=>{U.pulled=Ec(U.pulled,s),Fe.pull[i]=U.pulled};return U.pulled=0,Fe.pull[1-i]=0,{move(s,a){U.draw&&r(ot(FT(s-n.x0,a-n.y0)/yx(96,innerHeight*.13),0,.98))},async up(s){if(U.draw){if(s.cancelled){Fe.pull[i]=U.pulled=0,U.pick=-1,Xn(),qe("Touch either red match head",1/0);return}for(;U.draw&&U.pulled<1;)r(yx(1,U.pulled+.08)),await A(.03)}}}}},{id:"signal",when:()=>M.on&&U.signal,hit:n=>ge.assist||Ym(n)?.001:null,tap:n=>{if(U.count>=3)return;let e=Ym(On(n.x0,n.y0),40)||se(4.48,Jr,-2.15);U.count++,xe(15),Dn(e.clone().setY(Jr-.005),"fist","k",.24),D("knock_me",{at:[e.x,Jr,e.z],g:1.55,ref:1.1,wet:.25}),qe(["","Two more knocks","One more knock","Listen"][U.count],90)}},{id:"concrete",when:()=>M.on&&U.signal,hit:()=>9,tap:()=>{U.count>=3||(D("tap",{at:[4.4,-.3,-1.6],g:1.1,rate:.5,lp:620,wet:.7}),++U.misses>=2&&(U.misses=0,WT()))}},{id:"search",when:()=>M.on&&U.search,hit:()=>.5,grab:n=>(bx(n.x0,n.y0),{move:bx,up(e){if(e.cancelled||e.moved||!U.search)return;let t=Ym(On(e.x0,e.y0),22);(t||U.easy||ge.assist)&&(U.found=t||se(4.36,Jr,Ss(4.36)))}})},{id:"run",when:()=>M.on&&U.run,hit:()=>.001,tap:()=>{U.gone=!0}},{id:"hold",exact:!0,when:()=>M.on&&U.reach,hit:(n,e,t)=>ge.assist||HT(e,t)?.001:null,grab:GT},{id:"wall",when:()=>M.on&&U.reach&&!U.holding,hit:()=>9,tap:()=>{++U.misses<2||(U.misses=0,M.moveTo.set(.03,.06,.03),A(1.1).then(()=>{M.seek||M.moveTo.set(0,0,0)}),qe("Press on Ravi\u2019s hand and hold it",1/0))}},{id:"receiver",when:()=>M.on&&U.receiver,hit:()=>.001,tap:()=>{U.lifted=!0}}]);async function qf(){for(let l in U)delete U[l];Object.assign(U,{k:.8,tries:0,taps:[],misses:0}),o.phase="hut";let n=Wa(),e=!1;if(await Fi("2150","Pulau Tekong \xB7 Firing range. I\u2019m Lee. My buddy Ravi and I had sneaked out for a smoke.",3.6),n.then(l=>{e=l?"yes":"no"}),await Ee(()=>e,14),e!=="yes")return;zf(),qa(!0),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Oi("lean"),zT({moon:.3,spill:.22}),Object.assign(x.L,x.T),pi("hut"),mt("fan",0,.1),mt("zinc",1,1.2),mt("rain",.7,1),mt("rainOut",0,.1),mt("night",.8,1),_.onStep=()=>M.on&&D("mud"+(U.step=((U.step||0)+1)%3),{at:[_.p.x,.05,_.p.z],g:.9}),await yt(0,1.8),await A(.5),await Mn("h_lee",.5),$m(.22),await A(.5),await Mn("h_light",.3),M.box=!0;for(let l=0;l<=12;l++)M.boxK=l/12,await A(.03);M.at.copy(Xm()),U.lit=!1,Ex(),U.strike=!0;let t=j.now,i=!1;for(;!U.struck;)M.at.copy(Xm()),!i&&j.now-t>1.6&&!U.tries&&(i=!0,qe("Swipe across the box",1/0)),await Ee(()=>U.struck,.001);U.strike=!1,ht(),D("flare",{at:[.9,1,.45],g:1.1}),xe([10,20,30]),M.flame=1.6,M.flameTo=1,U.lit=!0,M.expo=2;let r=Xm(),s=se(.375,.925,.285);await A(.45);for(let l=1;l<=40;l++)M.at.lerpVectors(r,s,pt(l/40)).y+=.05*BT(l/40*OT),l===8&&(M.box=!1),await A(.028);await A(.35),M.emberTo=1,D("puff",{at:el,g:.5,rate:1.5}),await A(1.1),M.emberTo=.5;let a=se(.6,1,.33);for(let l=1;l<=24;l++)M.at.lerpVectors(s,a,pt(l/24)),await A(.03);D("puff",{at:el,g:.8}),await Mn("h_last",.9),M.flameTo=.55,await A(.7),M.flame=0,M.flameTo=0,D("fizz",{at:[.6,1,.3],g:.8}),M.stick=0,Xn(),await A(.35),Oi(""),await A(.75),Oi("sit"),M.expo=2.5,D("torch",{at:[-.3,.6,.5],g:.9});for(let l of[.8,.1,.6,0])x.tubeF=l,x.L.tube=x.T.tube=1,await A(.07);D("tap",{at:[-.3,.6,.5],g:.9}),await A(.4),x.tubeF=1,await A(1),$T(),M.smile=.35,M.tilt=.035,M.arm=-.22,M.brow=.5,M.glance=-.3,Gf(!0),qe("Drag to aim the torch",3.5),await Mn("h_paint",.35),M.glance=0,await tl("y_what",.25),Gf(!1),M.smile=1,M.brow=.95,M.arm=-.6,M.tilt=-.07,await Mn("h_smile",.8),M.arm=-.12,M.emberTo=1,D("puff",{at:el,g:.5}),await A(1.1),M.emberTo=.45,M.arm=-.5,M.brow=0,M.glance=.38,M.smile=.8,_.grab||It(...ae.hutphone.position.toArray(),1.3),U.prank=!0,await Mn("h_prank",.7),U.prank=!1,M.glance=0,Wf(),await A(.3),M.smile=.55,M.tilt=-.05,M.arm=-.4,await Mn("h_sunday",.5),M.arm=-.68,M.smile=.95,M.brow=.5,await Mn("h_cook",.3),await tl("y_come",.5),o.sawTin=!0,await Le("First week here, I got a parcel from his mum. Six pineapple tarts in a Milo tin.",4.6),M.smile=.65,M.glance=-.24,await Le("I\u2019d never met her. Ravi had told her I never got any mail.",3.8),M.glance=0,await qT(),await XT(),M.brow=.6,M.tilt=.045,M.smile=.2,await Mn("h_ans",.5),await tl("h_can",.4),M.smile=.8,M.nod=.12,await Mn("h_thank",1),M.nod=0,await Le("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),M.tilt=-.08,M.brow=-.35,M.arm=-.36,await Mn("h_knock",.3),It(.62,.55,0,.9),await A(.3),await Mn("h_try",.1),M.nod=.2,M.arm=-.67,await KT(),M.nod=0,M.smile=.75,M.tilt=.055,Wf(),await Mn("h_see",1.1),await jT()}async function qT(){U.listening=!0,M.smile=0,M.arm=-.12,M.tilt=0,M.glance=.17,mt("zinc",.3,.5),mt("rain",.25,.5),mt("night",.2,.4),await A(1.7),M.brow=.8,await Mn("h_who",.9),M.glance=0,await tl("y_nobody",.6),M.glance=-.42,M.brow=-.3,Gf(!0),await A(1.3);let n=ae.extra.userData.far.clone().add(se(0,1.03,0)),e=se(),t=se(),i=()=>U.aimed&&e.subVectors(M.beamAim,M.beamAt).normalize().dot(t.subVectors(n,M.beamAt).normalize())>.994;M.extra=!0,$m(1),await A(.6),U.sawExtra=await Ee(i,4.2),U.sawExtra&&await A(.45),M.extra=!1,M.beamTo=0,D("torch",{via:"head",g:.35}),await A(.38),M.near=U.sawExtra;let r=M.near?[-.18,0,-5.4]:n.toArray();D("mud1",{at:r,ref:5,g:1.35}),ce(M.near?"(A wet step. Much closer.)":"(A footstep at the end of the row.)","",2,2),U.aimed||M.beamAim.copy(n),await A(.33),M.extra=!0,M.beamTo=2.4,$m(.85,!1),M.near&&xe(22),await A(M.near?.82:1.3),M.extra=M.near=!1,await A(.62),Gf(!1),await A(.55),M.glance=0,M.brow=.2,Wf(),mt("zinc",1,.8),mt("rain",.7,.8),mt("night",.8,.8),await Mn("h_rain",.5),M.smile=.3,U.listening=!1,await A(.5)}async function XT(){U.listening=!0,M.smile=0,M.arm=-.7,M.brow=-.8,M.glance=.65,D("mud0",{at:[6,0,-4],g:1.4,ref:4}),ce("(Boots in the mud.)","",2,2),await A(.65),D("torch",{at:[-.3,.6,.5],g:.8}),x.tubeF=.025,M.emberTo=.03,_.grab||It(4,1.1,-5,1.3),x.T.spill=1,await Le("Sergeant. Ten metres away. Neither of us said a word.",3.4),x.T.spill=.22,await YT();for(let n=0;n<5;n++)D("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await A(.5);Wf(),M.glance=0,x.tubeF=.7,M.emberTo=.45,U.listening=!1,await A(.7)}async function YT(){let n=se(.62,.84,.16),e=0;M.glance=0,M.brow=.2,x.tubeF=.42,_.drawn=!1,Ke("draw",1.5),Object.assign(Fe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Fe.hold=()=>{let s=Bf(e,!0);Fe.at.copy(s.at).addScaledVector(s.arm,-.018),Fe.arm.copy(s.arm),Fe.up.copy(s.arm).cross(_x).normalize().lerp(_x,1-e)},D("cloth",{at:el,g:.5});for(let s=1;s<=24;s++)e=pt(s/24),await A(.03);await A(.4),U.draw=!0,U.pick=-1,U.pulled=0,Le("We couldn\u2019t risk being seen together. Long match goes first. Short one waits.",4),A(4.6).then(()=>{U.draw&&U.pick<0&&qe("Draw either match from his fist",1/0)}),await Ee(()=>U.pulled>=1),U.draw=!1,ht(),_.drawn=!0;let t=U.pick,i=Mf(t);Fe.show[t]=!1,xe(16),D("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Xa(.015,-.024,-.38);M.at.copy(i),M.base=null,JT();for(let s=1;s<=20;s++)M.at.lerpVectors(i,r,pt(s/20)),await A(.03);Fe.pull[1-t]=-.9,await A(.5),D("cloth",{at:el,g:.4});for(let s=23;s>=0;s--)e=pt(s/24),await A(.03);await Le("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)M.at.lerpVectors(r,Xa(.12,-.42,-.3),pt(s/14)),await A(.03);M.stick=0,Xn(),D("cloth",{via:"head",g:.3}),Fe.show=[!1,!1],Fe.on=!1,Fe.k=0,Fe.hold=null,Bf(0),await Ke("hut",1.2)}var ZT=n=>en(()=>({at:Mf(n).add(se(0,.001,0)),up:se(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),JT=()=>{M.stick=1,en(()=>{let n=se(-.3,.95,.05).normalize().transformDirection(de.matrixWorld);return M.base=M.at.clone().addScaledVector(n,-.046),{at:M.base,up:se(1,.25,.35).transformDirection(de.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},Wf=()=>{_.grab||It(.19,.99,.2,1.25)};async function $T(){for(;M.on&&M.pose==="sit"&&x.T.tube&&(await A(5+Km()*6),!!x.T.tube);)U.listening||(x.tubeF=.25,await A(.07),x.tubeF=1,await A(.09),x.tubeF=.5,await A(.05),x.tubeF=1)}async function KT(){U.taps=[],U.knock=!0,await Ee(()=>U.taps.length,2.2)||qe("Tap the crate three times",1/0),await Ee(()=>U.taps.length===3),U.knock=!1,await A(.6),ht(),ge.rhythm=U.taps.length===3?[U.taps[1]-U.taps[0],U.taps[2]-U.taps[1]]:null,await A(.25);for(let n=0;n<2;n++)D("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await A(.36);ce("(Ravi knocks twice.)","",2,2),await A(.7)}async function jT(){D("whistle",{at:Jm,g:1.3,ref:4}),ce("(A whistle.)","",2,2),await A(.6);let n=Rc("s_who","Sergeant",{at:Jm,g:2.6,ref:4,wet:.5},.1);x.T.spill=1,_.grab||It(4,1.1,-5,1.6),await n,await A(.7),x.T.tube=0,x.tubeF=0,D("torch",{at:[-.3,.6,.5],g:.9}),M.emberTo=M.ember=0,M.torch=!1,Oi(""),U.run=!0,Mn("h_run",.1,{at:[1.2,1.4,-1.4]}),qe("Tap to run",6),await Ee(()=>U.gone,5),U.run=!1,ht();for(let e=0;e<8;++e)D("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Pt(.25,.5),_.breath=3,M.expo=3,await Ke("hutout",.95),mt("zinc",.35,.6),mt("rain",1.6,.4),xe(10),await Ke("plank",1.25),D("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Ke("across",.9),await A(.35),ce("(The plank. Something heavy, behind you.)","",2.6,2),_.shake=.5,xe([30,40,60]),await Ee(()=>_.t>=1,2),await A(.5),Oi("fallen"),M.brow=-.9,M.tilt=-.12,U.voice=[4.1,-.8,-1.8],await tl("y_ravi",.1),M.beamTo=1.5,x.T.spill=.5,await Ke("edge",1.7),Pt(0,1),await A(.4),await Mn("h_leg",.6),await QT()}async function QT(){let n=j.now,e=!1;U.reach=!0;let t=0,i=0,r=!1,s=j.now,a=[()=>Mn("h_go",.5),()=>Mn("h_come",.4),()=>tl("h_prom",.9)],l=!1,c=!1,h=()=>en(()=>({at:se(...Hf),up:se(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>en(()=>({at:se(Hf[0]+.17,Hf[1]+.17,Hf[2]+.03),up:se(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(A(.9).then(()=>{U.reach&&!U.holding&&f()});;){await A(.05);let p=j.now-n;if(!r&&!U.holding&&t&&!l&&i<3&&p>2&&!e&&(e=!0,qe("Hold on until he finishes",1/0),xe([12,70,12])),!!U.holding!==r)if(r=!!U.holding,M.clasp=r,M.curlTo=r?.62:0,M.tilt=r?-.035:-.12,M.brow=r?.65:-.9,r)e=!1,ht(),t++,_.shake=.12,h();else{if(i>=3&&!l&&!U.slipped)break;n=j.now,e=!1,f(),U.slipped?qe(ge.assist?"Tap his hand to hold it":"Hold his hand",1/0):l||(l=!0,Mn("h_dont",.3).then(()=>{l=!1}))}if(!r&&!l&&!t&&j.now-s>2.6&&!c&&(c=!0,qe(ge.assist?"Tap his hand to hold it":"Hold his hand",1/0)),r&&!l&&i<3&&(l=!0,a[i++]().then(()=>{l=!1})),i>=3&&!l&&!(U.slipped&&!r)){if(!r)break;U.whistled?j.now-U.whistled>3.4&&!U.tipped&&(U.tipped=!0,qe(ge.assist?"Tap to let go":"Let go",1/0)):(U.whistled=j.now,D("whistle",{at:Jm,g:.8,ref:4}),ce("(Last parade.)","",2.4,2))}}U.reach=!1,ht(),Xn(),xe(24),D("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await A(.5),D("torch",{at:[4.6,-.6,-1.7],g:.6}),M.beamTo=0,_.oy+=.1,await A(.7),await Ke("across",1.1),await Mn("h_dont",.2,{g:1.6}),mt("rain",.16,.35),mt("night",.05,.35),await A(.7);let d=[7,1.5,-6];D("mud1",{at:d,g:1.2,ref:5}),_.grab||It(...d,1.2),await A(.88);let u=await Rc("h_lee","Ahead, in the trees",{at:d,g:2,ref:6},.2);await A(u.len+.45),await Ke("edge",1.15),M.brow=.9,M.glance=-.55,M.beamTo=.95,await Le("Ravi was still below me. He was staring at the same trees.",4),M.beamTo=0,M.glance=0,await yt(1,.9);for(let p=0;p<6;p++)D("mud"+p%3,{via:"head",g:.7-p*.07}),await A(.27);Xf(),await A(.5),await Fi("2230","Bunk 44 \xB7 Roll call. I made it back alone. I was the one keeping count.",4.8),await Le("Ravi was still in the drain. I had to get him help.",3.4)}var Hf=[4.39,-.36,-1.67],Qo=[-6,1.7,-6];async function Mx(n=.62){for(let e=0;e<2;e++)D("knock2",{at:[4.36,-.25,Ss(4.36)],g:n,rate:.84,lp:1250,ref:1.3,wet:.2}),M.jump=1,U.struckAt=j.now,xe(9),await A(.46)}var e3=()=>{let n=j.now-(U.struckAt??-9),e=n<.08?n/.08:Math.exp(-Ec(0,n-.2)*4.2);Fe.at.set(4.4,-.24+.14*e,Ss(4.4)+.006+.17*(1-e))},Rx=n=>{Object.assign(Fe,n?{on:!0,k:1,open:0,bare:!0,pull:[-.9,-.9],show:[!1,!1],hold:e3}:{on:!1,k:0,bare:!1,hold:null}),n&&(Fe.arm.set(.1,-1,.05),Fe.up.set(1,0,.15))},Tx=async(n,e)=>{for(let t=0;t<2;t++)D("knock2",{at:n,g:1.5,ref:6,...e}),await A(.39)};async function Cx(){Object.assign(U,{search:!1,found:null,aimed:!1,easy:!!ge.assist,to:se(2.7,.05,-2.55),close:!0,ray:se(-1,-.3,-.1)}),await A(.9),await Tx(Qo),ce("Two knocks.","",1.9,0),Ke("search",1.5),M.beamAt.set(5.45,.88,-2),M.beamAim.copy(U.to),M.beamTo=1.35,await A(.75),Wm(!0),Rx(!0),Mx(.8),await A(.8),ce("Two more.","",1.9,0),await A(.5),U.search=!0,qe(U.easy?"Drag the torch to find him, or tap to climb down":"Drag the torch. Find him.",8);let n=j.now,e=se(...Qo).sub(se(...$e.search.p)).normalize(),t=n,i=n+1.5,r=n+2.9,s=0,a=0,l=0,c=n+6.5,h=0;for(;!U.found;){await A(.03);let d=j.now,u=d-t;if(t=d,M.beamAim.lerp(U.to,1-Math.exp(-u*13)),M.beamAt.y=U.close?.88:1.42,M.beamTo=U.close?1.35:3.4,s=U.aimed&&U.close&&Ff(M.beamAim).off<.1?s+u:Ec(0,s-u*2),s>1.25){U.found=Ff(M.beamAim).at;break}a=U.aimed&&!U.close&&U.ray.dot(e)>.955?a+u:0,a>.4&&!l&&(l=d,D("h_leg",{at:Qo,ref:6,g:2.1}),ce("My leg. Lee, my leg!","In the trees",2.8,0),mt("night",.05,.5)),!l&&d>i&&(i=d+5.2,Tx(Qo,{g:1.35})),d>r&&(r=d+3.3,Mx()),d>c&&(c=d+8,t3()),!h&&d-n>13&&(h=1,qe("Touch the wood",9)),!U.easy&&d-n>20&&(U.easy=!0,qe("Tap to climb down to him",1/0))}U.search=!1,U.hunted=j.now-n,ht(),M.medicOn=0;let f=U.found.clone();f.x=ot(f.x,4.32,4.44),f.z=ot(f.z,Ss(f.x)-.11,Ss(f.x)+.11),M.beamAt.set(5.05,.86,-2.1),M.beamAim.copy(f),M.beamTo=1,Ke("signal",.85),await A(.3),en(()=>({at:se(f.x,Jr+.006,f.z),up:se(0,1,0),sx:.17,sy:-.36,sz:-.02}),"relax","m"),await A(.4),D("tap",{at:f.toArray(),g:.6,rate:.7}),await A(.6),D("knock2",{at:[f.x,0,f.z],g:1.5,rate:.9,ref:1.2}),M.jump=1.25,U.struckAt=j.now,xe([26,40,26]),_.shake=.2,ce("Under my hand.","",1.7,0),await A(1.05),Xn()}async function t3(){M.medicAt.set(6.3,1.5,-1.2),M.medicOn=1.7;for(let n=0;n<=40&&U.search;n++){let e=pt(n/40);M.medicAim.set(5.1-.74*e,.02,-1.2+(Ss(4.36)+1.2)*e),await A(.035)}await A(1.6),M.medicOn=0}var jm=()=>{Wm(!1),Rx(!1)},Zm=[0,1.3,2.6,3.9,5.2];async function Ix(){Object.assign(U,{reach:!0,holding:!1,rescuing:!0,slipped:!1,misses:0});let n=()=>!!ge.assist,e=$e.edge.look;$e.edge.look=[1.3,.5,.35];let t=se(.2,-.12,-.12).applyMatrix4(de.matrixWorld),i=se(4.29,-.5,-1.74),r=()=>en(()=>{let m=i.clone();return m.y+=M.lift,{at:m,up:se(.1,1,.2),arm:t.clone().sub(m)}},"grip","m"),s=()=>en(()=>{let m=se(4.5,-.16,-1.93);return{at:m,up:se(0,1,-.3),arm:t.clone().sub(m)}},"palm","p");qe(n()?"Tap Ravi\u2019s hand to hold it":"Hold Ravi\u2019s hand while they slide the stretcher under him",1/0);let a=0,l=0,c=j.now,h=c,f=!0,d=0,u=null,p=0,g=null,b=0;for(;a<Zm[4];){await A(.04);let m=j.now,v=m-c;c=m,_.grab&&U.gazed&&m-U.gazed>.55&&(_.grab=!1),U.holding?(M.clasp||(M.clasp=!0,M.seek=!1,M.moveTo.set(0,0,0),M.curlTo=d?1:.7,M.brow=.65,M.glance=0,r(),ht(),b=m+.35),a+=v,m>b&&(b=m+.92,g=D("drag",{at:[4.35,-1.1,-1.6],g:1.25,rate:.92}),a<1.2&&ce("(The stretcher scrapes against the concrete.)","",2.2,2)),a>=Zm[l+1]&&(l++,M.liftTo+=.008,_.jolt=.3,D("clack",{at:[4.2,-1.1,-1.6],g:.35,rate:.7})),!p&&a>1.9&&(p=m,u=D("h_dont",{at:[5.5,1,-3.4],ref:4,g:1.9}),ce("Don\u2019t leave me here!","Behind you, in Ravi\u2019s voice",2.7,0),M.glance=-.6,M.brow=.9,M.curlTo=1.15,xe([25,80,30]),_.jolt=.7,_.shake=.12),p&&m-p>2.4&&M.curlTo>1&&(M.curlTo=.8,M.glance=0,M.brow=.5)):(M.clasp&&(M.clasp=!1,M.seek=!0,M.curlTo=.15,M.brow=-.9,M.glance=.12,a=Zm[l],h=m,f=!1,g?.stop(.05),p&&m-p<2.6&&(u.stop(.05),Cv()),D("grip",{at:[4.4,-.4,-1.8],g:.45,rate:.8}),xe(12),U.slipped||d++,s()),!f&&m-h>.7&&(f=!0,qe(n()?"Tap his hand to take it again":"Take his hand again",1/0)))}if(U.reach=!1,ht(),g?.stop(.1),M.glance=0,M.brow=.5,_.grab=!1,U.let=d,await A(.35),d)M.curlTo=1.25,M.moveTo.set(.02,.035,.015),_.jolt=.5,xe([20,40,90]),await A(1.3);else for(let m=0;m<2;m++)M.curlTo=1.25,_.jolt=.45,xe(34),await A(.3),M.curlTo=.62,await A(.36);U.rescuing=!1,$e.edge.look=e,U.kept=()=>{M.clasp=!1,M.curlTo=0,M.moveTo.set(0,0,0),Xn()}}var Px=()=>{M.on&&Xf()};function Xf(){jm(),$e.edge.look=[.45,.5,.35],M.medic=M.medicOn=0,Fe.hold=null,Fe.on=!1,Fe.k=0,qa(!1),_.onStep=null,_.breath=1,zt(null),Xn(),M.stick=0,M.box=!1,M.beam=M.beamTo=0,x.tubeF=1,Oi(""),mt("zinc",0,.4),mt("rain",1,.6),mt("rainOut",1,.4),mt("night",1,.6),mt("fan",1,.6),Object.assign(x.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(x.L,x.T)}var Qm={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var Gt=[1.95,.75,2.55],_i=[1.72,.88,.24],Cc=0,pn=()=>j.now>=Cc,Yf=()=>{Cc=0};async function Tn(n,e,t,i=.3){for(;!pn();)await Ee(pn);let r=D(n,t),s=r.len||1.5;return Cc=j.now+s+i,ce(Qm[n],e,s+.7),r}var An=async(n,e=.3)=>{let t=await Tn(n,"",{via:"head",g:.95},e);await A(t.len+e)},zn=async(n,e=.3)=>{let t=await Tn(n,"You",{via:"head",g:1,wet:.35},e);await A(t.len+e)},mn=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Tn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await A(r.len+t)};async function ln(n,e=.5,t={}){if(!x.held)return!1;let i=await Tn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!x.held)return i.stop(),!1;let r=await Ee(()=>!x.held,i.len+e);return r&&(i.stop(),Cc=j.now),!r}var Ya=async(n,e=.4)=>x.held?(await zn(n,e),x.held):!1;async function Za(n,e=.4,t={}){for(;!pn();)await Ee(pn);let i=D(n,x.held?{via:"phone",g:1.15}:{at:_i,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;Cc=j.now+r+e,ce(Qm[n],t.who||"Phone",r+.7),await A(r+e)}var Ms=async(n=.8,e=.6)=>{D("crackle",x.held?{via:"phone",g:e}:{at:_i,g:e}),await A(n)},Ja=()=>{x.held&&zt("tone")};async function Ic(n,e,t){for(await A(Math.random()*3);;)if(t()){let i=D("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});o.breaths.push(i),await A(i.len+.3+Math.random()*1.4)}else await A(.4)}var Qs=()=>{for(let n of o.breaths)n.stop(.25);o.breaths=[]},cn=async(n,e)=>{await A(n),e()};function Lx(){return{x:-9.8,target:-13.7,speed:.74,state:"lure",age:0,calls:0,listen:0,quiet:0}}function e0(n,e,t=!1){!n||n.state==="gone"||n.state==="caught"||n.state==="lure"&&!t&&e>-3.4||(t&&!n.calls&&(n.calls++,n.state="turn",n.event="turn",n.listen=2.8),n.target=e,n.quiet=0,n.state!=="rush"&&n.state!=="turn"&&(n.state="turn",n.listen=2.15,n.event="turn"))}function Dx(n,e,t,i){if(n.age+=e,n.quiet+=e,!(n.state==="gone"||n.state==="caught")){if(i&&n.state!=="retreat"&&e0(n,t),n.state==="turn"){if(n.listen-=e,n.listen>0)return;n.state="rush",n.event="rush"}if(n.state==="rush"){if(Math.abs(n.x-t)<1.1&&(i||n.calls>0&&n.quiet<6)){n.state="caught",n.event="caught";return}(!n.calls||n.quiet>6)&&n.quiet>1.1&&Math.abs(n.x-n.target)<2.1&&(n.state="listen",n.listen=3.6,n.event="listen")}if(n.state==="listen"){if(n.listen-=e,n.listen>0)return;n.target=-16,n.state="retreat",n.event="safe"}n.speed=n.state==="rush"?Math.min(3.4,2.02+.6*n.calls):n.state==="retreat"?1.95:.74,n.state==="lure"&&n.age>11&&(n.target=-16,n.state="retreat"),n.x+=Math.sign(n.target-n.x)*Math.min(Math.abs(n.target-n.x),e*n.speed),n.state==="retreat"&&n.x<=-15.8&&(n.state="gone",n.event="gone")}}var{PI:n3,random:i3}=Math,$a={42:-12.5,43:-6.4,44:0},hn=()=>!!$e[_.at].out,$r=()=>x.doorTo>.5,Pc=n3/2;function r3(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),Pc+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function s3(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),Pc+.12]),t.push([3,i+.16,-.62-.04*(r%3),Pc-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,Pc-.5]);return[...t,[3,e,-.46,Pc,.5],[0,e-.2,-.52,.5]]}var a3=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,l=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(l),a-(i++%2?.1:-.1)*Math.sin(l),l])}return n},Lc=[null,0,!1];function Ka(n,e,t=Lc[2]){Lc=[n,e,t];let i=n==="it"?r3:s3,r=[-15.4,$a[42],$a[43],$a[44]],s=t?a3():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));df(s),ae.strayboot.visible=n==="ravi"&&e>1}async function ja(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])x[n]=t,await A(.05+i3()*.11);x[n]=e,Math.abs(_.p.z)>0&&D("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var kx=()=>Ka(Lc[0]||"it",Lc[1],!0);function Nx(){Lc=[null,0,!1],x.farF=x.midF=1,x.dip=0,df([]),ae.strayboot.visible=!1}async function Ux(n){await A(1),D("sleep"+(n===42?0:2),{at:[$a[n],1,.6],g:1.1,lp:900}),await A(.5),D("sleep1",{at:[$a[n]+1,1,1.2],g:.8,lp:800}),ce(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:o3,PI:t0,sin:l3}=Math,Dc=null,nl=!1;function c3(){let n=ae.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=h=>{let f=t[h*3],d=t[h*3+1],u=t[h*3+2],p=Math.abs(f),g=Math.abs(u-5.55)<.56,b=Math.abs(u-2.55)<.56&&f<0;return(g||b)&&p>1.085&&p<2.94&&(d>.522&&d<1.02||d>1.452&&d<2.05)};for(let h=0;h<i.length;h+=3)(a(i[h])&&a(i[h+1])&&a(i[h+2])?s:r).push(i[h],i[h+1],i[h+2]);let l=h=>{let f=new wi;for(let d in e.attributes)f.setAttribute(d,e.attributes[d]);return f.setIndex(new Jt(new i.constructor(h),1)),f},c=new nt(l(s),n.material);c.position.copy(n.position),n.geometry=l(r),vt.add(c),ae.sleepers=c}var Fx=()=>D1().then(n=>{c3(),Dc=js.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},vt.add(a),a})}).catch(n=>console.warn("men",n));function Ts(n){if(nl=n&&!!Dc,!!Dc){ae.sleepers.visible=!nl;for(let e of Dc){if(e.visible=nl,!nl)continue;let{top:t,side:i}=e.userData,r=o3(de.position.x-e.position.x,de.position.z-e.position.z),s=-i*t0/2,a=r-s;a-=Math.round(a/(2*t0))*2*t0,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var Ox=()=>nl;function Bx(n){if(nl)for(let e of Dc)e.rotation.z=.006*l3(n*.9+e.position.z)}var l0={};ud(l0,{allPresent:()=>kc,nobodyLooked:()=>r0,rescueMorning:()=>Zf,setTitle:()=>o0,strengthSeven:()=>a0,twoOfUs:()=>s0,wrongRavi:()=>i0});var{random:zx,max:M4,PI:h3}=Math;function u3(){x.dawn=1,Object.assign(x.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(x.L,x.T),x.doorTo=x.door=0,x.fan=1,x.bolt=0,x.corrF=1,x.minutes=360,x.creep=0,o.still=!1,o.siege=!1,o.ringing=!1,Pe.hut.value=0,x.torch=!1,Un.on=!1,Ts(!1),er(),Yt(.35,1),mt("night",.3),Pt(0)}async function Vx(n,e,t){if(!M.ok&&!await Promise.race([Wa(),A(8)]))return!1;for(let r in U)typeof U[r]!="function"&&delete U[r];let i=o.phase;return o.phase="hut",f3(),zf(),qa(!0),Object.assign(M,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),Oi(t),x.dawn=e?0:1,x.tubeF=1,Object.assign(x.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(x.L,x.T),pi(n),_.onStep=()=>M.on&&D("mud"+(U.step=((U.step||0)+1)%3),{at:[_.p.x,.05,_.p.z],g:.5}),()=>{Xf(),o.phase=i}}var f3=()=>{mt("fan",0,.1),mt("rain",.08,.4),mt("rainOut",0,.1),mt("zinc",0,.1),mt("night",.5,.5)};async function Hx(n,e,t){let i=se(...n),r=se(...e).normalize(),s=se(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=c=>{Fe.arm.copy(r),Fe.at.copy(i).addScaledVector(r,-.018),Fe.up.copy(s).applyAxisAngle(r,c)};Object.assign(Fe,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await A(1.4),D("cloth",{at:n,g:.5});for(let c=1;c<=26;c++)a(h3*.94*pt(c/26)),await A(.03);await A(.35),Fe.show=[!0,!1],o.checkHand=!0,o.openingHand=!1,qe(ge.assist?"Tap his fist to see what he kept":"Hold his fist to see what he kept",1/0);let l=j.now;for(;Fe.open<1;){await A(.025);let c=j.now-l;if(l=j.now,o.openingHand){let h=Fe.open;Fe.open=Math.min(1,h+c*.65),h<.5&&Fe.open>=.5&&(xe(14),D("cloth",{at:n,g:.65}))}}o.checkHand=o.openingHand=!1,ht(),Xn(),await A(.8)}async function kc(n){if(n!=="caught"){if(o.opened)return;Uc(),x.corrF=.5,Ke("open",1.2),await A(n==="early"?1.4:.4),x.doorTo=1.5,D("door_open",{at:[0,1,0],g:.9}),Object.assign(Un,{on:!0,x:.34,y:1.44,z:-.62}),x.T.spill=1.6,Yt(.2,.2),xe(24),await A(1.7),Nt.it.on=!0,Object.assign(Nt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await zn("y_yes",.5);for(let i=0;i<=50;i++)Un.x=.34-.72*pt(i/50),x.T.spill=1.6-.5*pt(i/50),await A(.03);ce("(The torch goes over you. It does not stop.)","",3,2),await A(2.4),Un.on=!1,x.T.spill=.2,await A(.7),yt(1,1.1),await A(.5),Nt.it.on=!1,await c0("(Boots. Past you, and on.)","(Your bed takes a weight.)"),D("door_open",{at:[0,1,0],g:.7,rate:1.2}),await A(1.2)}await A(.45),x.doorTo=0,x.T.spill=0,x.T.lamp=.7;let e=n==="caught";o.lockedOutside=e,e?await yt(0,1):(Xx(),x.T.tube=.22,x.tubeF=1,await yt(0,1.1),await Ke("turn",1.45),It(1.95,1.6,2.55,1.4)),await Le(e?"I pounded on the door until my hands hurt. Inside, Sergeant started counting.":"Sergeant stepped past me. He opened my book and started calling names.",4.1);let t=[2.24,1.66,2.55];e||(D("blanket",{at:t,g:1,ref:2}),await Ke("upper",1.6),await Le("I held my breath. My blanket kept moving.",3.1)),await mn("s_lee",[.2,1.6,.65],.2),o.answerNow=!0,qe(e?"Tap to call out to Sergeant":"Tap to answer your name",5),await Ee(()=>o.triedAnswer,5),o.answerNow=!1,ht(),o.stolenAt=j.now,D("bed2",{at:t,g:1.2}),await A(.28),D("present",{at:t,g:1.8,ref:2,wet:.45}),ce("Present, Sergeant.",e?"Your voice, inside Bunk 44":"Your voice, from the top bunk",2.6,0),xe([18,60,20]),await A(2.8),o.triedAnswer&&await zn("y_yes",.35),await mn("s_lim",[.2,1.6,.65],.2),D("r_lim",{at:[-1.95,1.5,5.55],g:1.6,ref:3}),ce("Present, Sergeant.","Lim",2),await A(2.4),D("tick",{at:[1.46,.78,.45],g:1.3,ref:3}),await Le(o.triedAnswer?"I shouted until my throat hurt. He\u2019d already moved on to Lim.":"I never opened my mouth. He ticked my name anyway.",4),await yt(1,1.2),Nc("present")}async function i0(){Pe.shut.value<.9&&await yt(1,1),await Gx(!0),Nc("wrong")}async function Gx(n){await Le(n?"At dawn I checked the bed. The uniform was there. Nobody in it.":"At dawn I let Sergeant in. I showed him where the count was wrong.",4.5),await Le(n?"I told Sergeant about the drain. He sent me to lead the search.":"Sergeant gave me a stretcher and told me to show him the way.",4);for(let t=0;t<5;t++)D("mud"+t%3,{via:"head",delay:t*.39,g:.5});await Fi("0640","Firing range \xB7 Search party. We followed the drag marks from the drain to the hut.",4.6);let e=await Vx("back",!1,"slump");if(!e){await Le("We found Ravi under the field phone. We were too late.",4);return}if(D("koel",{at:[6,5,-14],g:.5,ref:5}),await yt(0,2.4),await A(1.2),await Ke("found",3.2),await A(1),U.receiver=!0,U.lifted=!1,D("crackle",{at:[.45,.2,1],g:.5}),cn(4,()=>{U.receiver&&!U.lifted&&qe("Tap the receiver in Ravi\u2019s hand",8)}),await Ee(()=>U.lifted,12),U.receiver=!1,ht(),Dn(se(.47,.24,.98),"grip","m",2.8,se(0,1,.3)),D("cloth",{g:.4}),await A(.9),D("crackle",{via:"phone",g:.35}),await Le("The line was still open. I could hear our fan turning in Bunk 44.",4.2),await Le("The medic checked Ravi\u2019s wrist. Then he took off his beret.",4.3),o.found.has("p_birthday")&&await Le("I kept seeing that line in his card. Home on Sunday. I promise.",4.4),n){Of("slump",!0);let t=Hx([.117,.112,1.107],[.62,.42,.62]);Ke("otherhand",1.6),await Le("His other hand was shut.",2.6),await t,await Le("His match was as long as mine. He\u2019d made sure I got away first.",4.8),await Le("I\u2019d let something else sleep in his bed.",3.8)}await yt(1,1.8),Fe.on=!1,Fe.k=0,Of("slump",!1),e()}async function r0(){o.opened||o.ended||(o.opened=o.busy=!0,o.ringing=!1,x.held&&kn(),await yt(1,2),await A(.8),await Gx(!1),await Le("I\u2019d spent the night keeping something out. Ravi had spent it waiting for me.",4.6),Nc("nobody"))}async function s0(){Pe.shut.value<.9&&await yt(1,1),await Fi("0600","Bunk 44 \xB7 First parade. I\u2019d got Ravi into bed. His tick was still in the book.",4.3),await Wx(),await mn("s_lee",n0),await zn("present",.6),await mn("s_ravi",n0,.3);let n=(e,t)=>D("r_ravi",{at:e,g:t,wet:.5,ref:1.4});if(n(Gt,1.5),ce("Present, Sergeant.","Ravi",2.2),await A(1.5),n([-.1,1.5,.5],1.7),ce("Present, Sergeant.","Ravi, behind you",2.4),xe([16,60,16]),Pt(.3,.3),await A(1.2),_.grab||It(.9,.9,1.6,.9),await A(1.4),o.paradeChoice=!0,xs(!0),Qn(),Sc(1.1),qe("Name to call him again. Box to tick him present.",1/0),await Ee(()=>o.morningAnswer),o.paradeChoice=!1,ht(),Qn(),Ke("book",1.2),o.morningAnswer==="ask")await Le("\u201CSergeant. Call him again.\u201D",2.2),await mn("s_ravi",n0,.3),It(1.72,.87,.26,1.1),await A(.75),D("r_ravi",{at:[1.72,.87,.26],g:1.4,ref:1.6}),ce("Present, Sergeant.","From the phone on its cradle",2.8,0),await A(3.05),await Le("Sergeant counted our heads instead. Eight.",3.3);else{ws(),$f(5),await A(.5),Ks(5),await A(.65),oi(),await A(.65),D("tick",{at:[1.46,.78,.45],g:1.1,rate:.81});for(let e=1;e<=11;e++)o.secondMark=e/11,Qn(),await A(.035);xe([16,90,16]),await Le("I\u2019d only ticked the box once.",3.6)}await Le("Ravi was back. Last night\u2019s false tick was still in the book.",4.5),o.ringing=!0,await A(5.2),await yt(1,1.8),o.ringing=!1,x.ring=0,Nc("two")}var n0=[.3,1.65,3.6];async function Wx(){u3(),o.phase="last",o.done=o.expect=-1,o.bare=!0,il("shape"),o.shape=!1,o.breath=!0,Ic(Gt,1,()=>o.phase==="last"),Ta([Yo([1,1,1,1,1,0,1,1],!0),$l()[0]]),Jf(),oi(),pi("book"),D("koel",{at:[2,4,14],g:.5,ref:5}),await A(1),await yt(0,2.4),await A(1)}async function a0(){if(o.opened)return;let n=o.real==="range";Uc(),["door","open"].includes(_.at)?Ke("open",.9):await Ke("open",1.4),x.corrF=.8,x.doorTo=1.5,Object.assign(Un,{on:!0,x:.16,y:1.46,z:-.66}),x.T.spill=1.7,Yt(.6,.3),await A(1.4);let e=[.2,1.6,-.4];n?(await mn("s_seven",e,.5),await mn("x_who",e,.6),await An("truth",.4),await zn("y_name",.7),await mn("x_go",e,.3)):(Nt.ravi.on=!0,Object.assign(Nt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),It(-.24,.62,-.62,1.2),await A(1.2),await zn("y_ravi",.7),await mn("s_seven",e,.5),await An("truth",.5)),D("buzz",{at:[0,3,3.7],g:.6}),x.T.tube=.95;for(let t of[.3,1,.2])x.tubeF=t,await A(.09);x.tubeF=1,Un.on=!1;for(let t=0;t<8;t++)D("boot"+t%3,{at:[-1+zx()*2,.1,2+zx()*3],g:.7,delay:.3+t*.17});return await A(1.4),await yt(1,1.5),Nt.ravi.on=!1,x.T.tube=0,x.doorTo=x.door=0,Zf()}async function d3(){await Fi("2255","Firing range \xB7 I rode back with the medic. Sergeant had heard Ravi in the trees. He was searching the wrong side.",4.8);let n=await Vx("bank",!0,"");if(!n){await Le("Sergeant found Ravi at the broken plank. The medic took over.",4);return}mt("rain",.8,.7),mt("fan",0,.2),Object.assign(x.T,{moon:.55,spill:.32,amb:1.3}),M.expo=2.7,M.beamAt.set(6.1,.88,-2.1),M.beamAim.set(4.7,.07,-2.25),M.beamTo=1,await yt(0,1.5);let e=await Tn("h_lee","In the trees",{at:Qo,ref:6,g:2.3},.3);await A(e.len+.2),await Le("I knew that voice. I tried our signal.",2.7),M.beamAt.set(5.05,.86,-2.1),M.beamAim.set(4.45,.07,-2.25),M.beamTo=.62,await Ke("signal",1.4),U.count=U.misses=0,U.signal=!0,qe("Tap three times on the plank to signal Ravi",9999),await Ee(()=>U.count===3),U.signal=!1,ht(),await Cx(),await yt(1,.19),jm(),Oi("fallen"),M.brow=-.8,M.tilt=-.1,M.expo=3.2,Object.assign(x.T,{moon:.8,spill:.5,amb:1.6}),M.beamAt.set(4.42,-1.22,-1.46),M.beamAim.set(4.02,-.6,-1.78),M.beamTo=1.6,yt(0,.4),await Ke("edge",1.6),await zn("y_ravi",.4),await Ix(),D("clack",{at:[4,-.3,-1.7],g:.75}),await Le(U.let?"He wouldn\u2019t let go of me again. His mouth hadn\u2019t moved.":"Ravi squeezed my hand. His mouth hadn\u2019t moved.",3.2),await p3(),n()}async function p3(){await yt(1,.8),U.kept?.(),Oi(""),M.beamTo=0,M.expo=2.9,Object.assign(x.T,{moon:.55,spill:.32,amb:1.3}),pi("leaving"),M.medicAt.set(6.9,1.45,-1.6),M.medicOn=2.1;let n=!0,e=null;(async()=>{for(let t=0;n;t+=.035)M.medicAim.set(3.75+.27*t+.22*Math.sin(t*3.1),0,-2.3+.03*t+.13*Math.sin(t*2.2)),await A(.035)})(),(async()=>{for(let t=0;n;t++)D("mud"+t%3,{at:[_.p.x-.2,.05,_.p.z],g:.7}),t%2===0&&(e=D("drag",{at:[7.6,.4,-1.4],g:.8,rate:.86,ref:1.6})),await A(.52)})(),ce("Ravi was on the stretcher. He still had hold of my sleeve.","",3.4,0),yt(0,.9),Ke("leavingOn",4.6),await A(3.7),D("h_prom",{at:[4,-.5,-1.78],g:2.1,ref:3}),ce("I\u2019ll come back.","At the drain, in my voice",2.8,0),await A(.28),n=!1,e?.stop(.08),_.dur=_.t=1,_.from=null,await A(2),await yt(1,.07),M.medicOn=M.medic=0}async function Zf(n){n==="honest"&&await d3(),o.rescue=n,await Fi("0600",n==="honest"?"Bunk 44 \xB7 After the medic dressed his leg, Ravi asked to see my match.":n==="evidence"?"Bunk 44 \xB7 The search party found Ravi on the track from the range.":o.real==="range"?"Bunk 44 \xB7 The search party brought Ravi back in the jeep.":"Bunk 44 \xB7 The medic dressed Ravi\u2019s leg. He slept in his own bed.",3.2),await Wx(),o.phase="epilogue",pi("bed"),_.pitch+=.04,await A(.6),Ke("bedside",2.4),await Hx([1.417,.915,2.61],[.82,-.37,.28],!0);let e=await Tn("e_long","Ravi",{at:Gt,g:1.7,wet:.35,ref:1.3},.3);await A(e.len+1.1),await Le("I asked him why he\u2019d let me go first.",3.2),e=await Tn("e_why","Ravi",{at:Gt,g:1.7,wet:.35,ref:1.3},.3),await A(e.len+1.6),Yt(.05,.1),o.breath=!1,pe.x=0,await Le("Sergeant made me read both entries out loud.",4.2),await Le("Seven at last parade. Eight only when Ravi came back.",4.3),await yt(1,1.4),Fe.on=Fe.bare=!1,Fe.k=0,Nc("seven")}var m3={present:["All present","The book still said eight. When Sergeant called my name, the voice in my bed answered first.","On Sunday I stood outside Ravi\u2019s flat. His mum called my name. From inside, I heard myself answer."],wrong:["The wrong Ravi","I opened the door for the voice I knew. The real Ravi died waiting for help at the range.","On Sunday his mum rang to thank me for bringing him home. Behind her I heard it again. \u201CThank you, Lee.\u201D"],nobody:["Nobody went looking","I kept the door shut. I never corrected the count. The search began at first light, too late for Ravi.","I took his birthday card to his mum. She asked if he\u2019d been alone. That was the last time I lied for him."],two:["Two of us","I brought my buddy inside. I left the false tick in the book. At parade, two voices answered to his name.","On Sunday the phone rang halfway through lunch. When his mum reached for it, we both grabbed her wrist."],seven:["Strength seven","I crossed out the lie. Sergeant accounted for seven men and sent help for the eighth. Ravi and I got two weeks\u2019 confinement.","His mum brought cake to the camp gate. Ravi lit the candle with his match. She\u2019d brought me another Milo tin."]},qx=()=>{},o0=n=>{qx=n};async function Nc(n){if(o.ended)return;o.ended=o.busy=!0,o.phase="end",ge.resume=null,ge.nights++,ge.found.includes(n)||ge.found.push(n),wr(),xs(!1),document.querySelector("#glint").hidden=!0,ht(),Pe.shut.value<.9&&await yt(1,1),Qs(),o.breath=o.ringing=!1,Yt(0,.65),zt(null);let e=document.querySelector("#outcome"),[t,i,r]=m3[n];if(e.querySelector("#archive").textContent="BUNK 44   /   ENDING   \xB7   "+ge.found.length+" OF 5 FOUND",e.querySelector("h1").textContent=t,e.querySelector("p").textContent=n==="present"&&o.lockedOutside?"I was locked outside. When Sergeant called my name, someone inside answered in my voice.":n==="seven"&&o.real==="door"?"I corrected the count and told Sergeant what happened. He found Ravi against our door and called the medic. Two weeks\u2019 confinement for both of us.":i,n==="two"&&o.morningAnswer==="ask"&&(e.querySelector("p").textContent="I asked Sergeant to call Ravi again. The third answer came from the phone. Last night\u2019s roll still said eight."),n==="wrong"&&o.slid){let l=o.slid==="ajar"?"I left the door open.":o.slid==="unlocked"?"I shut the door but left it unlocked.":"I watched the bolt slide back on its own.";e.querySelector("p").textContent=l+" It walked in. The real Ravi died waiting for help at the range."}o.rescue&&(e.querySelector("p").textContent=o.rescue==="honest"?"I left Ravi\u2019s box empty. Sergeant got to him before he had to crawl out. We both got two weeks\u2019 confinement.":o.byReport?"The guardroom believed the book. I changed eight to seven. The jeep found Ravi on the track. Two weeks\u2019 confinement each.":o.byCount?"Eight listed on the door. Seven in the room. I corrected the roll and sent the jeep for Ravi. We both lost book-out.":"Faizal\u2019s entry showed me how to stop it. I corrected the count and called for help. We both got two weeks\u2019 confinement."),e.querySelector("#retry").textContent=o.rescue==="honest"?"What if I\u2019d covered for Ravi? \xB7 22:58":"Replay from 22:58 \xB7 Bunk 44",e.querySelector("aside").textContent=n==="seven"&&!o.sawTin?"His mum brought cake to the camp gate. Ravi lit the candle with his match. I\u2019ve still got mine.":r;let s=e.querySelector("#againDoor");s.hidden=!o.result;let a=(l,c=!1)=>{o.turnable&&(o.turnable=!1,e.hidden=!0,ge.resume=l?null:c?{real:o.real,atDoor:!0,sawTin:o.sawTin,readOld:o.read.has("faizal"),askedForHelp:o.askedForHelp,reported:o.reported,told:o.told,minutes:o.testMinutes}:{real:o.rescue==="honest"?"range":o.real==="range"?"door":"range"},ge.met=!l,wr(),qx(),Pe.shut.value=0,Te.title())};s.onclick=()=>a(!1,!0),e.querySelector("#retry").onclick=()=>a(!1),e.querySelector("#full").onclick=()=>a(!0),o.turnable=!0,e.hidden=!1,e.scrollTop=0}async function As(n){o.reveal||o.opened||o.ended||(o.reveal=!0,o.ringing=!1,o.call=o.recall=null,x.creep=0,o.tapping=!1,ht(),o.siege||(o.siege=o.still=!0,Qs(),o.breath=!1,x.fan=0,mt("fan",0,1)),o.real==="range"&&pe.on&&(Yt(.4,.6),er()),n==="dial"?(zt("ring"),ce("(It rings.)","",2.4,2),await Ee(()=>!x.held,3.2)):(await A(2.2),ce(o.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await A(1.4),o.ringing=!0,cn(5,()=>{o.ringing&&!x.held&&qe("Lift the receiver",8)}),await Ee(()=>x.held,17),o.ringing=!1,ht()),x.held&&zt("open"),o.busy=!0,await Ms(.6),x.held||(D("pick",{at:[1.72,.9,.25],g:.9}),ce("(The receiver lifts off by itself.)","",2.2,2),await A(1.6)),await Za("g_1",.4,{who:"Guardroom"}),o.told?await Le("\u201CI called about Ravi. Lee, Bunk 44. Has anyone gone to look for him?\u201D",4):(await zn("y_missing",.35),await Le("I gave him my name. Lee. Duty recruit, Bunk 44.",3.2)),mt("rain",.2,.6),mt("night",0,.4),await Za("x_lee",1.1,{who:"Sergeant"}),await zn("y_yes",1.2),await Za("x_hell",.1,{who:"Sergeant"}),Yt(.04,.12),xe([20,50,20]),o.lifted&&Va(),await A(1),await Ms(1.7,.45),await Za("present",.5,{who:"On the line, in your voice"}),x.held&&kn(),await g3(),await An("t_answered",.3),await Ke("choice",2.05),_.at!=="book"&&jf(1),await Le("Sergeant was bringing the other Lee upstairs for a head count.",4),await Le(o.read.has("faizal")?"Faizal\u2019s last entry. He rubbed out the false tick. The knocking stopped.":"I could keep that door shut. Or I could cross out Ravi\u2019s tick and tell the truth.",4.5),o.busy=!1,o.choiceReady=!0,v3())}async function g3(){await A(.5);let n=!$e[_.at].out;n&&Ke("turn",1.7),await A(1.5),x.T.lamp=.25,Yt(0,.2),D("buzz",{at:[0,3,3.7],g:.8}),Ts(!0),x.T.tube=x.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])x.tubeF=e,await A(t);x.tubeF=1,Pt(.9,.08),xe([30,30,90]),_.shake=.25,await A(1.2),_.grab||It(-1.5,1.35,3.3,.8),await A(1.5),_.grab||It(.7,1.45,5.5,.8),await A(1.3),n&&(_.grab||It(2.05,1.55,2.55,1.5),await A(.8),await Le("The top bunk above Ravi\u2019s was mine. Still empty.",3.3));for(let e of[.2,1,.1])x.tubeF=e,await A(.05);x.tubeF=0,x.T.tube=x.L.tube=0,D("ping",{at:[0,3,3.7],g:.5}),Ts(!1),Pt(.1,.5),await A(1.1),x.T.lamp=1.5,Yt(.6,1),await A(.6)}async function v3(){o.allowBolt=!0,o.atDoor=!0,x.corrF=.7,ce("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;cn(5,()=>{!o.corrected&&!o.confessing&&_.at!=="book"&&qe(_.at==="door"?"Hold the wood to keep them out":"Tap the door to brace it or the book to correct the count",6)});for(let t=0;t<n&&!o.corrected&&!o.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])D("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await Ee(()=>o.corrected||o.opened,.6)}if(!(o.corrected||o.opened)&&(o.arrived=!0,await Fc(o.real==="range"?"x_open":"x_here"),!ea())){await h0(),Kf(15),o.waiting=!0,cn(3,()=>{!ea()&&!o.confessing&&_.at!=="book"&&qe("Hold it shut, or put it right",7)});for(let t=0;t<7&&!ea();t++){if(await Ee(()=>ea()||o.heldOut>8,6.5),ea())return;if(o.heldOut>8){if(o.waiting=!1,o.real==="range"){x3();return}x.creep=0,D("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),Oc(!0);return}if(!o.confessing){if(t%2?await Fc("x_open"):await h0(),ea())return;!x.creep&&!o.pressing&&Kf(11)}}ea()||Oc(!0)}}var ea=()=>o.corrected||o.opened||o.ended,Fc=async n=>{for(;!pn();)await Ee(pn);if(ea()&&!o.corrected)return;let e=await Tn(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await Ee(()=>o.opened,e.len+.3)};async function h0(){for(let n=0;n<4;n++)D("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),x.rattle=1,xe(_.at==="press"?40:20),await A(.34)}var Oc=async()=>{o.opened||o.corrected||o.ended||kc(o.arrived?"door":"early")};async function x3(){x.creep=0,await Fc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])D("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&ce("(The boots go away. Two pairs.)","",3,2),await A(.58)}o.corrected||o.opened||(await A(1.5),r0())}async function Yx(){if(o.confessing)return;o.confessing=!0;let n=j.now;Ee(()=>(o.rubMax=ot(.45+(j.now-n)/9,0,.96),o.rubMax>=.96)),await An("scared",.25),await An("present",.3),o.rubMax=1}Te.rubbed=async()=>{if(o.early)return $x();if(o.corrected=!0,x.creep=0,o.waiting=!1,ht(),Ne.rub=!1,Qa("p_orders",0),Yt(0,.05),Pt(0,.2),x.corrF=1,ce("(Everything stops.)","",2.4,2),await A(.3),D("write",{at:[1.44,.78,.52],g:.9}),Ne.tu=502/768,Ne.tv=890/1040,Ne.tup=.001,await A(.45),Nn.seven=1,Qn(),xe(18),await A(.6),oi(),await A(1.3),Yt(1,1.4),x.fan=1,mt("fan",1,1),o.still=!1,o.breath=!0,!o.arrived){ce("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)D("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await A(.3)}await Fc(o.real==="range"?"x_gone":"x_here"),o.allowBolt=!0,cn(2.5,()=>{o.letIn||qe("Open the door",9)});let n=0;for(;!await Ee(()=>o.letIn,9)&&n++<2;)await h0(),await Fc("x_open");a0()};var Un={on:!1,x:.1,y:1.45,z:-.7,k:0},nr;function Zx(n){nr||(nr=new nt(bn(3.4,3.4),ls("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:pa})),nr.frustumCulled=!1,nr.visible=!1,vt.add(nr)),Un.k+=((Un.on?1:0)-Un.k)*(1-Math.exp(-n*9)),nr.visible=Un.k>.01,nr.visible&&(nr.position.set(Un.x,Un.y,Un.z),nr.quaternion.copy(de.quaternion),nr.material.uniforms.k.value=Un.k*(.93+.07*Math.sin(j.now*23)))}var Jx=()=>{Un.on=!1,Un.k=0,nr&&(nr.visible=!1)};var{random:Qf,abs:rl,max:ed,min:Bc,sin:td}=Math,Ai=Symbol("cut"),gt=()=>o.phase!=="night"||o.opened||o.ended||o.reveal;async function Lt(n){if(await Ee(gt,n)||gt())throw Ai}async function Bi(n,e=1,t=.3){if(gt())throw Ai;let i=await Tn(n,"Door",{at:[pe.x,pe.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Ee(gt,i.len+t))throw i.stop(.05),Ai}var y3=n=>(...e)=>n(...e).catch(t=>{if(t!==Ai)throw t}),u0=y3(async()=>{if(o.siege||o.reveal)return;o.siege=!0,o.allowBolt=!1;let n=o.real==="range";if(o.breath=!1,Qs(),x.fan=0,mt("fan",0,1.2),mt("night",.1,.8),mt("rain",.55,1),Pt(.18,3),o.still=!0,await Lt(o.hurry?.8:2.2),o.doorReplay)return x.farF=x.midF=0,Ga(n?"it":"ravi",n?-.02:.03),pe.down=n?0:1,Ka(n?"it":"ravi",3),Qa("p_orders",1),o.allowBolt=o.atDoor=!0,await bs([.45],{low:!n}),f0(n);let e=hn()||$r();if(e){(!hn()||!n)&&ja("farF"),ce(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)D(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Lt(n?.62:.9);(!hn()||!n)&&ja("midF"),await Lt(.6),e=hn()||$r()}else x.farF=x.midF=0;if(Ga(n?"it":"ravi",e?n?-13.6:-7.6:n?o.hurry?-4.4:-7:-4.2),ce(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),Ka(n?"it":"ravi",2),await Om(n&&!o.hurry&&!e?3.4:n?-.02:.03,n&&(o.hurry||e)?1.35:0),gt())throw Ai;if(Ka(n?"it":"ravi",3),$r()&&(o.atDoor=!0,await Lt(.5),$r())){n?nd("ajar"):zc();return}if(n&&pe.x>.5&&(o.hurry||await Lt(1.6),ce("(The boots come back.)","",2.4,2),await Om(-.02,o.hurry?1.5:.95)),n&&x.bolt>.5&&(await Lt(1.4),x.handle=1,D("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),ce("(The handle. The bolt is open.)","",3,2),await Lt(o.hurry?4.5:3.2),x.bolt>.5)){x.bolt=1,nd("unlocked");return}return _3(),_.at!=="orders"&&Qa("p_orders",1),await Lt(o.hurry?.5:1.4),o.allowBolt=!0,o.atDoor=!0,n?b3():M3()});async function _3(){for(let n=0;n<7;n++)x.corrF=.25+Qf()*.6,await A(.05+Qf()*.09);x.corrF=.82}var w3=n=>{x.held?o.recall=()=>cn(1.6,()=>{gt()||o.busy||(o.ringing=!0,o.call=n)}):(o.ringing=!0,o.call=n)};async function ty(n,e=26){let t=!1;w3(async()=>{await n(),t=!0}),ge.nights||cn(9,()=>{o.ringing&&!x.held&&qe("Lift the receiver",7)});let i=j.now;if(await Ee(()=>gt()||t||o.talking||!o.recall&&j.now-i>e,90),gt())throw Ai;if(!t&&!o.talking)return o.ringing=!1,o.call=null,!1;if(await Ee(()=>gt()||t,90),o.tapping&&await Ee(()=>gt()||t),gt())throw Ai;return!0}function Kf(n,e=1){if(o.pressing){Pf(.7);return}let t=ed(.3,1-x.bolt);x.creep=t/n,x.creepCap=ed(e,x.bolt),x.creepWarn=1-t*.4,ce("(The bolt is sliding open.)","",3.4,2)}async function b3(){let n=ac();if(n?await bs(n,{sound:"knock1",rate:1.15,text:"(The same three knocks I made on the crate.)"}):await bs([.62,.62]),await Lt(1.8),await An("ours"),await Lt(.6),await Bi("h_lee"),await Lt(2.4),o.hurry){await Bi("h_dont",1.1),await Lt(2.4),As("ring");return}return await Bi("h_come"),await Lt(4),await ty(S3),await Lt(2.5),f0(!0)}async function f0(n){if(o.doorReplay?await iy(!1):await E3(),!n)return T3();await Lt(o.result?4:1.5),await Bi("h_dont",1.05),await Lt(3),Kf(12,.86),await Lt(o.result?13:10),Pf(.9),await Lt(2.5),!o.result&&o.tested&&await ry(18),As("ring")}async function S3(){if(zt("open"),await A(.6),!(!await ln("p_still",.4)||!await ln("p_follow",.5)||!await Ya("y_door",.4))&&!(pe.on&&!gt()&&(await Bi("h_dont",1.1,.1).catch(()=>0),!await ln("p_notme",.6)))&&await ny()){if(pe.on&&!gt()&&x.held){let n=await Tn("y_door","Outside, in your voice",{at:[0,1.45,-.2],via:"out",g:2.2},.2);if(await Ee(gt,n.len+.75)){n.stop(.05);return}}await ln("p_nine",.4)&&(o.askedForHelp=!0,await Ms(.7),Ja())}}async function M3(){if(await bs([.9,1.15],{g:.7,low:!0}),await Lt(2),await An("ours"),await Bi("d_lah",.95),await Lt(4),o.hurry){await Bi("d_cold",.85),await Lt(2.4),As("ring");return}return await bs([.95,1.2],{g:.6,low:!0}),await Lt(2.4),await Bi("d_cold",.85),pe.down=1,D("thump",{at:[0,.4,-.1],via:"out",g:.5}),x.rattle=.5,ce("(Something slides down the door.)","",3,2),await Lt(4),await ty(d0)&&(x.held&&(qe("Put the receiver down",5),await Ee(()=>!x.held||gt(),6),ht()),!gt()&&!x.held&&await A3()),o.found.has("p_birthday")&&(await Bi("d_sunday"),await Lt(1.4)),await Lt(1.5),await Bi("d_hear",.8),await Lt(2.5),f0(!1)}async function T3(){await Lt(5),await bs([1,1.35],{g:.5,low:!0}),await Lt(5),await Bi("d_leave",.75),await Lt(o.result?16:11),!o.result&&o.tested&&await ry(18),As("ring")}async function d0(){zt("open"),await A(.6);let n=o.heardRange?["p_lee","p_hut"]:["h_lee","h_come"];!await ln(n[0],.35)||!await ln(n[1],.5)||!await Ya("y_door",.9)||await ln("y_door",.9,{who:"Phone, in your voice"})&&(Yt(.25,.1,4),await ny()&&await ln("h_dont",.3)&&(await Ms(.8,.8),Ja()))}async function A3(){await Lt(1.6);let n=ac();if(n&&!x.held){ce("(My three knocks. Inside the receiver.)","",2.4,2);for(let e of[...n,1.2]){if(x.held)return;D("knock1",{at:_i,g:1.1,rate:1.15}),xe(12),await Lt(e)}}x.held||(D("crackle",{at:_i,g:.6}),ce("(The phone is on its cradle.)","",2.4,2),await Lt(1.3),!x.held&&(await Za("h_come",.3,{who:"Phone, hung up"}),Pt(.35,.4),cn(3,()=>gt()||Pt(.15))))}async function ny(){if(o.taps=[],o.tapping=!0,qe("Tap three times to signal. Hold to hang up.",1/0),await Ee(()=>!x.held||gt()||o.taps.length===3),!x.held||gt())return o.tapping=!1,ht(),!1;await A(.75),ht();for(let n=0;n<2;n++){if(!x.held||gt())return o.tapping=!1,!1;D("knock2",{via:"phone",g:.9}),n||ce("(Two knocks, on the line.)","",2.4,2),await A(.4)}return o.tapping=!1,o.phoneKnows=!0,await A(1.1),x.held}var Kx=0;Te.knock=async n=>{if(o.shutOut){o.outs=(o.outs||0)+1;return}o.knocks.push(n),o.touchedDoor=!0;let e=++Kx;if(await A(1),e!==Kx)return;let t=o.knocks;if(o.knocks=[],!pe.on||!o.atDoor||gt()||rl(pe.x)>.6)return;pn()||await Ee(pn);let i=o.real==="door";await A(i?.4:.15),t.length===3?(await bs([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),o.doorKnows=!0):await bs([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function E3(){if(o.askedForHelp&&(await Le("Nine would get Sergeant. But if I walked away and that was Ravi outside\u2026",4),gt()))throw Ai;o.checkDoor=!0;let n=ge.nights<2;if(!o.doorKnows&&(_.at==="desk"&&It(0,1.25,0,.9),await Ee(()=>gt()||o.doorKnows,6),gt()||!o.doorKnows&&(qe(["door","press"].includes(_.at)?"Knock three times":"Knock on the door, three times",9),await Ee(()=>gt()||o.doorKnows,15),ht(),gt()))||(o.checkDoor=!1,await Lt(.9),o.doorKnows&&o.phoneKnows?(await Le("Two back from the phone. Two back from the door.",3.2),await An("t_loud",.8)):(o.doorKnows||o.phoneKnows)&&await Le("Anyone listening at the range would know the answer.",3.3),gt())||(await An("t_never",.3),!o.result&&o.match!=="under"&&await Le("The match. Ravi kept the other one. We\u2019d never said a word about it.",4.6),gt()))throw Ai;return iy(n)}async function iy(n){if(o.testMinutes=x.minutes,o.tested=!0,o.match==="desk"&&(x.flicker=.5),await Ee(()=>gt()||o.result,o.match==="under"?8:n?48:36),gt())throw Ai;o.result&&await Lt(4)}async function ry(n){if(o.match==="pocket"||o.match==="under"){if(await Ee(()=>gt()||o.result,n),gt())throw Ai;await Lt(8)}}Te.push=async()=>{o.match="under",D("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Js(1,.16,-.34,t,.3),await A(.03);if(Sr(""),o.touchedDoor=!0,await A(2.2),!(pe.on&&o.atDoor&&!gt()&&rl(pe.x)<.6)){ce("(Nobody takes it.)","",2.4,2),await A(.8);for(let t=0;t<=1;t+=.12)Js(1,-.2,.2,t),await A(.03);o.match="pocket",await A(.6),Sr("");return}let e=o.real==="door";D("cloth",{at:[pe.x,.2,-.3],via:"out",g:1.2}),await A(1.5),D("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Js(e?2:1,-.32,.19,t,.5),await A(.035);xe(e?[12,80,12]:12),o.match="back",ce(e?"(Two matches.)":"(One match.)","",2.6,2),await A(1.5),o.result=e?"two":"one",!gt()&&(e?(Bi("d_kept",.9).catch(()=>0),await A(2.4),gt()||await Le("I\u2019d sent one. He\u2019d added his. Ravi was outside.",3)):(Pt(.4,.3),await Le("Just mine. Whatever was outside didn\u2019t have Ravi\u2019s match.",3.8),gt()||Pt(.18,2)))};Te.press=n=>{o.touchedDoor=!0,n&&(o.ear=j.now,!pe.on&&!o.reveal&&o.phase==="night"&&!(j.now<o.earSaid)&&cn(.9,()=>{o.pressing&&!pe.on&&pn()&&(o.earSaid=j.now+9,ce(jx[Bc(o.ears=(o.ears||0)+1,jx.length)-1],"",3,2))}),o.siege&&!gt()&&R3())};var jx=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function R3(){let n=++o.listened;if(await A(1.5),!o.pressing||gt()||n!==o.listened||(o.atDoor||(await Ee(()=>!o.pressing||gt()||o.atDoor),await A(2)),!o.pressing||gt()||n!==o.listened))return;let e=o.real==="range",t=[pe.x,pe.down?.6:1.42,-.1],i;e?(i=D("sleep1",{at:t,via:"out",g:1.5,rate:.8}),ce("(Slow breathing, right against the wood.)","",3,2)):(i=D("gasp",{at:t,via:"out",g:1.2}),ce("(Short, shaking breaths.)","",3,2)),await Ee(()=>!o.pressing||gt(),4.2),i.stop(.2),!(!o.pressing||gt()||!e)&&(await A(1.4),o.pressing&&!gt()&&pn()&&Bi("h_lee",.8).catch(()=>0))}function sy(){if(!o.opened){if(o.corrected){o.letIn=!0;return}if(o.reveal){o.busy||Oc(!0);return}if(!o.siege||!o.atDoor){C3();return}o.real==="range"?nd():zc()}}Te.unbolt=async()=>{if(o.corrected||!o.atDoor||o.reveal){o.corrected&&(o.letIn=!0);return}xe(30),o.real==="door"&&(x.handle=1,D("drag",{at:[0,.5,-.2],via:"out",g:.9}),ce("(He pulls himself up by the handle.)","",2.6,2)),await A(o.real==="range"?1.3:2.6),x.bolt>.9&&!gt()&&sy()};Te.open=()=>{if(o.morning){o.morning=2;return}sy()};async function C3(){$r()||o.busy||(x.held&&kn(),D("latch",{at:[-.3,1,0],g:.8}),D("door_open",{at:[0,1,0],g:.8}),x.doorTo=1.5,x.T.spill=.9,Ke("open",1),await A(1.7),$r()&&!pe.on&&ce("(Rain. Nobody.)","",2.4,2))}Te.shut=async()=>{$r()&&(x.doorTo=0,x.T.spill=0,D("door_open",{at:[0,1,0],g:.6,rate:1.25}),await A(.75),D("latch",{at:[0,1,0],g:1}),xe(18),!hn()&&!o.opened&&_.at==="open"&&Ke("door",.7),await A(2.2),x.bolt>.5&&!$r()&&!o.opened&&!o.boltTold&&(o.boltTold=!0,ce("(The bolt is still back.)","",2.6,2)))};Te.locked=n=>{if(n==="bolt"){o.talking||ce(o.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}ce(x.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function Uc(){o.opened=!0,xs(!1),o.lifted&&Va(),o.busy=!0,o.ringing=!1,x.creep=0,ht(),x.held&&kn(),$r()||(D("latch",{at:[-.3,1,0],g:1}),D("door_open",{at:[0,1,0],g:1})),Yt(.25,.2)}var I3=()=>{_.at==="low"?Ke("lockLee",.6).then(()=>It(0,1.4,-.5,1.6)):["door","open"].includes(_.at)?It(0,1.4,-.5,1.6):Ke("away",1.5)};async function nd(n){o.opened||o.busy||(Uc(),o.slid=n,n?(x.corrF=.03,await A(.2),I3()):["door","open"].includes(_.at)||Ke("open",1.1),await A(.35),pe.inside=!0,x.doorTo=1.5,x.T.spill=n?.06:.7,x.T.lamp=.35,x.corrF=n?.5:.7,Pt(.4,.8),await A(1.5),D("drip",{at:[0,.1,-.6],g:.8}),ce("(Nobody.)","",1.6,2),await A(1.7),await P3(),await A(.9),D("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),ce("Thank you, Lee.","Ravi",2.6),await A(1.7),await D3(),i0())}async function P3(){D("buzz",{at:[0,2.7,-1.7],g:.7}),x.corrF=.02,x.T.spill=.1,x.torch&&(x.torchF=0),await A(.32),pe.away=pe.inside=!1,pe.back=0,pe.on=!0,pe.kind="it",pe.x=pe.tx=-.02,x.T.spill=.5,Pt(.8,.1),xe([20,30,60]),L3()}async function L3(){let n=-1.02;pe.z=n;for(let e=0;e<26&&o.phase!=="end";e++)e%6===5&&(x.corrF=.02,D("buzz",{at:[0,2.7,-1.7],g:.5}),await A(.13),pe.z=n=Bc(-.4,n+.16),await A(.09)),x.corrF=.5+Qf()*.12,await A(.1+Qf()*.12)}async function D3(){x.corrF=.2;for(let n=0;n<2;n++)D("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await A(.5);yt(1,.75);for(let n=0,e=pe.z??-.6;n<40;n++)pe.z=e+n*.03,await A(.02);pe.z=void 0,er(),x.corrF=1,x.torchF=1,await c0("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function c0(n,e){ce(n,"",2,2);for(let t=0;t<4;t++)D("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await A(.52);D("bed",{at:Gt,g:1}),ce(e,"",1.9,2),await A(1.7),D("sleep1",{at:Gt,g:.9}),await A(1.5)}async function zc(){if(o.opened||o.busy)return;Uc();let n=hn();!n&&!["door","open"].includes(_.at)&&Ke("open",1.1),await A(.4),pe.down=0,Nt.ravi.warm=.34,x.corrF=.5,x.doorTo=1.5,x.T.spill=.6,n&&(pe.tx=pe.x,pe.face=1.4,rl(_.p.x-pe.x)>3&&(Ke("d44",ot(rl(_.p.x)*.28,1,3.4)),await Ee(()=>_.t>=1,4)),pe.face=_.p.x>pe.x?1.4:-1.4);let e=n&&rl(_.p.x-pe.x)<1.3,[t,i]=n?[pe.x,-1.15]:[0,-.72];await A(.7),It(t-.12,.42,e?i+.2:i,1.7),await A(1.5),It(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await A(.8),await An("wasravi",.1),(n||_.at!=="open")&&await Ke("open",1.3),Ga("ravi",0),pe.face=0;let r=se(.08,1.04,0);x.T.spill=.32,x.corrF=.28,It(0,1.28,0,1.4),D("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;pe.z=-.72+1.47*(a*a*(3-2*a)),pe.x=pe.tx=.06*td(a*6.28),r.set(pe.x+.08,1.08+.04*td(a*6.28),pe.z+.14),s===25&&(D("blanket",{at:[0,1,.2],g:.8}),Dn(r,"grip","m",1.25),xe(20)),s===30&&(An("pulled",.5),_.shake=.17),s===40&&yt(1,.55),await A(.045)}await A(.22),pe.z=void 0,D("door_open",{at:[0,1,0],g:.7,rate:1.2}),er(),x.doorTo=0,x.T.spill=0,await A(1.8),D("bolt_clack",{at:[-.38,1.1,.05],g:1}),x.bolt=0,x.T.lamp=1.5,await A(1),D("ring",{at:_i,g:.6}),await An("secondlater",.6),s0()}async function id(){if(o.opened||o.busy)return;o.opened=o.busy=o.siege=!0,xs(!1),ht(),x.creep=0,o.ringing=!1,x.held&&kn();let n=pe.x;D("buzz",{at:[n,2.7,-1.7],g:.9}),x.corrF=x.midF=x.farF=.02,pe.inside=!0,Yt(.3,.1),xe([20,30,60]),Pt(.7,.2),_.shake=.5,await A(.5),ce("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=Bc(n,_.p.x-.6);i<5;i++)D("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await A(.5);x.doorTo=0,x.T.spill=0,D("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await A(.55),D("latch",{at:[0,1,-.1],g:1.3}),_.shake=.4,er(),Ke("shut",ed(1,Bc(3.2,rl(_.p.x)*.3))),await A(.7),D("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await A(.35),D("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),ce("(The bolt, from the inside.)","",2.8,2),x.bolt=0,xe(30),Pt(.15,1),await Ee(()=>_.t>=1,4);for(let i of[.3,.05,.5,.1,.62])x.corrF=i,await A(.09);Yt(1,2),o.knocks=[],o.shutOut=!0;let e=async i=>{let r=o.outs||0;if(await Ee(()=>(o.outs||0)>r,i),(o.outs||0)===r){ce("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)D("knock_me",{at:[0,1.3,-.1],g:1}),x.rattle=.12,xe(14),await A(.42)}await A(1.5)},t=async(i,r,s="Inside")=>{let a=await Tn(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await A(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await A(.9);for(let i=0;i<4;i++)D("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await A(.5);D("bed",{at:Gt,via:"out",g:2}),ce("(Somebody gets into your bed.)","",2.6,2),await A(2.2),x.corrF=.05,await A(.1),x.corrF=.4,await A(.12),o.shutOut=!1,await yt(1,.5),x.corrF=1,kc("caught")}var Qx=0,ey=!1;function ay(n){if(x.creep&&!o.opened)if(o.bolting)x.bolt<.02&&(x.creep=0);else if(o.pressing)o.held=(o.held||0)+n,o.held>2.4&&(o.held=0,x.creep=0,Pf(.9));else{let t=td(j.now*5.1)+td(j.now*8.3)>-.5?1.45:.1;["book","gap"].includes(_.at)&&(t*=.5),x.bolt=Bc(x.creepCap,x.bolt+x.creep*t*n),x.bolt>x.creepWarn&&(x.creepWarn=2,ce("(The bolt is nearly out.)","",3,2),D("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),xe(20)),j.now>Qx&&(Qx=j.now+1.6,D("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),x.creepCap<1&&x.bolt>=x.creepCap&&(x.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),x.bolt>=1&&(x.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),o.reveal?Oc(!0):nd(!0))}o.siege&&o.pressing&&!o.bolting&&!o.opened&&x.bolt>0&&x.bolt<1&&(x.bolt=ed(0,x.bolt-.15*n),x.bolt||(x.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),xe(22))),o.waiting&&(o.pressing||o.bolting)&&(o.heldOut=(o.heldOut||0)+n);let e=hn()&&_.t>.5;e!==ey&&(ey=e,mt("rainOut",e?3:1,.5)),e&&pe.on&&o.siege&&!o.opened&&!o.busy&&!o.reveal&&pe.x>_.p.x-(o.real==="range"?1.1:1.6)&&pe.x<_.p.x+1.2&&(o.real==="range"?id():zc()),pe.on&&o.siege&&o.real==="range"&&!o.busy&&!o.reveal&&(pe.x>-10.4&&pe.x<-6&&x.farF>.9&&ja("farF"),pe.x>-5&&pe.x<0&&x.midF>.9&&ja("midF")),o.phase==="night"&&(x.T.amb=["low","lockLee","lockRavi"].includes(_.at)?_.at==="low"?3.4:2.2:1),_.breath+=((o.pressing?.35:o.siege?1.9:1)*(ge.sway?1:.15)-_.breath)*.02}var{random:ir,abs:Vc,max:bP,min:SP,sin:k3,floor:MP,PI:N3}=Math;Ax(Tn);async function U3(){let n=0;for(;;){if(!o.ringing||x.held){n=0,x.ring=0,await A(.15);continue}let e=o.call===_0&&!o.siege;++n;let t=e&&n>=6&&n%3===0;if(o.hunt&&!["retreat","lure"].includes(o.hunt.state)){await A(.5);continue}D("ring",{at:_i,g:.85,wet:.6}),t&&D("ring",{at:Gt,g:.78,ref:2,lp:950,delay:.33}),ce(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),x.ring=1;let i=()=>x.held||!o.ringing;await Ee(i,1.65),x.ring=0,e&&n===4&&!i()&&D("bed2",{at:Gt,g:1}),await Ee(i,e&&n>=9?.55:1.2)}}async function F3(){for(;;)await A(7),o.phase!=="title"&&o.phase!=="roll"&&(x.minutes++,o.breaths.length>20&&o.breaths.splice(0,10))}async function O3(){for(;;)await A(24+ir()*38),o.phase==="night"&&!o.still&&Wc(ir()<.5?.5:.9)}function Wc(n=1){Pe.flash.value=n,cn(.11,()=>{Pe.flash.value=n*.8}),D("thunder"+(ir()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var oy={},Qa=(n,e)=>{oy[n]||=[fn[n].material.uniforms.tCol.value,zr(n==="p_photo"?rf(!0):Zn[n](!0))],fn[n].material.uniforms.tCol.value=oy[n][e]};function B3(){Px(),fm(),im(),Iv(),Um(),er(),Yf(),Ts(!1),Jx(),Object.assign(x,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),Nx(),Object.assign(x.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(pe,{z:void 0,back:0,quiet:!1,inside:!1}),Nt.ravi.warm=0,ae.leeCover&&(ae.leeCover.visible=!1),il("cover"),Pe.sat.value=1,Pe.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])Qa(n,0);o.breaths=[],Pt(0),Yt(1,.5)}function il(n){ae.ravicover.visible=n==="cover",ae.ravioff.visible=n==="bare",ae.kitbag.visible=n!=="shape",ae.ravishape.visible=n==="shape",ys(ae.ravicover,0),ys(ae.ravishape,0)}function sl(){B3();let n=ge.resume;om(n?.real||(ge.nights===0?"range":ge.nights===1?"door":ir()<.5?"range":"door")),o.breaths=[],o.phase="title",xs(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,Ta([uy(),$l()[0]]),pi("cover"),Ne.on=Ne.lay=!1,qe(ge.atRoll?"Tap to begin \xB7 Roll call, 2230":ge.resume?"Tap to resume \xB7 Bunk 44, 2258":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),(async()=>{for(;o.phase==="title";)await A(4+ir()*5),o.phase==="title"&&(x.flicker=.12+ir()*.3)})()}o0(sl);var uy=()=>Yo(ge.resume?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),Jf=()=>{let n=Ve.sheets[0];n.f=n.to=1,n.bend(),Ve.top=1},fy=async()=>{},dy=n=>{fy=n};Te.title=async()=>{if(!(o.phase!=="title"||o.opening)){if(o.opening=!0,ht(),fy(),Ee(()=>Bn.missing,40).then(n=>n&&qe("Some sounds could not load. Captions are on.",6)),D("cover",{at:[1.4,.78,.5],g:.9}),xe(14),ms(1),xs(!0),U3(),F3(),O3(),ge.resume?.atDoor){await yt(1,.7),await Fi("Bunk 44","The voice on the phone and the one outside both knew our knock. Only Ravi has the other match.",4.5),m0(ge.resume);return}if(ge.resume){await A(.75),await yt(1,.75),await Fi("2258",ge.resume.reported?"Bunk 44 \xB7 The guardroom refused to send help. My book still said eight.":"Bunk 44 \xB7 I marked Ravi present while he was still at the range. Then I heard him climb into bed.",5.5),m0();return}o.eve=!0,await A(1.1),await yt(1,.9),ge.atRoll?(delete ge.atRoll,await Fi("2230","Bunk 44 \xB7 Ravi broke his leg at the range. I promised to bring help.",4.3),await Le("Before he fell, he\u2019d asked me to cover for him. It was his mum\u2019s birthday on Sunday.",4.8)):await qf(),o.phase="roll",Ta([uy(),$l()[0]]),Jf(),pi("cover"),yt(0,1.6),z3()}};br.chapter=n=>{_v(n),sl(),n&&Te.title()};br.again=()=>{ge.resume=null,ge.met=!1,wr(),sl()};br.task=()=>o.checkHand?"Hold his fist to see what he kept.":o.watch?{lift:"Tap the receiver to call for help.",dial:"Dial 9 for the guardroom or 4 for Medical.",drop:y0,line:"Listen to the duty phone and the bunk behind you."}[o.watch]:o.phase==="hut"?U.signal?"At the drain \xB7 Tap the plank three times and listen.":U.search?"Two answers. Drag the torch and find Ravi. Touch what moves.":U.rescuing?ge.assist?"Tap Ravi\u2019s hand to hold it until the stretcher is in place.":"Hold Ravi\u2019s hand until the stretcher is in place.":U.receiver?"Search party \xB7 Tap the receiver in Ravi\u2019s hand.":U.reach?U.whistled?"Let go. Go back for help.":"Hold Ravi\u2019s hand until he finishes speaking.":U.run?"Tap to run from the patrol.":U.knock?"Tap the crate three times. Listen to his reply.":U.draw?"Pull one match. The long one goes back first.":U.scan?"Drag the torch across the seven targets.":U.strike?"Swipe across the matchbox to light a match.":"Firing range \xB7 You\u2019re Lee. Stay quiet and listen to your buddy Ravi.":o.paradeChoice?"Two voices answered. Tap Ravi\u2019s name to call him again, or tick his box.":o.deciding?"Tap Ravi\u2019s name to report him missing. Tap his box to cover for him.":o.phase==="roll"&&o.verdict&&o.expect<0?"Listen for Sergeant. Ravi still needs help.":o.phase==="roll"||o.phase==="last"?"Roll call \xB7 Tap the row when Sergeant calls a name.":o.tapping?"Tap three times and listen. Hold to hang up.":o.corrected?v0()?.[0]||"You reported seven. Listen for Sergeant.":o.confessing?"Keep holding Ravi\u2019s tick until the count changes to seven.":o.reveal&&!o.choiceReady?o.ringing?"Answer the guardroom phone on the desk.":"Listen to Sergeant. Who is he speaking to?":o.talking?o.siege?"Listen to the call. Is the same voice outside?":"Listen to the call. Find out where Ravi is.":o.opened?"Watch what happens to the count.":v0()?.[0]||(o.siege?"Listen at the door. Check who is outside before you let him in.":"Find Ravi. The range is extension 5. The guardroom is 9.");var $f=n=>{let e=Qi(n);Ne.tu=(e.x+4)/768,Ne.tv=(e.y+2)/1040,Ne.tup=.016};async function rd(n,e){o.expect=n,$f(n);let t=0;for(;!Nn.ticks[n]&&t<e&&!await Ee(()=>o.done===n,1.7);)t+=1.7,Ne.up=.001,D("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});o.expect=-1,o.done!==n&&Ks(n),await Ee(()=>Nn.ticks[n]),o.done=-1}Te.tick=n=>{o.deciding||(o.expect>=0&&Vc(n-o.expect)<=1?(o.done=o.expect,o.expect=-1,Ks(o.done),xe(10)):Ne.on&&(Ne.up=.001,D("tap",{at:[1.46,.78,.45],g:.25,rate:1.5})))};async function z3(){x.minutes=1350,o.phase="roll",o.expect=o.done=-1,Ke("book",1.7),D("buzz",{at:[0,3,3.7],g:.4}),x.tubeF=.3,x.T.tube=.95,await A(.18),x.tubeF=1.1,await A(.09),x.tubeF=.2,await A(.16),x.tubeF=1;let n=!!o.eve||!ge.nights;if(n||o.eve){for(let i=0;i<3;i++)D("drip",{at:[1.3,.1,.9],g:.7,delay:.4+i*.8});await A(.9),await mn("s_wet",void 0,.35),await zn("y_toilet",.5),await mn("s_mud",void 0,.9)}await A(n?.4:1),$f(2),Ne.u=.95,Ne.v=.7,ws(),await A(.25);let e=i=>Tn(i,"",{at:js.find(r=>r.n===i.slice(2)).at.map((r,s)=>s===1?1.5:s===0?r*.5:r),g:2,wet:.7},.05);n&&(mn("s_hafiz"),await A(.75),await e("r_hafiz"),await A(.25),Ks(2),await A(1),mn("s_lee"),await A(.65),zn("present",.05),cn(1.6,()=>{Nn.ticks[3]||qe("Tick the box",5)}),await A(.5),await rd(3,14),ht(),await A(.35),mn("s_lim"),await A(.6),await e("r_lim"),await rd(4,9)),await Le("Report him and we\u2019d lose Sunday. Cover for him and I could still call the medic once Sergeant left.",5.8),oi(),Sc(1.3),await mn("s_ravi"),mt("fan",.3,.6),oi(),o.deciding=!0,o.expect=5,Qn(),qe("Name to report him. Box to cover for him.",9999);let t=()=>!!o.verdict;if(!await Ee(t,4)){for(let i=0;i<3&&!t();i++)D("boot"+i,{at:[.35,.1,4-i*.7],g:.8}),await Ee(t,.62);t()||await mn("s_ravi2",[.4,1.65,2.2])}if(await Ee(t),o.deciding=!1,o.expect=-1,ht(),Qn(),mt("fan",1),Ke("book",1.5),o.verdict==="missing")return await zn("y_missing",.4),await Le("I told him where to look. In the drain under the broken plank.",3.4),Nn.seven=1,Nn.ticks[6]=Nn.ticks[7]=1,Qn(),await mn("s_seven"),await mn("x_go"),await yt(1,1),x.T.tube=0,p0("honest");ws(),Ks(5),await Ee(()=>Nn.ticks[5]),await A(.55),await zn("present",.5),Wc(.25),await A(.8),n&&(mn("s_tan"),await A(.55),await e("r_tan"),await rd(6,9),await A(.25),mn("s_wee"),await A(.55),await e("r_wee"),await rd(7,9)),await A(.4),oi(),await mn("s_out"),D("clack",{at:[-.6,1.3,.1],g:1}),x.T.tube=0,x.tubeF=0;for(let i=n?0:2;i<4;i++)D("boot"+i%3,{at:[.2,.1,1.5-i*.8],g:.7-i*.12}),await A(.55);D("door_open",{at:[0,1,0],g:.5,rate:1.15}),await A(.5),await yt(1,n?1.6:.9),D("latch",{at:[0,1,0],g:.6}),Yt(.25,.8),await A(.6),await p0(),await Fi("2258",o.reported?"Bunk 44 \xB7 Nobody came. I went to check the bed myself.":"Bunk 44 \xB7 I could hear him breathing.",3.5),m0()}var y0="Tap the phone to hang up. Hold to report Ravi missing.";Te.retryCall=()=>qe(y0,1/0);async function V3(n){o.watch="lift",await Ee(()=>x.held,1.6)||(qe("Tap the receiver to call for help",1/0),await Ee(()=>x.held)),ht(),o.dialled=null,o.watch="dial",await Ke("dial",.85);let e=()=>o.dialled===9||o.dialled===4;if(await Ee(e,1.3)||(o.dialled==null&&qe("Dial 9 for the guardroom or 4 for Medical",1/0),await Ee(e)),ht(),o.watch="line",zt("ring"),o.dialled===4){if(await A(1.1),zt("open"),D("pick",{via:"phone",g:.7}),n){await Le("The duty medic picked up on the first ring.",2.5);return}await Le("The medic put the guardroom on. We needed their jeep.",3),D("clack",{via:"phone",g:.7})}else ce("(It rings.)","",1.65,2),await A(1.7),zt("open");await ln("g_1",.25,{who:"Guardroom"})}async function p0(n){if(n!=="evidence"&&(x.minutes=1365),pi("cradle"),Yt(.85,1),await yt(0,.95),n==="honest"?ce("Sergeant ran for the drain. I had to get a stretcher.","",3.3,0):n?ce("Seven present. I could send the jeep for Ravi now.","",3.2,0):ce("Sergeant was gone. I\u2019d promised Ravi a medic.","",3.2,0),await V3(n),n){if(n==="honest"){await Le("\u201CBunk 44. Seven present. Send a stretcher to the broken plank.\u201D",3.9),D("blanket",{at:Gt,g:.95}),await Ke("behind",1.35);let r=await Tn("present","My voice, from Ravi\u2019s bed",{at:Gt,g:1.7,ref:2},.2);await A(r.len+.45),o.dialled===4?await Le("The medic asked who else was in the room with me.",2.9):await ln("g_again",.25,{who:"Guardroom"}),await Le(o.dialled===4?"\u201CThey\u2019re all asleep. I said seven.\u201D":"\u201CI said seven.\u201D",2.1)}else await Le("\u201CBunk 44. Seven here. Ravi rang from the range hut. He can\u2019t walk.\u201D",4.2),o.dialled===4?(D("clack",{via:"phone",g:.6}),await Le("He set the phone down. I heard him call for the jeep.",3)):await ln("g_go",.3,{who:"Guardroom"});return kn(),o.watch="",await Le(n==="honest"?"I met the medic downstairs. He needed a guide.":"I kept my thumb over the empty box until I heard the jeep.",3.3),await yt(1,.8),Zf(n)}D("latch",{at:[0,1,0],g:.9}),ce("(A latch lifts behind me.)","",2,2),Ke("behind",2.1);for(let r=0;r<4;r++)D("boot"+r%3,{at:[.5*r,.1,.75*r],g:.65}),await A(.55);D("bed2",{at:Gt,g:1.2}),o.bedBreath=!0,await Le("I knew that squeak. Ravi\u2019s bed.",2.35),Yt(.12,.8);let e=ac();if(e&&o.eve){ce("(My three knocks. From Ravi\u2019s bed.)","",2.2,2);for(let r of[...e,1.05])D("knock1",{at:Gt,g:1.5,rate:1.15,ref:2}),xe(14),await A(r)}let t=await Tn("h_thank","Ravi\u2019s bed",{at:Gt,g:1.5,wet:.5,ref:1.6},.2);xe([14,60,14]),await A(t.len+.55),await Ke("cradle",1.45),o.watch="drop",qe(y0,1/0);let i=()=>!x.held||o.reported;if(!await Ee(i,5)){let r=await Tn("g_again","Guardroom",{via:"phone",g:.9},.15);await Ee(i,r.len)?(r.stop(.1),Yf()):await Ee(i)}ht(),o.watch="line",o.reported&&(await zn("y_missing",.3),o.told=!0,await ln("g_book",.3,{who:"Guardroom"}),o.dialled===4&&await Le("The medic stayed on. \u201CCheck his bed, Lee. I heard him too.\u201D",3.5),kn()),o.watch="",D("ping",{at:[1.16,1.07,.29],g:.5}),x.T.lamp=0,x.flicker=.25,Pt(.6,.15),await A(.8),await yt(1,.5),Pt(0,1.5),x.T.lamp=1.5,Yt(.25,.6),o.eve&&(ge.met=!0,wr())}async function m0(n){o.phase="night",o.reported=!!(o.reported||ge.resume?.reported),o.told=o.reported,ge.resume={real:o.real,reported:o.reported,sawTin:!!(o.sawTin||ge.resume?.sawTin)},o.sawTin=ge.resume.sawTin,wr(),x.minutes=1378,x.tubeF=1,Pe.sat.value=.9,Pe.hut.value=o.real==="range"?1:0,Pe.hutman.value=o.real==="range"?.6:0,x.T.lamp=1.5,Ta([Yo([1,1,1,1,1,1,1,1]),ev(o.reported),nv(),tv()]),Jf();for(let t of Ve.sheets)t.bend();if(oi(),pi("desk"),_.oy=-.06,o.match="desk",Sr("desk"),Yt(1,1.6),js.forEach((t,i)=>{i!==1&&i!==4&&Ic(t.at,i%3,()=>o.breath)}),Ic(Gt,1,()=>o.breath&&o.bedBreath),o.breath=o.bedBreath=!0,n?.atDoor){Object.assign(o,{doorReplay:!0,sawTin:n.sawTin,told:n.told,askedForHelp:n.askedForHelp,rang:!0,answered:!0,match:"pocket",bare:!0,bedBreath:!1,lastTouch:j.now,t0:j.now}),n.readOld&&o.read.add("faizal"),x.minutes=n.minutes??x.minutes,il("bare"),Sr(""),pi("door"),vy(),u0(),await yt(0,1);return}let e=!ge.nights;await A(e?.4:.3),await yt(0,e?2:1.2),Y3()}var py=async n=>{o.talking=!0,await n(),o.talking=o.out=!1;let e=o.wish;o.wish=null,e!=null&&x.held&&Te.digit(e)};Te.lift=()=>{if(o.dialDone=!1,ht(),o.ringing){o.ringing=!1;let n=o.call;o.call=null,n&&py(n)}else o.reveal||zt("tone")};Te.hang=()=>{if(o.recall){let n=o.recall;o.recall=null,n()}};async function _0(n=!1){o.rang=!0,zt("open"),await A(.6);let e=(n||await Ya("y_hello",.4))&&await ln("p_lee",.35)&&await Ya("y_where",.3)&&await ln("p_hut",.5);o.heardRange=e,e&&o.bare&&!hn()&&!o.siege&&!Gc(...Gt,1.5)&&!o.returnedShape&&(g0.bed.do(),await A(1.65)),e&&await ln("p_said",.8)&&await Ya("y_count",.8)&&await ln("p_who",1)&&await ln("p_crawl",.3),x.held&&(await Ms(.9,.5),Ja(),await Ee(()=>!x.held,3.5),x.held&&kn()),_.at==="dial"&&!_.grab&&!x.held&&!o.siege&&await Ke("desk",.9),H3(),!e&&!o.siege?(D("ring",{at:_i,g:.85}),await A(1.8),D("pick",{at:_i,g:.8}),await Le("They rang back. Hafiz took it. \u201CLee, it\u2019s Ravi. He\u2019s still at the range.\u201D",4.6),o.message=!0):!o.siege&&o.shape&&!hn()?(!_.grab&&_.at==="desk"&&It(...Gt,1.3),D("bed2",{at:Gt,g:1.15}),xe(18),await Le("I\u2019d pulled that blanket off. Someone had tucked it back in.",3.8)):o.siege||await Le(o.found.has("bed")?"I\u2019d pulled that blanket back myself. Nobody there. So who had thanked me?":"If Ravi was calling from the range, who had climbed into his bed?",4.6),o.answered=!0}async function H3(){if(!(x.torch||x.torchSelf)){x.torchSelf=!0,D("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)x.torchF=ir()<.5?.15:1,await A(.05+ir()*.12);for(x.torchF=.85;!x.torch&&(await A(4+ir()*5),!x.torch);)x.torchF=.1,await A(.08),x.torchF=.85;x.torchSelf=!1,x.torchF=1}}var G3={boots:async()=>{await A(.6),!o.remembered&&(o.remembered=!0,o.eve||(await An("smoke"),await An("couldnt",.5),await An("promised",.4),await Le("The guardroom had a jeep. One call and they could bring him back.",4)),await An("nobody",.5))},p_birthday:()=>{if(!o.siege)return Le("He\u2019d borrowed my blue pen for that last line.",3.6)}};Te.find=async n=>{let e=!o.found.has(n);if(o.found.add(n),o.foundAt=j.now,o.changed?.has(n)){o.changed.delete(n),await A(.7),o.lifted===n&&(Pt(.3,.4),await Le(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Pt(0,2));return}e&&G3[n]?.()};Te.pull=n=>{if(n==="rub"){W3();return}ht(),o.bare=!0,o.shape=!1,o.bareAt=j.now,il("bare"),D("blanket",{at:[1.7,.7,2.5],g:.9}),o.found.add("bed"),o.bedBreath=!1,Qs(),n==="cover"&&!o.siege&&!o.talking&&!o.ringing&&(o.bedCheckedAt=j.now,cn(1.3,()=>{!o.siege&&!o.talking&&!o.ringing&&pn()&&ce("Just his kitbag. I\u2019d heard someone thank me from under there.","",3.8,0)})),n==="cover"&&(o.breath=!1,Yt(.35,.1,3),ce("(The breathing stops.)","",3,2),Pt(.35,.4),cn(5,()=>{o.breath=!o.still,Pt(.1)})),n==="shape"&&(o.checkedTwice=!0,!o.talking&&!o.siege&&(D("h_thank",{at:[1.95,1.6,2.55],g:1.5,ref:2}),ce("Thank you, Lee.","Above me, in my bunk",2.8,0),cn(.45,()=>{_.at==="bed"&&!_.grab&&!o.siege&&It(2,1.65,2.55,1.6)})),Yt(.2,.08,3),_.shake=.5,xe([20,30,60]),Pt(.8,.1),cn(2.5,()=>Pt(.1)))};var Hc=()=>o.found.has("bed")&&o.found.has("count44"),od=()=>o.told&&o.found.has("bed"),ad=()=>!o.siege&&!o.reveal&&(o.answered||o.message)&&(o.read.has("faizal")||Hc()||od());async function $x(){return im(),fm(),Yf(),ht(),oi(),document.querySelector("#glint").hidden=!0,Object.assign(o,{phase:"roll",siege:!1,ringing:!1,talking:!1,busy:!1,watch:"",expect:-1,call:null,recall:null,breath:!1}),Nn.seven=1,Qn(),await Le("The tick came off. The breathing stopped.",3.2),await yt(1,.8),p0("evidence")}function W3(){if(o.early=ad(),o.early&&(o.byCount=Hc()&&!o.read.has("faizal"),o.byReport=!o.byCount&&!o.read.has("faizal")&&od()),o.early){o.rubMax=1;return}if(o.reveal&&o.choiceReady){Yx();return}o.rubMax=.3,!o.smeared&&(o.smeared=!0,cn(1.4,()=>{!o.corrected&&!o.reveal&&!o.talking&&ce(o.answered||o.message?"The mark kept coming back. I needed to check the old entries.":"The tick smeared. I needed proof. Was Ravi still out at the range?","",4.4,0)}))}var q3=["m_bed","m_back"];async function my(n){let e=q3.find(t=>!o["said_"+t]);return!e||o.siege?!1:(o["said_"+e]=!0,D("blanket",{at:n.at,g:.3}),await A(.4),await Tn(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Te.murmur=async n=>{(n.t||0)>j.now||(n.t=j.now+7,!(pn()&&await my(n))&&(D("blanket",{at:n.at,g:.3}),await A(.5),D("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),ce("Present, Sergeant\u2026","Asleep",2.2)))};Te.switch=async()=>{x.T.tube=.35,x.tubeF=1,D("buzz",{at:[0,3,3.7],g:.5}),await A(.12),x.tubeF=.1,await A(.2),x.tubeF=1.2,await A(.1),x.tubeF=0,x.T.tube=0,D("ping",{at:[0,3,3.7],g:.3})};async function gy(){let n=Ve.sheets[2];if(!n||o.relief||!o.answered&&!o.message||o.siege)return;o.relief=!0;let e=n.canvas.getContext("2d");for(let[t,i]of["2258   Handed over by     Lee W. M.","2258   Taken over by       Lee W. M."].entries()){_.at==="book"&&Ve.top===2&&D("write",{at:[1.4,.78,.45],g:1.1});let r=document.createElement("canvas");r.width=768,r.height=70,it(r.getContext("2d"),i,55,52,37,"lee","#1b2450");for(let s=0;s<24;s++)e.drawImage(r,32*s,0,32,70,32*s,564+76*t,32,70),n.tex.needsUpdate=!0,await A(.04);await A(.35)}_.at==="book"&&Ve.top===2&&!o.siege&&!o.talking&&!o.ringing&&(xe([14,90,14]),await Le("I\u2019d handed duty over to myself.",3.3))}Te.page=n=>{n===2&&gy();let e=["","roll","tonight","faizal","yeo"][n];e&&(o.read.add(e),e!=="roll"&&(o.found.add(e),o.foundAt=j.now))};Te.any=()=>{o.lastTouch=j.now};Te.other=n=>{if(o.found.add("d"+n),o.hunt&&!o.opened){e0(o.hunt,_.p.x,!0);return}Ux(n)};Te.dust=n=>{ce({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),o.found.add("count"+n)};Te.lever=()=>ce("(Rusted open.)","",2,2);Te.tug=()=>qe("Drag the blanket off the bunk",4);Te.dab=()=>{o.confessing||qe("Rub it out",4)};Te.look=n=>{o.phase==="night"&&!o.hunt&&ht(),$e[n].out&&o.found.add(n==="d44"?"hall":n),n==="gap"&&o.siege&&(o.looks++,pe.on&&o.real==="range"&&(pe.away=o.looks===2,pe.back=o.looks===1?0:o.looks===2?.25:-.42),pe.on&&o.looks===3&&D("heart",{via:"head",g:.5}))};Te.take=async()=>{o.match="pocket",Sr(""),D("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),o.found.add("match"),o.siege?_.at!=="gap"&&(await A(.6),qe("Push it under the door",7)):(await A(.3),pn()&&Le("The match. I\u2019d kept it.",2.8))};var sd=se(),Gc=(n,e,t,i=1.2)=>(sd.set(n,e,t).project(de),sd.z<1&&Vc(sd.x)<i&&Vc(sd.y)<i),g0={bed:{when:()=>!o.returnedShape&&o.bare&&!o.shape&&_.at!=="bed"&&j.now-o.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>Gc(...n)),do(){o.returnedShape=!0,il("shape"),o.shape=!0,o.bare=!1,o.bedBreath=!0,D("bed2",{at:Gt,g:1}),ce("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>o.found.has("p_birthday")&&ly("p_birthday"),do(){cy("p_birthday")}},photo:{when:()=>o.found.has("p_photo")&&ly("p_photo"),do(){cy("p_photo")}},floor:{when:()=>j.now-o.t0>26&&!hn()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!Gc(...n)),do(){kx(),o.wet=!0;for(let n=0;n<3;n++)D("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});ce("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>j.now-o.t0>38&&pn()&&!o.ringing&&!x.held&&!o.lifted&&!hn()&&_.t>=1,do(){let n=ir()<.5?"goh":"lim";my(js.find(e=>e.n===n))}}},ly=n=>o.lifted!==n&&!["lockRavi","lockLee","low"].includes(_.at)&&j.now-(o.foundAt||0)>5&&!Gc(-.9,1.2,.5,1.1);function cy(n){Qa(n,1),(o.changed||=new Set).add(n),Vc(x.lockRaviTo)<1&&(x.lockRaviTo=2.6),D("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),ce("(Ravi\u2019s locker door swings.)","",2.6,2)}async function X3(){let n=["card","photo","floor","mate"].sort(()=>ir()-.5);ge.nights||(n=["card","photo","floor","mate"]),n=["bed",...n];let e=0;for(;!o.siege&&!o.reveal&&o.phase==="night";){if(await A(.35),!o.hunt&&!o.talking&&!o.ringing&&!o.busy&&!o.siege&&o.wet&&!o.wetSeen&&!hn()&&Gc(.3,0,1.4,.8)&&pn()&&(o.wetSeen=!0,Pt(.3,.4),Le("Wet boots. Coming in. None going out.",3.4).then(()=>Pt(0,2)),o.found.add("wet")),o.hunt||hn()||_.at==="open"||j.now-e<11||o.talking||o.ringing||o.recheck||o.siege||o.busy||o.opened)continue;let t=n.find(i=>g0[i].when());t&&(e=j.now,n.splice(n.indexOf(t),1),g0[t].do())}}Te.returned=()=>{o.opened||o.ended||o.reveal||o.atDoor||(o.returnedAt=j.now,Te.shut(),!o.siege&&!o.talking&&pn()&&ce(o.stayedQuiet?"It lost me when I stopped moving. I needed to call the range.":o.found.has("count44")?"Eight on the door. Only seven of us inside.":"I\u2019d left Ravi at the range. I could still call for help.","",3.5,0))};function v0(){if(!(o.busy||o.opened||o.ended||o.rubbing||o.bolting||o.pressing||o.tapping)){if(o.lifted)return o.ringing?["Tap to put it down. The phone is ringing."]:null;if(!(o.hunt&&o.hunt.state!=="lure")){if(_.at==="open"&&x.doorTo>.5)return["Tap through the doorway to step out, or tap the door to close it",[0,1,-.6]];if(hn())return j.now<o.backBy&&_.at==="d43"?["Tap to go back to Bunk 44"]:o.hunt?.state==="lure"?["Tap the figure to follow, or turn back to 44."]:_.at==="d44"||_.at==="hall"?["Tap the open doorway to go back inside",[0,1,-.12]]:[o.ringing?"Phone in Bunk 44. Tap the floor towards it.":"Tap the corridor floor towards Bunk 44",[_.p.x+4,.15,-1.2]];if(o.corrected&&o.allowBolt&&!o.letIn)return _.at==="door"?["Slide the bolt right for Sergeant",[-.38,1.15,.05]]:_.at==="book"?["Tap beside the book to step back"]:["Tap the door to meet Sergeant",[0,1,0]];if(!(o.corrected||o.talking||o.rang&&!o.answered&&!o.siege)){if(_.at==="dial"&&!x.held&&!o.ringing&&!o.siege&&(o.recheck||o.told&&o.answered))return["Swipe sideways to look up from the phone"];if(_.at==="dial"&&!o.ringing&&!o.recall&&!o.talking&&!o.reveal&&!o.out&&!o.dialDone)return[o.siege||o.answered?"Tap 9 to report Ravi missing":"Tap 5 to ring the firing range"];if(x.held)return[o.recall?"Put the receiver down to take the call":"Tap the phone to hang up",_i];if(!(_.at==="open"&&!x.doorTo)){if(o.returnedAt&&(!o.ringing||j.now-o.returnedAt<10)&&_.at==="door"&&x.bolt>.5&&!x.doorTo&&!o.atDoor&&!o.reveal)return["Slide the bolt left to lock the door",[-.31,1.15,.04]];if(o.ringing)return $e[_.at].up&&_.at!=="dial"?["Tap away from the close-up to reach the ringing phone"]:["Tap the ringing phone on the desk",_i];if($e[_.at].up&&_.at!=="book"&&_.at!=="gap"&&(o.choiceReady||o.tested))return["Tap beside the object to step back"];if(o.reveal&&o.choiceReady&&o.allowBolt&&!o.confessing){if(_.at==="gap")return["Swipe sideways to stand up"];if(_.at==="choice")return["Tap the door to brace it or the book to correct the count"];if(_.at==="door")return["Hold the wood to keep them out. Release to go back to the book."];if(_.at!=="book")return["Tap the strength book on the desk",[1.4,.78,.48]];let n=Qi(5);return Ve.top>1?["Swipe down to the roll call"]:["Hold your finger on Ravi\u2019s tick to erase it",_r(n.x/768,n.y/1040).toArray()]}if(o.checkDoor&&!o.doorKnows&&!o.reveal)return $e[_.at].up&&_.at!=="press"?["Tap away from the close-up to step back"]:_.at==="door"?["Tap the wood three times"]:[o.askedForHelp?"Dial 9 for help or tap the door to test the signal":"Tap the door to get closer",[0,1,0]];if(o.tested&&!o.result&&!o.reveal){if(_.at==="gap"&&o.match==="desk")return["Swipe sideways to stand up"];if(_.at==="book")return["Tap beside the book to step back to the desk"];if(o.match==="desk")return[o.askedForHelp?"Tap the phone for help or take the match to test him":"Take the match beside the book",[1.585,.78,.55]];if(o.match==="pocket")return _.at==="gap"?["Slide the match under the door"]:_.at!=="door"?["Tap the door to get closer",[0,1,0]]:["Tap the gap at the foot of the door",[0,.12,.1]]}if(o.result&&!o.reveal&&_.at==="gap")return["Swipe sideways to stand up"];if(o.result&&!o.reveal)return o.result==="two"?["Slide the bolt right to let him in, or dial 9 for help",[-.38,1.15,.05]]:["Keep the bolt shut. Tap the phone and dial 9.",_i];if(!(o.siege||o.reveal)){if(ad()&&od()&&!o.recheck&&!Hc()&&!o.read.has("faizal")&&_.at!=="book")return["The guardroom needs the right count. Tap the book.",[1.4,.78,.48]];if(ad()&&Hc()&&!o.read.has("faizal")&&_.at!=="book")return["Eight on the door. Seven inside. Tap the book to fix the count.",[1.4,.78,.48]];if(ad()&&_.at==="book"){let n=Qi(5);return Ve.top===1?["Hold Ravi\u2019s tick to correct the count now",_r(n.x/768,n.y/1040).toArray()]:["Swipe down to correct the roll, or tap beside the book to listen"]}return o.smeared&&!o.answered&&!o.message?_.at==="book"?["Tap beside the book to reach the phone"]:["Tap the desk phone to call the range",_i]:o.recheck&&o.shape&&!o.checkedTwice&&_.at!=="book"?_.at==="bed"?["Drag the blanket off again",Gt]:["Check what moved in Ravi\u2019s bunk",Gt]:o.answered||o.message?_.at!=="book"?o.read.has("faizal")?_.at==="door"?["Hold the wood to listen down the corridor"]:["Tap the door to listen for Ravi",[0,1,0]]:["Check the old entries in the strength book",[1.4,.78,.48]]:Ve.top===2&&o.relief&&!o.read.has("faizal")?["Swipe up to the previous duty recruit\u2019s entry"]:Ve.top<3?["Swipe up through the book to March 1987"]:Ve.top>3?["Swipe down to March 1987"]:["Tap beside the book to look up"]:$e[_.at].up?["Swipe sideways to step back"]:_.at==="bed"&&!o.found.has("bed")?["Pull the blanket off the lower bunk",Gt]:o.missed||o.found.has("bed")||j.now-o.t0>28?["Tap the desk phone. Dial 5 for the range.",_i]:["Tap Ravi\u2019s lower bunk to check who\u2019s breathing",Gt]}}}}}}async function vy(){let n,e=0,t,i,r=document.querySelector("#glint");for(;o.phase==="night"&&!o.ended&&!o.opened;){await A(.35);let s=v0();if(r.hidden=!0,i&&(s?.[0]!==i||_.grab||_.t<1?i=null:!_.glance&&pn()&&(qe(i,7),i=null,e=j.now)),t&&s?.[0]===n&&!_.grab&&_.t===1&&j.now-e>1.1&&j.now-e<6.7&&document.querySelector("#hint.on")?.textContent===n){let{x:d,y:u,front:p}=gs(t);_.t===1&&!_.glance&&p&&d>10&&u>10&&d<innerWidth-10&&u<innerHeight-10&&(r.hidden=!1,r.style.left=d+"px",r.style.top=u+"px")}if(n&&n!==s?.[0]&&(document.querySelector("#hint").textContent===n&&ht(),n=null),!s||_.t<1||_.grab||!pn()||j.now-o.lastTouch<1.2||n&&j.now-e<12||!o.ringing&&!o.returnedAt&&!o.reveal&&j.now-o.lastTouch<3.2)continue;let[a,l]=s;t=l?se(...l):null;let c=n!==a;n=a,e=j.now;let h=t&&gs(t),f=h&&(!h.front||h.x<0||h.x>innerWidth||h.y<0||h.y>innerHeight);(c||f)&&t&&_.at!=="open"&&!$e[_.at].up&&!o.lifted&&!x.held&&!o.pressing?(It(...l,1.18),i=a):qe(a,7)}r.hidden=!0}async function Y3(){o.t0=o.lastTouch=j.now,o.allowBolt=!0;let n=!ge.nights,e=()=>j.now-o.t0,t=()=>x.held||o.busy||o.talking;if(vy(),Z3(),X3(),o.real==="range"&&cn(20+ir()*10,J3),cn(n?1.4:.8,()=>{ce("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),_.at==="desk"&&!_.grab&&It(...Gt,.8)}),n&&cn(6.5,()=>{_.at==="desk"&&j.now-o.lastTouch>4&&qe("Drag to look around. Touch what you want to reach.",9)}),await Ee(()=>o.rang||o.smeared||o.bedCheckedAt&&j.now-o.bedCheckedAt>6||o.returnedAt&&j.now-o.returnedAt>4||e()>17&&o.found.size>=2||e()>32),await Ee(()=>o.rang||!o.lifted&&pn()&&!hn(),14),o.opened||o.ended||o.reveal)return;if(!o.rang){let s=48,a=j.now;for(o.call=_0;!o.rang&&!o.opened&&!o.reveal&&s>0;)o.ringing=!x.held,await A(.25),!hn()&&!x.held&&!o.talking&&!o.lifted&&_.t>=1&&(s-=j.now-a),a=j.now;if(o.opened||o.ended||o.reveal)return;o.rang||(o.ringing=!1,o.call=null,o.missed=!0,await Le("Hafiz picked it up. He went very quiet.",3.8),await Le("\u201CLee. It\u2019s Ravi. He dragged himself to the hut. Why did you tell Sergeant he was here?\u201D",5.6),o.message=!0)}if(o.missed||await Ee(()=>o.answered||o.opened,90),o.opened||o.reveal||o.ended)return;o.shape&&!o.checkedTwice&&!o.smeared&&!hn()&&!o.read.has("faizal")&&(o.recheck=!0,await Ee(()=>o.checkedTwice||o.smeared||hn()||o.read.has("faizal")||o.pressing,14),o.recheck=!1,o.checkedTwice&&await A(3.4)),!o.read.has("faizal")&&!Hc()&&!od()&&!hn()&&!o.lifted&&!o.talking&&(_.at!=="book"?(jf(2),D("write",{at:[1.4,.78,.45],g:1.35,delay:1.4})):Ve.top===2&&gy(),await A(1.5),!o.talking&&_.at!=="book"&&await Le("My pen was on the desk. I could still hear it writing.",3.5));let i=async s=>{let a=j.now,l=()=>o.siege||o.opened||o.ear>a&&j.now-o.ear>1.6&&o.pressing;await Ee(l,n?s:s*.7),await Ee(()=>l()||j.now-(o.foundAt||0)>8&&!o.lifted,14)},r=()=>o.siege||o.opened||o.ended;await i(9),r()||(await hy(42,["first"]),!r()&&!t()&&await Le("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await hy(43,["second"]),await A(1.5),!r()&&!t()&&(await Le("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Le("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),_.at==="book"&&await Ee(()=>_.at!=="book"||j.now-o.lastTouch>20,45),await Ee(()=>!o.peek&&!o.talking,30),await Ee(()=>!o.rubbing,6),u0()}async function Z3(){let n=j.now,e=0,t=new Set,i=(r,s,a)=>{j.now-o.lastTouch>3&&!o.lifted&&_.at==="desk"&&It(r,s,a,.7)};for(;!o.siege&&!o.reveal&&o.phase==="night";)if(await A(1.5),o.found.size!==e&&(e=o.found.size,n=o.foundAt=j.now),!(o.hunt||hn()||_.at==="open"||j.now-n<14||!pn()||x.held||o.ringing||o.rang||o.siege||o.lifted||_.at==="book")){if(n=j.now,!o.found.has("bed")&&!t.has("bed"))t.add("bed"),D("bed2",{at:Gt,g:.9}),ce("(Ravi\u2019s bed creaks.)","",2.6,2),i(...Gt);else if(!o.found.has("lockRavi")&&!t.has("r"))t.add("r"),D("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),x.lockRaviTo||(x.lockRaviTo=.42),ce("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!o.found.has("faizal")&&!t.has("p"))t.add("p"),_.at!=="book"&&jf();else if(!o.found.has("boots")&&!t.has("l")){t.add("l"),x.lockLeeTo||(x.lockLeeTo=.38),ce("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)D("drip",{at:[-1.5,.3,.4],g:1.1}),await A(.9)}else if(!o.found.has("hall")&&!t.has("o")){t.add("o"),ce("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)D("drip",{at:[-.4,.1,-1],via:"out",g:2}),await A(.8)}}}async function hy(n,e){let t=$a[n],i=n===42?"farF":"midF",r=()=>_.at==="d42"||n===43&&_.at==="d43",s=o.real==="range";if(r()){D("buzz",{at:[t,2.7,-1.7],g:.8}),x[i]=.4,ce(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)D(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Ee(()=>!r(),s?.62:.95);if(r()&&s){pe.on=!0,pe.x=pe.tx=_.p.x-1,id();return}if(r()){o.siege=!0,x[i]=.85,Ga("ravi",_.p.x-1),pe.tx=pe.x,zc();return}}await ja(i),D("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),ce("(Far down the corridor, a door handle.)","",2.6,2),await A(1.4),D("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await A(.5),D("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await A(1.1),Ka(s?"it":"ravi",n-41);for(let a of e)await An(a);x[i]=.3,await A(.12),x[i]=.02,await A(.2),x[i]=.5}async function J3(){o.phase!=="night"||pe.on||o.siege||o.hunted||hn()||(Nt.it.on=!0,Object.assign(Nt.it,{x:-.95,z:8.6,y:-.12,yaw:N3,lit:0}),Wc(1),await A(.42),pe.on||(Nt.it.on=!1),Nt.it.y=0,delete Nt.it.lit)}function jf(n=3){if(_.at!=="book"){for(x.flicker=.7,D("page",{at:[1.4,.8,.45],g:.9}),ce("(A page turns on the desk.)","",2.6,2);Ve.top<n&&ms(1););for(;Ve.top>n&&ms(-1););_.at==="desk"&&It(1.4,.78,.45)}}Te.tapped=n=>{o.taps?.push(n)};Te.digit=async n=>{if(x.held){if(o.dialDone=!0,o.watch==="dial"){o.dialled=n,n!==9&&n!==4&&(zt("busy"),ce(n===5?"(Range hut. Engaged.)":n===2?"(Company office. Engaged.)":"(Engaged.)","",1.8,2),qe("Tap 9 for the guardroom or 4 for Medical",1/0),cn(2,()=>{o.watch==="dial"&&o.dialled===n&&zt("tone")}));return}if(!o.reveal){if(o.talking){o.wish=n;return}zt(null),o.out=!0,py(async()=>{if(await A(.35),!!x.held){if(n===9)return K3();if(n===5)return $3();if(n===2||n===4){zt("ring"),ce("(It rings. Nobody picks up.)","",3,2);return}zt("busy"),ce("(Engaged.)","",2,2)}})}}};var x0=()=>!x.held||o.wish!=null;async function $3(){zt("ring"),ce("(It rings.)","",2.4,2);let n=!o.rang||o.real==="range"||o.siege;if(!await Ee(x0,n?4.6:11)){if(!n){D("crackle",{via:"phone",g:.5}),zt("tone"),ce("(Nobody picks up.)","",3,2);return}if(!o.rang&&!o.siege)return o.missed=!1,o.ringing=!1,o.call=null,_0(!0);if(o.real!=="range")return d0();zt("open"),await A(.8),o.found.add("hut"),await ln("p_lee",.6)&&await ln(o.siege?"p_notme":"p_nine",.6)&&(await Ms(.7,.5),Ja())}}async function K3(){if(o.siege)return As("dial");if(zt("ring"),ce("(It rings.)","",2.4,2),!await Ee(x0,3.4)&&(zt("open"),await A(.4),!!await ln("g_1",.5))){if(o.told){if(!await ln("g_again",.25)||(ce("\u201CBunk 44 again. We\u2019re one short. Send help.\u201D","",2.8,0),await Ee(x0,2.8)))return}else await zn("y_missing",.35);x.held&&(o.told=!0,await ln("g_book",.4)&&Ja())}}function Xx(){if(!ae.leeCover){let n=ae.ravishape.clone();n.geometry=ae.ravishape.geometry.clone();let e=n.geometry.attributes.position,t=new Float32Array(e.count),i=new Float32Array(e.count);for(let r=0;r<e.count;r++){let s=e.getX(r),a=e.getY(r),l=e.getZ(r);t[r]=a+.075*Math.exp(-((s+.36)**2/.12))*Math.max(0,Math.min(1,a/.05)),i[r]=.044*Math.min(1,Math.max(0,a/.21))*Math.exp(-((s-.23)**2/.105+l*l/.078))}n.userData={base:t,rise:i},n.scale.set(1,1,1),n.position.set(2.01,1.46,2.55),ae.leeCover=n,vt.add(n)}ae.leeCover.visible=!0,o.occupiedAt=j.now}function j3(){let n=ae.leeCover;if(!n?.visible||o.ended)return;let{base:e,rise:t}=n.userData,i=n.geometry.attributes.position,r=j.now-o.occupiedAt,s=o.stolenAt==null?.5-.5*Math.cos(1.75*r):.5-.5*Math.cos(1.75*(o.stolenAt-o.occupiedAt)),a=o.stolenAt==null?s:s*Math.exp(-5*(j.now-o.stolenAt));for(let l=0;l<i.count;l++)i.setY(l,e[l]+t[l]*a);i.needsUpdate=!0}function Q3(n){!o.hunt&&!o.hunted&&!o.rang&&!o.missed&&!o.siege&&!o.opened&&o.phase==="night"&&_.at==="hall"&&_.t===1&&(o.hunted=!0,o.hunt=Lx(),Ga("it",o.hunt.x),ht(),D("h_lee",{at:[o.hunt.x,1.5,-1.14],ref:8,g:1.8}),ce("Lee. Hey, Lee.","Beyond Bunk 43",2.8,0),qe("Tap the figure to follow, or turn back to 44.",6),o.hunt.lastX=_.p.x);let e=o.hunt;if(!e)return;if(!hn()||o.opened||o.siege||o.rang||o.phase!=="night"){o.hunt=null,!o.siege&&!o.opened&&(er(),Pt(0,.8),ht());return}Dx(e,n,_.p.x,Math.abs(_.p.x-e.lastX)>.001),e.lastX=_.p.x,pe.tx=e.x,pe.speed=e.speed,pe.face=e.state==="lure"||e.state==="retreat"?-1.57:1.57,e.state==="turn"&&_.t===1&&!e.looked&&!_.grab&&(e.looked=!0,It(e.x,1.42,-1.12,2.35));let t=e.event;t&&(e.event=null,t==="turn"?(e.looked=!1,x.dip=.17,xe(25),Pt(.6,.25),D("boot2",{at:[e.x,.1,-1.15],ref:5,g:1.4}),ce(e.calls?"(The footsteps break into a run.)":"It turned when my boots scraped the floor.","",2,0),qe(e.calls?"It heard the knock. Tap to run back to 44.":"Stay still. Let it turn away.",6)):t==="rush"?(_.shake=.17,e.calls?qe("It heard the knock. Tap to run back to 44.",6):qe("Stay still. You can look around.",5)):t==="listen"?(D("sleep1",{at:[e.x,1.5,-1.1],ref:3,g:1.3}),ce("(Breathing. Close enough to touch.)","",2.5,2)):t==="safe"?(o.stayedQuiet=!0,o.backBy=j.now+9,Pt(.05,1.5),qe("It\u2019s turning away. Tap to get back to 44.",7)):t==="gone"?(o.hunt=null,er(),Pt(.05,1)):t==="caught"&&(o.hunt=null,id()))}var xy=n=>{Q3(n),ay(n),eA(),j3()};function eA(){let n=ae.ravishape.visible?ae.ravishape:ae.ravicover;!(o.phase==="night"||o.watch==="line"&&o.bedBreath)||!n.visible||Vc(n.scale.x-1)>.001||(n.scale.y=1+(o.bedBreath&&!o.still?.055*(.5+.5*k3(j.now*1.55)):0))}var yy=n=>document.querySelector(n);function qc(n){mv(n),xy(n),rx(n),Nm(n),x.expo=ge.bright,qp(n),em(n),xx(n),Bx(j.now),zv(n),Zx(n),Z1(n),Bo(n),Ev(n)}var ld=0;function _y(n){if(requestAnimationFrame(_y),window.HOLD){ld=n;return}let e=(n-ld)/1e3;dt.half&&e<.0265||(ld=n,!Na.on&&(qc(Math.min(.05,e)),qn.render(vt,de),U1(e)))}function tA(){cs.addEventListener("pointerdown",n=>{n.preventDefault();try{cs.setPointerCapture(n.pointerId)}catch{}vf(),Lm(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),cs.addEventListener("pointermove",n=>Dm(n.pointerId,n.clientX,n.clientY)),cs.addEventListener("pointerup",n=>km(n.pointerId)),cs.addEventListener("pointercancel",n=>Zo(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Bn.ctx&&vf(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||F1());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])cs.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function nA(){let n=yy("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!qn.getContext())throw Error("webgl");Sv(),await Promise.all([k1(r=>t(r*.95)),Y1(),j1(),K1()]),Qp(),Bv();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,Zo()),Lo(),Im(),Na.on&&(qp(0),qn.render(vt,de))}),Lo(),br.release=()=>Zo(),dy(async()=>{await vf(),yf(ge.sound)}),sl(),qc(1/60),qn.compile(vt,de);for(let r in ae)ae[r].userData.v=ae[r].visible,ae[r].visible=!0;qn.render(vt,de);for(let r in ae)ae[r].visible=ae[r].userData.v;qc(1/60),qn.render(vt,de),t(1),tA(),cs.addEventListener("webglcontextlost",r=>{r.preventDefault(),location.reload()}),yy("#load").classList.add("gone"),requestAnimationFrame(r=>{ld=r,_y(r)}),Wa(),Fx()}catch(i){console.error(i),Gu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:M,E:U,wake:Ts,awake:Ox,fist:Fe,match:{lay:Sr,slide:Js,carry:Hv},hut:{show:qa,pose:Oi,chest:Xa,evening:qf,recruit:dx},endings:l0,reveal:As,glare:Un,reach:en,drop:Xn,G:o,W:x,U:Pe,V:pe,rig:_,reset:pi,ST:$e,world:nm,obj:ae,hand:At,cam:de,perf:dt,clock:j,touch:Fm,saved:ge,save:wr,play:D,A:Bn,fig:Nt,lightning:Wc,frame:qc,title:sl,gl:qn,scene:vt,async run(n,e=1/30){for(let t=0;t<n;t+=e)qc(e),await 0,await 0,await 0,await 0},draw:()=>qn.render(vt,de)});nA();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
