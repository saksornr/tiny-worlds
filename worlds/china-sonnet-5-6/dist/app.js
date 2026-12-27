(()=>{var Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dd=0,nu=1,Ld=2;var ws=1,Nd=2,Mr=3,Ji=0,rn=1,Be=2,Es=0,Ki=1,si=2,iu=3,su=4,Ud=5;var Ts=100,Fd=101,Od=102,zd=103,Bd=104,kd=200,Hd=201,Vd=202,Gd=203,ru=204,ou=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,$d=211,Jd=212,Kd=213,jd=214,Ha=0,Va=1,Ga=2,Qs=3,Wa=4,Xa=5,qa=6,Ya=7,au=0,Qd=1,t0=2,_i=0,lu=1,cu=2,hu=3,uu=4,fu=5,du=6,pu=7;var mu=300,Di=301,ji=302,Io=303,Do=304,tr=1e3,fi=1001,Za=1002,Oe=1003,El=1004;var gu=1005;var en=1006,e0=1007;var As=1008;var An=1009,xu=1010,_u=1011,br=1012,Tl=1013,ri=1014,wn=1015,En=1016,Al=1017,Rl=1018,Rs=1020,yu=35902,vu=35899,Mu=1021,bu=1022,oi=1023,pi=1026,yi=1027,Cl=1028,Pl=1029,Qi=1030,Il=1031;var Dl=1033,Lo=33776,No=33777,Uo=33778,Fo=33779,Ll=35840,Nl=35841,Ul=35842,Fl=35843,Ol=36196,zl=37492,Bl=37496,kl=37488,Hl=37489,Oo=37490,Vl=37491,Gl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,$l=37814,Jl=37815,Kl=37816,jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,zo=36285,lc=36286;var Jr=2300,$a=2301,Ba=2302,Gh=2303,Wh=2400,Xh=2401,qh=2402;var n0=3200;var cc=0,i0=1,Li="",vn="srgb",Kr="srgb-linear",jr="linear",be="srgb";var ka=7680;var s0=519,r0=512,o0=513,a0=514,Su=515,l0=516,c0=517,wu=518,Eu=519,Tu=35044,Sr=35048;var Au="300 es",zn=2e3,er=2001;function sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rm.Float16Array=Float16Array);function om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){let i=Qr("canvas");return i.style.display="block",i}var kf={},nr=null;function to(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function u0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=u0(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=u0(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function di(...i){let t=i.join(" ");t in kf||(kf[t]=!0,Gt(...i))}function f0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var d0={[Ha]:Ha,[Ga]:qa,[Wa]:Wa,[Qs]:Xa,[Va]:Va,[qa]:Ga,[Ya]:Ya,[Xa]:Qs},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,qr=Math.PI/180,ir=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function am(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lm(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function cm(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function hm(i,t=1){return t-Math.abs(Ru(i,t*2)-t)}function um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pm(i,t){return i+Math.random()*(t-i)}function mm(i){return i*(.5-Math.random())}function gm(i){i!==void 0&&(Hf=i);let t=Hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(i){return i*qr}function _m(i){return i*ir}function ym(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mm(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*p,a*d,l*c);break;case"YXY":i.set(a*d,l*h,a*p,l*c);break;case"ZYZ":i.set(a*p,a*d,l*h,l*c);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wr={DEG2RAD:qr,RAD2DEG:ir,generateUUID:Ni,clamp:ne,euclideanModulo:Ru,mapLinear:am,inverseLerp:lm,lerp:Yr,damp:cm,pingpong:hm,smoothstep:um,smootherstep:fm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:xm,radToDeg:_m,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:Bo,setQuaternionFromProperEuler:Mm,normalize:Pu,denormalize:Cu},Fu=class Fu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;var it=Fu,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||a!==f||c!==d||h!==p){let m=a*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,l=Math.sin(l*v)/b,a=a*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+x*l}else{a=a*g+f*l,c=c*g+d*l,h=h*g+p*l,u=u*g+x*l;let v=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=v,c*=v,h*=v,u*=v}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=l*p+h*u+a*d-c*f,t[e+1]=a*p+h*f+c*u-l*d,t[e+2]=c*p+h*d+l*f-a*u,t[e+3]=h*p-l*u-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),d=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ou=class Ou{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ou.prototype.isVector3=!0;var U=Ou,gh=new U,Vf=new Ze,zu=class zu{constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],b=s[4],y=s[7],S=s[2],M=s[5],_=s[8];return r[0]=o*x+l*v+a*S,r[3]=o*m+l*b+a*M,r[6]=o*g+l*y+a*_,r[1]=c*x+h*v+u*S,r[4]=c*m+h*b+u*M,r[7]=c*g+h*y+u*_,r[2]=f*x+d*v+p*S,r[5]=f*m+d*b+p*M,r[8]=f*g+d*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,d=c*r-o*a,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*a)*x,t[5]=(s*r-l*e)*x,t[6]=d*x,t[7]=(n*a-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zu.prototype.isMatrix3=!0;var Zt=zu,xh=new Zt,Gf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var ce=bm();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=Qr("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sm=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var wm=0,yh=new U,Sn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=en,o=As,l=oi,a=An,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ni(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=mu;Sn.DEFAULT_ANISOTROPY=1;var Bu=class Bu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],p=a[9],x=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,S=(g+1)/2,M=(h+f)/4,_=(u+x)/4,E=(p+m)/4;return b>y&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=_/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;var me=Bu,Ka=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wl=class wl{constructor(t,e,n,s,r,o,l,a,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=l*h,x=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-l*a,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,d=a*u,p=c*h,x=c*u;e[0]=f+x*l,e[4]=p*l-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-p,e[6]=x+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,d=a*u,p=c*h,x=c*u;e[0]=f-x*l,e[4]=-o*u,e[8]=p+d*l,e[1]=d+p*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=l*h,x=l*u;e[0]=a*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=a*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,p=l*a,x=l*c;e[0]=a*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*a,d=o*c,p=l*a,x=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Tm)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ki.crossVectors(n,Pn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ki.crossVectors(n,Pn)),ki.normalize(),sa.crossVectors(Pn,ki),s[0]=ki.x,s[4]=sa.x,s[8]=Pn.x,s[1]=ki.y,s[5]=sa.y,s[9]=Pn.y,s[2]=ki.z,s[6]=sa.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],y=n[11],S=n[15],M=s[0],_=s[4],E=s[8],D=s[12],A=s[1],I=s[5],N=s[9],O=s[13],w=s[2],P=s[6],F=s[10],z=s[14],V=s[3],G=s[7],Q=s[11],at=s[15];return r[0]=o*M+l*A+a*w+c*V,r[4]=o*_+l*I+a*P+c*G,r[8]=o*E+l*N+a*F+c*Q,r[12]=o*D+l*O+a*z+c*at,r[1]=h*M+u*A+f*w+d*V,r[5]=h*_+u*I+f*P+d*G,r[9]=h*E+u*N+f*F+d*Q,r[13]=h*D+u*O+f*z+d*at,r[2]=p*M+x*A+m*w+g*V,r[6]=p*_+x*I+m*P+g*G,r[10]=p*E+x*N+m*F+g*Q,r[14]=p*D+x*O+m*z+g*at,r[3]=v*M+b*A+y*w+S*V,r[7]=v*_+b*I+y*P+S*G,r[11]=v*E+b*N+y*F+S*Q,r[15]=v*D+b*O+y*z+S*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=a*d-c*f,b=l*d-c*u,y=l*f-a*u,S=o*d-c*h,M=o*f-a*h,_=o*u-l*h;return e*(x*v-m*b+g*y)-n*(p*v-m*S+g*M)+s*(p*b-x*S+g*_)-r*(p*y-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*l-n*o,b=e*a-s*o,y=e*c-r*o,S=n*a-s*l,M=n*c-r*l,_=s*c-r*a,E=h*x-u*p,D=h*m-f*p,A=h*g-d*p,I=u*m-f*x,N=u*g-d*x,O=f*g-d*m,w=v*O-b*N+y*I+S*A-M*D+_*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=(l*O-a*N+c*I)*P,t[1]=(s*N-n*O-r*I)*P,t[2]=(x*_-m*M+g*S)*P,t[3]=(f*M-u*_-d*S)*P,t[4]=(a*A-o*O-c*D)*P,t[5]=(e*O-s*A+r*D)*P,t[6]=(m*y-p*_-g*b)*P,t[7]=(h*_-f*y+d*b)*P,t[8]=(o*N-l*A+c*E)*P,t[9]=(n*A-e*N-r*E)*P,t[10]=(p*M-x*y+g*v)*P,t[11]=(u*y-h*M-d*v)*P,t[12]=(l*D-o*I-a*E)*P,t[13]=(e*I-n*D+s*E)*P,t[14]=(x*b-p*S-m*v)*P,t[15]=(h*S-u*b+f*v)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,d=r*h,p=r*u,x=o*h,m=o*u,g=l*u,v=a*c,b=a*h,y=a*u,S=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*S,s[1]=(d+y)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+b)*_,s[9]=(m-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Us.set(s[0],s[1],s[2]).length(),l=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let c=1/o,h=1/l,u=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=zn,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(a)p=r/(o-r),x=o*r/(o-r);else if(l===zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===er)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=zn,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(a)p=1/(o-r),x=o/(o-r);else if(l===zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(l===er)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wl.prototype.isMatrix4=!0;var Wt=wl,Us=new U,Jn=new Wt,Em=new U(0,0,0),Tm=new U(1,1,1),ki=new U,sa=new U,Pn=new U,Xf=new Wt,qf=new Ze,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,Yf=new U,Fs=new Ze,wi=new Wt,ra=new U,Ur=new U,Rm=new U,Cm=new Ze,Zf=new U(1,0,0),$f=new U(0,1,0),Jf=new U(0,0,1),Kf={type:"added"},Pm={type:"removed"},Os={type:"childadded",child:null},vh={type:"childremoved",child:null},Mh=!0,bh=!0,Le=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Tn,n=new Ze,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(Zf,t)}rotateY(t){return this.rotateOnAxis($f,t)}rotateZ(t){return this.rotateOnAxis(Jf,t)}translateOnAxis(t,e){return Yf.copy(t).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zf,t)}translateY(t){return this.translateOnAxis($f,t)}translateZ(t){return this.translateOnAxis(Jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ur,ra,this.up):wi.lookAt(ra,Ur,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(wi),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),Os.child=t,this.dispatchEvent(Os),Os.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pm),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=t}};Le.DEFAULT_UP=new U(0,1,0);var Ae=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},us={h:0,s:0,l:0};function Sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Ru(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sh(o,r,t+1/3),this.g=Sh(o,r,t),this.b=Sh(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=p0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ce.workingToColorSpace(fn.copy(this),t),Math.round(ne(fn.r*255,0,255))*65536+Math.round(ne(fn.g*255,0,255))*256+Math.round(ne(fn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=vn){ce.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(us),Kn.s===0&&(Kn.h=us.h),us.s===0&&(us.h=Kn.h);let n=Yr(Kn.h,us.h,e),s=Yr(Kn.s,us.s,e),r=Yr(Kn.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new pt;pt.NAMES=p0;var no=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},io=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new U,Ei=new U,wh=new U,Ti=new U,zs=new U,Bs=new U,jf=new U,Eh=new U,Th=new U,Ah=new U,Rh=new me,Ch=new me,Ph=new me,ar=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ei.subVectors(n,e),wh.subVectors(t,e);let o=jn.dot(jn),l=jn.dot(Ei),a=jn.dot(wh),c=Ei.dot(Ei),h=Ei.dot(wh),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,p=(o*h-l*a)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,Ti)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ti.x),a.addScaledVector(o,Ti.y),a.addScaledVector(l,Ti.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ei.subVectors(t,e),jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;zs.subVectors(s,n),Bs.subVectors(r,n),Eh.subVectors(t,n);let a=zs.dot(Eh),c=Bs.dot(Eh);if(a<=0&&c<=0)return e.copy(n);Th.subVectors(t,s);let h=zs.dot(Th),u=Bs.dot(Th);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(zs,o);Ah.subVectors(t,r);let d=zs.dot(Ah),p=Bs.dot(Ah);if(p>=0&&d<=p)return e.copy(r);let x=d*c-a*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Bs,l);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return jf.subVectors(r,s),l=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(jf,l);let g=1/(m+x+f);return o=x*g,l=f*g,e.copy(n).addScaledVector(zs,o).addScaledVector(Bs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),aa.subVectors(this.max,Fr),ks.subVectors(t.a,Fr),Hs.subVectors(t.b,Fr),Vs.subVectors(t.c,Fr),!Ih(Dm,ks,Hs,Vs,aa)))return!1;Hi.subVectors(Hs,ks),Vi.subVectors(Vs,Hs),fs.subVectors(ks,Vs);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-fs.z,fs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,fs.z,0,-fs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-fs.y,fs.x,0];return Ih(e,ks,Hs,Vs,aa)?(la.crossVectors(Hi,Vi),e=[la.x,la.y,la.z],Ih(e,ks,Hs,Vs,aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,oa=new mi,ks=new U,Hs=new U,Vs=new U,Hi=new U,Vi=new U,fs=new U,Fr=new U,aa=new U,la=new U,ds=new U,Dm=[1,0,0,0,1,0,0,0,1];function Ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let l=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),a=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Ge=new U,ca=new it,Lm=0,fe=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pu(t,this.array)}};var lr=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nm=new mi,Or=new U,Dh=new U,Bn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Dh)),this.expandByPoint(Or.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,On=new Wt,Lh=new Le,Gs=new U,In=new mi,zr=new mi,hi=new U,ha=new U,ua=new U,ge=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sm(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,In.min),ua.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];zr.setFromBufferAttribute(l),this.morphTargetsRelative?(ha.addVectors(In.min,zr.min),ua.addVectors(In.max,zr.max),In.expandByPoint(ha),In.expandByPoint(ua)):(In.expandByPoint(zr.min),In.expandByPoint(zr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)hi.fromBufferAttribute(l,c),a&&(Gs.fromBufferAttribute(t,c),hi.add(Gs)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new U,a[D]=new U;let h=new U,u=new U,f=new U,d=new it,p=new it,x=new it,m=new U,g=new U;function v(D,A,I){c[D]=c[A]=c[I]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),l[D].add(m),l[A].add(m),l[I].add(m),a[D].add(g),a[A].add(g),a[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,A=b.length;D<A;++D){let I=b[D],N=I.start,O=I.count;for(let w=N,P=Math.min(t.count,N+O);w<P;w+=3)v(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let y=new U,S=new U,M=new U,_=new U;function E(D){M.fromBufferAttribute(s,D),_.copy(M);let A=l[D];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),S.crossVectors(_,A);let N=S.dot(a[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,N)}for(let D=0,A=n.count;D<A;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,l=new U,a=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,p=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new fe(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new U,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pu(t,this.data.array)}},Nh=new U,Fm=new U,Om=new Zt,Mn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nh.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Om.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zm=0,ei=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Ki,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Br=new U,Xs=new U,qs=new U,Ys=new it,kr=new it,m0=new Wt,fa=new U,Hr=new U,da=new U,td=new it,Uh=new it,ed=new it,ro=class extends Le{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new so(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new hr(n,3,0,!1)),Ws.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new it(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),m0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;pa(fa.set(-.5,-.5,0),qs,o,Xs,s,r),pa(Hr.set(.5,-.5,0),qs,o,Xs,s,r),pa(da.set(.5,.5,0),qs,o,Xs,s,r),td.set(0,0),Uh.set(1,0),ed.set(1,1);let l=t.ray.intersectTriangle(fa,Hr,da,!1,Br);if(l===null&&(pa(Hr.set(-.5,.5,0),qs,o,Xs,s,r),Uh.set(0,1),l=t.ray.intersectTriangle(fa,da,Hr,!1,Br),l===null))return;let a=t.ray.origin.distanceTo(Br);a<t.near||a>t.far||e.push({distance:a,point:Br.clone(),uv:ar.getInterpolation(Br,fa,Hr,da,td,Uh,ed,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function pa(i,t,e,n,s,r){Ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*Ys.x-s*Ys.y,kr.y=s*Ys.x+r*Ys.y):kr.copy(Ys),i.copy(t),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(m0)}var Ri=new U,Fh=new U,ma=new U,ga=new U,Pi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fh.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),l=ga.dot(this.direction),a=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*a-l,f=o*l-a,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-p?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-a),r),d=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),d=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector(ma,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(a),S=Math.abs(c),M=Math.abs(h),_,E,D,A,I,N,O,w,P,F,z,V;if(y>=S&&y>=M?(D=a,N=u,P=p,V=g,a>=0?(_=c,E=h,A=f,I=d,O=x,w=m,F=v,z=b):(_=h,E=c,A=d,I=f,O=m,w=x,F=b,z=v)):S>=M?(D=c,N=f,P=x,V=v,c>=0?(_=h,E=a,A=d,I=u,O=m,w=p,F=b,z=g):(_=a,E=h,A=u,I=d,O=p,w=m,F=g,z=b)):(D=h,N=d,P=m,V=b,h>=0?(_=a,E=c,A=u,I=f,O=p,w=x,F=g,z=v):(_=c,E=a,A=f,I=u,O=x,w=p,F=v,z=g)),D===0)return null;let G=_/D,Q=E/D,at=1/D,ht=A-G*N,Ft=I-Q*N,tt=O-G*P,ut=w-Q*P,Rt=F-G*V,Nt=z-Q*V,Mt=Rt*ut-Nt*tt,nt=ht*Nt-Ft*Rt,$t=tt*Ft-ut*ht;if(s){if(Mt<0||nt<0||$t<0)return null}else if((Mt<0||nt<0||$t<0)&&(Mt>0||nt>0||$t>0))return null;let zt=Mt+nt+$t;if(zt===0)return null;let jt=at*(Mt*N+nt*P+$t*V);return(zt>0?jt<0:jt>0)?null:this.at(jt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new Wt,ps=new Pi,xa=new Bn,id=new U,_a=new U,ya=new U,va=new U,sd=new U,rd=new U,od=new U,Ma=new it,ba=new it,Sa=new it,Oh=new me,wa=new me,ad=new U,Ea=new U,ve=class extends Le{constructor(t=new ge,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(Oh.fromBufferAttribute(o[c],e),l?wa.addScaledVector(Oh,u):wa.addScaledVector(Oh.sub(n),u))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(xa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(xa,id)===null||ps.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),ps.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let M=l.getX(y),_=l.getX(y+1),E=l.getX(y+2);s=Ta(this,g,t,n,c,h,u,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=l.getX(m),b=l.getX(m+1),y=l.getX(m+2);s=Ta(this,o,t,n,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,S=b;y<S;y+=3){let M=y,_=y+1,E=y+2;s=Ta(this,g,t,n,c,h,u,M,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,y=m+2;s=Ta(this,o,t,n,c,h,u,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bm(i,t,e,n,s,r,o,l){let a;if(t.side===rn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Ji,l),a===null)return null;Ea.copy(l),Ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",a,ya),i.getVertexAttribute("position",c,va);let h=Bm(i,t,e,n,_a,ya,va,ad);if(h){let u=new U;ar.getBarycoord(ad,_a,ya,va,u),s&&(i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",a,ba),i.getVertexAttribute("uv",c,Sa),h.uv=new it().addScaledVector(Ma,u.x).addScaledVector(ba,u.y).addScaledVector(Sa,u.z)),r&&(i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",a,ba),i.getVertexAttribute("uv1",c,Sa),h.uv1=new it().addScaledVector(Ma,u.x).addScaledVector(ba,u.y).addScaledVector(Sa,u.z)),o&&(i.getVertexAttribute("normal",l,sd),i.getVertexAttribute("normal",a,rd),i.getVertexAttribute("normal",c,od),h.normal=new U().addScaledVector(sd,u.x).addScaledVector(rd,u.y).addScaledVector(od,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new U,materialIndex:0};ar.getNormal(_a,ya,va,f.normal),h.face=f,h.barycoord=u}return h}var xs=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Oe,h=Oe,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Wt,ld=new Wt,Aa=[],cd=new mi,km=new Wt,Vr=new ve,Gr=new Bn,kn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),cd.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Gr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),ld.multiplyMatrices(n,Zs),Vr.matrixWorld=ld,Vr.raycast(t,Aa);for(let o=0,l=Aa.length;o<l;o++){let a=Aa[o];a.instanceId=r,a.object=this,e.push(a)}Aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(s*this.count),s,this.count,Cl,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new Bn,Hm=new it(.5,.5),Ra=new U,Wi=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,g-p,S-v).normalize(),s[1].setComponents(c+o,d+h,g+p,S+v).normalize(),s[2].setComponents(c+l,d+u,g+x,S+b).normalize(),s[3].setComponents(c-l,d-u,g-x,S-b).normalize(),n)s[4].setComponents(a,f,m,y).normalize(),s[5].setComponents(c-a,d-f,g-m,S-y).normalize();else if(s[4].setComponents(c-a,d-f,g-m,S-y).normalize(),e===zn)s[5].setComponents(c+a,d+f,g+m,S+y).normalize();else if(e===er)s[5].setComponents(a,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=Hm.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new Wt,Qa=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dr=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new U,el=new U,ud=new Wt,Wr=new Pi,Ca=new Bn,zh=new U,fd=new U,nl=class extends Le{constructor(t=new ge,e=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)tl.fromBufferAttribute(e,s-1),el.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=tl.distanceTo(el);t.setAttribute("lineDistance",new Kt(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;ud.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(ud);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),b=Pa(this,t,Wr,a,g,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=Pa(this,t,Wr,a,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Pa(this,t,Wr,a,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Pa(this,t,Wr,a,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Pa(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(tl.fromBufferAttribute(l,s),el.fromBufferAttribute(l,r),e.distanceSqToSegment(tl,el,zh,fd)>n)return;zh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:fd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dd=new U,pd=new U,oo=class extends nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dd.fromBufferAttribute(e,s),pd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dd.distanceTo(pd);t.setAttribute("lineDistance",new Kt(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var il=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new Wt,Yh=new Pi,Ia=new Bn,Da=new U,ao=class extends Le{constructor(t=new ge,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;md.copy(s).invert(),Yh.copy(t.ray).applyMatrix4(md);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Da.fromBufferAttribute(u,m),gd(Da,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Da.fromBufferAttribute(u,p),gd(Da,p,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function gd(i,t,e,n,s,r,o){let l=Yh.distanceSqToPoint(i);if(l<e){let a=new U;Yh.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lo=class extends Sn{constructor(t=[],e=Di,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends Sn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Sn{constructor(t,e,n=ri,s,r,o,l=Oe,a=Oe,c,h=pi,u=1){if(h!==pi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends ii{constructor(t,e=ri,n=Di,s,r,o=Oe,l=Oe,a,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},uo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(x,m,g,v,b,y,S,M,_,E,D){let A=y/_,I=S/E,N=y/2,O=S/2,w=M/2,P=_+1,F=E+1,z=0,V=0,G=new U;for(let Q=0;Q<F;Q++){let at=Q*I-O;for(let ht=0;ht<P;ht++){let Ft=ht*A-N;G[x]=Ft*v,G[m]=at*b,G[g]=w,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(ht/_),u.push(1-Q/E),z+=1}}for(let Q=0;Q<E;Q++)for(let at=0;at<_;at++){let ht=f+at+P*Q,Ft=f+at+P*(Q+1),tt=f+(at+1)+P*(Q+1),ut=f+(at+1)+P*Q;a.push(ht,Ft,ut),a.push(Ft,tt,ut),V+=6}l.addGroup(d,V,D),d+=V,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ii=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new U,h=new it;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function v(){let y=new U,S=new U,M=0,_=(e-t)/n;for(let E=0;E<=r;E++){let D=[],A=E/r,I=A*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,w=O*a+l,P=Math.sin(w),F=Math.cos(w);S.x=I*P,S.y=-A*n+m,S.z=I*F,u.push(S.x,S.y,S.z),y.set(P,_,F).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-A),D.push(p++)}x.push(D)}for(let E=0;E<s;E++)for(let D=0;D<r;D++){let A=x[D][E],I=x[D+1][E],N=x[D+1][E+1],O=x[D][E+1];(t>0||D!==0)&&(h.push(A,I,O),M+=3),(e>0||D!==r-1)&&(h.push(I,N,O),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let S=p,M=new it,_=new U,E=0,D=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let w=N/s*a+l,P=Math.cos(w),F=Math.sin(w);_.x=D*F,_.y=m*A,_.z=D*P,u.push(_.x,_.y,_.z),f.push(0,A,0),M.x=P*.5+.5,M.y=F*.5*A+.5,d.push(M.x,M.y),p++}for(let N=0;N<s;N++){let O=S+N,w=I+N;y===!0?h.push(w,w+1,O):h.push(w+1,w,O),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xi=class i extends gi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fo=class i extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new U,y=new U,S=new U;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],y),d(e[M+2],S),a(b,y,S,v)}function a(v,b,y,S){let M=S+1,_=[];for(let E=0;E<=M;E++){_[E]=[];let D=v.clone().lerp(y,E/M),A=b.clone().lerp(y,E/M),I=M-E;for(let N=0;N<=I;N++)N===0&&E===M?_[E][N]=D:_[E][N]=D.clone().lerp(A,N/I)}for(let E=0;E<M;E++)for(let D=0;D<2*(M-E)-1;D++){let A=Math.floor(D/2);D%2===0?(f(_[E][A+1]),f(_[E+1][A]),f(_[E][A])):(f(_[E][A+1]),f(_[E+1][A+1]),f(_[E+1][A]))}}function c(v){let b=new U;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new U;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;o.push(y,1-S)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],S=o[v+4],M=Math.max(b,y,S),_=Math.min(b,y,S);M>.9&&_<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let v=new U,b=new U,y=new U,S=new U,M=new it,_=new it,E=new it;for(let D=0,A=0;D<r.length;D+=9,A+=6){v.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),M.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),E.set(o[A+4],o[A+5]),S.copy(v).add(b).add(y).divideScalar(3);let I=m(S);x(M,A+0,v,I),x(_,A+2,b,I),x(E,A+4,y,I)}}function x(v,b,y,S){S<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new it:new U);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],l=new U,a=new Wt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(a.makeRotationAxis(l,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Iu(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,d*=h,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var xd=new U,_d=new U,Bh=new Iu,kh=new Iu,Hh=new Iu,mr=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),c=_d);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),kh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Hh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),kh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bh.calc(a),kh.calc(a),Hh.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Vm(i,t){let e=1-i;return e*e*t}function Gm(i,t){return 2*(1-i)*i*t}function Wm(i,t){return i*i*t}function Zr(i,t,e,n){return Vm(i,t)+Gm(i,e)+Wm(i,n)}function Xm(i,t){let e=1-i;return e*e*e*t}function qm(i,t){let e=1-i;return 3*e*e*i*t}function Ym(i,t){return 3*(1-i)*i*i*t}function Zm(i,t){return i*i*i*t}function $r(i,t,e,n,s){return Xm(i,t)+qm(i,e)+Ym(i,n)+Zm(i,s)}var po=class extends Dn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set($r(t,s.x,r.x,o.x,l.x),$r(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends Dn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set($r(t,s.x,r.x,o.x,l.x),$r(t,s.y,r.y,o.y,l.y),$r(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends Dn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends Dn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Dn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Dn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(yd(l,a.x,c.x,h.x,u.x),yd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Zh=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:mr,CubicBezierCurve:po,CubicBezierCurve3:rl,EllipseCurve:pr,LineCurve:mo,LineCurve3:ol,QuadraticBezierCurve:go,QuadraticBezierCurve3:al,SplineCurve:xo}),ll=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_s=class extends ll{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new po(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new pr(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gr=class extends _s{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _s().fromJSON(s))}return this}};function $m(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=g0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=tg(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<l&&(l=d),p<a&&(a=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return _o(r,o,e,l,a,c,0),o}function g0(i,t,e,n,s){let r;if(s===ug(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vd(o/n|0,i[o],i[o+1],r);return r&&xr(r,r.next)&&(vo(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Km(i,n,s,r):Jm(i)){t.push(a.i,i.i,c.i),vo(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=jm(ys(i),t),_o(i,t,e,n,s,r,2)):o===2&&Qm(i,t,e,n,s,r):_o(ys(i),t,e,n,s,r,1);break}}}function Jm(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),d=Math.max(l,a,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Xr(s,l,r,a,o,c,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Km(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Fe(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(l,a,c),p=Math.min(h,u,f),x=Math.max(l,a,c),m=Math.max(h,u,f),g=$h(d,p,t,e,n),v=$h(x,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Xr(l,h,a,u,c,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Xr(l,h,a,u,c,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Xr(l,h,a,u,c,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Xr(l,h,a,u,c,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xr(n,s)&&_0(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),vo(e),vo(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function Qm(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&lg(o,l)){let a=y0(o,l);o=ys(o,o.next),a=ys(a,a.next),_o(o,t,e,n,s,r,0),_o(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function tg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=g0(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(ag(c))}s.sort(eg);for(let r=0;r<s.length;r++)e=ng(s[r],e);return e}function eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ng(i,t){let e=ig(i,t);if(!e)return t;let n=y0(e,i);return ys(n,n.next),ys(e,e.next)}function ig(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&x0(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&sg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function sg(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function rg(i,t,e,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,og(s)}function og(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ag(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function x0(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Xr(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&x0(i,t,e,n,s,r,o,l)}function lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cg(i,t)&&(yo(i,t)&&yo(t,i)&&hg(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||xr(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function _0(i,t,e,n){let s=Na(Fe(i,t,e)),r=Na(Fe(i,t,n)),o=Na(Fe(e,n,i)),l=Na(Fe(e,n,t));return!!(s!==r&&o!==l||s===0&&La(i,e,t)||r===0&&La(i,n,t)||o===0&&La(e,i,n)||l===0&&La(e,t,n))}function La(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Na(i){return i>0?1:i<0?-1:0}function cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function y0(i,t){let e=Jh(i.i,i.x,i.y),n=Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vd(i,t,e,n){let s=Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ug(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kh=class{static triangulate(t,e,n=2){return $m(t,e,n)}},gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Md(t),bd(n,t);let o=t.length;e.forEach(Md);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,bd(n,e[a]);let l=Kh.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mo=class i extends ge{constructor(t=new gr([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:fg,b,y=!1,S,M,_,E;if(g){b=g.getSpacedPoints(h),y=!0,f=!1;let J=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,J),M=new U,_=new U,E=new U}f||(m=0,d=0,p=0,x=0);let D=l.extractPoints(c),A=D.shape,I=D.holes;!gs.isClockWise(A)&&(A=A.reverse());for(let J=0,gt=I.length;J<gt;J++){let ft=I[J];gs.isClockWise(ft)&&(I[J]=ft.reverse())}function O(J){let ft=10000000000000001e-36,Tt=J[0];for(let _t=1;_t<=J.length;_t++){let qt=_t%J.length,Pt=J[qt],se=Pt.x-Tt.x,Jt=Pt.y-Tt.y,ue=se*se+Jt*Jt,k=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ne=ft*k*k;if(ue<=Ne){J.splice(qt,1),_t--;continue}Tt=Pt}}O(A),I.forEach(O);let w=I.length,P=A;for(let J=0;J<w;J++){let gt=I[J];A=A.concat(gt)}function F(J,gt,ft){return gt||Vt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(gt,ft)}let z=A.length;function V(J,gt,ft){let Tt,_t,qt,Pt=J.x-gt.x,se=J.y-gt.y,Jt=ft.x-J.x,ue=ft.y-J.y,k=Pt*Pt+se*se,Ne=Pt*ue-se*Jt;if(Math.abs(Ne)>Number.EPSILON){let ie=Math.sqrt(k),de=Math.sqrt(Jt*Jt+ue*ue),mt=gt.x-se/ie,Qt=gt.y+Pt/ie,Ot=ft.x-ue/de,Ht=ft.y+Jt/de,L=((Ot-mt)*ue-(Ht-Qt)*Jt)/(Pt*ue-se*Jt);Tt=mt+Pt*L-J.x,_t=Qt+se*L-J.y;let R=Tt*Tt+_t*_t;if(R<=2)return new it(Tt,_t);qt=Math.sqrt(R/2)}else{let ie=!1;Pt>Number.EPSILON?Jt>Number.EPSILON&&(ie=!0):Pt<-Number.EPSILON?Jt<-Number.EPSILON&&(ie=!0):Math.sign(se)===Math.sign(ue)&&(ie=!0),ie?(Tt=-se,_t=Pt,qt=Math.sqrt(k)):(Tt=Pt,_t=se,qt=Math.sqrt(k/2))}return new it(Tt/qt,_t/qt)}let G=[];for(let J=0,gt=P.length,ft=gt-1,Tt=J+1;J<gt;J++,ft++,Tt++)ft===gt&&(ft=0),Tt===gt&&(Tt=0),G[J]=V(P[J],P[ft],P[Tt]);let Q=[],at,ht=G.concat();for(let J=0,gt=w;J<gt;J++){let ft=I[J];at=[];for(let Tt=0,_t=ft.length,qt=_t-1,Pt=Tt+1;Tt<_t;Tt++,qt++,Pt++)qt===_t&&(qt=0),Pt===_t&&(Pt=0),at[Tt]=V(ft[Tt],ft[qt],ft[Pt]);Q.push(at),ht=ht.concat(at)}let Ft;if(m===0)Ft=gs.triangulateShape(P,I);else{let J=[],gt=[];for(let ft=0;ft<m;ft++){let Tt=ft/m,_t=d*Math.cos(Tt*Math.PI/2),qt=p*Math.sin(Tt*Math.PI/2)+x;for(let Pt=0,se=P.length;Pt<se;Pt++){let Jt=F(P[Pt],G[Pt],qt);nt(Jt.x,Jt.y,-_t),Tt===0&&J.push(Jt)}for(let Pt=0,se=w;Pt<se;Pt++){let Jt=I[Pt];at=Q[Pt];let ue=[];for(let k=0,Ne=Jt.length;k<Ne;k++){let ie=F(Jt[k],at[k],qt);nt(ie.x,ie.y,-_t),Tt===0&&ue.push(ie)}Tt===0&&gt.push(ue)}}Ft=gs.triangulateShape(J,gt)}let tt=Ft.length,ut=p+x;for(let J=0;J<z;J++){let gt=f?F(A[J],ht[J],ut):A[J];y?(_.copy(S.normals[0]).multiplyScalar(gt.x),M.copy(S.binormals[0]).multiplyScalar(gt.y),E.copy(b[0]).add(_).add(M),nt(E.x,E.y,E.z)):nt(gt.x,gt.y,0)}for(let J=1;J<=h;J++)for(let gt=0;gt<z;gt++){let ft=f?F(A[gt],ht[gt],ut):A[gt];y?(_.copy(S.normals[J]).multiplyScalar(ft.x),M.copy(S.binormals[J]).multiplyScalar(ft.y),E.copy(b[J]).add(_).add(M),nt(E.x,E.y,E.z)):nt(ft.x,ft.y,u/h*J)}for(let J=m-1;J>=0;J--){let gt=J/m,ft=d*Math.cos(gt*Math.PI/2),Tt=p*Math.sin(gt*Math.PI/2)+x;for(let _t=0,qt=P.length;_t<qt;_t++){let Pt=F(P[_t],G[_t],Tt);nt(Pt.x,Pt.y,u+ft)}for(let _t=0,qt=I.length;_t<qt;_t++){let Pt=I[_t];at=Q[_t];for(let se=0,Jt=Pt.length;se<Jt;se++){let ue=F(Pt[se],at[se],Tt);y?nt(ue.x,ue.y+b[h-1].y,b[h-1].x+ft):nt(ue.x,ue.y,u+ft)}}}Rt(),Nt();function Rt(){let J=s.length/3;if(f){let gt=0,ft=z*gt;for(let Tt=0;Tt<tt;Tt++){let _t=Ft[Tt];$t(_t[2]+ft,_t[1]+ft,_t[0]+ft)}gt=h+m*2,ft=z*gt;for(let Tt=0;Tt<tt;Tt++){let _t=Ft[Tt];$t(_t[0]+ft,_t[1]+ft,_t[2]+ft)}}else{for(let gt=0;gt<tt;gt++){let ft=Ft[gt];$t(ft[2],ft[1],ft[0])}for(let gt=0;gt<tt;gt++){let ft=Ft[gt];$t(ft[0]+z*h,ft[1]+z*h,ft[2]+z*h)}}n.addGroup(J,s.length/3-J,0)}function Nt(){let J=s.length/3,gt=0;Mt(P,gt),gt+=P.length;for(let ft=0,Tt=I.length;ft<Tt;ft++){let _t=I[ft];Mt(_t,gt),gt+=_t.length}n.addGroup(J,s.length/3-J,1)}function Mt(J,gt){let ft=J.length;for(;--ft>=0;){let Tt=ft,_t=ft-1;_t<0&&(_t=J.length-1);for(let qt=0,Pt=h+m*2;qt<Pt;qt++){let se=z*qt,Jt=z*(qt+1),ue=gt+Tt+se,k=gt+_t+se,Ne=gt+_t+Jt,ie=gt+Tt+Jt;zt(ue,k,Ne,ie)}}}function nt(J,gt,ft){a.push(J),a.push(gt),a.push(ft)}function $t(J,gt,ft){jt(J),jt(gt),jt(ft);let Tt=s.length/3,_t=v.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);oe(_t[0]),oe(_t[1]),oe(_t[2])}function zt(J,gt,ft,Tt){jt(J),jt(gt),jt(Tt),jt(gt),jt(ft),jt(Tt);let _t=s.length/3,qt=v.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);oe(qt[0]),oe(qt[1]),oe(qt[3]),oe(qt[1]),oe(qt[2]),oe(qt[3])}function jt(J){s.push(a[J*3+0]),s.push(a[J*3+1]),s.push(a[J*3+2])}function oe(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zh[s.type]().fromJSON(s)),new i(n,t.options)}},fg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(l,a),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new it(o,1-a),new it(c,1-u),new it(f,1-p),new it(x,1-g)]:[new it(l,1-a),new it(h,1-u),new it(d,1-p),new it(m,1-g)]}};function dg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vs=class i extends fo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bo=class i extends ge{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new U,f=new it,d=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*s,y=Math.sin(b),S=Math.cos(b);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*y,u.y=t[M].y,u.z=t[M].x*S,o.push(u.x,u.y,u.z),f.x=v/e,f.y=M/(t.length-1),l.push(f.x,f.y);let _=a[3*M+0]*y,E=a[3*M+1],D=a[3*M+0]*S;c.push(_,E,D)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,S=y,M=y+t.length,_=y+t.length+1,E=y+1;r.push(S,M,E),r.push(_,E,M)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var sn=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(b/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let v=0;v<l;v++){let b=v+c*g,y=v+c*(g+1),S=v+1+c*(g+1),M=v+1+c*g;d.push(b,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ms=class i extends ge{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],u=t,f=(e-t)/s,d=new U,p=new it;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),a.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,b=v,y=v+n+1,S=v+n+2,M=v+1;l.push(b,y,M),l.push(y,S,M)}}this.setIndex(l),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vn=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,y=o+b*l,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),_=0;g===0&&o===0?_=.5/e:g===n&&a===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let D=E/e,A=s+D*r;u.x=-M*Math.cos(A),u.y=S,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(D+_,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],S=h[g+1][v],M=h[g+1][v+1];(g!==0||o>0)&&d.push(b,y,M),(g!==n-1||a<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},So=class i extends fo{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bs=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let x=0;x<=n;x++){let m=o+x/n*l;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;a.push(g,v,y),a.push(v,b,y)}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sd(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var uc={clone:Cs,merge:dn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cl=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hl=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,l=2*e-n;break;case qh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,a=2*n-e;break;case qh:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let S=0;S!==l;++S)r[S]=g*o[h+S]+v*o[c+S]+b*o[a+S]+y*o[u+S];return r}},dl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},pl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ml=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==l;++m)r[m]=o[c+m]*x+o[a+m]*p;return r}let f=l*2,d=t-1;for(let p=0;p!==l;++p){let x=o[c+p],m=o[a+p],g=d*f+p*2,v=u[g],b=u[g+1],y=t*f+p*2,S=h[y],M=h[y+1],_=_g(n,e,v,S,s);r[p]=v0(_,x,b,M,m)}return r}};function v0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _g(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=v0(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=xg(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ua(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case Gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ua(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ua(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Vt("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Vt("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&om(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=$a;var qi=class extends Ln{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Jr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="color";var xl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="number";var _l=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-l,o,c,a);return r}},wo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},M0=new vl,Ml=class{constructor(t){this.manager=t!==void 0?t:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},To=class extends Eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new Wt,Td=new U,Ad=new U,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fa=new U,Oa=new Ze,ui=new U,Ao=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fa,Oa,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new U,Rd=new it,Cd=new it,bn=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ss=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends bl{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,Ks=1,yr=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new bn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new bn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let l=new bn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let a=new bn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let c=new bn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ro=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=yg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function yg(){this._document.hidden===!1&&this.reset()}var Lu="\\[\\]\\.:\\/",vg=new RegExp("["+Lu+"]","g"),Nu="[^"+Lu+"]",Mg="[^"+Lu.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Tg=new RegExp("^"+bg+Sg+wg+Eg+"$"),Ag=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Qh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(t){let e=Tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(e.objectIndex)||za.includes(s)||za.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Qh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m2=new Float32Array(1);var Pd=new Wt,Co=class{constructor(t,e,n=0,s=1/0){this.ray=new Pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(Id),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(Id),n}};function Id(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)tu(r[o],t,e,!0)}}var vr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ku=class ku{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ku.prototype.isMatrix2=!0;var eu=ku;var Po=class extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uu(i,t,e,n){let s=Rg(n);switch(e){case Mu:return i*t;case Cl:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Lo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case zl:case kl:case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Oo:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(i){switch(i){case An:case xu:return{byteLength:1,components:1};case br:case _u:case En:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case ri:case Tl:case wn:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function G0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lg(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E1=`#ifdef USE_ANISOTROPY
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
#endif`,T1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,I1=`uniform sampler2D dfgLUT;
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
}`,D1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,J1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform float backgroundBlurriness;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,o_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:Fg,alphamap_pars_fragment:Og,alphatest_fragment:zg,alphatest_pars_fragment:Bg,aomap_fragment:kg,aomap_pars_fragment:Hg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:jg,color_fragment:Qg,color_pars_fragment:t1,color_pars_vertex:e1,color_vertex:n1,common:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:a1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:h1,envmap_fragment:u1,envmap_common_pars_fragment:f1,envmap_pars_fragment:d1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:E1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:x1,fog_fragment:_1,fog_pars_fragment:y1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:M1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:S1,lights_pars_begin:w1,lights_toon_fragment:T1,lights_toon_pars_fragment:A1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:P1,lights_physical_pars_fragment:I1,lights_fragment_begin:D1,lights_fragment_maps:L1,lights_fragment_end:N1,lightprobes_pars_fragment:U1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:B1,map_fragment:k1,map_pars_fragment:H1,map_particle_fragment:V1,map_particle_pars_fragment:G1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:$1,morphtarget_vertex:J1,normal_fragment_begin:K1,normal_fragment_maps:j1,normal_pars_fragment:Q1,normal_pars_vertex:tx,normal_vertex:ex,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:rx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:hx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:_x,skinbase_vertex:yx,skinning_pars_vertex:vx,skinning_vertex:Mx,skinnormal_vertex:bx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Rx,uv_pars_fragment:Cx,uv_pars_vertex:Px,uv_vertex:Ix,worldpos_vertex:Dx,background_vert:Lx,background_frag:Nx,backgroundCube_vert:Ux,backgroundCube_frag:Fx,cube_vert:Ox,cube_frag:zx,depth_vert:Bx,depth_frag:kx,distance_vert:Hx,distance_frag:Vx,equirect_vert:Gx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:Zx,meshlambert_vert:$x,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:o_,points_vert:a_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:f_},Vo=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Es});r.uniforms.tEquirect.value=e;let o=new ve(s,r),l=e.minFilter;return e.minFilter===As&&(e.minFilter=en),new yr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new ve(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(i,t,e){return new Vo(i,{minFilter:As,generateMipmaps:t,type:En,colorSpace:Kr,depthBuffer:e})}function Tr(i,t,e){return new $e({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:rn,blending:Es,depthTest:!1,depthWrite:!1})}function b0(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S0(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d_=256,w0=256,p_=512,Gu=class{constructor(t){this._cubeMapGenerator=new pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Bo(6/r),16),d_),l=Math.min(2*o,w0),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=mc(o,!1,!1),n.texture.minFilter=en);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=m_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bo(s),w0),p_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function m_(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Mi={basic:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:dn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:dn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:dn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new pt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:dn([Et.points,Et.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:dn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:dn([Et.common,Et.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:dn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:dn([Et.sprite,Et.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:dn([Et.common,Et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:dn([Et.lights,Et.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Mi.physical={uniforms:dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var fc={r:0,b:0,g:0},g_=new Wt,W0=new Zt;W0.set(-1,0,0,0,1,0,0,0,1);function x_(i,t,e,n,s,r){let o=new pt(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Di||_===ji||_===Io||_===Do)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(S):M=t.get(M)}return M}function m(S){let M=S.background,_=d.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(S,_));let E=S.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==E){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Gu(i)),_.renderTarget=p.fromTexture(M,E,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(S){let M=!1,_=x(S);_===null?b(o,l):_&&_.isColor&&(b(_,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new ve(new Hn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Cs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(W0),c.material.toneMapped=ce.getTransfer(_.colorSpace)!==be,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(a===void 0&&(a=new ve(new sn(2,2),new $e({name:"BackgroundMaterial",uniforms:Cs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=_,a.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,a.material.toneMapped=ce.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),a.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function b(S,M){S.getRGB(fc,Du(i)),e.buffers.color.setClear(fc.r,fc.g,fc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,b(o,l)},render:g,addToRenderList:v,dispose:y}}function __(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(I,N,O,w,P){let F=!1,z=u(I,w,O,N);r!==z&&(r=z,c(r.object)),F=d(I,w,O,P),F&&p(I,w,O,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(I,N,O,w),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function a(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,N,O,w){let P=w.wireframe===!0,F=n[N.id];F===void 0&&(F={},n[N.id]=F);let z=I.isInstancedMesh===!0?I.id:0,V=F[z];V===void 0&&(V={},F[z]=V);let G=V[O.id];G===void 0&&(G={},V[O.id]=G);let Q=G[P];return Q===void 0&&(Q=f(a()),G[P]=Q),Q}function f(I){let N=[],O=[],w=[];for(let P=0;P<e;P++)N[P]=0,O[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:w,object:I,attributes:{},index:null}}function d(I,N,O,w){let P=r.attributes,F=N.attributes,z=0,V=O.getAttributes();for(let G in V)if(V[G].location>=0){let at=P[G],ht=F[G];if(ht===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),at===void 0||at.attribute!==ht||ht&&at.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==w}function p(I,N,O,w){let P={},F=N.attributes,z=0,V=O.getAttributes();for(let G in V)if(V[G].location>=0){let at=F[G];at===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let ht={};ht.attribute=at,at&&at.data&&(ht.data=at.data),P[G]=ht,z++}r.attributes=P,r.attributesNum=z,r.index=w}function x(){let I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let O=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;O[I]=1,w[I]===0&&(i.enableVertexAttribArray(I),w[I]=1),P[I]!==N&&(i.vertexAttribDivisor(I,N),P[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let O=0,w=N.length;O<w;O++)N[O]!==I[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function b(I,N,O,w,P,F,z){z===!0?i.vertexAttribIPointer(I,N,O,P,F):i.vertexAttribPointer(I,N,O,w,P,F)}function y(I,N,O,w){x();let P=w.attributes,F=O.getAttributes(),z=N.defaultAttributeValues;for(let V in F){let G=F[V];if(G.location>=0){let Q=P[V];if(Q===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let at=Q.normalized,ht=Q.itemSize,Ft=t.get(Q);if(Ft===void 0)continue;let tt=Ft.buffer,ut=Ft.type,Rt=Ft.bytesPerElement,Nt=ut===i.INT||ut===i.UNSIGNED_INT||Q.gpuType===Tl;if(Q.isInterleavedBufferAttribute){let Mt=Q.data,nt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,$t=Q.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,Mt.meshPerAttribute);I.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let zt=0;zt<G.locationSize;zt++)b(G.location+zt,ht/G.locationSize,ut,at,nt*Rt,($t+ht/G.locationSize*zt)*Rt,Nt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<G.locationSize;Mt++)g(G.location+Mt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<G.locationSize;Mt++)m(G.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<G.locationSize;Mt++)b(G.location+Mt,ht/G.locationSize,ut,at,ht*Rt,ht/G.locationSize*Mt*Rt,Nt)}}else if(z!==void 0){let at=z[V];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(G.location,at);break;case 3:i.vertexAttrib3fv(G.location,at);break;case 4:i.vertexAttrib4fv(G.location,at);break;default:i.vertexAttrib1fv(G.location,at)}}}}v()}function S(){D();for(let I in n){let N=n[I];for(let O in N){let w=N[O];for(let P in w){let F=w[P];for(let z in F)h(F[z].object),delete F[z];delete w[P]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let O in N){let w=N[O];for(let P in w){let F=w[P];for(let z in F)h(F[z].object),delete F[z];delete w[P]}}delete n[I.id]}function _(I){for(let N in n){let O=n[N];for(let w in O){let P=O[w];if(P[I.id]===void 0)continue;let F=P[I.id];for(let z in F)h(F[z].object),delete F[z];delete P[I.id]}}}function E(I){for(let N in n){let O=n[N],w=I.isInstancedMesh===!0?I.id:0,P=O[w];if(P!==void 0){for(let F in P){let z=P[F];for(let V in z)h(z[V].object),delete z[V];delete P[F]}delete O[w],Object.keys(O).length===0&&delete n[N]}}}function D(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function y_(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function v_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==oi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let E=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==An&&_!==wn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function M_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,l=new Zt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=g.clippingState||null;a.value=y,y=h(p,f,b,d);for(let S=0;S!==b;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=a.value,p!==!0||m===null){let g=d+x*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=d;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(v,l),o.normal.toArray(m,y),m[y+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var E0=256,b_=3,S_=20,X0=256,q0=16,w_=3,E_=new U,T_=new pt,gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=E_}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,d=a.autoClearDepth,p=a.autoClearStencil,x=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(t.background=a.getClearColor(T_));let m=new yr(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(E0,Bo(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===ji?this._setSize(t.image.length===0?E0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mc(t,!1,!1),n=Math.log2(t)-b_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/q0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-w_)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(X0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function A_(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${X0}u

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
	`)}function R_(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:q0}},`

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
	`)}function C_(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S_}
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
	`)}function P_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Io||d===Do)if(t.has(f)){let p=t.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Vo(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Io||d===Do,x=d===Di||d===ji;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new gc(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||x&&v&&a(v)?(n===null&&(n=new gc(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,d){return d===Io?f.mapping=Di:d===Do&&(f.mapping=ji),f}function a(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function I_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?cr:lr,y=new b(Math.ceil(v/3)*6,1),S=y.array;if(x!==null){let _=x.array;g=x.version;for(let E=0,D=0;E<v;E+=3){let A=_[E+0],I=_[E+1],N=_[E+2];S[D++]=A,S[D++]=I,S[D++]=I,S[D++]=N,S[D++]=N,S[D++]=A}}else{g=m.version;for(let _=0,E=0;_<v;_+=3){let D=_+0,A=_+1,I=_+2;S[E++]=D,S[E++]=A,S[E++]=A,S[E++]=I,S[E++]=I,S[E++]=D}}y.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&a(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function L_(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,t,e){let n=new WeakMap,s=new me;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let D=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=l.attributes.position.count*b,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*u),_=new eo(M,y,S,u);_.type=wn,_.needsUpdate=!0;let E=b*4;for(let A=0;A<u;A++){let I=m[A],N=g[A],O=v[A],w=y*S*4*A;for(let P=0;P<I.count;P++){let F=P*E;d===!0&&(s.fromBufferAttribute(I,P),M[w+F+0]=s.x,M[w+F+1]=s.y,M[w+F+2]=s.z,M[w+F+3]=0),p===!0&&(s.fromBufferAttribute(N,P),M[w+F+4]=s.x,M[w+F+5]=s.y,M[w+F+6]=s.z,M[w+F+7]=0),x===!0&&(s.fromBufferAttribute(O,P),M[w+F+8]=s.x,M[w+F+9]=s.y,M[w+F+10]=s.z,M[w+F+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new it(y,S)},n.set(l,f),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function F_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var O_={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function z_(i,t,e,n,s,r){let o=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new ge;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ve(h,u),d=new Ss(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],y=!1,S=performance.now();this.setSize=function(M,_){o.setSize(M,_),l!==null&&l.setSize(M,_),a!==null&&a.setSize(M,_);for(let E=0;E<b.length;E++){let D=b[E];D.setSize&&D.setSize(M,_)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let _=o.width,E=o.height;b.length>0&&l===null&&(l=new nn(_,E,{type:En,depthBuffer:!1,stencilBuffer:!1}),a=new nn(_,E,{type:En,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(A=>A.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new ii(_,E),r===!0&&(c.format=yi,c.type=Rs)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let A=0;A<b.length;A++){let I=b[A];I.setSize&&I.setSize(_,E),D&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===_i&&b.length===0)return!1;if(v=_,_!==null){let E=_.width,D=_.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),E=(_-S)/1e3;S=_;let D=o,A=l;for(let I=0;I<b.length;I++){let N=b[I];N.enabled!==!1&&(N.render(M,A,D,E),N.needsSwap!==!1&&(D=A,A=A===l?a:l))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ce.getTransfer(p)===be&&(u.defines.SRGB_TRANSFER="");let I=O_[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Y0=new Sn,Z0=new ii(1,1),$0=new ho(1),J0=new eo,K0=new ja,j0=new lo,T0=[],A0=[],R0=new Float32Array(16),C0=new Float32Array(9),P0=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _c(i,t){let e=A0[t];e===void 0&&(e=new Int32Array(t),A0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;P0.set(n),i.uniformMatrix2fv(this.addr,!1,P0),Ke(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;C0.set(n),i.uniformMatrix3fv(this.addr,!1,C0),Ke(e,n)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;R0.set(n),i.uniformMatrix4fv(this.addr,!1,R0),Ke(e,n)}}function q_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function J_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function yc(i){return i.version===0&&(i.compareFunction=Eu,i.needsUpdate=!0),i}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Z0):r=Y0,e.setTexture2D(t||r,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||K0,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc($0):r=j0,e.setTextureCube(t||r,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||J0,s)}function sy(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return H_;case 35666:return V_;case 35674:return G_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return J_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(i,t){i.uniform1fv(this.addr,t)}function oy(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function ay(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function ly(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function cy(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hy(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uy(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fy(i,t){i.uniform1iv(this.addr,t)}function dy(i,t){i.uniform2iv(this.addr,t)}function py(i,t){i.uniform3iv(this.addr,t)}function my(i,t){i.uniform4iv(this.addr,t)}function gy(i,t){i.uniform1uiv(this.addr,t)}function xy(i,t){i.uniform2uiv(this.addr,t)}function _y(i,t){i.uniform3uiv(this.addr,t)}function yy(i,t){i.uniform4uiv(this.addr,t)}function vy(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(Z0):o=Y0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function My(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||K0,r[o])}function by(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc($0):o=j0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Sy(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||J0,r[o])}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return _y;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Sy}}var Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function I0(i,t){i.seq.push(t),i.map[t.id]=t}function Ey(i,t,e){let n=i.name,s=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),o=Hu.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){I0(e,c===void 0?new Wu(l,i,t):new Xu(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new qu(l),I0(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Ey(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function D0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ty=37297,Ay=0;function Ry(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var L0=new Zt;function Cy(i){ce._getMatrix(L0,ce.workingColorSpace,i);let t=`mat3( ${L0.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function N0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ry(i.getShaderSource(t),l)}else return r}function Py(i,t){let e=Cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iy={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function Dy(i,t){let e=Iy[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new U;function Ly(){ce.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Uy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ho(i){return i!==""}function U0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function F0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(Oy,zy)}function zy(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(i){return i.replace(By,ky)}function ky(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function z0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Hy={[ws]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Vy(i){return Hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gy={[ji]:"ENVMAP_MODE_REFRACTION"};function Wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xy={[au]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[t0]:"ENVMAP_BLENDING_ADD"};function qy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xy[i.combine]||"ENVMAP_BLENDING_NONE"}function Yy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Vy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wy(e),u=qy(e),f=Ny(e),d=Uy(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(x=[z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?re.tonemapping_pars_fragment:"",e.toneMapping!==_i?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),Ly(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ho).join(`
`)),o=Yu(o),o=U0(o,e),o=F0(o,e),l=Yu(l),l=U0(l,e),l=F0(l,e),o=O0(o),l=O0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,b=g+m+l,y=D0(s,s.VERTEX_SHADER,v),S=D0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(S)||"",w=I.trim(),P=N.trim(),F=O.trim(),z=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let G=N0(s,y,"vertex"),Q=N0(s,S,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+w+`
`+G+`
`+Q)}else w!==""?Gt("WebGLProgram: Program Info Log:",w):(P===""||F==="")&&(V=!1);V&&(A.diagnostics={runnable:z,programLog:w,vertexShader:{log:P,prefix:x},fragmentShader:{log:F,prefix:m}})}s.deleteShader(y),s.deleteShader(S),_=new Er(s,p),E=Fy(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,Ty)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Zy=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=Zy++,this.code=t,this.usedTimes=0}};function $y(i){return i===Qi||i===Oo||i===zo}function Jy(i,t,e,n,s,r){let o=new rr,l=new Zu,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return a.add(_),_===0?"uv":`uv${_}`}function p(_,E,D,A,I,N){let O=A.fog,w=I.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||P,F),V=f[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&Gt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let Q=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,at=Q!==void 0?Q.length:0,ht=0;w.morphAttributes.position!==void 0&&(ht=1),w.morphAttributes.normal!==void 0&&(ht=2),w.morphAttributes.color!==void 0&&(ht=3);let Ft,tt,ut,Rt;if(V){let xt=Mi[V];Ft=xt.vertexShader,tt=xt.fragmentShader}else{Ft=_.vertexShader,tt=_.fragmentShader;let xt=l.getVertexShaderStage(_),ee=l.getFragmentShaderStage(_);l.update(_,xt,ee),ut=xt.id,Rt=ee.id}let Nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),nt=I.isInstancedMesh===!0,$t=I.isBatchedMesh===!0,zt=!!_.map,jt=!!_.matcap,oe=!!z,J=oe&&z.isPMREMTexture===!0,gt=!!_.aoMap,ft=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,qt=!!_.displacementMap,Pt=!!_.emissiveMap,se=!!_.metalnessMap,Jt=!!_.roughnessMap,ue=_.anisotropy>0,k=_.clearcoat>0,Ne=_.diffuseRoughness>0,ie=_.dispersion>0,de=_.retroreflectivity>0,mt=_.iridescence>0,Qt=_.sheen>0,Ot=_.transmission>0,Ht=ue&&!!_.anisotropyMap,L=k&&!!_.clearcoatMap,R=k&&!!_.clearcoatNormalMap,q=k&&!!_.clearcoatRoughnessMap,X=Ne&&!!_.diffuseRoughnessMap,K=mt&&!!_.iridescenceMap,st=mt&&!!_.iridescenceThicknessMap,lt=Qt&&!!_.sheenColorMap,W=Qt&&!!_.sheenRoughnessMap,Z=!!_.specularMap,ct=!!_.specularColorMap,Ct=!!_.specularIntensityMap,B=Ot&&!!_.transmissionMap,et=Ot&&!!_.thicknessMap,rt=!!_.gradientMap,dt=!!_.alphaMap,bt=_.alphaTest>0,yt=!!_.alphaHash,Bt=!!_.extensions,ot=_i;_.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let te=J?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,vt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:tt,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:$t,batchingColor:$t&&I._colorsTexture!==null,instancing:nt,instancingColor:nt&&I.instanceColor!==null,instancingMorph:nt&&I.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:jt,envMap:oe,envMapMode:oe&&z.mapping,envMapPMREM:J,envMapMaxLod:J?te.length-1:null,envMapSize:J?te[0].width:null,aoMap:gt,lightMap:ft,bumpMap:Tt,normalMap:_t,displacementMap:qt,emissiveMap:Pt,normalMapObjectSpace:_t&&_.normalMapType===i0,normalMapTangentSpace:_t&&_.normalMapType===cc,packedNormalMap:_t&&_.normalMapType===cc&&$y(_.normalMap.format),metalnessMap:se,roughnessMap:Jt,anisotropy:ue,anisotropyMap:Ht,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:Ne,diffuseRoughnessMap:X,dispersion:ie,retroreflection:de,iridescence:mt,iridescenceMap:K,iridescenceThicknessMap:st,sheen:Qt,sheenColorMap:lt,sheenRoughnessMap:W,specularMap:Z,specularColorMap:ct,specularIntensityMap:Ct,transmission:Ot,transmissionMap:B,thicknessMap:et,gradientMap:rt,opaque:_.transparent===!1&&_.blending===Ki&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:bt,alphaHash:yt,combine:_.combine,mapUv:zt&&d(_.map.channel),aoMapUv:gt&&d(_.aoMap.channel),lightMapUv:ft&&d(_.lightMap.channel),bumpMapUv:Tt&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:qt&&d(_.displacementMap.channel),emissiveMapUv:Pt&&d(_.emissiveMap.channel),metalnessMapUv:se&&d(_.metalnessMap.channel),roughnessMapUv:Jt&&d(_.roughnessMap.channel),anisotropyMapUv:Ht&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(_.sheenRoughnessMap.channel),specularMapUv:Z&&d(_.specularMap.channel),specularColorMapUv:ct&&d(_.specularColorMap.channel),specularIntensityMapUv:Ct&&d(_.specularIntensityMap.channel),transmissionMapUv:B&&d(_.transmissionMap.channel),thicknessMapUv:et&&d(_.thicknessMap.channel),alphaMapUv:dt&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(_t||ue),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!w.attributes.uv&&(zt||dt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ht,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===be,decodeVideoTextureEmissive:Pt&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Be,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return vt.vertexUv1s=a.has(1),vt.vertexUv2s=a.has(2),vt.vertexUv3s=a.has(3),a.clear(),vt}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)E.push(D),E.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let E=f[_.type],D;if(E){let A=Mi[E];D=uc.clone(A.uniforms)}else D=_.uniforms;return D}function b(_,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new Yy(i,E,_,s),c.push(D),h.set(E,D)),D}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){l.remove(_)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function Ky(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function B0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function k0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,p,x,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function a(f,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=l(f,d,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(f,d,p,x,m,g){let v=l(f,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||jy),n.length>1&&n.sort(d||B0),s.length>1&&s.sort(d||B0)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Qy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new k0,i.set(n,[o])):s>=r.length?(o=new k0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new pt};break;case"SpotLight":e={position:new U,direction:new U,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nv=0;function iv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sv(i){let t=new tv,e=ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Wt,o=new Wt;function l(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,v=0,b=0,y=0,S=0,M=0,_=0,E=0,D=0;c.sort(iv);for(let I=0,N=c.length;I<N;I++){let O=c[I],w=O.color,P=O.intensity,F=O.distance,z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Qi?z=O.shadow.map.texture:z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=w.r*P,u+=w.g*P,f+=w.b*P;else if(O.isSunLight){let V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Q=e.get(O);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=z;let at=G.getViewportCount();for(let ht=0;ht<at;ht++)n.sunShadowMatrix[x+ht]=G.getMatrix(ht),n.sunShadowCascade[x+ht]=G._cascadeData[ht];x+=at,p++}n.sun[d]=V,d++}else if(O.isDirectionalLight){let V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Q=e.get(O);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=O.shadow.matrix,S++}n.directional[m]=V,m++}else if(O.isSpotLight){let V=t.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(w).multiplyScalar(P),V.distance=F,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,n.spot[v]=V;let G=O.shadow;if(O.map&&(n.spotLightMap[E]=O.map,E++,G.updateMatrices(O),O.castShadow&&D++),n.spotLightMatrix[v]=G.matrix,O.castShadow){let Q=e.get(O);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=z,_++}v++}else if(O.isRectAreaLight){let V=t.get(O);V.color.copy(w).multiplyScalar(P),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),n.rectArea[b]=V,b++}else if(O.isPointLight){let V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){let G=O.shadow,Q=e.get(O);Q.shadowIntensity=G.intensity,Q.shadowBias=G.bias,Q.shadowNormalBias=G.normalBias,Q.shadowRadius=G.radius,Q.shadowMapSize=G.mapSize,Q.shadowCameraNear=G.camera.near,Q.shadowCameraFar=G.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=O.shadow.matrix,M++}n.point[g]=V,g++}else if(O.isHemisphereLight){let V=t.get(O);V.skyColor.copy(O.color).multiplyScalar(P),V.groundColor.copy(O.groundColor).multiplyScalar(P),n.hemi[y]=V,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=E,n.version=nv++)}function a(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function H0(i){let t=new sv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function rv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new H0(i),t.set(s,[l])):r>=o.length?(l=new H0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`,lv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],cv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],V0=new Wt,ko=new U,Vu=new U;function hv(i,t,e){let n=new Wi,s=new it,r=new it,o=new me,l=new hl,a=new ul,c={},h=e.maxTextureSize,u={[Ji]:rn,[rn]:Ji,[Be]:Be},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:ov,fragmentShader:av}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ge;p.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(M,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Nd&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Es),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(P=>P.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,P=M.length;w<P;w++){let F=M[w],z=F.shadow;if(z===void 0){Gt("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Mr){if(F.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new nn(s.x,s.y,{format:Qi,type:En,minFilter:en,magFilter:en,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new ii(s.x,s.y,wn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=pi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe}else F.isPointLight?(z.map=new Vo(s.x),z.map.depthTexture=new ho(s.x,ri)):(z.map=new nn(s.x,s.y),z.map.depthTexture=new ii(s.x,s.y,ri)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=pi,this.type===ws?(z.map.depthTexture.compareFunction=G?wu:Su,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Oe,z.map.depthTexture.magFilter=Oe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,E);let at=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let ht=0;ht<Q;ht++){let Ft=z.getCamera(ht);if(F.isPointLight){let tt=z.camera,ut=z.matrix,Rt=F.distance||tt.far;Rt!==tt.far&&(tt.far=Rt,tt.updateProjectionMatrix()),ko.setFromMatrixPosition(F.matrixWorld),tt.position.copy(ko),Vu.copy(tt.position),Vu.add(lv[ht]),tt.up.copy(cv[ht]),tt.lookAt(Vu),tt.updateMatrixWorld(),ut.makeTranslation(-ko.x,-ko.y,-ko.z),V0.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(V0,tt.coordinateSystem,tt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(z.map),i.clear());let tt=z.getViewport(ht);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),N.viewport(o)}n=z.getFrustum(ht),y(_,E,Ft,F,at,this.type)}z.isPointLightShadow!==!0&&this.type===Mr&&v(z,E),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,A,I)};function v(M,_){let E=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new nn(s.x,s.y,{format:Qi,type:En}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,E,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,E,d,x,null)}function b(M,_,E,D){let A=null,I=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=E.isPointLight===!0?a:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,O=_.uuid,w=c[N];w===void 0&&(w={},c[N]=w);let P=w[O];P===void 0&&(P=A.clone(),w[O]=P,_.addEventListener("dispose",S)),A=P}if(A.visible=_.visible,A.wireframe=_.wireframe,D===Mr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=E}return A}function y(M,_,E,D,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Mr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let w=t.update(M),P=M.material;if(Array.isArray(P)){let F=w.groups;for(let z=0,V=F.length;z<V;z++){let G=F[z],Q=P[G.materialIndex];if(Q&&Q.visible){let at=b(M,Q,D,I);M.onBeforeShadow(i,M,_,E,w,at,G),i.renderBufferDirect(E,null,w,at,M,G),M.onAfterShadow(i,M,_,E,w,at,G)}}}else if(P.visible){let F=b(M,P,D,I);M.onBeforeShadow(i,M,_,E,w,F,null),i.renderBufferDirect(E,null,w,F,M,null),M.onAfterShadow(i,M,_,E,w,F,null)}}let O=M.children;for(let w=0,P=O.length;w<P;w++)y(O[w],_,E,D,A,I)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let D=c[E],A=M.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function uv(i,t){function e(){let B=!1,et=new me,rt=null,dt=new me(0,0,0,0);return{setMask:function(bt){rt!==bt&&!B&&(i.colorMask(bt,bt,bt,bt),rt=bt)},setLocked:function(bt){B=bt},setClear:function(bt,yt,Bt,ot,te){te===!0&&(bt*=ot,yt*=ot,Bt*=ot),et.set(bt,yt,Bt,ot),dt.equals(et)===!1&&(i.clearColor(bt,yt,Bt,ot),dt.copy(et))},reset:function(){B=!1,rt=null,dt.set(-1,0,0,0)}}}function n(){let B=!1,et=!1,rt=null,dt=null,bt=null;return{setReversed:function(yt){if(et!==yt){let Bt=t.get("EXT_clip_control");yt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),et=yt;let ot=bt;bt=null,this.setClear(ot)}},getReversed:function(){return et},setTest:function(yt){yt?Mt(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(yt){rt!==yt&&!B&&(i.depthMask(yt),rt=yt)},setFunc:function(yt){if(et&&(yt=d0[yt]),dt!==yt){switch(yt){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=yt}},setLocked:function(yt){B=yt},setClear:function(yt){bt!==yt&&(bt=yt,et&&(yt=1-yt),i.clearDepth(yt))},reset:function(){B=!1,rt=null,dt=null,bt=null,et=!1}}}function s(){let B=!1,et=null,rt=null,dt=null,bt=null,yt=null,Bt=null,ot=null,te=null;return{setTest:function(vt){B||(vt?Mt(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(vt){et!==vt&&!B&&(i.stencilMask(vt),et=vt)},setFunc:function(vt,xt,ee){(rt!==vt||dt!==xt||bt!==ee)&&(i.stencilFunc(vt,xt,ee),rt=vt,dt=xt,bt=ee)},setOp:function(vt,xt,ee){(yt!==vt||Bt!==xt||ot!==ee)&&(i.stencilOp(vt,xt,ee),yt=vt,Bt=xt,ot=ee)},setLocked:function(vt){B=vt},setClear:function(vt){te!==vt&&(i.clearStencil(vt),te=vt)},reset:function(){B=!1,et=null,rt=null,dt=null,bt=null,yt=null,Bt=null,ot=null,te=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,S=null,M=null,_=null,E=new pt(0,0,0),D=0,A=!1,I=null,N=null,O=null,w=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=V>=2);let Q=null,at={},ht=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),tt=new me().fromArray(ht),ut=new me().fromArray(Ft);function Rt(B,et,rt,dt){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(B,yt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<rt;Bt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(et+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let Nt={};Nt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Qs),_t(!1),qt(nu),Mt(i.CULL_FACE),ft(Es);function Mt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function nt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function $t(B,et){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===et&&f[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),f[i.DRAW_FRAMEBUFFER]=et,f[i.READ_FRAMEBUFFER]=et,!0):f[B]===et?!1:(i.bindFramebuffer(B,et),f[B]=et,!0)}function zt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function jt(B,et){let rt=p,dt=!1;if(B){rt=d.get(et),rt===void 0&&(rt=[],d.set(et,rt));let bt=B.textures;if(rt.length!==bt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Bt=bt.length;yt<Bt;yt++)rt[yt]=i.COLOR_ATTACHMENT0+yt;rt.length=bt.length,dt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(rt)}function oe(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let J={[Ts]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};J[zd]=i.MIN,J[Bd]=i.MAX;let gt={[kd]:i.ZERO,[Hd]:i.ONE,[Vd]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(B,et,rt,dt,bt,yt,Bt,ot,te,vt){if(B===Es){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),B!==Ud){if(B!==g||vt!==A){if((v!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),v=Ts,S=Ts),vt)switch(B){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",B);break}b=null,y=null,M=null,_=null,E.set(0,0,0),D=0,g=B,A=vt}return}bt=bt||et,yt=yt||rt,Bt=Bt||dt,(et!==v||bt!==S)&&(i.blendEquationSeparate(J[et],J[bt]),v=et,S=bt),(rt!==b||dt!==y||yt!==M||Bt!==_)&&(i.blendFuncSeparate(gt[rt],gt[dt],gt[yt],gt[Bt]),b=rt,y=dt,M=yt,_=Bt),(ot.equals(E)===!1||te!==D)&&(i.blendColor(ot.r,ot.g,ot.b,te),E.copy(ot),D=te),g=B,A=!1}function Tt(B,et){B.side===Be?nt(i.CULL_FACE):Mt(i.CULL_FACE);let rt=B.side===rn;et&&(rt=!rt),_t(rt),B.blending===Ki&&B.transparent===!1?ft(Es):ft(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let dt=B.stencilWrite;l.setTest(dt),dt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),se(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function qt(B){B!==Dd?(Mt(i.CULL_FACE),B!==N&&(B===nu?i.cullFace(i.BACK):B===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),N=B}function Pt(B){B!==O&&(z&&i.lineWidth(B),O=B)}function se(B,et,rt){B?(Mt(i.POLYGON_OFFSET_FILL),(w!==et||P!==rt)&&(w=et,P=rt,o.getReversed()&&(et=-et,rt=-rt),i.polygonOffset(et,rt))):nt(i.POLYGON_OFFSET_FILL)}function Jt(B){B?Mt(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function ue(B){B===void 0&&(B=i.TEXTURE0+F-1),Q!==B&&(i.activeTexture(B),Q=B)}function k(B,et,rt){rt===void 0&&(Q===null?rt=i.TEXTURE0+F-1:rt=Q);let dt=at[rt];dt===void 0&&(dt={type:void 0,texture:void 0},at[rt]=dt),(dt.type!==B||dt.texture!==et)&&(Q!==rt&&(i.activeTexture(rt),Q=rt),i.bindTexture(B,et||Nt[B]),dt.type=B,dt.texture=et)}function Ne(){let B=at[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function mt(){try{i.texSubImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function L(){try{i.texStorage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function R(){try{i.texStorage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function q(){try{i.texImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function X(){try{i.texImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function K(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function st(B,et){u[B]!==et&&(i.pixelStorei(B,et),u[B]=et)}function lt(B){tt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),tt.copy(B))}function W(B){ut.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ut.copy(B))}function Z(B,et){let rt=c.get(et);rt===void 0&&(rt=new WeakMap,c.set(et,rt));let dt=rt.get(B);dt===void 0&&(dt=i.getUniformBlockIndex(et,B.name),i.uniformBlockBinding(et,dt,dt),rt.set(B,dt))}function ct(B,et,rt){let bt=c.get(et).get(B);a[bt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,rt),a[bt]=rt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,at={},f={},a={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,S=null,M=null,_=null,E=new pt(0,0,0),D=0,A=!1,I=null,N=null,O=null,w=null,P=null,tt.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Mt,disable:nt,bindFramebuffer:$t,getBoundFramebuffer:zt,drawBuffers:jt,useProgram:oe,setBlending:ft,setMaterial:Tt,setFlipSided:_t,setCullFace:qt,setLineWidth:Pt,setPolygonOffset:se,setScissorTest:Jt,activeTexture:ue,bindTexture:k,unbindTexture:Ne,compressedTexImage2D:ie,compressedTexImage3D:de,texImage2D:q,texImage3D:X,pixelStorei:st,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:ct,texStorage2D:L,texStorage3D:R,texSubImage2D:mt,texSubImage3D:Qt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:lt,viewport:W,reset:Ct}}function fv(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return m?new OffscreenCanvas(L,R):Qr("canvas")}function v(L,R,q){let X=1,K=Ht(L);if((K.width>q||K.height>q)&&(X=q/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let st=Math.floor(X*K.width),lt=Math.floor(X*K.height);f===void 0&&(f=g(st,lt));let W=R?g(st,lt):f;return W.width=st,W.height=lt,W.getContext("2d").drawImage(L,0,0,st,lt),Gt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+lt+")."),W}else return"data"in L&&Gt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function b(L){return L.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,R,q,X,K,st=!1){if(L!==null){if(i[L]!==void 0)return i[L];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let lt;X&&(lt=t.get("EXT_texture_norm16"),lt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=R;if(R===i.RED&&(q===i.FLOAT&&(W=i.R32F),q===i.HALF_FLOAT&&(W=i.R16F),q===i.UNSIGNED_BYTE&&(W=i.R8),q===i.UNSIGNED_SHORT&&lt&&(W=lt.R16_EXT),q===i.SHORT&&lt&&(W=lt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(W=i.R8UI),q===i.UNSIGNED_SHORT&&(W=i.R16UI),q===i.UNSIGNED_INT&&(W=i.R32UI),q===i.BYTE&&(W=i.R8I),q===i.SHORT&&(W=i.R16I),q===i.INT&&(W=i.R32I)),R===i.RG&&(q===i.FLOAT&&(W=i.RG32F),q===i.HALF_FLOAT&&(W=i.RG16F),q===i.UNSIGNED_BYTE&&(W=i.RG8),q===i.UNSIGNED_SHORT&&lt&&(W=lt.RG16_EXT),q===i.SHORT&&lt&&(W=lt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(W=i.RG8UI),q===i.UNSIGNED_SHORT&&(W=i.RG16UI),q===i.UNSIGNED_INT&&(W=i.RG32UI),q===i.BYTE&&(W=i.RG8I),q===i.SHORT&&(W=i.RG16I),q===i.INT&&(W=i.RG32I)),R===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(W=i.RGB8UI),q===i.UNSIGNED_SHORT&&(W=i.RGB16UI),q===i.UNSIGNED_INT&&(W=i.RGB32UI),q===i.BYTE&&(W=i.RGB8I),q===i.SHORT&&(W=i.RGB16I),q===i.INT&&(W=i.RGB32I)),R===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),q===i.UNSIGNED_INT&&(W=i.RGBA32UI),q===i.BYTE&&(W=i.RGBA8I),q===i.SHORT&&(W=i.RGBA16I),q===i.INT&&(W=i.RGBA32I)),R===i.RGB&&(q===i.UNSIGNED_SHORT&&lt&&(W=lt.RGB16_EXT),q===i.SHORT&&lt&&(W=lt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),R===i.RGBA){let Z=st?jr:ce.getTransfer(K);q===i.FLOAT&&(W=i.RGBA32F),q===i.HALF_FLOAT&&(W=i.RGBA16F),q===i.UNSIGNED_BYTE&&(W=Z===be?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&lt&&(W=lt.RGBA16_EXT),q===i.SHORT&&lt&&(W=lt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(L,R){let q;return L?R===null||R===ri||R===Rs?q=i.DEPTH24_STENCIL8:R===wn?q=i.DEPTH32F_STENCIL8:R===br&&(q=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ri||R===Rs?q=i.DEPTH_COMPONENT24:R===wn?q=i.DEPTH_COMPONENT32F:R===br&&(q=i.DEPTH_COMPONENT16),q}function E(L,R){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Oe&&L.minFilter!==en?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function D(L){let R=new WeakRef(L);n.get(L).__ref=R,p.add(R),x.register(L,R,R)}function A(L){let R=n.get(L).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function I(L){O(L.target)}function N(L){w(L.target)}function O(L){L.removeEventListener("dispose",I),A(L),F(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function w(L){L.removeEventListener("dispose",N),A(L),V(L)}function P(){for(let L of p){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?w(R):O(R))}p.clear(),u.clear()}function F(L){let R=n.get(L);if(R.__webglInit===void 0)return;let q=L.source,X=d.get(q);if(X){let K=X[R.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(L),Object.keys(X).length===0&&d.delete(q)}n.remove(L)}function z(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let q=L.source,X=d.get(q);delete X[R.__cacheKey],o.memory.textures--}function V(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&O(q),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(R.__webglFramebuffer[K]))for(let st=0;st<R.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(R.__webglFramebuffer[K][st]);else i.deleteFramebuffer(R.__webglFramebuffer[K]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[K])}else{if(Array.isArray(R.__webglFramebuffer))for(let K=0;K<R.__webglFramebuffer.length;K++)i.deleteFramebuffer(R.__webglFramebuffer[K]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let K=0;K<R.__webglColorRenderbuffer.length;K++)R.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[K]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=L.textures;for(let K=0,st=X.length;K<st;K++){let lt=n.get(X[K]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(X[K])}n.remove(L)}let G=0;function Q(){G=0}function at(){return G}function ht(L){G=L}function Ft(){let L=G;return L>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function tt(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function ut(L,R){let q=n.get(L);if(L.isVideoTexture&&Qt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let X=L.image;if(X===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,L,R);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+R)}function Rt(L,R){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ft(q,L,R);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+R)}function Nt(L,R){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ft(q,L,R);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+R)}function Mt(L,R){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Tt(q,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+R)}let nt={[tr]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},$t={[Oe]:i.NEAREST,[El]:i.NEAREST_MIPMAP_NEAREST,[gu]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[e0]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},zt={[r0]:i.NEVER,[Eu]:i.ALWAYS,[o0]:i.LESS,[Su]:i.LEQUAL,[a0]:i.EQUAL,[wu]:i.GEQUAL,[l0]:i.GREATER,[c0]:i.NOTEQUAL};function jt(L,R){let q=R.magFilter,X=R.minFilter;if(R.type===wn&&R.format!==pi&&R.format!==yi&&t.has("OES_texture_float_linear")===!1&&((q!==Oe||X!==Oe&&X!==El)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Oe,X=X!==Oe&&X!==en&&R.mipmaps.length>0?El:Oe),i.texParameteri(L,i.TEXTURE_WRAP_S,nt[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,nt[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,nt[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$t[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$t[X]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,zt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Oe||R.minFilter!==gu&&R.minFilter!==As||R.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function oe(L,R){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",I),D(R));let X=R.source,K=d.get(X);K===void 0&&(K={},d.set(X,K));let st=tt(R);if(st!==L.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),K[st].usedTimes++;let lt=K[L.__cacheKey];lt!==void 0&&(K[L.__cacheKey].usedTimes--,lt.usedTimes===0&&z(R)),L.__cacheKey=st,L.__webglTexture=K[st].texture}return q}function J(L,R,q){return Math.floor(Math.floor(L/q)/R)}function gt(L,R,q,X){let st=L.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,q,X,R.data);else{st.sort((Ct,B)=>Ct.start-B.start);let lt=0;for(let Ct=1;Ct<st.length;Ct++){let B=st[lt],et=st[Ct],rt=B.start+B.count,dt=J(et.start,R.width,4),bt=J(B.start,R.width,4);et.start<=rt+1&&dt===bt&&J(et.start+et.count-1,R.width,4)===dt?B.count=Math.max(B.count,et.start+et.count-B.start):(++lt,st[lt]=et)}st.length=lt+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ct=0,B=st.length;Ct<B;Ct++){let et=st[Ct],rt=Math.floor(et.start/4),dt=Math.ceil(et.count/4),bt=rt%R.width,yt=Math.floor(rt/R.width),Bt=dt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,bt,yt,Bt,ot,q,X,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function ft(L,R,q){let X=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(X=i.TEXTURE_3D);let K=oe(L,R),st=R.source;e.bindTexture(X,L.__webglTexture,i.TEXTURE0+q);let lt=n.get(st);if(st.version!==lt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ot=ce.getPrimaries(ce.workingColorSpace),te=R.colorSpace===Li?null:ce.getPrimaries(R.colorSpace),vt=R.colorSpace===Li||ot===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Z=v(R.image,!1,s.maxTextureSize);Z=Ot(R,Z);let ct=r.convert(R.format,R.colorSpace),Ct=r.convert(R.type),B=M(R.internalFormat,ct,Ct,R.normalized,R.colorSpace,R.isVideoTexture);jt(X,R);let et,rt=R.mipmaps,dt=R.isVideoTexture!==!0,bt=lt.__version===void 0||K===!0,yt=st.dataReady,Bt=E(R,Z);if(R.isDepthTexture)B=_(R.format===yi,R.type),bt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,B,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,B,Z.width,Z.height,0,ct,Ct,null));else if(R.isDataTexture)if(rt.length>0){dt&&bt&&e.texStorage2D(i.TEXTURE_2D,Bt,B,rt[0].width,rt[0].height);for(let ot=0,te=rt.length;ot<te;ot++)et=rt[ot],dt?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,et.width,et.height,ct,Ct,et.data):e.texImage2D(i.TEXTURE_2D,ot,B,et.width,et.height,0,ct,Ct,et.data);R.generateMipmaps=!1}else dt?(bt&&e.texStorage2D(i.TEXTURE_2D,Bt,B,Z.width,Z.height),yt&&gt(R,Z,ct,Ct)):e.texImage2D(i.TEXTURE_2D,0,B,Z.width,Z.height,0,ct,Ct,Z.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){dt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,B,rt[0].width,rt[0].height,Z.depth);for(let ot=0,te=rt.length;ot<te;ot++)if(et=rt[ot],R.format!==oi)if(ct!==null)if(dt){if(yt)if(R.layerUpdates.size>0){let vt=Uu(et.width,et.height,R.format,R.type);for(let xt of R.layerUpdates){let ee=et.data.subarray(xt*vt/et.data.BYTES_PER_ELEMENT,(xt+1)*vt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,xt,et.width,et.height,1,ct,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,et.width,et.height,Z.depth,ct,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,B,et.width,et.height,Z.depth,0,et.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,et.width,et.height,Z.depth,ct,Ct,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,B,et.width,et.height,Z.depth,0,ct,Ct,et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{dt&&bt&&e.texStorage2D(i.TEXTURE_2D,Bt,B,rt[0].width,rt[0].height);for(let ot=0,te=rt.length;ot<te;ot++)et=rt[ot],R.format!==oi?ct!==null?dt?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,et.width,et.height,ct,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,B,et.width,et.height,0,et.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,et.width,et.height,ct,Ct,et.data):e.texImage2D(i.TEXTURE_2D,ot,B,et.width,et.height,0,ct,Ct,et.data)}else if(R.isDataArrayTexture)if(dt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,B,Z.width,Z.height,Z.depth),yt)if(R.layerUpdates.size>0){let ot=Uu(Z.width,Z.height,R.format,R.type);for(let te of R.layerUpdates){let vt=Z.data.subarray(te*ot/Z.data.BYTES_PER_ELEMENT,(te+1)*ot/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,Z.width,Z.height,1,ct,Ct,vt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ct,Ct,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,Z.width,Z.height,Z.depth,0,ct,Ct,Z.data);else if(R.isData3DTexture)dt?(bt&&e.texStorage3D(i.TEXTURE_3D,Bt,B,Z.width,Z.height,Z.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ct,Ct,Z.data)):e.texImage3D(i.TEXTURE_3D,0,B,Z.width,Z.height,Z.depth,0,ct,Ct,Z.data);else if(R.isFramebufferTexture){if(bt)if(dt)e.texStorage2D(i.TEXTURE_2D,Bt,B,Z.width,Z.height);else{let ot=Z.width,te=Z.height;for(let vt=0;vt<Bt;vt++)e.texImage2D(i.TEXTURE_2D,vt,B,ot,te,0,ct,Ct,null),ot>>=1,te>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ot){ot.appendChild(Z),u.add(R),ot.onpaint=ee=>{let Ue=ee.changedElements;for(let Zn of u)Ue.includes(Zn.image)&&(Zn.needsUpdate=!0)},ot.requestPaint();return}let te;try{te=ot.getElementImageDefaultSize(Z)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ot.requestPaint();return}let vt=Math.ceil(te.width),xt=Math.ceil(te.height);if(vt===0||xt===0)return;(bt||L.__width!==vt||L.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,vt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=vt,L.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:vt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(dt&&bt){let ot=Ht(rt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,B,ot.width,ot.height)}for(let ot=0,te=rt.length;ot<te;ot++)et=rt[ot],dt?yt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ct,Ct,et):e.texImage2D(i.TEXTURE_2D,ot,B,ct,Ct,et);R.generateMipmaps=!1}else if(dt){if(bt){let ot=Ht(Z);e.texStorage2D(i.TEXTURE_2D,Bt,B,ot.width,ot.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,Ct,Z)}else e.texImage2D(i.TEXTURE_2D,0,B,ct,Ct,Z);b(R)&&R.mipmapsAutoUpdate===!0&&y(X),lt.__version=st.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Tt(L,R,q){if(R.image.length!==6)return;let X=oe(L,R),K=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let st=n.get(K);if(K.version!==st.__version||X===!0){e.activeTexture(i.TEXTURE0+q);let lt=ce.getPrimaries(ce.workingColorSpace),W=R.colorSpace===Li?null:ce.getPrimaries(R.colorSpace),Z=R.colorSpace===Li||lt===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ct=R.isCompressedTexture||R.image[0].isCompressedTexture,Ct=R.image[0]&&R.image[0].isDataTexture,B=[];for(let xt=0;xt<6;xt++)!ct&&!Ct?B[xt]=v(R.image[xt],!0,s.maxCubemapSize):B[xt]=Ct?R.image[xt].image:R.image[xt],B[xt]=Ot(R,B[xt]);let et=B[0],rt=r.convert(R.format,R.colorSpace),dt=r.convert(R.type),bt=M(R.internalFormat,rt,dt,R.normalized,R.colorSpace),yt=R.isVideoTexture!==!0,Bt=st.__version===void 0||X===!0,ot=K.dataReady,te=E(R,et);jt(i.TEXTURE_CUBE_MAP,R);let vt;if(R.isDepthTexture){if(bt=_(R.format===yi,R.type),Bt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,et.width,et.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,bt,et.width,et.height,0,rt,dt,null)}else if(ct){yt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,bt,et.width,et.height);for(let xt=0;xt<6;xt++){vt=B[xt].mipmaps;for(let ee=0;ee<vt.length;ee++){let Ue=vt[ee];R.format!==oi?rt!==null?yt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,0,0,Ue.width,Ue.height,rt,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,bt,Ue.width,Ue.height,0,Ue.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,0,0,Ue.width,Ue.height,rt,dt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,bt,Ue.width,Ue.height,0,rt,dt,Ue.data)}}}else{if(vt=R.mipmaps,yt&&Bt){vt.length>0&&te++;let xt=Ht(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,bt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Ct){yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,B[xt].width,B[xt].height,rt,dt,B[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,bt,B[xt].width,B[xt].height,0,rt,dt,B[xt].data);for(let ee=0;ee<vt.length;ee++){let Zn=vt[ee].image[xt].image;yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,0,0,Zn.width,Zn.height,rt,dt,Zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,bt,Zn.width,Zn.height,0,rt,dt,Zn.data)}}else{yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt,dt,B[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,bt,rt,dt,B[xt]);for(let ee=0;ee<vt.length;ee++){let Ue=vt[ee];yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,0,0,rt,dt,Ue.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,bt,rt,dt,Ue.image[xt])}}}b(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),st.__version=K.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function _t(L,R,q,X,K,st){let lt=r.convert(q.format,q.colorSpace),W=r.convert(q.type),Z=M(q.internalFormat,lt,W,q.normalized,q.colorSpace),ct=n.get(R),Ct=n.get(q);if(Ct.__renderTarget=R,!ct.__hasExternalTextures){let B=Math.max(1,R.width>>st),et=Math.max(1,R.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Z,B,et,R.depth,0,lt,W,null):e.texImage2D(K,st,Z,B,et,0,lt,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,K,Ct.__webglTexture,0,de(R)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,K,Ct.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,R,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let X=R.depthTexture,K=X&&X.isDepthTexture?X.type:null,st=_(R.stencilBuffer,K),lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(R),st,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,L)}else{let X=R.textures;for(let K=0;K<X.length;K++){let st=X[K],lt=r.convert(st.format,st.colorSpace),W=r.convert(st.type),Z=M(st.internalFormat,lt,W,st.normalized,st.colorSpace);mt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(R),Z,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(R),Z,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Z,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(L,R,q){let X=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(R.depthTexture);K.__renderTarget=R;let st=X?R.depthTexture.image[0]:R.depthTexture.image;(!K.__webglTexture||st.width!==R.width||st.height!==R.height)&&(st.width=R.width,st.height=R.height,R.depthTexture.needsUpdate=!0),X?Mt(R.depthTexture,0):ut(R.depthTexture,0);let lt=K.__webglTexture,W=de(R),Z=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ct=R.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===pi)mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Z,lt,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Z,lt,0);else if(R.depthTexture.format===yi)mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Z,lt,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(L){let R=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let X=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),X){let K=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),R.__depthDisposeCallback=K}R.__boundDepthTexture=X}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let X=0;X<6;X++)Pt(R.__webglFramebuffer[X],L,X);else L.texture.mipmaps.length>0?Pt(R.__webglFramebuffer[0],L,0):Pt(R.__webglFramebuffer,L,0);else if(q){R.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[X]),R.__webglDepthbuffer[X]===void 0)R.__webglDepthbuffer[X]=i.createRenderbuffer(),qt(R.__webglDepthbuffer[X],L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),qt(R.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(L,R,q){let X=n.get(L);R!==void 0&&_t(X.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&se(L)}function ue(L){let R=L.texture,q=n.get(L),X=n.get(R);L.addEventListener("dispose",N),D(L);let K=L.textures,st=L.isWebGLCubeRenderTarget===!0,lt=K.length>1;if(lt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=R.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let W=0;W<6;W++)if(R.mipmaps.length>0){q.__webglFramebuffer[W]=[];for(let Z=0;Z<R.mipmaps.length;Z++)q.__webglFramebuffer[W][Z]=i.createFramebuffer()}else q.__webglFramebuffer[W]=i.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let W=0;W<R.mipmaps.length;W++)q.__webglFramebuffer[W]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(lt)for(let W=0,Z=K.length;W<Z;W++){let ct=n.get(K[W]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&mt(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let W=0;W<K.length;W++){let Z=K[W];q.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[W]);let ct=r.convert(Z.format,Z.colorSpace),Ct=r.convert(Z.type),B=M(Z.internalFormat,ct,Ct,Z.normalized,Z.colorSpace,L.isXRRenderTarget===!0),et=de(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,B,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,q.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),jt(i.TEXTURE_CUBE_MAP,R);for(let W=0;W<6;W++)if(R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)_t(q.__webglFramebuffer[W][Z],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Z);else _t(q.__webglFramebuffer[W],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);b(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let W=0,Z=K.length;W<Z;W++){let ct=K[W],Ct=n.get(ct),B=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ct.__webglTexture),jt(B,ct),_t(q.__webglFramebuffer,L,ct,i.COLOR_ATTACHMENT0+W,B,0),b(ct)&&y(B)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(W=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,X.__webglTexture),jt(W,R),R.mipmaps.length>0)for(let Z=0;Z<R.mipmaps.length;Z++)_t(q.__webglFramebuffer[Z],L,R,i.COLOR_ATTACHMENT0,W,Z);else _t(q.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,W,0);b(R)?y(W):R.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&se(L)}function k(L){let R=L.textures;for(let q=0,X=R.length;q<X;q++){let K=R[q];if(b(K)&&K.mipmapsAutoUpdate===!0){let st=S(L),lt=n.get(K).__webglTexture;e.bindTexture(st,lt),y(st),e.unbindTexture()}}}let Ne=[];function ie(L){if(L.samples>0){if(mt(L)===!1){let R=L.textures,q=L.width,X=L.height,K=i.COLOR_BUFFER_BIT,st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(L),W=R.length>1;if(W)for(let ct=0;ct<R.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ct=0;ct<R.length;ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let Ct=n.get(R[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,q,X,0,0,q,X,K,i.NEAREST),a===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+ct),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ne.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let ct=0;ct<R.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let Ct=n.get(R[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&a){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function de(L){return Math.min(s.maxSamples,L.samples)}function mt(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Qt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ot(L,R){let q=L.colorSpace,X=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Kr&&q!==Li&&(ce.getTransfer(q)===be?(X!==oi||K!==An)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",q)),R}function Ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=Q,this.getTextureUnits=at,this.setTextureUnits=ht,this.setTexture2D=ut,this.setTexture2DArray=Rt,this.setTexture3D=Nt,this.setTextureCube=Mt,this.rebindTextures=Jt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=mt,this.dispose=P}function dv(i,t){function e(n,s=Li){let r,o=ce.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===bu)return i.RGB;if(n===oi)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Lo||n===No||n===Uo||n===Fo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===zl||n===Bl||n===kl||n===Hl||n===Oo||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===zl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oo)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===zo||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ju,g={},v=e.getContextAttributes(),b=null,y=null,S=[],M=[],_=new it,E=null,D=null,A=new bn;A.viewport=new me;let I=new bn;I.viewport=new me;let N=[A,I],O=new Sl,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ut=S[tt];return ut===void 0&&(ut=new or,S[tt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(tt){let ut=S[tt];return ut===void 0&&(ut=new or,S[tt]=ut),ut.getGripSpace()},this.getHand=function(tt){let ut=S[tt];return ut===void 0&&(ut=new or,S[tt]=ut),ut.getHandSpace()};function F(tt){let ut=M.indexOf(tt.inputSource);if(ut===-1)return;let Rt=S[ut];Rt!==void 0&&(Rt.update(tt.inputSource,tt.frame,c||o),Rt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let tt=0;tt<S.length;tt++){let ut=M[tt];ut!==null&&(M[tt]=null,S[tt].disconnect(ut))}w=null,P=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),D!==null){let tt=D.camera;tt.fov=D.fov,tt.zoom=D.zoom,tt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){l=tt,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Nt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=v.stencil?yi:pi,Nt=v.stencil?Rs:ri);let nt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new nn(f.textureWidth,f.textureHeight,{format:oi,type:An,depthTexture:new ii(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new nn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(tt){for(let ut=0;ut<tt.removed.length;ut++){let Rt=tt.removed[ut],Nt=M.indexOf(Rt);Nt>=0&&(M[Nt]=null,S[Nt].disconnect(Rt))}for(let ut=0;ut<tt.added.length;ut++){let Rt=tt.added[ut],Nt=M.indexOf(Rt);if(Nt===-1){for(let nt=0;nt<S.length;nt++)if(nt>=M.length){M.push(Rt),Nt=nt;break}else if(M[nt]===null){M[nt]=Rt,Nt=nt;break}if(Nt===-1)break}let Mt=S[Nt];Mt&&Mt.connect(Rt)}}function G(tt,ut){ut===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ut.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ut=tt.near,Rt=tt.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),O.near=I.near=A.near=ut,O.far=I.far=A.far=Rt,(w!==O.near||P!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),w=O.near,P=O.far),O.layers.mask=tt.layers.mask|6,A.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Nt=tt.parent,Mt=O.cameras;G(O,Nt);for(let nt=0;nt<Mt.length;nt++)G(Mt[nt],Nt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&tt.isPerspectiveCamera&&(D={camera:tt,fov:tt.fov,zoom:tt.zoom}),Q(tt,O,Nt)};function Q(tt,ut,Rt){Rt===null?tt.matrix.copy(ut.matrixWorld):(tt.matrix.copy(Rt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ut.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ut.projectionMatrix),tt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ir*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(tt){a=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(tt){return g[tt]};let at=null;function ht(tt,ut){if(h=ut.getViewerPose(c||o),p=ut,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Nt=!1;Rt.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let zt=0;zt<Rt.length;zt++){let jt=Rt[zt],oe=null;if(d!==null)oe=d.getViewport(jt);else{let gt=u.getViewSubImage(f,jt);oe=gt.viewport,zt===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let J=N[zt];J===void 0&&(J=new bn,J.layers.enable(zt),J.viewport=new me,N[zt]=J),J.matrix.fromArray(jt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(jt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(oe.x,oe.y,oe.width,oe.height),zt===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push(J)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let zt=u.getDepthInformation(Rt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<Rt.length;zt++){let jt=Rt[zt].camera;if(jt){let oe=g[jt];oe||(oe=new uo,g[jt]=oe);let J=u.getCameraImage(jt);oe.sourceTexture=J}}}}for(let Rt=0;Rt<S.length;Rt++){let Nt=M[Rt],Mt=S[Rt];Nt!==null&&Mt!==void 0&&Mt.update(Nt,ut,c||o)}at&&at(tt,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Ft=new G0;Ft.setAnimationLoop(ht),this.setAnimationLoop=function(tt){at=tt},this.dispose=function(){}}},gv=new Wt,Q0=new Zt;Q0.set(-1,0,0,0,1,0,0,0,1);function xv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Du(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Q0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _v(i,t,e,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function l(v,b){let y=s[v.id];y===void 0&&(p(v),y=a(v),s[v.id]=y,v.addEventListener("dispose",m));let S=b.program;n.updateUBOMapping(v,S);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function a(v){let b=i.createBuffer(),y=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,_=y.length;M<_;M++){let E=y[M];if(Array.isArray(E))for(let D=0,A=E.length;D<A;D++)h(E[D],M,D,S);else h(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,y,S){if(f(v,b,y,S)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let D=0;D<_.length;D++){let A=_[D],I=x(A,!0);u(A,v.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function f(v,b,y,S){let M=v.value,_=b+"_"+y;if(Array.isArray(M)){S[_]===void 0&&(S[_]=[]);let E=S[_],D=!1;for(let A=0;A<M.length;A++)d(M[A],E,A)===!0&&(D=!0);return D}return d(M,S,_)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let S=b[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let b=v.uniforms,y=0,S=16;for(let _=0,E=b.length;_<E;_++){let D=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,I=D.length;A<I;A++){let N=D[A],O=Array.isArray(N.value)?N.value:[N.value],w=Array.isArray(b[_])||Array.isArray(N.value),P=y;for(let z=0,V=O.length;z<V;z++){let G=O[z],Q=x(G,w),at=y%S,ht=at%Q.boundary,Ft=at+ht;y+=ht,Ft!==0&&S-Ft<Q.storage&&(y+=S-Ft),z===0&&(P=y),y+=Q.storage}let F=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new F((y-P)/Float32Array.BYTES_PER_ELEMENT),N.__offset=P}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:g}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function vv(){return vi===null&&(vi=new xs(yv,16,16,Qi,En),vi.name="DFG_LUT",vi.minFilter=en,vi.magFilter=en,vi.wrapS=fi,vi.wrapT=fi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var xc=class{constructor(t={}){let{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Dl,Il,Pl]),g=new Set([An,ri,br,Rs,Al,Rl]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,_=[],E=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,O=null,w=null,P=null;this._outputColorSpace=vn;let F=0,z=0,V=null,G=-1,Q=null,at=new me,ht=new me,Ft=null,tt=new pt(0),ut=0,Rt=e.width,Nt=e.height,Mt=1,nt=null,$t=null,zt=new me(0,0,Rt,Nt),jt=new me(0,0,Rt,Nt),oe=!1,J=new Wi,gt=new Qa,ft=!1,Tt=!1,_t=new Wt,qt=new U,Pt=new me,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ue(){return V===null?Mt:1}let k=n;function Ne(C,H){return e.getContext(C,H)}let ie,de,mt,Qt,Ot,Ht,L,R,q,X,K,st,lt,W,Z,ct,Ct,B,et,rt,dt,bt,yt;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let H="webgl2";if(k=Ne(H,C),k===null)throw Ne(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(C){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Vt("WebGLRenderer: "+C.message),C}function Bt(){ie=new I_(k),ie.init(),dt=new dv(k,ie),de=new v_(k,ie,t,dt),mt=new uv(k,ie),de.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),O=k.createFramebuffer(),w=k.createFramebuffer(),P=k.createFramebuffer(),Qt=new N_(k),Ot=new Ky,Ht=new fv(k,ie,mt,Ot,de,dt,Qt),L=new P_(A),R=new Lg(k),bt=new __(k,R),q=new D_(k,R,Qt,bt),X=new F_(k,q,R,bt,Qt),B=new U_(k,de,Ht),Z=new M_(Ot),K=new Jy(A,L,ie,de,bt,Z),st=new xv(A,Ot),lt=new Qy,W=new rv(ie),Ct=new x_(A,L,mt,X,p,a),ct=new hv(A,X,de),yt=new _v(k,Qt,de,mt),et=new y_(k,ie,Qt),rt=new L_(k,ie,Qt),Qt.programs=K.programs,A.capabilities=de,A.extensions=ie,A.properties=Ot,A.renderLists=lt,A.shadowMap=ct,A.state=mt,A.info=Qt}x!==An&&(D=new z_(x,e.width,e.height,l,s,r));let ot=new Ku(A,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(C){C===void 0||C===Mt||(Mt=C,this.setSize(Rt,Nt,!1))},this.getSize=function(C){return C.set(Rt,Nt)},this.setSize=function(C,H,j=!0){if(ot.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=C,Nt=H,e.width=Math.floor(C*Mt),e.height=Math.floor(H*Mt),j===!0&&(e.style.width=C+"px",e.style.height=H+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Rt*Mt,Nt*Mt).floor()},this.setDrawingBufferSize=function(C,H,j){Rt=C,Nt=H,Mt=j,e.width=Math.floor(C*j),e.height=Math.floor(H*j),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(x===An){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(at)},this.getViewport=function(C){return C.copy(zt)},this.setViewport=function(C,H,j,Y){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,H,j,Y),mt.viewport(at.copy(zt).multiplyScalar(ue()).round())},this.getScissor=function(C){return C.copy(jt)},this.setScissor=function(C,H,j,Y){C.isVector4?jt.set(C.x,C.y,C.z,C.w):jt.set(C,H,j,Y),mt.scissor(ht.copy(jt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(C){mt.setScissorTest(oe=C)},this.setOpaqueSort=function(C){nt=C},this.setTransparentSort=function(C){$t=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,j=!0){let Y=0;if(C){let $=!1;if(V!==null){let St=V.texture.format;$=m.has(St)}if($){let St=V.texture.type,It=g.has(St),wt=Ct.getClearColor(),At=Ct.getClearAlpha(),kt=wt.r,Yt=wt.g,le=wt.b;It?(v[0]=kt,v[1]=Yt,v[2]=le,v[3]=At,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=kt,b[1]=Yt,b[2]=le,b[3]=At,k.clearBufferiv(k.COLOR,0,b))}else Y|=k.COLOR_BUFFER_BIT}H&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),D!==null&&D.dispose(),Ct.dispose(),lt.dispose(),W.dispose(),Ht.dispose(),Ot.dispose(),L.dispose(),X.dispose(),q.dispose(),bt.dispose(),yt.dispose(),K.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Pf),ot.removeEventListener("sessionend",If),ls.stop()};function te(C){C.preventDefault(),to("WebGLRenderer: Context Lost."),I=!0}function vt(){to("WebGLRenderer: Context Restored."),I=!1;let C=Qt.autoReset,H=ct.enabled,j=ct.autoUpdate,Y=ct.needsUpdate,$=ct.type;Bt(),Qt.autoReset=C,ct.enabled=H,ct.autoUpdate=j,ct.needsUpdate=Y,ct.type=$}function xt(C){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){let H=C.target;H.removeEventListener("dispose",ee),Ue(H)}function Ue(C){Zn(C),Ot.remove(C)}function Zn(C){let H=Ot.get(C).programs;H!==void 0&&(H.forEach(function(j){K.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,j,Y,$,St){H===null&&(H=se);let It=$.isMesh&&$.matrixWorld.determinantAffine()<0,wt=em(C,H,j,Y,$);mt.setMaterial(Y,It);let At=j.index,kt=1;if(Y.wireframe===!0){if(At=q.getWireframeAttribute(j),At===void 0)return;kt=2}let Yt=j.drawRange,le=j.attributes.position,Lt=Yt.start*kt,ae=(Yt.start+Yt.count)*kt;St!==null&&(Lt=Math.max(Lt,St.start*kt),ae=Math.min(ae,(St.start+St.count)*kt)),At!==null?(Lt=Math.max(Lt,0),ae=Math.min(ae,At.count)):le!=null&&(Lt=Math.max(Lt,0),ae=Math.min(ae,le.count));let ze=ae-Lt;if(ze<0||ze===1/0)return;bt.setup($,Y,wt,j,At);let Te,Ee=et;if(At!==null&&(Te=R.get(At),Ee=rt,Ee.setIndex(Te)),$.isMesh)Y.wireframe===!0?(mt.setLineWidth(Y.wireframeLinewidth*ue()),Ee.setMode(k.LINES)):Ee.setMode(k.TRIANGLES);else if($.isLine){let cn=Y.linewidth;cn===void 0&&(cn=1),mt.setLineWidth(cn*ue()),$.isLineSegments?Ee.setMode(k.LINES):$.isLineLoop?Ee.setMode(k.LINE_LOOP):Ee.setMode(k.LINE_STRIP)}else $.isPoints?Ee.setMode(k.POINTS):$.isSprite&&Ee.setMode(k.TRIANGLES);if($.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let cn=$._multiDrawStarts,Dt=$._multiDrawCounts,_n=$._multiDrawCount,ye=At?R.get(At).bytesPerElement:1,cs=Ot.get(Y).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)cs.setValue(k,"_gl_DrawID",hn),Ee.render(cn[hn]/ye,Dt[hn])}else if($.isInstancedMesh)Ee.renderInstances(Lt,ze,$.count);else if(j.isInstancedBufferGeometry){let cn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,cn);Ee.renderInstances(Lt,ze,Dt)}else Ee.render(Lt,ze)};function Cf(C,H,j,Y){N!==null&&C.isNodeMaterial&&N.setObject(Y,C),ft===!0&&Z.setState(C,j,!1),C.transparent===!0&&C.side===Be&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,Nr(C,H,Y),C.side=Ji,C.needsUpdate=!0,Nr(C,H,Y),C.side=Be):Nr(C,H,Y)}this.compile=function(C,H,j=null){j===null&&(j=C),N!==null&&N.renderStart(C,H,j),M=W.get(j),M.init(H),E.push(M),j.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),C!==j&&C.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Tt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,Tt),ft===!0&&Z.setGlobalState(this.clippingPlanes,H),N!==null&&ct.render(M.state.shadowsArray,j,H);let Y=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let St=$.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let wt=St[It];Cf(wt,j,H,$),Y.add(wt)}else Cf(St,j,H,$),Y.add(St)}),M=E.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(C,H,j=null){let Y=this.compile(C,H,j);return new Promise($=>{function St(){if(Y.forEach(function(It){let At=Ot.get(It).currentProgram;(At===void 0||At.isReady())&&Y.delete(It)}),Y.size===0){$(C);return}setTimeout(St,10)}ie.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ph=null;function Qp(C){ph&&ph(C)}function Pf(){ls.stop()}function If(){ls.start()}let ls=new G0;ls.setAnimationLoop(Qp),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(C){ph=C,ot.setAnimationLoop(C),C===null?ls.stop():ls.start()},ot.addEventListener("sessionstart",Pf),ot.addEventListener("sessionend",If),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,H);let j=ot.enabled===!0&&ot.isPresenting===!0,Y=D!==null&&(V===null||j)&&D.begin(A,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,H,V),M=W.get(C,E.length),M.init(H),M.state.textureUnits=Ht.getTextureUnits(),E.push(M),_t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?gt.setFromArrayCamera(H):J.setFromProjectionMatrix(_t,zn,H.reversedDepth),Tt=this.localClippingEnabled,ft=Z.init(this.clippingPlanes,Tt),S=lt.get(C,_.length),S.init(),_.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let It=A.xr.getDepthSensingMesh();It!==null&&mh(It,H,-1/0,A.sortObjects)}mh(C,H,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(nt,$t),Jt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Jt&&Ct.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Z.beginShadows();let $=M.state.shadowsArray;if(ct.render($,C,H),ft===!0&&Z.endShadows(),(Y&&D.hasRenderPass())===!1){let It=S.opaque,wt=S.transmissive;if(M.setupLights(),H.isArrayCamera){let At=H.cameras;if(wt.length>0)for(let kt=0,Yt=At.length;kt<Yt;kt++){let le=At[kt];Lf(It,wt,C,le)}Jt&&Ct.render(C);for(let kt=0,Yt=At.length;kt<Yt;kt++){let le=At[kt];Df(S,C,le,le.viewport)}}else wt.length>0&&Lf(It,wt,C,H),Jt&&Ct.render(C),Df(S,C,H)}V!==null&&z===0&&(Ht.updateMultisampleRenderTarget(V),Ht.updateRenderTargetMipmap(V)),Y&&D.end(A),C.isScene===!0&&C.onAfterRender(A,C,H),bt.resetDefaultState(),G=-1,Q=null,E.pop(),E.length>0?(M=E[E.length-1],Ht.setTextureUnits(M.state.textureUnits),ft===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function mh(C,H,j,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let It=H.isArrayCamera?gt:J;if(!C.frustumCulled||C.intersectsFrustum(It)){Y&&Pt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_t);let wt=X.update(C),At=C.material;At.visible&&S.push(C,wt,At,j,Pt.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let It=H.isArrayCamera?gt:J;if(!C.frustumCulled||C.intersectsFrustum(It)){let wt=X.update(C),At=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Pt.copy(wt.boundingSphere.center)),Pt.applyMatrix4(C.matrixWorld).applyMatrix4(_t)),Array.isArray(At)){let kt=wt.groups;for(let Yt=0,le=kt.length;Yt<le;Yt++){let Lt=kt[Yt],ae=At[Lt.materialIndex];ae&&ae.visible&&S.push(C,wt,ae,j,Pt.z,Lt,H)}}else At.visible&&S.push(C,wt,At,j,Pt.z,null,H)}}}let St=C.children;for(let It=0,wt=St.length;It<wt;It++)mh(St[It],H,j,Y)}function Df(C,H,j,Y){let{opaque:$,transmissive:St,transparent:It}=C;M.setupLightsView(j),ft===!0&&Z.setGlobalState(A.clippingPlanes,j),Y&&mt.viewport(at.copy(Y)),$.length>0&&na($,H,j),St.length>0&&na(St,H,j),It.length>0&&na(It,H,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Lf(C,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Lt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new nn(1,1,{generateMipmaps:!0,type:Lt?En:An,minFilter:As,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let St=M.state.transmissionRenderTarget[Y.id],It=Y.viewport||at;St.setSize(It.z*A.transmissionResolutionScale,It.w*A.transmissionResolutionScale);let wt=A.getRenderTarget(),At=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor(tt),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),Jt&&Ct.render(j);let Yt=A.toneMapping;A.toneMapping=_i;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),ft===!0&&Z.setGlobalState(A.clippingPlanes,Y),na(C,j,Y),Ht.updateMultisampleRenderTarget(St),Ht.updateRenderTargetMipmap(St),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ae=0,ze=H.length;ae<ze;ae++){let Te=H[ae],{object:Ee,geometry:cn,material:Dt,group:_n}=Te;if(Dt.side===Be&&Ee.layers.test(Y.layers)){let ye=Dt.side;Dt.side=rn,Dt.needsUpdate=!0,Nf(Ee,j,Y,cn,Dt,_n),Dt.side=ye,Dt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Ht.updateMultisampleRenderTarget(St),Ht.updateRenderTargetMipmap(St))}A.setRenderTarget(wt,At,kt),A.setClearColor(tt,ut),le!==void 0&&(Y.viewport=le),A.toneMapping=Yt}function na(C,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let $=0,St=C.length;$<St;$++){let It=C[$],{object:wt,geometry:At,group:kt}=It,Yt=It.material;Yt.allowOverride===!0&&Y!==null&&(Yt=Y),wt.layers.test(j.layers)&&Nf(wt,H,j,At,Yt,kt)}}function Nf(C,H,j,Y,$,St){N!==null&&$.isNodeMaterial&&N.setObject(C,$),C.onBeforeRender(A,H,j,Y,$,St),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(A,H,j,Y,C,St),$.transparent===!0&&$.side===Be&&$.forceSinglePass===!1?($.side=rn,$.needsUpdate=!0,A.renderBufferDirect(j,H,Y,$,C,St),$.side=Ji,$.needsUpdate=!0,A.renderBufferDirect(j,H,Y,$,C,St),$.side=Be):A.renderBufferDirect(j,H,Y,$,C,St),C.onAfterRender(A,H,j,Y,$,St)}function Uf(C){let H=0;for(let j of C)j.texture!==null&&H++;return H}function Nr(C,H,j){H.isScene!==!0&&(H=se);let Y=Ot.get(C),$=M.state.lights,St=M.state.shadowsArray,It=$.state.version,wt=K.getParameters(C,$.state,St,H,j,M.state.lightProbeGridArray),At=K.getProgramCacheKey(wt),kt=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let Yt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=L.get(C.envMap||Y.environment,Yt),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",ee),kt=new Map,Y.programs=kt,Y.programVariants=new Map);let le=kt.get(At);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===It)return Of(C,wt),le}else wt.uniforms=K.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,j,wt),C.onBeforeCompile(wt,A),le=K.acquireProgram(wt,At),kt.set(At,le),Y.uniforms=wt.uniforms;let Lt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Lt.clippingPlanes=Z.uniform),Of(C,wt),Y.needsLights=im(C),Y.lightsStateVersion=It,Y.needsLights&&(Lt.ambientLightColor.value=$.state.ambient,Lt.sunLights.value=$.state.sun,Lt.sunLightShadows.value=$.state.sunShadow,Lt.directionalLights.value=$.state.directional,Lt.directionalLightShadows.value=$.state.directionalShadow,Lt.spotLights.value=$.state.spot,Lt.spotLightShadows.value=$.state.spotShadow,Lt.rectAreaLights.value=$.state.rectArea,Lt.ltc_1.value=$.state.rectAreaLTC1,Lt.ltc_2.value=$.state.rectAreaLTC2,Lt.pointLights.value=$.state.point,Lt.pointLightShadows.value=$.state.pointShadow,Lt.hemisphereLights.value=$.state.hemi,Lt.sunShadowMatrix.value=$.state.sunShadowMatrix,Lt.sunShadowCascade.value=$.state.sunShadowCascade,Lt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Lt.spotLightMatrix.value=$.state.spotLightMatrix,Lt.spotLightMap.value=$.state.spotLightMap,Lt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Uf(M.state.lightProbeGridArray),Y.currentProgram=le,Y.uniformsList=null,le}function tm(C,H,j,Y,$){let St=Ot.get(C),It=St.currentProgram.id+","+Y+","+$,wt=St.programVariants.get(It);return wt===void 0?(wt=Nr(C,H,j),St.programVariants.set(It,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=Y,St.toneMapping=$),wt}function Ff(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Er.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Of(C,H){let j=Ot.get(C);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function em(C,H,j,Y,$){H.isScene!==!0&&(H=se),Ht.resetTextureUnits();let St=H.fog,It=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,wt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ce.workingColorSpace,At=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,kt=L.get(Y.envMap||It,At),Yt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,le=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Lt=!!j.morphAttributes.position,ae=!!j.morphAttributes.normal,ze=!!j.morphAttributes.color,Te=_i;Y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Te=A.toneMapping);let Ee=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,cn=Ee!==void 0?Ee.length:0,Dt=Ot.get(Y),_n=M.state.lights;if(ft===!0&&(Tt===!0||C!==Q)){let Pe=C===Q&&Y.id===G;Z.setState(Y,C,Pe)}let ye=!1,cs=!1;Y.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==_n.state.version||$.isBatchedMesh&&Dt.batching===!1||!$.isBatchedMesh&&Dt.batching===!0||$.isBatchedMesh&&Dt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Dt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Dt.instancing===!1||!$.isInstancedMesh&&Dt.instancing===!0||$.isSkinnedMesh&&Dt.skinning===!1||!$.isSkinnedMesh&&Dt.skinning===!0||$.isInstancedMesh&&Dt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Dt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Dt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Dt.instancingMorph===!1&&$.morphTexture!==null||Dt.envMap!==kt||Y.fog===!0&&Dt.fog!==St||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Z.numPlanes||Dt.numIntersection!==Z.numIntersection)||Dt.vertexAlphas!==Yt||Dt.vertexTangents!==le||Dt.morphTargets!==Lt||Dt.morphNormals!==ae||Dt.morphColors!==ze||Dt.morphTargetsCount!==cn||Dt.numLightProbeGrids!==Uf(M.state.lightProbeGridArray)?ye=!0:(Dt.outputColorSpace!==wt||Dt.toneMapping!==Te)&&(cs=!0):(ye=!0,Dt.__version=Y.version);let hn=Dt.currentProgram;(ye===!0||cs===!0)&&(hn=cs===!0?tm(Y,H,$,wt,Te):Nr(Y,H,$),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,hn,Dt));let ia=!1,Bi=!1,hs=!1,pe=hn.getUniforms(),tn=Dt.uniforms;if(mt.useProgram(hn.program)&&(ia=!0,Bi=!0,hs=!0),Y.id!==G&&(G=Y.id,Bi=!0),ia||Q!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pe.setValue(k,"projectionMatrix",C.projectionMatrix),pe.setValue(k,"viewMatrix",C.matrixWorldInverse);let Ye=pe.map.cameraPosition;Ye!==void 0&&Ye.setValue(k,qt.setFromMatrixPosition(C.matrixWorld)),de.logarithmicDepthBuffer&&pe.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pe.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,Bi=!0,hs=!0)}if(Dt.needsLights&&(_n.state.sunShadowMap.length>0&&pe.setValue(k,"sunShadowMap",_n.state.sunShadowMap,Ht),_n.state.directionalShadowMap.length>0&&pe.setValue(k,"directionalShadowMap",_n.state.directionalShadowMap,Ht),_n.state.spotShadowMap.length>0&&pe.setValue(k,"spotShadowMap",_n.state.spotShadowMap,Ht),_n.state.pointShadowMap.length>0&&pe.setValue(k,"pointShadowMap",_n.state.pointShadowMap,Ht)),$.isSkinnedMesh){pe.setOptional(k,$,"bindMatrix"),pe.setOptional(k,$,"bindMatrixInverse");let Pe=$.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(k,"boneTexture",Pe.boneTexture,Ht))}$.isBatchedMesh&&(pe.setOptional(k,$,"batchingTexture"),pe.setValue(k,"batchingTexture",$._matricesTexture,Ht),pe.setOptional(k,$,"batchingIdTexture"),pe.setValue(k,"batchingIdTexture",$._indirectTexture,Ht),pe.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(k,"batchingColorTexture",$._colorsTexture,Ht));let $n=j.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&B.update($,j,hn),(Bi||Dt.receiveShadow!==$.receiveShadow)&&(Dt.receiveShadow=$.receiveShadow,pe.setValue(k,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(tn.envMapIntensity.value=H.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=vv()),Bi){if(pe.setValue(k,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&nm(tn,hs),St&&Y.fog===!0&&st.refreshFogUniforms(tn,St),st.refreshMaterialUniforms(tn,Y,Mt,Nt,M.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Pe=y,Ye=0;for(let ci of M.state.lightProbeGridArray)ci.texture!==null&&(Pe.textures[Ye]=ci.texture,Pe.min[Ye]=ci.boundingBox.min,Pe.max[Ye]=ci.boundingBox.max,Pe.resolution[Ye]=ci.resolution,Pe.intensity[Ye]=ci.intensity,Ye++);for(let ci in Pe)Pe[ci].length=Ye;tn.probesSH.value=Pe.textures,tn.probesMin.value=Pe.min,tn.probesMax.value=Pe.max,tn.probesResolution.value=Pe.resolution,tn.probesIntensity.value=Pe.intensity}Er.upload(k,Ff(Dt),tn,Ht)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Er.upload(k,Ff(Dt),tn,Ht),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pe.setValue(k,"center",$.center),pe.setValue(k,"modelViewMatrix",$.modelViewMatrix),pe.setValue(k,"normalMatrix",$.normalMatrix),pe.setValue(k,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Pe=Y.uniformsGroups;for(let Ye=0,ci=Pe.length;Ye<ci;Ye++){let Bf=Pe[Ye];yt.update(Bf,hn),yt.bind(Bf,hn)}}return hn}function nm(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function im(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,H,j){let Y=Ot.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ot.get(C.texture).__webglTexture=H,Ot.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let j=Ot.get(C);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,j=0){V=C,F=H,z=j;let Y=null,$=!1,St=!1;if(C){let wt=Ot.get(C);if(wt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(k.FRAMEBUFFER,wt.__webglFramebuffer),at.copy(C.viewport),ht.copy(C.scissor),Ft=C.scissorTest,mt.viewport(at),mt.scissor(ht),mt.setScissorTest(Ft),G=-1;return}else if(wt.__webglFramebuffer===void 0)Ht.setupRenderTarget(C);else if(wt.__hasExternalTextures)Ht.rebindTextures(C,Ot.get(C.texture).__webglTexture,Ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Yt=C.depthTexture;if(wt.__boundDepthTexture!==Yt){if(Yt!==null&&Ot.has(Yt)&&(C.width!==Yt.image.width||C.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(C)}}let At=C.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(St=!0);let kt=Ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?Y=kt[H][j]:Y=kt[H],$=!0):C.samples>0&&Ht.useMultisampledRTT(C)===!1?Y=Ot.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?Y=kt[j]:Y=kt,at.copy(C.viewport),ht.copy(C.scissor),Ft=C.scissorTest}else at.copy(zt).multiplyScalar(Mt).round(),ht.copy(jt).multiplyScalar(Mt).round(),Ft=oe;if(j!==0&&(Y=O),mt.bindFramebuffer(k.FRAMEBUFFER,Y)&&mt.drawBuffers(C,Y),mt.viewport(at),mt.scissor(ht),mt.setScissorTest(Ft),$){let wt=Ot.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,j)}else if(St){let wt=H;for(let At=0;At<C.textures.length;At++){let kt=Ot.get(C.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,kt.__webglTexture,j,wt)}}else if(C!==null&&j!==0){let wt=Ot.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wt.__webglTexture,j)}G=-1};function zf(C){let H=Ot.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=de.textureFormatReadable(C.format),H.__typeReadable=de.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,j,Y,$,St,It,wt=0){if(!(C&&C.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At){let kt=mt.getBoundFramebuffer(k.READ_FRAMEBUFFER);mt.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let Yt=C.textures[wt],le=Yt.format,Lt=Yt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let ae=zf(Yt);if(ae.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&j>=0&&j<=C.height-$&&k.readPixels(H,j,Y,$,dt.convert(le),dt.convert(Lt),St)}finally{mt.bindFramebuffer(k.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,H,j,Y,$,St,It,wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At)if(H>=0&&H<=C.width-Y&&j>=0&&j<=C.height-$){let kt=mt.getBoundFramebuffer(k.READ_FRAMEBUFFER);mt.bindFramebuffer(k.READ_FRAMEBUFFER,At);let Yt=C.textures[wt],le=Yt.format,Lt=Yt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+wt);let ae=zf(Yt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ze),k.bufferData(k.PIXEL_PACK_BUFFER,St.byteLength,k.STREAM_READ),k.readPixels(H,j,Y,$,dt.convert(le),dt.convert(Lt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(k.READ_FRAMEBUFFER,kt);let Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await f0(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ze),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,St),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ze),k.deleteSync(Te),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,j=0){let Y=Math.pow(2,-j),$=Math.floor(C.image.width*Y),St=Math.floor(C.image.height*Y),It=H!==null?H.x:0,wt=H!==null?H.y:0;Ht.setTexture2D(C,0),mt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,It,wt,$,St),mt.unbindTexture()},this.copyTextureToTexture=function(C,H,j=null,Y=null,$=0,St=0){let It,wt,At,kt,Yt,le,Lt,ae,ze,Te=C.isCompressedTexture?C.mipmaps[St]:C.image;if(j!==null)It=j.max.x-j.min.x,wt=j.max.y-j.min.y,At=j.isBox3?j.max.z-j.min.z:1,kt=j.min.x,Yt=j.min.y,le=j.isBox3?j.min.z:0;else{let pe=Math.pow(2,-$);It=Math.floor(C.width*pe),wt=Math.floor(C.height*pe),C.isDataArrayTexture?At=Te.depth:C.isData3DTexture?At=Math.floor(Te.depth*pe):At=1,kt=0,Yt=0,le=0}Y!==null?(Lt=Y.x,ae=Y.y,ze=Y.z):(Lt=0,ae=0,ze=0);let Ee=dt.convert(H.format),cn=dt.convert(H.type),Dt;H.isData3DTexture?(Ht.setTexture3D(H,0),Dt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ht.setTexture2DArray(H,0),Dt=k.TEXTURE_2D_ARRAY):(Ht.setTexture2D(H,0),Dt=k.TEXTURE_2D),mt.activeTexture(k.TEXTURE0),mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),mt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let _n=mt.getParameter(k.UNPACK_ROW_LENGTH),ye=mt.getParameter(k.UNPACK_IMAGE_HEIGHT),cs=mt.getParameter(k.UNPACK_SKIP_PIXELS),hn=mt.getParameter(k.UNPACK_SKIP_ROWS),ia=mt.getParameter(k.UNPACK_SKIP_IMAGES);mt.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Yt),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,le);let Bi=C.isDataArrayTexture||C.isData3DTexture,hs=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let pe=Ot.get(C),tn=Ot.get(H),$n=Ot.get(pe.__renderTarget),Pe=Ot.get(tn.__renderTarget);mt.bindFramebuffer(k.READ_FRAMEBUFFER,$n.__webglFramebuffer),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ye=0;Ye<At;Ye++)Bi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,$,le+Ye),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(H).__webglTexture,St,ze+Ye)),k.blitFramebuffer(kt,Yt,kt+It,Yt+wt,Lt,ae,Lt+It,ae+wt,k.DEPTH_BUFFER_BIT,k.NEAREST);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Ot.has(C)){let pe=Ot.get(C),tn=Ot.get(H);mt.bindFramebuffer(k.READ_FRAMEBUFFER,w),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,P);for(let $n=0;$n<At;$n++)Bi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pe.__webglTexture,$,le+$n):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pe.__webglTexture,$),hs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tn.__webglTexture,St,ze+$n):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tn.__webglTexture,St),$!==0?k.blitFramebuffer(kt,Yt,kt+It,Yt+wt,Lt,ae,Lt+It,ae+wt,k.COLOR_BUFFER_BIT,k.NEAREST):hs?k.copyTexSubImage3D(Dt,St,Lt,ae,ze+$n,kt,Yt,It,wt):k.copyTexSubImage2D(Dt,St,Lt,ae,kt,Yt,It,wt);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else hs?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Dt,St,Lt,ae,ze,It,wt,At,Ee,cn,Te.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,St,Lt,ae,ze,Te.width,Te.height,At,Ee,Te.data):k.texSubImage3D(Dt,St,Lt,ae,ze,It,wt,At,Ee,cn,Te):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,St,Lt,ae,It,wt,Ee,cn,Te.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,St,Lt,ae,Te.width,Te.height,Ee,Te.data):k.texSubImage2D(k.TEXTURE_2D,St,Lt,ae,It,wt,Ee,cn,Te);mt.pixelStorei(k.UNPACK_ROW_LENGTH,_n),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,cs),mt.pixelStorei(k.UNPACK_SKIP_ROWS,hn),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,ia),St===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Dt),mt.unbindTexture()},this.initRenderTarget=function(C){Ot.get(C).__webglFramebuffer===void 0&&Ht.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ht.setTextureCube(C,0):C.isData3DTexture?Ht.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ht.setTexture2DArray(C,0):Ht.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){F=0,z=0,V=null,mt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function Go(i=1){let t=i>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(e.range(n,s+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e}var T=Go(1087);function vc(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Mv(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),l=r*r*(3-2*r),a=vc(e,n),c=vc(e+1,n),h=vc(e,n+1),u=vc(e+1,n+1);return a+(c-a)*o+(h-a)*l+(a-c-h+u)*o*l}function Nn(i,t,e=4){let n=0,s=.5,r=1;for(let o=0;o<e;o++)n+=Mv(i*r,t*r)*s,s*=.5,r*=2.03;return n}var he=(i,t,e)=>i<t?t:i>e?e:i,De=(i,t,e)=>i+(t-i)*e,je=(i,t,e)=>{let n=he((e-i)/(t-i),0,1);return n*n*(3-2*n)};var Ut=90,Xt=70,xe=-.6,mn=-8,ju=[[-92,40],[-70,39],[-46,41.5],[-22,39.5],[2,40.5],[22,39],[32,37],[44,34],[54,31],[62,24],[69,15],[80,12],[92,7],[92,74],[-92,74]],bv=[[58,52],[63,46],[74,43.5],[84,46],[87,54],[84,62.5],[73,66],[63,62.5]],Wo=[[-64,-43],[-66.5,-28],[-67.5,-12],[-69,0],[-70,12],[-68,26],[-66,36],[-65,44]],bc=3.6,Xe={x:47,z:-20,rx:9.5,rz:7.5},Mc={x:-64,z:-43.5,r:3.4},Se={x:-38,z:-48,h:6.2},Ui={x:-58,z:-58},ke={x0:34,x1:84,z0:-68,z1:-39};function ep(i,t,e,n,s,r){let o=s-e,l=r-n,a=he(((i-e)*o+(t-n)*l)/(o*o+l*l||1),0,1);return Math.hypot(i-e-o*a,t-n-l*a)}function tp(i,t,e){let n=1/0,s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){let[l,a]=e[r],[c,h]=e[o];n=Math.min(n,ep(i,t,l,a,c,h)),a>t!=h>t&&i<(c-l)*(t-a)/(h-a)+l&&(s=!s)}return s?-n:n}function Sv(i,t,e){let n=1/0;for(let s=1;s<e.length;s++)n=Math.min(n,ep(i,t,e[s-1][0],e[s-1][1],e[s][0],e[s][1]));return n}function He(i,t){let e=tp(i,t,ju);t>45&&e<0&&(e=Math.min(e,-6));let n=tp(i,t,bv);e=Math.max(e,-n),e=Math.min(e,Sv(i,t,Wo)-bc/2);let s=(i-Xe.x)/Xe.rx,r=(t-Xe.z)/Xe.rz,o=1+(Nn(Math.atan2(r,s)*2.3+7,.5)-.45)*.28;return e=Math.min(e,(Math.hypot(s,r)-o)*Math.min(Xe.rx,Xe.rz)),e=Math.min(e,Math.hypot(i-Mc.x,t-Mc.z)-Mc.r),e}function Xo(i,t){let e=je(-37,-66,t);if(e<=0)return 0;let n=(o,l)=>Math.exp(-(((i-o)/l)**2)),s=6.5+12*n(-42,26)+8*n(58,20)+5*n(2,16)+4*n(-82,12),r=e*s*(.62+.75*Nn(i*.07+3,t*.07+9));if(r+=e*(Nn(i*.22,t*.22)-.5)*2.6,i>ke.x0&&i<ke.x1&&t<ke.z1){let o=je(ke.x0,ke.x0+6,i)*je(ke.x1,ke.x1-4,i),l=1.35,a=r/l,c=a-Math.floor(a),h=(Math.floor(a)+je(.72,1,c))*l;r=De(r,h,o)}return Math.max(0,r)}function _e(i,t){let e=Xo(i,t),n=Math.hypot(i-Se.x,(t-Se.z)*1.25);e=De(e,Se.h,je(11,6.5,n));let s=Math.hypot(i-Ui.x,t-Ui.z);e=De(e,17,je(6.5,3,s));let r=Math.abs(i-Mc.x);r<9&&t<-45&&(e=Math.max(e,9.5*je(-45.8,-47.4,t)*je(9,3,r)));let o=He(i,t);return o<0?Math.min(e,xe-.15-Math.min(2.4,-o*.55)):o<.7?Math.min(e,De(xe-.15,Math.max(e,0),o/.7)):e}var Sc=[{pts:[[-86,0],[20,0]],w:5.4,style:"slab"},{pts:[[20,0],[88,0]],w:5.4,style:"slab"},{pts:[[20,-35],[20,34]],w:6.4,style:"asphalt"},{pts:[[20,22],[63,22]],w:4.8,style:"asphalt"},{pts:[[62,22],[62,-35]],w:4.6,style:"asphalt"},{pts:[[20,-35],[62,-35]],w:4.6,style:"asphalt"},{pts:[[-76,33],[31,33]],w:4.6,style:"slab"},{pts:[[-76,33],[-76,0]],w:4.4,style:"asphalt"},{pts:[[-30,-2],[-30,-9]],w:4.2,style:"path"},{pts:[[-55,10],[14,10]],w:1.6,style:"path"},{pts:[[-42,3],[-42,31]],w:1.8,style:"path"},{pts:[[-16,3],[-16,31]],w:1.8,style:"path"},{pts:[[-55,3],[-55,31]],w:1.6,style:"path"},{pts:[[30,-2],[31,-12],[36,-17],[36.5,-26],[47,-29.5],[57,-25],[58,-14],[50,-10],[36,-10],[31,-12]],w:1.7,style:"path"},{pts:[[-30,-34],[-33,-40],[-42,-41],[-42,-44],[-38,-45]],w:1.5,style:"stair"},{pts:[[-8,-36],[-4,-42],[-14,-46],[-8,-52],[-20,-58]],w:1.2,style:"path"},{pts:[[30,35],[40,30],[56,25],[62,22]],w:2.4,style:"path"}],np=[[-56,-37,-4,-8.4,"templeBrick"],[-33,-36,-27,-8,"slab"],[13,-7,27,7,"round"],[-5,13,13,30,"templeBrick"],[29,5.5,60,18.8,"slab"],[-72,3.4,15,31,"earth"],[-72,-7.6,15,-3,"slab"],[14.6,-33,25.4,30,"walk"],[27,25,56,30.5,"templeBrick"],[64,-32,87,-3,"earth"],[27,-8,60,-3,"walk"],[-76,35,30,38.2,"walk"]],wc={a:[27.5,35.2],b:[65.5,50.5],deck:.55},gn={x0:-89,x1:-79.6,z0:-30,z1:28};var Ec='"Kaiti SC","STKaiti","KaiTi","Noto Serif CJK SC","Noto Serif SC","Songti SC","SimSun",serif',wv='"PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Noto Sans SC",sans-serif';function ts(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function es(i,{srgb:t=!0,repeat:e=!1,aniso:n=8}={}){let s=new co(i);return t&&(s.colorSpace=vn),e&&(s.wrapS=s.wrapT=tr),s.anisotropy=n,s}var Tc=class{constructor(t=2048,e=4096){this.W=t,this.H=e,[this.c,this.g]=ts(t,e),this.g.fillStyle="#7a1f16",this.g.fillRect(0,0,t,e),this.x=4,this.y=4,this.row=0,this.cache=new Map,this.texture=es(this.c,{aniso:8})}alloc(t,e){if(this.x+t+4>this.W&&(this.x=4,this.y+=this.row+8,this.row=0),this.y+e+4>this.H)throw new Error("sign atlas is full");let n={x:this.x,y:this.y,w:t,h:e};return this.x+=t+8,this.row=Math.max(this.row,e),n}rect(t){return{u0:t.x/this.W,u1:(t.x+t.w)/this.W,v0:1-(t.y+t.h)/this.H,v1:1-t.y/this.H,aspect:t.w/t.h}}text(t,{vertical:e=!1,style:n="red",size:s=72,border:r=!0,sub:o=""}={}){let l=[t,e,n,s,r,o].join("|");if(this.cache.has(l))return this.cache.get(l);let a=[...t],c=this.g;c.font=`bold ${s}px ${Ec}`;let h=s*.28,u,f;e?(u=s+h*2,f=s*1.08*a.length+h*2):(u=c.measureText(t).width+h*2.4,f=s+h*2+(o?s*.42:0)),u=Math.ceil(u),f=Math.ceil(f);let d=this.alloc(u,f),p={red:["#a8231a","#ffd66b","#e9b24a"],black:["#1d1712","#f0c566","#b98d38"],gold:["#c9962f","#5a1208","#6e2a10"],green:["#1f5c4a","#f3ead2","#d9c590"],white:["#efe8da","#7b1b12","#8d6a4a"],blue:["#1f4a7a","#ffffff","#cfe0f5"],paper:["#c4281c","#141006","#e2a93a"],couplet:["#cc2a1e","#1a1206","#cc2a1e"],stone:["#8b8579","#2b2118","#a9a294"]},[x,m,g]=p[n]||p.red;c.save(),c.translate(d.x,d.y),c.fillStyle=x,c.fillRect(0,0,u,f),r&&(c.strokeStyle=g,c.lineWidth=Math.max(3,s*.07),c.strokeRect(c.lineWidth,c.lineWidth,u-2*c.lineWidth,f-2*c.lineWidth)),c.fillStyle=m,c.textAlign="center",c.textBaseline="middle",c.font=`bold ${s}px ${Ec}`,e?a.forEach((b,y)=>c.fillText(b,u/2,h+s*1.08*(y+.5))):(c.fillText(t,u/2,h+s*.54),o&&(c.font=`${s*.34}px ${wv}`,c.fillText(o,u/2,h+s*1.24,u-h))),c.restore();let v=this.rect(d);return this.cache.set(l,v),this.texture.needsUpdate=!0,v}draw(t,e,n,s){if(this.cache.has(t))return this.cache.get(t);let r=this.alloc(e,n);this.g.save(),this.g.translate(r.x,r.y),this.g.beginPath(),this.g.rect(0,0,e,n),this.g.clip(),s(this.g,e,n),this.g.restore();let o=this.rect(r);return this.cache.set(t,o),this.texture.needsUpdate=!0,o}},Ac=Ut*2,Rc=Xt*2;function ip(i=18){let[t,e]=ts(Ac*i,Rc*i),n=Go(77);e.save(),e.scale(i,i),e.translate(Ut,Xt),e.fillStyle="#7e9a52",e.fillRect(-Ut,-Xt,Ac,Rc);for(let a=0;a<26e3;a++){let c=n.range(-Ut,Ut),h=n.range(-Xt,Xt);e.fillStyle=n.pick(["#6f8c46","#8aa85a","#94a95c","#668243","#a1ae66","#74944e"]),e.beginPath(),e.ellipse(c,h,n.range(.12,.7),n.range(.1,.45),n.range(0,3.14),0,6.3),e.fill()}let s=(a,c,h,u,f)=>{e.fillStyle=f,e.fillRect(a,c,h-a,u-c)};for(let a=-Xt;a<Xt;a+=.6)for(let c=-Ut;c<Ut;c+=.6){let h=He(c,a);h<1.9&&h>-3&&(e.fillStyle=h<0?n.pick(["#6d6a52","#77725a","#66654f"]):n.pick(["#c6ae82","#bca477","#cfb98e","#b39c70"]),e.globalAlpha=h>1.2?.55:1,e.beginPath(),e.arc(c+n.range(-.25,.25),a+n.range(-.25,.25),.52,0,6.3),e.fill())}e.globalAlpha=1;let r=(a,c,h,u,f,d,p,x,m=!0)=>{e.save(),e.beginPath(),e.rect(a,c,h-a,u-c),e.clip(),s(a,c,h,u,x);let g=0;for(let v=c;v<u;v+=d,g++)for(let b=a-(m&&g%2?f/2:0);b<h;b+=f)e.fillStyle=n.pick(p),e.fillRect(b+.04,v+.04,f-.08,d-.08);e.restore()};for(let[a,c,h,u,f]of np)if(f==="templeBrick")r(a,c,h,u,.95,.95,["#b5694c","#aa5f44","#be7254","#a7674f","#b77a5c"],"#8a6c58",!1);else if(f==="slab")r(a,c,h,u,1.6,.8,["#b3aa9a","#a9a193","#bcb4a2","#a39c8e"],"#857d70");else if(f==="walk")r(a,c,h,u,.8,.8,["#c3b39b","#baa990","#c9baa2","#b4a48d"],"#968771",!1);else if(f==="earth")for(let d=0;d<(h-a)*(u-c)*2.4;d++)e.fillStyle=n.pick(["#b29a76","#a8906c","#bba583","#9e8a66","#b7a27c"]),e.beginPath(),e.ellipse(n.range(a,h),n.range(c,u),n.range(.3,1.1),n.range(.25,.8),n.range(0,3),0,6.3),e.fill();else if(f==="round"){let d=(a+h)/2,p=(c+u)/2;for(let x=7.4;x>0;x-=.7)e.fillStyle=x%1.4<.7?"#b9ae9a":"#9f968a",e.beginPath(),e.arc(d,p,x,0,6.3),e.fill()}r(-31.6,-36,-28.4,-8.4,1.05,.7,["#cdc6b6","#c4bdae","#d4cdbd"],"#938b7d");for(let a=-33;a<-9;a+=5){e.strokeStyle="#8d8373",e.lineWidth=.12,e.beginPath(),e.arc(-30,a,.9,0,6.3),e.stroke();for(let c=0;c<8;c++)e.beginPath(),e.ellipse(-30+Math.cos(c*Math.PI/4)*.48,a+Math.sin(c*Math.PI/4)*.48,.38,.17,c*Math.PI/4,0,6.3),e.stroke()}let o=(a,c,h)=>{e.strokeStyle=h,e.lineWidth=c,e.lineCap="butt",e.lineJoin="round",e.beginPath(),a.forEach((u,f)=>f?e.lineTo(u[0],u[1]):e.moveTo(u[0],u[1])),e.stroke()};for(let a of Sc){let{pts:c,w:h,style:u}=a;if(u==="asphalt")o(c,h+.7,"#a89c88"),o(c,h,"#5d5955"),e.save(),e.setLineDash([1.4,1.2]),o(c,.14,"#e9dfb9"),e.restore();else if(u==="slab"){o(c,h+.6,"#7d7567"),o(c,h,"#a9a091");for(let f=1;f<c.length;f++){let[d,p]=c[f-1],[x,m]=c[f],g=Math.hypot(x-d,m-p),v=(x-d)/g,b=(m-p)/g;for(let y=0;y<g;y+=.72)for(let S=-h/2+.05;S<h/2-.1;){let M=n.range(.7,1.5),_=Math.min(M,h/2-S),E=d+v*(y+.36)-b*(S+_/2),D=p+b*(y+.36)+v*(S+_/2);e.fillStyle=n.pick(["#bab2a2","#aea697","#c4bcab","#a59f93","#b6ab98","#b9a893"]),e.save(),e.translate(E,D),e.rotate(Math.atan2(b,v)),e.fillRect(-.32,-_/2+.04,.66,_-.08),e.restore(),S+=M}}}else(u==="path"||u==="stair")&&(o(c,h+.3,"#9c8c6e"),o(c,h,u==="stair"?"#b9b2a2":"#c8b490"),u==="stair"&&(e.save(),e.setLineDash([.12,.45]),o(c,h,"#7d776b"),e.restore()))}e.fillStyle="#ece6d6";for(let a=-2.4;a<=2.4;a+=.9)e.fillRect(11,a-.22,2.3,.44),e.fillRect(26.7,a-.22,2.3,.44),e.fillRect(20+a-.22,-10.3,.44,2.3),e.fillRect(20+a-.22,8,.44,2.3);for(let a=gn.z0;a<gn.z1;a+=7.2){s(gn.x0,a,gn.x1,a+7.2,"#8c7a55"),s(gn.x0+.5,a+.5,gn.x1-.5,a+6.7,n.pick(["#5f7c5e","#6a8660","#567669"]));for(let c=a+.9;c<a+6.5;c+=.55)for(let h=gn.x0+.8;h<gn.x1-.7;h+=.5)e.fillStyle=n.pick(["#9cc25c","#8db350","#a8cc66"]),e.fillRect(h,c,.14,.24)}for(let a=0;a<6e4;a++)e.fillStyle=n.chance(.5)?"rgba(60,45,30,0.14)":"rgba(255,250,230,0.12)",e.fillRect(n.range(-Ut,Ut),n.range(-Xt,Xt),n.range(.06,.2),n.range(.06,.2));return e.restore(),es(t,{aniso:16})}function sp(i){let[e,n]=ts(Ac*6,Rc*6);n.fillStyle="#000",n.fillRect(0,0,e.width,e.height),n.globalCompositeOperation="lighter";for(let s of i){let r=(s.x+Ut)*6,o=(s.z+Xt)*6,l=s.r*6,a=new pt(s.color),[c,h,u]=[a.r,a.g,a.b].map(p=>Math.round(Math.pow(p,1/2.2)*255)),f=n.createRadialGradient(r,o,0,r,o,l),d=he(.34*s.i,0,1);f.addColorStop(0,`rgba(${c},${h},${u},${d})`),f.addColorStop(.35,`rgba(${c},${h},${u},${d*.5})`),f.addColorStop(1,`rgba(${c},${h},${u},0)`),n.fillStyle=f,n.fillRect(r-l,o-l,l*2,l*2)}return es(e,{srgb:!1})}function rp(){let e=new Uint8Array(403200);for(let s=0;s<280;s++)for(let r=0;r<360;r++){let o=-Ut+(r+.5)/360*Ac,l=-Xt+(s+.5)/280*Rc,a=He(o,l),c=Math.round(he(-a/8,0,1)*255),h=(s*360+r)*4;e[h]=c,e[h+1]=Math.round(he((a+2)/4,0,1)*255),e[h+2]=0,e[h+3]=255}let n=new xs(e,360,280);return n.magFilter=n.minFilter=en,n.needsUpdate=!0,n}function op(){let[i,t]=ts(1024,1024),e=Go(5),n=6,s=1024/n;for(let r=0;r<n;r++){let o=e.pick([[152,100,58],[162,108,64],[142,92,52],[168,116,70]]);t.fillStyle=`rgb(${o})`,t.fillRect(r*s,0,s,1024);for(let l=0;l<90;l++){let a=r*s+e()*s,c=e.range(2,9),h=e.range(0,6);t.strokeStyle=e.chance(.6)?`rgba(45,22,8,${e.range(.08,.3)})`:`rgba(190,128,74,${e.range(.06,.2)})`,t.lineWidth=e.range(.6,2.6),t.beginPath();for(let u=0;u<=1024;u+=16){let f=he(a+Math.sin(u*.006+h)*c+(Nn(u*.02,l)-.5)*8,r*s,(r+1)*s);u?t.lineTo(f,u):t.moveTo(f,u)}t.stroke()}t.fillStyle="rgba(25,10,4,0.65)",t.fillRect(r*s,0,2.5,1024)}return es(i,{repeat:!0,aniso:8})}function ap(){let[i,t]=ts(1600,300),e=t.createLinearGradient(0,0,1600,300);e.addColorStop(0,"#8d6a2c"),e.addColorStop(.3,"#e7c772"),e.addColorStop(.55,"#b58f41"),e.addColorStop(.8,"#f0d68a"),e.addColorStop(1,"#94702f"),t.fillStyle=e,t.fillRect(0,0,1600,300),t.strokeStyle="#5c4214",t.lineWidth=8,t.strokeRect(18,18,1564,264),t.lineWidth=3,t.strokeRect(34,34,1532,232),t.fillStyle="#3a2708",t.textAlign="center",t.textBaseline="middle",t.font=`bold 130px ${Ec}`,t.fillText("泉 州 · 刺 桐 城",800,118),t.font='italic 46px Georgia, "Times New Roman", serif',t.fillText("QUANZHOU  —  Zayton, City of the Coral Trees",800,228);for(let n of[70,1530])t.fillStyle="#5c4214",t.beginPath(),t.arc(n,150,14,0,6.3),t.fill();return es(i,{aniso:16})}function lp(){let[i,t]=ts(256,256);return t.fillStyle="#f6efdc",t.beginPath(),t.arc(128,128,126,0,6.3),t.fill(),t.strokeStyle="#4a3520",t.lineWidth=9,t.beginPath(),t.arc(128,128,120,0,6.3),t.stroke(),t.fillStyle="#2b1d10",t.textAlign="center",t.textBaseline="middle",t.font="bold 30px Georgia, serif",["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"].forEach((n,s)=>{let r=s/12*Math.PI*2;t.fillText(n,128+Math.sin(r)*92,128-Math.cos(r)*92)}),es(i)}function cp(){let[i,t]=ts(1024,512);t.fillStyle="#efe3c4",t.fillRect(0,0,1024,512);for(let n=0;n<3;n++){t.fillStyle=`rgba(40,55,60,${.18+n*.17})`,t.beginPath(),t.moveTo(0,512);for(let s=0;s<=1024;s+=8)t.lineTo(s,190+n*70-Nn(s*.008+n*4,n)*220+90);t.lineTo(1024,512),t.fill()}t.fillStyle="#c33a22";let e=Go(3);for(let n=0;n<90;n++){let s=e.range(620,960),r=e.range(30,200)+(s-700)*.15;t.beginPath(),t.arc(s,r,e.range(3,9),0,6.3),t.fill()}return t.strokeStyle="#3b2a1c",t.lineWidth=8,t.beginPath(),t.moveTo(1024,40),t.quadraticCurveTo(760,140,620,110),t.stroke(),t.fillStyle="#1c1710",t.font=`64px ${Ec}`,t.textAlign="center",["刺","桐","花","开"].forEach((n,s)=>t.fillText(n,130,90+s*70)),t.fillStyle="#b3261a",t.fillRect(108,355,46,46),es(i)}function Cc(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let[e,n]=ts(64,64),s=n.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,64,64),es(e)}var Rn={uTime:{value:0},uNight:{value:0},uGlow:{value:null},uGlowRect:{value:new me(-Ut,-Xt,Ut*2,Xt*2)},uCloud:{value:.25},uWind:{value:1},uWet:{value:0}},Ev=`
float mqHash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float mqNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mqHash(i), mqHash(i+vec2(1,0)), f.x), mix(mqHash(i+vec2(0,1)), mqHash(i+vec2(1,1)), f.x), f.y); }
`;function on(i,t={}){let{wind:e=!1,mode:n="none",map:s=null,pool:r=!0}=t;return i.userData.key=`mq|${e}|${n}|${s}|${r}`,i.customProgramCacheKey=()=>i.userData.key,i.onBeforeCompile=o=>{for(let c in Rn)o.uniforms[c]=Rn[c];o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
        ${e||n==="window"||n==="lantern"?"attribute vec2 aExtra; varying vec2 vExtra;":""}
        uniform float uTime; uniform float uWind;
        varying vec3 vWPos; varying vec3 vWNrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${e||n==="window"||n==="lantern"?"vExtra = aExtra;":""}
        ${e?`{ float ph = position.x*0.21 + position.z*0.17;
          transformed.x += (sin(uTime*1.6+ph) + 0.45*sin(uTime*3.3+ph*2.0+position.y)) * aExtra.x * uWind;
          transformed.z += cos(uTime*1.25+ph*1.3) * aExtra.x * 0.6 * uWind; }`:""}
        { vec4 wp = vec4(transformed, 1.0); vec3 on = objectNormal;
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp; on = mat3(instanceMatrix) * on;
          #endif
          vWPos = (modelMatrix * wp).xyz; vWNrm = normalize(mat3(modelMatrix) * on); }`);let l=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uTime, uNight, uCloud, uWet; uniform sampler2D uGlow; uniform vec4 uGlowRect;
      varying vec3 vWPos; varying vec3 vWNrm;
      ${e||n==="window"||n==="lantern"?"varying vec2 vExtra;":""}
      ${Ev}`);if(n==="brick"||n==="stone"){let[c,h,u]=n==="brick"?["0.46","0.17","vec3(0.62,0.52,0.42)"]:["0.95","0.42","vec3(0.23,0.21,0.18)"];l=l.replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 an = abs(vWNrm);
          if (an.y < 0.6) {
            vec2 bp = an.x > an.z ? vec2(vWPos.z, vWPos.y) : vec2(vWPos.x, vWPos.y);
            float row = floor(bp.y / ${h});
            float bx = bp.x / ${c} + mod(row, 2.0) * 0.5;
            vec2 f = vec2(fract(bx), fract(bp.y / ${h}));
            float fade = 1.0 - smoothstep(0.03, 0.11, fwidth(bp.y));
            float h = mqHash(vec2(floor(bx), row));
            diffuseColor.rgb *= mix(1.0, 0.82 + 0.36*h, fade*0.9 + 0.1);
            float mort = max(1.0 - smoothstep(0.02, 0.09, f.x), 1.0 - smoothstep(0.06, 0.2, f.y));
            diffuseColor.rgb = mix(diffuseColor.rgb, ${u}, mort * fade * 0.6);
          }
          diffuseColor.rgb *= 0.86 + 0.28 * mqNoise(vWPos.xz * 1.7 + vWPos.y * 2.3);
        }`)}n==="tile"&&(l=l.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 0.82 + 0.36 * mqNoise(vWPos.xz * 3.1 + vWPos.y * 4.0);`));let a="";n==="window"&&(a=`
        float lit = step(vExtra.y, uNight * 0.86);
        vec3 wc = mix(vec3(1.0,0.55,0.2), vec3(1.0,0.78,0.45), fract(vExtra.y*7.31));
        if (vExtra.y > 0.93) wc = vec3(0.55,0.72,1.0);
        totalEmissiveRadiance += wc * lit * uNight * (1.5 + 0.9*fract(vExtra.y*13.7));`),n==="lantern"&&(a=`
        float fl = 0.9 + 0.1*sin(uTime*7.0 + vExtra.y*40.0);
        totalEmissiveRadiance += diffuseColor.rgb * (0.06 + uNight * 2.6) * fl;`),n==="sign"&&(a="totalEmissiveRadiance += diffuseColor.rgb * (uNight * 0.85);"),n==="flood"&&(a="totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.66,0.34) * uNight * (0.62 - 0.4*smoothstep(0.0, 26.0, vWPos.y)) * (0.55 + 0.45*clamp(1.0 - vWNrm.y, 0.0, 1.0));"),n==="glow"&&(a="totalEmissiveRadiance += diffuseColor.rgb * (0.4 + uNight * 2.2);"),a&&(l=l.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{${a}
}`)),l=l.replace("#include <opaque_fragment>",`{
        float cl = smoothstep(0.5, 0.72, mqNoise(vWPos.xz*0.035 + vec2(uTime*0.03, uTime*0.012)) * 0.7 + mqNoise(vWPos.xz*0.09 + uTime*0.05) * 0.3);
        outgoingLight *= 1.0 - cl * uCloud * (1.0 - uNight);
        ${r?`vec2 guv = vec2((vWPos.x - uGlowRect.x)/uGlowRect.z, 1.0 - (vWPos.z - uGlowRect.y)/uGlowRect.w);
        vec3 pl = texture2D(uGlow, guv).rgb;
        float hf = 1.0 - smoothstep(1.0, 8.5, vWPos.y);
        outgoingLight += pl * (diffuseColor.rgb * 0.9 + 0.06) * uNight * (0.12 + hf) * 2.3;`:""}
        outgoingLight += uWet * 0.05 * smoothstep(0.7, 1.0, vWNrm.y) * vec3(0.6,0.7,0.85) * mqNoise(vWPos.xz*0.6 + 3.0);
      }
      #include <opaque_fragment>`),o.fragmentShader=l},i}var Gn=i=>new We({vertexColors:!0,...i});function hp(i){return{matte:on(Gn({roughness:.92,metalness:0})),brick:on(Gn({roughness:.9}),{mode:"brick"}),stone:on(Gn({roughness:.93}),{mode:"stone"}),tile:on(Gn({roughness:.66}),{mode:"tile"}),gloss:on(Gn({roughness:.3,metalness:.05})),metal:on(Gn({roughness:.38,metalness:.75})),foliage:on(Gn({roughness:.88,side:Be}),{wind:!0}),cloth:on(Gn({roughness:.95,side:Be}),{wind:!0}),lantern:on(Gn({roughness:.6}),{wind:!0,mode:"lantern"}),window:on(Gn({roughness:.25,metalness:.2}),{mode:"window"}),flood:on(Gn({roughness:.9}),{mode:"flood"}),glow:on(Gn({roughness:.5}),{mode:"glow"}),sign:on(new We({map:i,roughness:.7,side:Be}),{mode:"sign"})}}var qo=i=>new pt(i),Pc=[[0,"#060b22","#1c2752","#8fa8ff",.62,"#6276b8","#2a2430",.95,"#141b38",1,1.1,1.08],[4.8,"#0b1230","#2c3560","#8fa8ff",.5,"#5668a4","#2a2430",.85,"#1c2342",.96,1.08,1.05],[6.2,"#4b68ad","#f6ab90","#ffa878",1.7,"#a9b4e0","#5c4a48",.95,"#c8a8b4",.34,1.05,1.08],[8,"#6aa6e0","#e6eef0","#ffe6c6",2.6,"#cfe2ff","#8a7a5e",1.05,"#d3e0e8",0,1,1.06],[12.5,"#4f94dc","#d2e8f6","#fff6e8",2.9,"#d6e8ff","#8d7d60",1.1,"#cfe0ec",0,.95,1.05],[16.2,"#5e93d2","#f8e2bc","#ffe0b0",2.8,"#d4ddf6","#94785c",1.22,"#ead8bc",0,1.02,1.04],[17.6,"#6f8ac8","#ffd09a","#ffc47e",2.75,"#cbc8ee","#8e6c56",1.28,"#ecc4a0",.14,1.07,1.04],[18.6,"#45498e","#ff8c5e","#ff7440",1.55,"#a590c8","#5c3e42",1,"#b47078",.55,1.08,1.14],[19.5,"#1b2660","#77588c","#9c8ad8",.55,"#7880bc","#38304a",1.05,"#4a3f66",.86,1.1,1.1],[21,"#070d28","#202c5a","#8fa8ff",.62,"#6276b8","#2a2430",.95,"#161d3a",1,1.1,1.08],[24,"#060b22","#1c2752","#8fa8ff",.62,"#6276b8","#2a2430",.95,"#141b38",1,1.1,1.08]];function up(i){i=(i%24+24)%24;let t=0;for(;t<Pc.length-2&&i>Pc[t+1][0];)t++;let e=Pc[t],n=Pc[t+1],s=he((i-e[0])/(n[0]-e[0]),0,1),r=l=>qo(e[l]).lerp(qo(n[l]),s),o=l=>De(e[l],n[l],s);return{top:r(1),horizon:r(2),sunColor:r(3),sunInt:o(4),hemiSky:r(5),hemiGround:r(6),hemiInt:o(7),fog:r(8),night:o(9),exposure:o(10),saturation:o(11)}}function fp(i,t=new U){if(i=(i%24+24)%24,i>=5.6&&i<19.1){let e=(i-6)/12.4*Math.PI;t.set(Math.cos(e)*.95,Math.max(.3,Math.sin(e)*.95),.55)}else{let e=((i<12?i+24:i)-19)/11*Math.PI;t.set(Math.cos(e)*.6,.55+Math.sin(he(e,0,Math.PI))*.4,.5)}return t.normalize()}var Ic=class{constructor(t){this.u={uTop:{value:qo("#5e93d2")},uHor:{value:qo("#f8dcae")},uSunDir:{value:new U(0,1,0)},uSunCol:{value:qo("#ffd294")},uNight:{value:0},uTime:{value:0},uCloudy:{value:.35},uFlash:{value:0}};let e=new $e({uniforms:this.u,side:rn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`
        uniform vec3 uTop, uHor, uSunDir, uSunCol; uniform float uNight, uTime, uCloudy, uFlash; varying vec3 vD;
        float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float h31(vec3 p){ p=fract(p*0.3183099+vec3(0.1,0.2,0.3)); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*n2(p); p*=2.1; a*=0.5; } return s; }
        void main(){
          vec3 d = normalize(vD);
          float y = d.y;
          vec3 col = mix(uHor, uTop, pow(clamp(y*1.25+0.08, 0.0, 1.0), 0.62));
          // below the horizon: the dim warmth of the room around the table
          col = mix(col, uHor*vec3(0.55,0.42,0.38), smoothstep(0.02, -0.28, y));
          float s = max(dot(d, uSunDir), 0.0);
          col += uSunCol * (pow(s, 8.0)*0.22 + pow(s, 64.0)*0.3) * (1.0 - uNight*0.75);
          col += uSunCol * smoothstep(0.99955, 0.9998, s) * 6.0 * (1.0 - uNight);
          // moon
          vec3 md = normalize(vec3(-0.45, 0.42, -0.8));
          float m = dot(d, md);
          float disc = smoothstep(0.99935, 0.9996, m);
          float craters = 0.75 + 0.35*n2(d.xy*260.0);
          col = mix(col, vec3(1.55,1.5,1.3)*craters, disc*uNight);
          col += vec3(0.5,0.55,0.8) * pow(max(m,0.0), 300.0) * 0.35 * uNight;
          // stars
          vec3 q = d*190.0; vec3 id = floor(q);
          float r = h31(id);
          float star = step(0.9925, r) * smoothstep(0.42, 0.0, length(fract(q)-0.5));
          col += vec3(1.0,0.96,0.9) * star * uNight * (0.8 + 0.6*sin(uTime*2.0 + r*900.0)) * smoothstep(0.0, 0.2, y) * 2.0;
          // wispy clouds
          if (y > -0.02) {
            vec2 uv = d.xz / (y + 0.22) * 1.6 + vec2(uTime*0.006, 0.0);
            float c = smoothstep(0.52, 0.86, fbm(uv + fbm(uv*1.7)*0.6));
            vec3 cc = mix(uHor*1.12, vec3(1.0), 0.25) * mix(1.0, 0.32, uNight) + uSunCol*pow(s,4.0)*0.35;
            col = mix(col, cc, c * uCloudy * smoothstep(-0.02, 0.16, y));
          }
          col += uFlash;
          gl_FragColor = vec4(col, 1.0);
        }`});this.mesh=new ve(new Vn(1400,48,24),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,t.add(this.mesh)}};var Yo=class i extends ve{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new pt(e.color):new pt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,l=e.clipBias||0,a=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Mn,u=new U,f=new U,d=new U,p=new Wt,x=new U(0,0,-1),m=new me,g=new U,v=new U,b=new me,y=new Wt,S=new nn(r,o,{samples:c,type:En}),M=new $e({name:a.name!==void 0?a.name:"unspecified",uniforms:uc.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});M.uniforms.tDiffuse.value=S.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=y,this.material=M,this.onBeforeRender=function(_,E,D){let A=this.getReflectionCamera(D);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(D.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(f,d),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(f),p.extractRotation(D.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(d),v.subVectors(f,x),v.reflect(u).negate(),v.add(f),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(v),A.far=D.far,A.updateMatrixWorld(),A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(A.projectionMatrix),y.multiply(A.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=A.projectionMatrix;A.isOrthographicCamera?(b.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],b.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],b.z=-D.far,b.w=1):(b.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],b.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],b.z=-1,b.w=(1+N.elements[10])/N.elements[14]),m.multiplyScalar(2/m.dot(b)),N.elements[2]=m.x,N.elements[6]=m.y,A.isOrthographicCamera?(N.elements[10]=m.z-l,N.elements[14]=m.w-1):(N.elements[10]=m.z+1-l,N.elements[14]=m.w),n.visible=!1;let O=_.getRenderTarget(),w=_.xr.enabled,P=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(S),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(E,A),_.xr.enabled=w,_.shadowMap.autoUpdate=P,_.setRenderTarget(O);let F=D.viewport;F!==void 0&&_.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let E=this._reflectionCameras.get(_);return E===void 0&&(E=_.clone(),this._reflectionCameras.set(_,E)),E}}};Yo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function dp(i,t,{size:e=1024}={}){let n={name:"JinjiangWater",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
      uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
      void main(){ vUv = textureMatrix * vec4(position,1.0); vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      uniform sampler2D tDiffuse, uShore; uniform float uTime, uNight, uRain, uReflect;
      uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uSky;
      varying vec4 vUv; varying vec3 vW;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      float wave(vec2 p, float t){
        return n2(p*0.42 + vec2(t*0.35, t*0.12))*0.62 + n2(p*1.05 - vec2(t*0.22, -t*0.5))*0.28 + n2(p*2.7 + vec2(-t*0.7, t*0.4))*0.1;
      }
      void main(){
        vec2 p = vW.xz; float t = uTime; float e = 0.22;
        float h0 = wave(p,t);
        vec2 g = vec2(wave(p+vec2(e,0.0),t)-h0, wave(p+vec2(0.0,e),t)-h0)/e;
        vec3 V = normalize(cameraPosition - vW);
        vec3 n = normalize(vec3(-g.x*(0.55+uRain*0.5), 1.0, -g.y*(0.55+uRain*0.5)));
        vec4 uvp = vUv; uvp.xy += n.xz * uvp.w * 0.035;
        vec3 refl = uReflect > 0.5 ? texture2DProj(tDiffuse, uvp).rgb : uSky;
        vec2 suv = vec2((vW.x + ${Ut.toFixed(1)}) / ${(Ut*2).toFixed(1)}, (vW.z + ${Xt.toFixed(1)}) / ${(Xt*2).toFixed(1)});
        vec4 sh = texture2D(uShore, suv);
        float depth = sh.r;           // distance from shore / 8
        float fres = 0.12 + 0.88*pow(1.0 - clamp(dot(V, n), 0.0, 1.0), 3.0);
        vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 0.5, depth));
        vec3 col = mix(body, refl, clamp(fres*0.85 + 0.12, 0.0, 0.8));
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(n,H),0.0), 260.0);
        col += uSunColor * spec * 3.2 * (1.0 - uRain*0.8);
        col += uSunColor * step(0.985, n2(p*3.3 + t*0.9)) * pow(max(dot(n,H),0.0), 30.0) * 1.4;
        // lapping foam
        float d = depth*8.0;
        float band = sin(d*5.6 - t*1.9 + n2(p*0.8)*4.0);
        float foam = smoothstep(0.7, 1.0, band) * smoothstep(1.6, 0.35, d) * smoothstep(0.45, 0.65, n2(p*1.6 + t*0.2));
        foam += smoothstep(0.32, 0.02, d) * (0.5 + 0.35*n2(p*4.0 + t));
        col = mix(col, vec3(0.93,0.96,0.95) * mix(1.0, 0.24, uNight) * mix(vec3(1.0), uSunColor, 0.25), clamp(foam,0.0,1.0)*0.62);
        gl_FragColor = vec4(col, 1.0);
      }`},s=new sn(Ut*2-.06,Xt*2-.06),r=new Yo(s,{textureWidth:e,textureHeight:e,shader:n,multisample:2,clipBias:.02});r.rotation.x=-Math.PI/2,r.position.y=xe;let o=r.material.uniforms;return o.uShore={value:t},o.uTime=Rn.uTime,o.uNight=Rn.uNight,o.uRain={value:0},o.uSunDir={value:new U(0,1,0)},o.uSunColor={value:new pt("#ffd294")},o.uDeep={value:new pt("#14505c")},o.uShallow={value:new pt("#4f9c92")},o.uSky={value:new pt("#aaccee")},o.uReflect={value:1},r.name="water",r.userData.setCheap=()=>{r.userData.cheap=!0,r.onBeforeRender=()=>{},o.uReflect.value=0},i.add(r),r}var Tv=new Ss(-1,1,1,-1,0,1),Qu=class extends ge{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},Av=new Qu,Dc=class{constructor(t){this._mesh=new ve(Av,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Rv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Lc=(i,t)=>new $e({vertexShader:Rv,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1}),Cv=`
uniform sampler2D tDepth; uniform float uNear, uFar, uFocus, uAmount;
float viewZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return (uNear*uFar) / (uFar - d*(uFar-uNear)); }
float coc(vec2 uv){
  float z = viewZ(uv);
  float depth = clamp((abs(z - uFocus) - uFocus*0.14) / (uFocus*0.75), 0.0, 1.0);
  float band = smoothstep(0.2, 0.52, abs(uv.y - 0.47));
  return clamp(max(depth*0.85, band*0.9), 0.0, 1.0) * uAmount;
}`,Nc=class{constructor(t){this.r=t;let e=(n,s,r={})=>new nn(n,s,{type:En,depthBuffer:!1,...r});this.scene=e(4,4,{depthBuffer:!0,samples:4}),this.scene.depthTexture=new ii(4,4),this.a=e(4,4),this.b=e(4,4),this.mips=Array.from({length:5},()=>e(4,4)),this.quad=new Dc,this.dof=Lc(`uniform sampler2D tColor; uniform vec2 uDir; varying vec2 vUv;
       ${Cv}
       void main(){
         float c = coc(vUv);
         vec3 sum = texture2D(tColor, vUv).rgb; float wsum = 1.0;
         if (c > 0.02) {
           for (int i = -6; i <= 6; i++) {
             if (i == 0) continue;
             float fi = float(i)/6.0;
             vec2 uv = vUv + uDir * fi * c;
             float sc = coc(uv);
             // sharp things must not smear into the blur around them
             float w = exp(-fi*fi*2.2) * clamp(sc / max(c, 0.001), 0.08, 1.0);
             sum += texture2D(tColor, uv).rgb * w; wsum += w;
           }
         }
         gl_FragColor = vec4(sum/wsum, 1.0);
       }`,{tColor:{value:null},tDepth:{value:null},uDir:{value:new it},uNear:{value:1},uFar:{value:1e3},uFocus:{value:100},uAmount:{value:1}}),this.down=Lc(`uniform sampler2D tColor; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
       vec3 pick(vec2 o){ vec3 c = texture2D(tColor, vUv + o*uTexel).rgb;
         if (uThreshold > 0.0) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uThreshold, uThreshold*2.2, l); c = min(c, vec3(14.0)); }
         return c; }
       void main(){ vec3 s = pick(vec2(0.0))*4.0 + pick(vec2(-1.0,-1.0)) + pick(vec2(1.0,-1.0)) + pick(vec2(-1.0,1.0)) + pick(vec2(1.0,1.0));
         gl_FragColor = vec4(s/8.0, 1.0); }`,{tColor:{value:null},uTexel:{value:new it},uThreshold:{value:0}}),this.up=Lc(`uniform sampler2D tColor; uniform vec2 uTexel; varying vec2 vUv;
       void main(){ vec3 s = vec3(0.0);
         for (int x=-1;x<=1;x++) for (int y=-1;y<=1;y++) { float w = (x==0?2.0:1.0)*(y==0?2.0:1.0); s += texture2D(tColor, vUv + vec2(x,y)*uTexel).rgb*w; }
         gl_FragColor = vec4(s/16.0, 1.0); }`,{tColor:{value:null},uTexel:{value:new it}}),this.up.blending=si,this.up.transparent=!0,this.final=Lc(`uniform sampler2D tColor, tBloom; uniform float uBloom, uExposure, uSat, uTime; uniform vec3 uTint; varying vec2 vUv;
       vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
       void main(){
         vec3 c = texture2D(tColor, vUv).rgb + texture2D(tBloom, vUv).rgb * uBloom;
         c *= uExposure;
         // filmic shoulder, but keep mid-tones close to the painted colours
         vec3 m = aces(c*0.86);
         float l = dot(m, vec3(0.2126,0.7152,0.0722));
         m = mix(vec3(l), m, uSat) * uTint;
         m = clamp(m, 0.0, 1.0);
         vec3 s = mix(m*12.92, 1.055*pow(m, vec3(1.0/2.4)) - 0.055, step(0.0031308, m));
         vec2 q = vUv - 0.5;
         s *= 1.0 - dot(q,q)*0.42;
         s += (fract(sin(dot(vUv*1000.0 + uTime, vec2(12.9898,78.233)))*43758.5453) - 0.5) / 255.0 * 1.6;
         gl_FragColor = vec4(s, 1.0);
       }`,{tColor:{value:null},tBloom:{value:null},uBloom:{value:.5},uExposure:{value:1},uSat:{value:1.1},uTime:{value:0},uTint:{value:new pt(1,1,1)}})}setSize(t,e){this.w=t,this.h=e,this.scene.setSize(t,e),this.a.setSize(t,e),this.b.setSize(t,e);let n=t,s=e;for(let r of this.mips)n=Math.max(2,n>>1),s=Math.max(2,s>>1),r.setSize(n,s)}pass(t,e,n=!0){this.quad.material=t,this.r.setRenderTarget(e),n&&this.r.clear(),this.quad.render(this.r)}render(t,e,{focus:n,tilt:s,bloom:r,exposure:o,saturation:l,time:a,tint:c}){let h=this.r;h.setRenderTarget(this.scene),h.clear(),h.render(t,e);let u=this.scene.texture;if(s>.01){let m=this.dof.uniforms;m.tDepth.value=this.scene.depthTexture,m.uNear.value=e.near,m.uFar.value=e.far,m.uFocus.value=n,m.uAmount.value=s;let g=.0095;m.tColor.value=u,m.uDir.value.set(g*this.h/this.w,0),this.pass(this.dof,this.a),m.tColor.value=this.a.texture,m.uDir.value.set(0,g),this.pass(this.dof,this.b),u=this.b.texture}let f=this.scene.texture,d=this.w,p=this.h;this.mips.forEach((m,g)=>{this.down.uniforms.tColor.value=f,this.down.uniforms.uTexel.value.set(1/d,1/p),this.down.uniforms.uThreshold.value=g===0?1.05:0,this.pass(this.down,m),f=m.texture,d=m.width,p=m.height});for(let m=this.mips.length-1;m>0;m--){let g=this.mips[m];this.up.uniforms.tColor.value=g.texture,this.up.uniforms.uTexel.value.set(1/g.width,1/g.height),h.autoClear=!1,this.pass(this.up,this.mips[m-1],!1),h.autoClear=!0}let x=this.final.uniforms;x.tColor.value=u,x.tBloom.value=this.mips[0].texture,x.uBloom.value=r,x.uExposure.value=o,x.uSat.value=l,x.uTime.value=a%10,x.uTint.value.copy(c),this.pass(this.final,null)}};function Uc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new ge;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=pp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(p)}}}return a}function pp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new fe(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);l.setComponent(f+u,p,x)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Pv=new Float64Array(1),ES=new Int32Array(Pv.buffer);var ns=class{constructor(t,e=4096){this.Type=t,this.a=new t(e),this.n=0}reserve(t){if(this.n+t<=this.a.length)return;let e=this.a.length*2;for(;e<this.n+t;)e*=2;let n=new this.Type(e);n.set(this.a.subarray(0,this.n)),this.a=n}view(){return this.a.slice(0,this.n)}},nf=class{constructor(){this.pos=new ns(Float32Array),this.nrm=new ns(Float32Array),this.col=new ns(Float32Array),this.ext=new ns(Float32Array),this.uv=new ns(Float32Array),this.idx=new ns(Uint32Array),this.verts=0}toGeometry(){let t=new ge;return t.setAttribute("position",new fe(this.pos.view(),3)),t.setAttribute("normal",new fe(this.nrm.view(),3)),t.setAttribute("color",new fe(this.col.view(),3)),t.setAttribute("aExtra",new fe(this.ext.view(),2)),t.setAttribute("uv",new fe(this.uv.view(),2)),t.setIndex(new fe(this.idx.view(),1)),t.computeBoundingSphere(),t}},mp=new Map;function bi(i,t){let e=mp.get(i);if(!e){if(e=t(),!e.index){let n=e.attributes.position.count,s=new Array(n);for(let r=0;r<n;r++)s[r]=r;e.setIndex(s)}mp.set(i,e)}return e}var ai={box:()=>bi("box",()=>new Hn(1,1,1)),cyl:(i,t,e=8,n=!1)=>bi(`cyl${i.toFixed(3)}_${t.toFixed(3)}_${e}_${n}`,()=>new gi(i,t,1,e,1,n)),sphere:(i=10,t=7)=>bi(`sph${i}_${t}`,()=>new Vn(1,i,t)),dome:(i=10,t=5)=>bi(`dome${i}_${t}`,()=>new Vn(1,i,t,0,Math.PI*2,0,Math.PI/2)),ico:(i=0)=>bi(`ico${i}`,()=>new vs(1,i)),tet:()=>bi("tet",()=>new So(1,0)),cone:(i=8)=>bi(`cone${i}`,()=>new xi(1,1,i)),torus:(i=.2,t=6,e=16,n=Math.PI*2)=>bi(`tor${i}_${t}_${e}_${n.toFixed(3)}`,()=>new bs(1,i,t,e,n)),plane:()=>bi("plane",()=>new sn(1,1)),disc:(i=16)=>bi(`disc${i}`,()=>new Ii(1,i,.35,Math.PI*2-.35))},Fc=new U,Oc=new U,gp=new Zt,Iv=new Wt,xp=new Ze,_p=new Tn,yp=new U,vp=new U,zc=new pt,tf=new U,ef=new U,Dv=new U(0,1,0);function Un(i=0,t=0,e=0,n=0,s=0,r=0,o=1,l=1,a=1){return vp.set(i,t,e),_p.set(n,s,r,"YXZ"),xp.setFromEuler(_p),yp.set(o,l,a),new Wt().compose(vp,xp,yp)}var Re=class{constructor(){this.buckets=new Map,this.stack=[new Wt],this.lights=[],this.jitter=.07}get top(){return this.stack[this.stack.length-1]}bucket(t){let e=this.buckets.get(t);return e||this.buckets.set(t,e=new nf),e}push(t=0,e=0,n=0,s=0,r=1,o=0,l=0){let a=Un(t,e,n,o,s,l,r,r,r);return this.stack.push(new Wt().multiplyMatrices(this.top,a)),this}pop(){return this.stack.pop(),this}at(t,e){this.push(...t),e(),this.pop()}world(t,e,n){return new U(t,e,n).applyMatrix4(this.top)}light(t,e,n,s=3,r="#ffb066",o=1){let l=this.world(t,e,n);this.lights.push({x:l.x,y:l.y,z:l.z,r:s,color:r,i:o})}geo(t,e,n,s={}){let r=this.bucket(s.b||"matte"),o=Iv.multiplyMatrices(this.top,e),l=o.determinant()<0;gp.getNormalMatrix(o);let a=t.attributes.position,c=t.attributes.normal,h=t.attributes.uv,u=a.count,f=s.j??this.jitter;zc.set(n);let d=1+(T()-.5)*2*f,p=zc.r*d,x=zc.g*d,m=zc.b*d,g=s.sway||0,v=s.seed??T();r.pos.reserve(u*3),r.nrm.reserve(u*3),r.col.reserve(u*3),r.ext.reserve(u*2),r.uv.reserve(u*2);let b=s.uvRect;for(let M=0;M<u;M++){Fc.fromBufferAttribute(a,M).applyMatrix4(o),Oc.fromBufferAttribute(c,M).applyMatrix3(gp).normalize(),r.pos.a[r.pos.n++]=Fc.x,r.pos.a[r.pos.n++]=Fc.y,r.pos.a[r.pos.n++]=Fc.z,r.nrm.a[r.nrm.n++]=Oc.x,r.nrm.a[r.nrm.n++]=Oc.y,r.nrm.a[r.nrm.n++]=Oc.z,r.col.a[r.col.n++]=p,r.col.a[r.col.n++]=x,r.col.a[r.col.n++]=m,r.ext.a[r.ext.n++]=g,r.ext.a[r.ext.n++]=v;let _=h?h.getX(M):0,E=h?h.getY(M):0;b&&(_=b.u0+_*(b.u1-b.u0),E=b.v0+E*(b.v1-b.v0)),r.uv.a[r.uv.n++]=_,r.uv.a[r.uv.n++]=E}let y=t.index?t.index.array:Array.from({length:u},(M,_)=>_),S=r.verts;r.idx.reserve(y.length);for(let M=0;M<y.length;M+=3)r.idx.a[r.idx.n++]=S+y[M],r.idx.a[r.idx.n++]=S+y[l?M+2:M+1],r.idx.a[r.idx.n++]=S+y[l?M+1:M+2];return r.verts+=u,this}box(t,e,n,s,r,o,l,a={}){return this.geo(ai.box(),Un(s,r,o,a.rx||0,a.ry||0,a.rz||0,t,e,n),l,a)}block(t,e,n,s,r,o,l,a={}){return this.box(t,e,n,s,r+e/2,o,l,a)}cyl(t,e,n,s,r,o,l,a,c={}){let h=Math.max(t,e,1e-4);return this.geo(ai.cyl(t/h,e/h,s,c.open),Un(r,o,l,c.rx||0,c.ry||0,c.rz||0,h*(c.sx||1),n,h*(c.sz||1)),a,c)}sphere(t,e,n,s,r,o={}){return this.geo(ai.sphere(o.ws||10,o.hs||7),Un(e,n,s,o.rx||0,o.ry||0,o.rz||0,t*(o.sx||1),t*(o.sy||1),t*(o.sz||1)),r,o)}dome(t,e,n,s,r,o={}){return this.geo(ai.dome(o.ws||10,o.hs||4),Un(e,n,s,o.rx||0,o.ry||0,o.rz||0,t*(o.sx||1),t*(o.sy||1),t*(o.sz||1)),r,o)}ico(t,e,n,s,r,o={}){return this.geo(ai.ico(o.d||0),Un(e,n,s,o.rx||0,o.ry||T()*6,o.rz||0,t*(o.sx||1),t*(o.sy||1),t*(o.sz||1)),r,o)}tet(t,e,n,s,r,o={}){return this.geo(ai.tet(),Un(e,n,s,o.rx??T()*6,o.ry??T()*6,o.rz??T()*6,t*(o.sx||1),t*(o.sy||1),t*(o.sz||1)),r,o)}cone(t,e,n,s,r,o,l={}){return this.geo(ai.cone(l.seg||8),Un(n,s,r,l.rx||0,l.ry||0,l.rz||0,t*(l.sx||1),e,t*(l.sz||1)),o,l)}torus(t,e,n,s,r,o,l={}){let a=Math.round(e/t*200)/200;return this.geo(ai.torus(a,l.rs||6,l.ts||14,l.arc||Math.PI*2),Un(n,s,r,l.rx||0,l.ry||0,l.rz||0,t,t*(l.sy||1),t),o,l)}rod(t,e,n,s,r={}){tf.set(t[0],t[1],t[2]),ef.set(e[0],e[1],e[2]);let o=ef.clone().sub(tf),l=o.length();if(l<1e-4)return this;let a=tf.clone().add(ef).multiplyScalar(.5),c=new Ze().setFromUnitVectors(Dv,o.normalize()),h=r.rt??n,u=Math.max(n,h),f=new Wt().compose(a,c,new U(u,l,u));return this.geo(ai.cyl(h/u,n/u,r.seg||5),f,s,r)}tris(t,e,n={}){let s=new ge;s.setAttribute("position",new Kt(t.flat(),3)),s.computeVertexNormals();let r=t.length,o=new Array(r);for(let l=0;l<r;l++)o[l]=l;return s.setIndex(o),this.geo(s,new Wt,e,n)}quad(t,e,n,s,r,o={}){return this.tris([t,e,n,t,n,s],r,o)}sign(t,e,n,s,r,o,l={}){return this.geo(ai.plane(),Un(s,r,o,l.rx||0,l.ry||0,l.rz||0,e,n,1),l.color||"#ffffff",{b:l.b||"sign",uvRect:t,j:0,sway:l.sway||0})}geo_disc(t,e,n,s,r,o={}){return this.geo(ai.disc(11),Un(e,n,s,-Math.PI/2,0,T()*6.3,t,t,1),r,{b:"foliage",...o})}build(t,{cast:e=!0,receive:n=!0}={}){let s=new Ae,r=new Map;for(let[o,l]of this.buckets){if(!l.verts)continue;let a=t[o]||t.matte,c=r.get(a);c||r.set(a,c={name:o,list:[]}),c.list.push(l.toGeometry())}for(let[o,{name:l,list:a}]of r){let c=a.length>1?Uc(a):a[0],h=new ve(c,o);h.name=l,h.castShadow=e&&l!=="window"&&l!=="sign"&&l!=="glass",h.receiveShadow=n,o.userData.depthMaterial&&(h.customDepthMaterial=o.userData.depthMaterial),h.matrixAutoUpdate=!1,s.add(h)}return s}stats(){let t=0;for(let e of this.buckets.values())t+=e.verts;return t}};var sf=mn-3.6;function Mp(){let e=new Float32Array(304323),n=new Float32Array(361*281*3),s=new Float32Array(361*281),r=new Float32Array(361*281*2),o=new pt,l=[new pt("#4f7442"),new pt("#628449"),new pt("#3f6339"),new pt("#728d4c")],a=new pt("#a39a86"),c=new pt("#7d9a48"),h=new pt("#a3754c"),u=new pt("#55634c"),f=0;for(let b=0;b<=280;b++)for(let y=0;y<=360;y++,f++){let S=-Ut+y/360*Ut*2,M=-Xt+b/280*Xt*2,_=_e(S,M);e.set([S,_,M],f*3),r.set([(S+Ut)/(Ut*2),1-(M+Xt)/(Xt*2)],f*2);let E=Math.hypot(_e(S+.4,M)-_e(S-.4,M),_e(S,M+.4)-_e(S,M-.4))/.8,D=je(.12,1.1,Xo(S,M)),A=Nn(S*.13,M*.13);o.copy(l[Math.min(3,Math.floor(Nn(S*.21+5,M*.21)*4.4))]),A>.6&&o.lerp(l[3],.5),o.lerp(a,je(.85,1.6,E)),S>ke.x0+2&&S<ke.x1-2&&M<ke.z1&&o.lerp(E>.6?h:c,.85),Math.hypot(S-Se.x,M-Se.z)<8&&_>4&&o.lerp(new pt("#b7ab8c"),.7*je(8,5.5,Math.hypot(S-Se.x,M-Se.z)));let I=D;He(S,M)<0&&(o.copy(u),I=1),n.set([o.r,o.g,o.b],f*3),s[f]=I}let d=new Uint32Array(360*280*6),p=0;for(let b=0;b<280;b++)for(let y=0;y<360;y++){let S=b*361+y,M=S+1,_=S+360+1,E=_+1;d.set([S,_,M,M,_,E],p),p+=6}let x=new ge;x.setAttribute("position",new fe(e,3)),x.setAttribute("color",new fe(n,3)),x.setAttribute("aMix",new fe(s,1)),x.setAttribute("uv",new fe(r,2)),x.setIndex(new fe(d,1)),x.computeVertexNormals();let m=on(new We({map:ip(),roughness:.95})),g=m.onBeforeCompile;m.userData.key+="|terrain",m.onBeforeCompile=b=>{g(b),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute float aMix; attribute vec3 color; varying float vMix; varying vec3 vTint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMix = aMix; vTint = color;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying float vMix; varying vec3 vTint;`).replace("#include <map_fragment>",`#include <map_fragment>
        float detail = mqNoise(vWPos.xz*2.6 + vWPos.y*1.3)*0.5 + mqNoise(vWPos.xz*0.8 + vWPos.y*3.0)*0.5;
        diffuseColor.rgb = mix(diffuseColor.rgb, vTint * (0.72 + 0.56*detail), vMix);
        diffuseColor.rgb *= 0.93 + 0.14*mqNoise(vWPos.xz*5.0);`)};let v=new ve(x,m);return v.receiveShadow=!0,v.castShadow=!0,v}function bp(i){let t=new Re,e=[[0,.45,"#6b8a44"],[.45,1.6,"#8a5f3c"],[1.6,3.2,"#a8774a"],[3.2,4.6,"#76604c"],[4.6,6.2,"#8d8274"],[6.2,9,"#5f574e"]],n=[],s=(c,h,u)=>{let f=Math.hypot(h[0]-c[0],h[1]-c[1]),d=Math.ceil(f/.8),p=x=>[c[0]+(h[0]-c[0])*x/d,c[1]+(h[1]-c[1])*x/d];for(let x=0;x<d;x++){let[m,g]=p(x),[v,b]=p(x+1),y=_e(m,g),S=_e(v,b),M=He((m+v)/2,(g+b)/2)<0,_=0,E=0;for(let[D,A,I]of e){let N=(z,V)=>Math.max(mn,z-V-(V?Nn(m*.15+V,g*.15)*.7:0)),O=N(y,D),w=N(S,D),P=N(y,A),F=N(S,A);A>=9&&(P=F=mn),!(O<=mn&&w<=mn)&&(t.quad([m,O,g],[v,w,b],[v,F,b],[m,P,g],M&&!D?"#6c6a55":I),_=P,E=F)}if((_>mn||E>mn)&&t.quad([m,_,g],[v,E,b],[v,mn,b],[m,mn,g],"#5f574e"),M){let D=[u[0]*.04,u[1]*.04];n.push(m+D[0],xe,g+D[1],v+D[0],xe,b+D[1],v+D[0],S,b+D[1],m+D[0],xe,g+D[1],v+D[0],S,b+D[1],m+D[0],y,g+D[1])}}};s([-Ut,Xt],[Ut,Xt],[0,1]),s([Ut,Xt],[Ut,-Xt],[1,0]),s([Ut,-Xt],[-Ut,-Xt],[0,-1]),s([-Ut,-Xt],[-Ut,Xt],[-1,0]);for(let c=0;c<700;c++){let h=T()<.5,u=h?T.range(-Ut,Ut):T()<.5?-Ut:Ut,f=h?T()<.7?Xt:-Xt:T.range(-Xt,Xt),d=_e(u*.999,f*.999);t.ico(T.range(.1,.34),u,T.range(mn+.3,d-.8),f,T.pick(["#b8ab94","#6d6258","#c9b48a","#4f4a44"]),{sy:.7})}let r=t.build(i,{cast:!1}),o=new ge;o.setAttribute("position",new Kt(n,3));let l=new ni({color:"#3d93a3",transparent:!0,opacity:.52,side:Be,depthWrite:!1}),a=new ve(o,l);return a.name="waterSlice",r.add(a),r.userData.glass=l,r}function Sp(i){let t=new Ae,e=new Re,n=Ut+3.4,s=Xt+3.4,r=(u,f,d,p,x)=>{e.box((n+d)*2,f,4.2,0,u,s+d-2.1,p,{b:x,j:.01}),e.box((n+d)*2,f,4.2,0,u,-s-d+2.1,p,{b:x,j:.01}),e.box(4.2,f,(s+d-4.2)*2,n+d-2.1,u,0,p,{b:x,j:.01}),e.box(4.2,f,(s+d-4.2)*2,-n-d+2.1,u,0,p,{b:x,j:.01})};e.box(n*2-2,3.2,s*2-2,0,mn-1.65,0,"#3a1d12",{b:"gloss",j:.01}),r(mn-1.8,3.1,0,"#4a2416","gloss"),r(mn-3.35,.5,.7,"#2e150c","gloss"),r(mn-.14,.28,.12,"#c59a45","metal");for(let u of[-1,1])for(let f of[-1,1])e.cyl(1,1.2,.5,14,u*(n-4),sf+.25,f*(s-4),"#2a1209",{b:"gloss"});t.add(e.build(i));let o=new We({map:ap(),roughness:.32,metalness:.55}),l=new ve(new sn(27,5.06),o);l.position.set(0,mn-1.2,s+.78),l.rotation.x=-.07,t.add(l);let a=op();a.repeat.set(5,5);let c=new We({map:a,roughness:.55,color:"#e6d6c6",emissiveMap:a,emissive:"#2a1a12"}),h=new ve(new Ii(470,72),c);return h.rotation.x=-Math.PI/2,h.position.y=sf,h.receiveShadow=!0,t.add(h),t}function wp(i){let t=new Re,e=(p,x,m,g,v,b={})=>{let y=new bo(p.map(([S,M])=>new it(S,M)),b.seg||48);t.geo(y,new Wt().makeTranslation(x,m,g),v,{b:"gloss",j:.004,...b})},n=sf,s={x:-124,z:42};e([[0,0],[11.5,0],[16,.8],[17,1.6],[16.4,1.8],[11,1],[0,1]],s.x,n,s.z,"#e9ece4"),e([[0,1],[5.5,1],[6,2],[9.8,6],[11.2,13],[11.5,13.4],[10.7,13.5],[9.3,7],[5.6,2.8],[0,2.6]],s.x,n,s.z,"#f2f4ee"),e([[9.75,5.9],[10.1,6.9],[10,7]],s.x,n,s.z,"#2b5a9a"),e([[10.95,11.6],[11.2,12.4]],s.x,n,s.z,"#2b5a9a");for(let p=0;p<26;p++){let x=p/26*6.283;t.torus(.9,.2,s.x+Math.cos(x)*10.55,n+9.3+p%2,s.z+Math.sin(x)*10.55,"#2b5a9a",{ry:-x+Math.PI/2,b:"gloss"})}t.cyl(10.1,10.1,.2,48,s.x,n+10.6,s.z,"#b98a22",{b:"gloss"}),t.sphere(1.3,s.x+3,n+10.6,s.z-2,"#58702a",{sy:.06,sx:1.9,b:"gloss",ry:.7});let r={x:-127,z:-22},o="#8d3f27";e([[0,0],[8,0],[8.6,1],[13,5],[13.4,10],[11,14.5],[6,16.4],[5.8,16.6],[0,16.6]],r.x,n,r.z,o),e([[5.8,16.4],[6,17.2],[3,18.6],[1.4,18.9],[1.2,19.8],[2,21],[1.2,22],[0,22.2]],r.x,n,r.z,"#7c3521");let l=[r.x+10,n+7,r.z+4];for(let p=1;p<=8;p++){let x=p/8,m=[r.x+10+x*11,n+7+Math.pow(x,1.6)*9,r.z+4+x*4.4];t.rod(l,m,2.6-x*1.6,o,{seg:12,b:"gloss",j:.004,rt:2.45-x*1.6}),l=m}t.torus(6,1.2,r.x-12.6,n+9.5,r.z-4.8,o,{b:"gloss",ry:-.37,ts:30,rs:10,j:.004}),t.rod([28,n+1.5,100],[88,n+1.5,84],1.35,"#8a4f22",{seg:14,b:"gloss"}),t.rod([88,n+1.5,84],[95,n+1.5,82.1],1.7,"#c7ccd0",{seg:14,b:"metal"}),t.rod([95,n+1.5,82.1],[108,n+.7,78.6],1.8,"#2b1c12",{seg:14,rt:.12}),["#b5472f","#2f7b6e","#e0a92f","#2b5a9a","#efe6d2"].forEach((p,x)=>{let m=118+x%2*13,g=-10+x*11.5;e([[0,0],[5,0],[5.3,.6],[5.3,6.5],[4.4,7.4],[4.4,8]],m,n,g,"#cfdbe0"),t.cyl(4.2,4.2,.3,24,m,n+7.3,g,p,{b:"gloss"}),t.cyl(5.35,5.35,2.6,24,m,n+3.2,g,p,{b:"gloss",open:!0})}),t.rod([-70,n+.6,96],[-34,n+1.8,90],.45,"#b9bfc4",{seg:8,b:"metal"}),t.rod([-70,n+.6,96],[-34,n+.6,94.5],.45,"#b9bfc4",{seg:8,b:"metal"}),t.torus(13,1.1,118,n+1.2,-58,"#b88f3a",{rx:Math.PI/2,b:"metal",ts:48,rs:10}),t.rod([127,n+1.2,-48.5],[147,n+1.2,-27],2.1,"#3a1d10",{seg:14,b:"gloss"}),t.box(8,14,8,-100,n+7,86,"#d8c8a8",{b:"gloss",ry:.4}),Lv(t,-100,n+15.6,86),e([[0,0],[8,0],[8.4,3],[7,3.4],[6.6,2.4],[0,2.4]],-80,n,96,"#e9ece4"),t.cyl(6.5,6.5,.4,32,-80,n+2.6,96,"#c32217",{b:"gloss"});for(let p=0;p<90;p++){let x=T()*6.283,m=T.range(1.04,1.42),g=Math.cos(x)*Ut*m+T.range(-8,8),v=Math.sin(x)*Xt*m+T.range(-8,8);Math.abs(g)<Ut+6&&Math.abs(v)<Xt+6||t.sphere(T.range(.9,1.7),g,n+.25,v,T.pick(["#e0301c","#f0481f","#c42416"]),{sx:1.7,sy:.16,sz:.5,ry:T()*3,ws:8,hs:5})}let c=t.build(i),h=new ve(new Ms(12,42,40,1,Math.PI*.08,Math.PI*.84),null),u=h.geometry.attributes.uv,f=h.geometry.attributes.position;for(let p=0;p<f.count;p++)u.setXY(p,f.getX(p)/84+.5,f.getY(p)/42);h.material=new We({map:cp(),roughness:.85,side:Be}),h.rotation.set(-Math.PI/2,0,-.35),h.position.set(46,n+.45,-106),h.receiveShadow=!0,c.add(h);let d=new Re;d.push(46,n+.7,-106,-.35);for(let p=0;p<=12;p++){let x=Math.PI*(.08+.84*p/12);d.rod([0,0,0],[Math.cos(x)*42.5,0,-Math.sin(x)*42.5],.45,"#6e4322",{seg:5,b:"gloss"})}return d.sphere(1.2,0,.3,0,"#c59a45",{b:"metal"}),d.pop(),c.add(d.build(i)),c.userData.teaSteam=new U(s.x,n+11.2,s.z),c.userData.tea=s,c}function Lv(i,t,e,n){i.sphere(2.3,t,e,n,"#b9a47f",{b:"gloss",sy:.8}),i.sphere(1.3,t+1,e+1.8,n,"#a8926c",{b:"gloss"}),i.cone(.5,1.2,t+1.5,e+3,n-.6,"#a8926c",{b:"gloss"}),i.cone(.5,1.2,t+1.5,e+3,n+.6,"#a8926c",{b:"gloss"}),i.box(8.1,.6,8.1,t,e-8.3,n,"#c32217",{ry:.4,b:"gloss"})}var an=(i,t,e)=>i+(t-i)*e;function Bc(i,t,e,n,s,r,o,l=.14){let a=[],c=[],h=[];for(let d=0;d<=n;d++){let p=[];for(let x=0;x<=e;x++)p.push(t(-1+2*x/e,d/n));h.push(p)}let u=d=>[d[0],d[1]-l,d[2]],f=(d,p,x,m)=>{let g=p[0]-d[0],v=p[2]-d[2],b=x[0]-d[0],y=x[2]-d[2],S=v*b-g*y,M=m===a;S>=0===M?m.push(d,p,x):m.push(d,x,p)};for(let d=0;d<n;d++)for(let p=0;p<e;p++){let x=h[d][p],m=h[d][p+1],g=h[d+1][p+1],v=h[d+1][p];f(x,m,g,a),f(x,g,v,a),f(u(x),u(m),u(g),c),f(u(x),u(g),u(v),c)}i.tris(a,s,{b:o}),i.tris(c,r,{b:"matte"});for(let d=0;d<e;d++){let p=h[0][d],x=h[0][d+1];i.tris([p,x,u(x),p,u(x),u(p),p,u(x),x,p,u(p),u(x)],r,{b:"matte"})}}var is={seg:5,open:!0,j:.12};function Wn(i,t){let{w:e,d:n,y:s,rise:r=1.3,over:o=.55,sideOver:l=.32,lift:a=.2,swallow:c=!0,color:h="#b4523a",ridge:u="#8e3426",trim:f="#e8ddc6",under:d="#5a3626",row:p=.42,gable:x=null,bkt:m="tile"}=t,g=e/2+l,v=n/2+o,b=s-.06,y=(D,A)=>b+r*Math.pow(1-A,1.3)+a*Math.pow(Math.min(1,Math.abs(D)/g),4)*(1-A*.35);for(let D of[-1,1]){Bc(i,(A,I)=>[A*g,y(A*g,1-I),D*v*(1-I)],10,5,h,d,m);for(let A=-g+p*.6;A<=g-p*.4;A+=p){for(let I=0;I<4;I++){let N=I/4,O=(I+1)/4;i.rod([A,y(A,N)+.03,D*v*N],[A,y(A,O)+.03,D*v*O],.082,h,{...is,b:m})}i.box(.17,.15,.1,A,y(A,1)-.02,D*(v+.01),"#d8c3a0",{b:m})}for(let A of[-1,1]){let I=A*(g-.04);for(let N=0;N<4;N++){let O=N/4,w=(N+1)/4;i.rod([I,y(I,O)+.1,D*v*O],[I,y(I,w)+.1,D*v*w],.12,u,{...is,b:m}),i.rod([I+A*.06,y(I,O)-.02,D*v*O],[I+A*.06,y(I,w)-.02,D*v*w],.06,f,is)}}}let S=c?.42:0,M=D=>{let A=Math.max(0,(Math.abs(D)/(g+S)-.5)/.5);return y(D,0)+.12+(c?.62*A*A:0)},_=14,E=g+S;for(let D=0;D<_;D++){let A=-E+2*E*D/_,I=-E+2*E*(D+1)/_;i.rod([A,M(A),0],[I,M(I),0],.17,u,{...is,seg:6,b:m}),i.rod([A,M(A)-.17,0],[I,M(I)-.17,0],.09,f,is)}if(c)for(let D of[-1,1]){let A=D*E,I=M(A);i.rod([A,I,0],[A+D*.55,I+.55,0],.11,u,{rt:.015,seg:5,b:m}),i.rod([A-D*.2,I,0],[A+D*.22,I+.66,0],.085,u,{rt:.012,seg:5,b:m})}if(x)for(let D of[-1,1]){let A=D*e/2,I=[],N=8;for(let w=0;w<=N;w++){let P=-n/2+n*w/N;I.push([A,Math.max(s,y(A,Math.abs(P)/v)-.14),P])}let O=[];for(let w=0;w<N;w++){let P=[A,s-.01,I[w][2]],F=[A,s-.01,I[w+1][2]];D>0?O.push(P,I[w+1],F,P,I[w],I[w+1]):O.push(P,F,I[w+1],P,I[w+1],I[w])}i.tris(O,x,{b:"brick"})}return M(0)}function Fi(i,t){let{w:e,d:n,y:s,rise:r=2,over:o=.9,lift:l=.7,ridgeLen:a=Math.max(.2,e-n*.8),color:c="#bc5a36",ridge:h="#8a3322",trim:u="#e9dcc0",under:f="#6b3a28",row:d=.46,bkt:p="tile",swallow:x=!0,ornament:m=!1}=t,g=e/2+o,v=n/2+o,b=a/2,y=Math.max(.45,Math.min(1,e/9)),S=(I,N)=>s+r*Math.pow(N,1.45)+l*Math.pow(Math.abs(I),5)*(1-N)*(1-N),M=I=>(N,O)=>[N*an(g,b,O),S(N,O),I*an(v,0,O)],_=I=>(N,O)=>[I*an(g,b,O),S(N,O),N*an(v,0,O)];for(let I of[-1,1]){Bc(i,M(I),14,6,c,f,p,.18),Bc(i,_(I),10,6,c,f,p,.18);for(let N=-g+d*.7;N<=g-d*.5;N+=d){let O=Math.min(1,(g-Math.abs(N))/(g-b)),w=M(I),P=null;for(let F=0;F<=4;F++){let z=O*F/4,V=w(N/an(g,b,z),z);V[1]+=.04,P&&i.rod(P,V,.09,c,{...is,b:p}),P=V,F===0&&i.box(.18,.16,.12,V[0],V[1]-.06,V[2]+I*.02,"#d9c39c",{b:p})}}for(let N=-v+d*.7;N<=v-d*.5;N+=d){let O=1-Math.abs(N)/v,w=_(I),P=null;for(let F=0;F<=3;F++){let z=O*F/3,V=w(N/Math.max(.001,an(v,0,z)),z);V[1]+=.04,P&&i.rod(P,V,.09,c,{...is,b:p}),P=V,F===0&&i.box(.12,.16,.18,V[0]+I*.02,V[1]-.06,V[2],"#d9c39c",{b:p})}}}for(let I of[-1,1])for(let N of[-1,1]){let O=null;for(let P=0;P<=6;P++){let F=P/6,z=[I*an(g,b,F),S(1,F)+.12,N*an(v,0,F)];O&&i.rod(O,z,.14*y,h,{...is,seg:6,b:p}),O=z}let w=[I*g,S(1,0)+.12,N*v];i.rod(w,[I*(g+.35),w[1]+.3,N*(v+.35)],.12*y,h,{rt:.07*y,seg:6,b:p}),i.rod([I*(g+.35),w[1]+.3,N*(v+.35)],[I*(g+.42),w[1]+.3+.52*y,N*(v+.42)],.07*y,h,{rt:.01,seg:5,b:p})}let E=s+r,D=x?b+.5:b,A=I=>E+.2+(x?.75*Math.pow(Math.max(0,(Math.abs(I)/D-.45)/.55),2):0);for(let I=0;I<16;I++){let N=-D+2*D*I/16,O=-D+2*D*(I+1)/16;i.rod([N,A(N),0],[O,A(O),0],.24*y,h,{seg:6,open:!0,b:p}),i.rod([N,A(N)-.24*y,0],[O,A(O)-.24*y,0],.13*y,u,{seg:5,open:!0})}if(x)for(let I of[-1,1]){let N=I*D,O=A(N);i.rod([N,O,0],[N+I*.7*y,O+.75*y,0],.16*y,h,{rt:.02,seg:5,b:p}),i.rod([N-I*.3*y,O,0],[N+I*.25*y,O+.9*y,0],.11*y,h,{rt:.015,seg:5,b:p})}return m&&rf(i,E+.42,b*.95),E}function rf(i,t,e){let n=["#1d9a78","#27b08a","#2a7fb8","#e9b62f","#d94f2b"];for(let s of[-1,1]){let r=n[s<0?0:2],o=22;for(let c=0;c<o;c++){let h=c/(o-1),u=s*(.75+h*(e-1.1)),f=t+.24+Math.sin(h*Math.PI*3.2)*.26-h*.06,d=.2*(1-h*.6);if(i.ico(d,u,f,0,r,{b:"gloss",d:0}),c%3===1&&i.cone(d*.55,d*1.5,u,f+d,0,"#e9b62f",{b:"gloss",seg:4}),c%6===3)for(let p of[-1,1])i.rod([u,f,0],[u-s*.1,f-.34,p*.24],.045,"#d94f2b",{b:"gloss"})}let l=s*.72,a=t+.34;i.box(.42,.28,.3,l,a,0,r,{b:"gloss"}),i.box(.3,.09,.24,l-s*.25,a-.2,0,"#d94f2b",{b:"gloss",rz:s*.25});for(let c of[-1,1])i.sphere(.07,l-s*.06,a+.12,c*.16,"#fff3d0",{b:"gloss",ws:6,hs:4}),i.rod([l+s*.1,a+.12,c*.08],[l+s*.42,a+.55,c*.18],.04,"#e9b62f",{b:"gloss",rt:.01}),i.rod([l-s*.2,a-.02,c*.1],[l-s*.5,a+.18,c*.32],.02,"#f2e4c0",{b:"gloss",rt:.006})}i.sphere(.27,0,t+.45,0,"#f3a21d",{b:"glow",ws:10,hs:8});for(let s=0;s<7;s++){let r=-1.2+s*.4;i.cone(.07,.38,Math.sin(r)*.34,t+.45+Math.cos(r)*.36,0,"#e4461f",{b:"gloss",rz:-r,seg:4})}}function Ep(i,{ro:t,ri:e,y:n,rise:s=.6,lift:r=.35,color:o="#8d8578",under:l="#6e665a"}){let a=(h,u)=>{let f=h/8*Math.PI*2+Math.PI/8;return[Math.cos(f)*u,Math.sin(f)*u]},c=(h,u)=>n+s*Math.pow(u,1.4)+r*Math.pow(Math.abs(h),4)*(1-u)*(1-u);for(let h=0;h<8;h++){let u=(m,g)=>{let v=(m+1)/2,b=an(t,e,g),y=a(h,b),S=a(h+1,b);return[an(y[0],S[0],v),c(m,g),an(y[1],S[1],v)]};Bc(i,u,6,3,o,l,"flood",.2);let f=Math.max(3,Math.round(t*.76/.34));for(let m=0;m<f;m++){let g=-1+2*(m+.5)/f,v=null;for(let y=0;y<=2;y++){let S=u(g,y/2*.96);S[1]+=.03,v&&i.rod(v,S,.07,o,{seg:4,open:!0,b:"flood"}),v=S}let b=u(g,0);i.box(.14,.14,.14,b[0],b[1]-.03,b[2],"#a59d8d",{b:"flood",ry:-((h+.5)/8)*Math.PI*2})}let d=u(-1,0),p=u(-1,.5),x=u(-1,1);for(let m of[d,p,x])m[1]+=.1;i.rod(d,p,.11,o,{seg:5,b:"flood"}),i.rod(p,x,.11,o,{seg:5,b:"flood"}),i.rod(d,[d[0]*1.07,d[1]+.34,d[2]*1.07],.09,o,{rt:.02,seg:5,b:"flood"}),i.cyl(.05,.11,.2,6,d[0],d[1]-.45,d[2],"#8a6a2a",{b:"metal"}),i.box(.015,.25,.015,d[0],d[1]-.25,d[2],"#3a2d18",{b:"metal"})}}function we(i,t,e,n,s=1,{light:r=!0,hang:o=.25,color:l="#e2301c",sway:a=.06}={}){let c=T(),h={b:"lantern",sway:a*s,seed:c,j:.03};i.sphere(.32*s,t,e,n,l,{...h,sy:.84,ws:10,hs:7});for(let u of[-1,1])i.cyl(.15*s,.15*s,.08*s,8,t,e+u*.28*s,n,"#e3b23c",h);i.cyl(.02*s,.02*s,o*s,3,t,e+(.3+o/2)*s,n,"#3a2a18",{b:"cloth",sway:a*s*.5,seed:c}),i.cyl(.035*s,.07*s,.24*s,5,t,e-.44*s,n,"#eab23a",h),r&&i.light(t,e,n,2.6*s,"#ff8a3c",.75)}function Rr(i,t,e,n=5,s=.7,r=.5){let o=t,l=(n+1)*2;for(let a=1;a<=l;a++){let c=a/l,h=[an(t[0],e[0],c),an(t[1],e[1],c)-Math.sin(c*Math.PI)*r,an(t[2],e[2],c)];i.rod(o,h,.018,"#2c1d12",{seg:3,open:!0}),a%2===0&&a<l&&we(i,h[0],h[1]-.46*s,h[2],s,{hang:.18,sway:.11}),o=h}}function Xn(i,t,e,n,{step:s=1.1,bkt:r="stone",post:o=.16}={}){for(let l=1;l<t.length;l++){let[a,c,h]=t[l-1],[u,f,d]=t[l],p=Math.hypot(u-a,d-h),x=Math.max(1,Math.round(p/s));for(let m=0;m<=x;m++){let g=m/x,v=an(a,u,g),b=an(c,f,g),y=an(h,d,g);i.block(o,e,o,v,b,y,n,{b:r}),i.sphere(o*.62,v,b+e+o*.4,y,n,{ws:6,hs:4,b:r})}i.rod([a,c+e*.85,h],[u,f+e*.85,d],o*.45,n,{seg:4,b:r}),i.rod([a,c+e*.42,h],[u,f+e*.42,d],o*.32,n,{seg:4,b:r})}}function Oi(i,{w:t,h:e,depth:n,openings:s,color:r,bkt:o="matte",x:l=0,y:a=0,z:c=0,ry:h=0}){let u=new gr;u.moveTo(-t/2,0),u.lineTo(-t/2,e),u.lineTo(t/2,e),u.lineTo(t/2,0),u.lineTo(-t/2,0);for(let d of s){let p=new _s,{x,w:m,h:g,pointed:v=!1,base:b=.02}=d,y=m/2;if(p.moveTo(x-y,b),v){let S=g-m*.78;p.lineTo(x-y,S),p.quadraticCurveTo(x-y,S+m*.5,x,g),p.quadraticCurveTo(x+y,S+m*.5,x+y,S)}else{let S=g-y;p.lineTo(x-y,S),p.absarc(x,S,y,Math.PI,0,!0)}p.lineTo(x+y,b),p.lineTo(x-y,b),u.holes.push(p)}let f=new Mo(u,{depth:n,bevelEnabled:!1,curveSegments:7});i.geo(f,Un(l,a,c,0,h,0),r,{b:o}),f.dispose()}function Zo(i,t,e,n,s=0,r=1,o="#9b2f1f"){i.push(t,e,n,s,r),i.box(.16,.14,.2,0,.07,0,o),i.box(.46,.1,.16,0,.19,.05,"#2e6b5a"),i.box(.18,.1,.42,0,.29,.12,o),i.box(.62,.1,.16,0,.39,.22,"#d5a53a"),i.pop()}var of=["#b5472f","#a93f2a","#bd5236","#9f3b29","#b84d33"],kc=["#c2603c","#b5523a","#c96b43","#ad4a35"],Ps="#cfc8ba";function Nv(i,t,e,n){for(let s=.55;s<n-.25;s+=.34){let r=-e/2+.15+T()*.3;for(;r<e/2-.4;){let o=T.range(.22,.6);T()<.55&&i.box(.07,T.range(.18,.3),o,t,s,r+o/2,T.pick(["#cbc3b4","#bab3a6","#d6cfbf","#a8a195"]),{b:"stone"}),r+=o+T.range(.1,.4)}}}function Uv(i,t,e,n,s=.8,r=.85){i.box(s+.22,r+.22,.1,t,e,n,Ps),i.box(s,r,.06,t,e,n+.04,"#2a211b",{b:"window"});let o=5;for(let l=0;l<o;l++)i.box(.055,r,.06,t-s/2+(l+.5)*s/o,e,n+.09,"#b9b2a4");i.box(s+.36,.1,.22,t,e-r/2-.14,n+.04,Ps)}function Fv(i,t,e,{w:n=1.3,h:s=1.9,pair:r=0,lanterns:o=!0}={}){let l=[["春风及第","紫气盈门"],["海滨邹鲁","泉南佛国"],["花开富贵","竹报平安"],["一帆风顺","万事如意"]],a=["紫气东来","五福临门","吉庆有余","迎春接福"];i.box(n+.62,s+.55,.14,0,(s+.55)/2+.3,e,Ps,{b:"stone"}),i.box(n,s,.06,0,s/2+.32,e+.06,"#1d120c");for(let c of[-1,1])i.box(n/2-.04,s-.06,.06,c*n/4,s/2+.3,e+.085,"#7c2415",{b:"gloss"}),i.sphere(.055,c*.11,s*.55+.3,e+.13,"#e8b93c",{ws:6,hs:4,b:"metal"});if(t){let c=l[r%4];[-1,1].forEach((u,f)=>{let d=t.text(c[f],{vertical:!0,style:"couplet",size:48,border:!1});i.sign(d,.24,s*.9,u*(n/2+.16),s/2+.34,e+.1)});let h=t.text(a[r%4],{style:"couplet",size:48,border:!1});i.sign(h,n*.95,.26,0,s+.54,e+.1)}if(i.box(n+.8,.16,.5,0,.38,e+.2,Ps,{b:"stone"}),i.box(n+1.1,.14,.75,0,.23,e+.3,"#bdb6a8",{b:"stone"}),o)for(let c of[-1,1])we(i,c*(n/2+.52),s+.05,e+.42,.55,{sway:.07})}function Cr(i,t,e={}){let{w:n=6,d:s=4,h:r=2.7,front:o=!0,pair:l=Math.floor(T()*4),lanterns:a=!0,roof:c=T.pick(kc),stonework:h=!0,windows:u=!0}=e,f=T.pick(of);i.block(n+.34,.34,s+.34,0,0,0,Ps,{b:"stone"}),i.block(n,r-.3,s,0,.3,0,f,{b:"brick"}),i.box(n+.05,.5,s+.05,0,.62,0,"#c4bdae",{b:"stone"}),i.box(n+.06,.12,s+.06,0,r-.3,0,"#e9dfc6"),i.box(n+.08,.07,s+.08,0,r-.19,0,"#2f7b6e");for(let p of[-1,1])h&&Nv(i,p*n/2+p*.01,s,r-.35);if(o&&(Fv(i,t,s/2+.02,{h:Math.min(1.75,r-.85),w:1.15,pair:l,lanterns:a&&n>4.2}),u&&n>=4.6))for(let p of[-1,1])Uv(i,p*(n/2-.85),1.55,s/2+.01,.65,.72);if(u){i.box(.62,.6,.06,-n/4,1.5,-s/2-.02,"#2a211b",{b:"window"}),i.box(.62,.6,.06,n/4,1.5,-s/2-.02,"#2a211b",{b:"window"});for(let p of[-1,1])i.box(.08,.55,.55,p*(n/2+.04),1.55,T.range(-.4,.4),"#2a211b",{b:"window"})}return Wn(i,{w:n,d:s,y:r,rise:s*.3+.2,color:c,gable:f,over:.55,sideOver:.25,lift:.28,swallow:!0,ridge:T.pick(["#8e3426","#7d2b22","#8a4a32"])})}function Is(i,t,e={}){let{w:n=11.5,d:s=9,variant:r=0}=e,o=n*.82,l=s*.4;i.at([0,0,-s/2+l/2+.2,0],()=>Cr(i,t,{w:o,d:l,h:3,pair:r}));let a=s*.5,c=n*.23;for(let f of[-1,1])i.at([f*(n/2-c/2-.1),0,-s/2+l+.55+a/2,f*-Math.PI/2],()=>Cr(i,t,{w:a,d:c,h:2.35,front:!0,lanterns:!1,windows:!1,stonework:T()<.6}));i.block(n-c*2-.4,.08,s*.48,0,0,s*.16,"#b26a4c",{b:"brick"});let h=s/2-.25,u=(n-2.4)/2;for(let f of[-1,1]){i.block(u,.25,.42,f*(1.2+u/2),0,h,Ps,{b:"stone"}),i.block(u,1.05,.28,f*(1.2+u/2),.25,h,T.pick(of),{b:"brick"}),i.box(u+.1,.16,.46,f*(1.2+u/2),1.37,h,"#8e3426",{b:"tile"});for(let d=0;d<3;d++)i.box(.34,.34,.06,f*(1.7+d*(u-.9)/2),.82,h+.16,"#2f7b6e",{b:"gloss"})}for(let f of[-1,1])i.block(.42,2,.5,f*.98,0,h,T.pick(of),{b:"brick"});if(i.at([0,0,h,0],()=>Wn(i,{w:2.3,d:.8,y:2.05,rise:.5,over:.3,sideOver:.22,row:.34,color:T.pick(kc)})),t){let f=["陇西衍派","九牧传芳","清河衍派","颍川衍派","延陵衍派","紫云衍派"];i.sign(t.text(f[r%f.length],{style:"black",size:48}),1.35,.36,0,1.84,h+.27)}we(i,-.75,1.55,h+.45,.45),we(i,.75,1.55,h+.45,.45)}function af(i,t,e){let{w:n=4,d:s=3.4,h:r=2.9,name:o="茶",style:l="black",awning:a=null}=e,c=T.pick(["#b5472f","#a94a34","#d9cdb4","#b85a3b","#cdb692","#a8422c"]);i.block(n,.2,s,0,0,0,Ps,{b:"stone"}),i.block(n,r,.25,0,.2,-s/2+.12,c,{b:"brick"});for(let h of[-1,1])i.block(.26,r,s,h*(n/2-.13),.2,0,c,{b:"brick"});i.box(n,.75,.3,0,r-.12,s/2-.15,c,{b:"brick"}),i.box(n-.5,.07,s-.5,0,r-.5,0,"#5a3a24"),i.box(n-.55,1.75,.05,0,1.15,-s/2+.3,"#7b5233",{b:"window",seed:.2}),i.block(n-1.3,.7,.5,-.25,.2,s/2-.75,"#74452a");for(let h=0;h<9;h++)i.box(T.range(.14,.3),T.range(.14,.32),.22,-n/2+.7+T()*(n-1.8),1.02,s/2-.72,T.pick(["#e0b04a","#c84a2e","#3f7f6a","#efe3c4","#8c5a36"]));for(let h=0;h<2;h++){i.box(n-.9,.06,.3,0,1.25+h*.48,-s/2+.46,"#5a3a24");for(let u=-n/2+.65;u<n/2-.55;u+=.33)i.cyl(.09,.11,.26,6,u,1.41+h*.48,-s/2+.46,T.pick(["#6f8f5a","#a8552f","#d8c8a0","#425e7a","#8a2f25"]),{b:"gloss"})}for(let h of[-1,1])for(let u=0;u<3;u++)i.box(.1,1.9,.09,h*(n/2-.34-u*.12),1.15,s/2-.02,u%2?"#6b2f1d":"#7d3822");if(t){let h=t.text(o,{style:l,size:72}),u=Math.min(n-.7,.62*h.aspect);if(i.sign(h,u,u/h.aspect,0,r-.1,s/2+.03),T()<.75){let f=t.text(o.slice(0,4),{vertical:!0,style:T.pick(["red","black","green","white"]),size:64}),d=Math.min(1.7,.42/f.aspect),p=(T()<.5?-1:1)*(n/2-.1);i.box(.05,.05,.55,p,r-.35,s/2+.28,"#3a2a18",{b:"metal"}),i.sign(f,d*f.aspect,d,p,r-.4-d/2,s/2+.45,{ry:Math.PI/2,sway:.015})}}if(a)for(let h=0;h<9;h++)i.box((n-.4)/9,.05,1,-(n-.4)/2+(h+.5)*(n-.4)/9,r-.62,s/2+.45,h%2?"#f3ead4":a,{rx:.32,b:"cloth",sway:.008});i.light(0,1.2,s/2+.9,3.6,"#ffb062",1),Wn(i,{w:n-.1,d:s,y:r+.2,rise:1.05,over:.5,sideOver:.1,lift:.12,row:.38,color:T.pick(kc),gable:c,swallow:T()<.5})}function $o(i,t,e={}){let{w:n=4.6,d:s=3.4,h:r=2.4,name:o=null}=e;i.block(n+.2,.45,s+.2,0,0,0,"#bdb5a5",{b:"stone"}),i.block(n,r-.4,s,0,.4,0,"#8d7a66",{b:"matte"});let l=["#e7e0d2","#d6cfc2","#c9c3b9","#efe9dc","#b9b4ac"],a=(c,h,u,f)=>{i.at([h,0,u,f],()=>{for(let d=0,p=.62;p<r-.2;p+=.17,d++)for(let x=-c/2+.16+d%2*.1;x<c/2-.1;x+=.21)i.sphere(.13,x,p,.01,T.pick(l),{ws:5,hs:3,sy:.75,sz:.42,rx:-.55,j:.1})})};a(n,0,s/2,0),a(n,0,-s/2,Math.PI),a(s,n/2,0,Math.PI/2),a(s,-n/2,0,-Math.PI/2);for(let c of[-1,1])for(let h of[-1,1])i.block(.34,r-.3,.34,c*(n/2),.3,h*(s/2),"#b5472f",{b:"brick"});i.box(1.15,1.75,.16,0,1.2,s/2+.08,"#b5472f",{b:"brick"}),i.box(.8,1.5,.1,0,1.08,s/2+.16,"#3d1f14",{b:"gloss"});for(let c of[-1,1])i.box(.82,.82,.14,c*(n/2-.9),1.45,s/2+.07,"#b5472f",{b:"brick"}),i.box(.55,.55,.08,c*(n/2-.9),1.45,s/2+.14,"#2a211b",{b:"window"}),i.box(.04,.55,.04,c*(n/2-.9),1.45,s/2+.2,"#b9b2a4"),i.box(.55,.04,.04,c*(n/2-.9),1.45,s/2+.2,"#b9b2a4");t&&o&&i.sign(t.text(o,{style:"white",size:48}),1.3,.36,0,r-.05,s/2+.2),Wn(i,{w:n,d:s,y:r+.02,rise:1.15,color:T.pick(kc),gable:"#8d7a66",lift:.25,over:.5}),we(i,.75,1.75,s/2+.42,.45),i.light(0,1,s/2+.8,3.2)}var Tp=["#d9a47f","#e6cfa3","#b96a4e","#c9d3c2","#e2b7a0","#d7c4a3","#a95842","#ecdcbc","#c78d6b"],Ov=["#3f6f5e","#57806d","#35566b","#7c4a32","#6b8a74"],zv=["#b5523a","#a8452f","#c0603e"];function Ap(i,t,e){let{w:n=6,d:s=4.8,floors:r=2,name:o="南北干货",style:l="black",idx:a=0}=e,c=Tp[a%Tp.length],h=c==="#ecdcbc"?"#c79a72":"#efe5cf",u=T.pick(Ov),f=2.55,d=1.75,p=f+r*d,x=s/2;i.block(n,.14,s,0,0,0,"#b9ae9a",{b:"stone"});let m=n>5?3:2,g=n/m,v=[];for(let y=0;y<m;y++)v.push({x:-n/2+g*(y+.5),w:g-.5,h:f-.35,pointed:!1});Oi(i,{w:n,h:f,depth:.42,openings:v,color:c,z:x-.42});for(let y=0;y<=m;y++){let S=-n/2+g*y;i.block(.46,.3,.55,S,0,x-.2,"#b7ae9c",{b:"stone"}),i.box(.5,.14,.56,S,f-.35-(g-.5)/2,x-.2,h)}for(let y=0;y<m;y++)i.box(.16,.26,.5,-n/2+g*(y+.5),f-.32,x-.18,h);i.block(n,f,.25,0,0,x-2.1,"#8a5c3e",{b:"brick"});for(let y of[-1,1])i.block(.22,f,s,y*(n/2-.11),0,0,c);i.block(n,f,s-2.3,0,0,-1.15,c),i.box(n-1.1,1.5,.06,0,.9,x-1.95,"#9a6a42",{b:"window",seed:.15});for(let y=-n/2+.9;y<n/2-.6;y+=.42)i.block(.32,T.range(.45,.8),.32,y,.14,x-1.6,"#74482c"),i.sphere(.16,y,.98,x-1.6,T.pick(["#e2a33a","#c5462c","#88a44c","#f0e2bd","#a5603a"]),{ws:6,hs:4});if(t){let y=t.text(o,{style:l,size:72}),S=Math.min(n-1,.55*y.aspect);i.sign(y,S,S/y.aspect,0,f-.02,x+.06)}for(let y=1;y<m;y++)we(i,-n/2+g*y,f-.8,x+.28,.46,{sway:.08});i.light(0,1.2,x+.4,4,"#ffb466",1),i.box(n+.16,.2,s+.3,0,f+.1,.05,h);for(let y=0;y<r;y++){let S=f+.2+y*d;i.block(n,d-.2,s,0,S,0,c),i.box(n+.14,.16,s+.26,0,S+d-.12,.04,h);let M=m+1;for(let _=0;_<M;_++){let E=-n/2+n/M*(_+.5);i.box(.66,1.02,.08,E,S+.72,x+.01,h),i.box(.5,.88,.06,E,S+.7,x+.05,"#2b2620",{b:"window"}),i.box(.04,.88,.05,E,S+.7,x+.1,u);let D=T()<.45;for(let A of[-1,1])i.box(.25,.88,.05,E+A*(D?.42:.128),S+.7,x+(D?.16:.09),D||T()<.3?u:"#2f3f38",D?{ry:A*.5}:{});i.dome(.34,E,S+1.24,x+.02,h,{sy:.55,sz:.3})}for(let _=0;_<=m;_++)i.block(.2,d-.2,.14,-n/2+g*_,S,x+.04,h);if(y===0&&a%2===0){i.box(n-.3,.1,.55,0,S+.05,x+.3,h);for(let _=-n/2+.3;_<=n/2-.25;_+=.22)i.block(.05,.45,.05,_,S+.1,x+.54,"#2f4a42");i.box(n-.3,.07,.09,0,S+.58,x+.54,"#2f4a42");for(let _=0;_<4;_++)Pr(i,T.range(-n/2+.5,n/2-.5),S+.1,x+.36,.55)}else if(T()<.55){let _=S+.95;i.rod([-n/2+.4,_,x+.45],[n/2-.4,_,x+.45],.022,"#c9b37a",{seg:4});for(let E=-n/2+.8;E<n/2-.7;E+=T.range(.55,.9))i.box(T.range(.3,.45),T.range(.3,.62),.04,E,_-.28,x+.45,T.pick(["#e8ecf0","#d95a46","#4a78a8","#e9c65a","#6aa17a"]),{b:"cloth",sway:.04})}}i.box(n+.2,.22,s+.34,0,p+.3,.05,h),i.block(n,.5,.2,0,p+.38,x-.1,c);for(let y=-n/2+.3;y<n/2-.1;y+=.36)i.cyl(.07,.09,.32,6,y,p+.6,x+.04,h);i.box(n,.12,.3,0,p+.94,x-.08,h);for(let y=0;y<=m;y++)i.block(.26,1.05,.3,-n/2+g*y,p+.38,x-.08,c),i.sphere(.14,-n/2+g*y,p+1.56,x-.08,h,{ws:6,hs:5});if(i.block(2.2,.55,.22,0,p+.95,x-.1,c),i.dome(1.1,0,p+1.5,x-.1,c,{sy:.6,sz:.12}),i.torus(1.12,.09,0,p+1.5,x-.08,h,{arc:Math.PI,sy:.6}),t){let y=["1923","1928","1931","1925","1934","1919"];i.sign(t.text(y[a%y.length],{style:"white",size:48}),.9,.36,0,p+1.28,x+.05)}let b=p+.41;if(a%3!==1)i.at([0,0,-.45,0],()=>Wn(i,{w:n-.5,d:s-2,y:b+.25,rise:1.05,over:.4,sideOver:.1,lift:.14,row:.44,swallow:a%2===0,color:T.pick(zv),gable:c})),i.block(n-.5,.3,s-2,0,b,-.45,c);else{i.block(n-.2,.06,s-.2,0,b-.02,-.05,"#b0705a",{b:"brick"});for(let S of[-1,1])i.block(.18,.4,s-.1,S*(n/2-.1),b,0,c);if(i.block(n-.1,.4,.18,0,b,-s/2+.08,c),T()<.7){let S=T.range(-n/3,n/3);i.cyl(.5,.5,.8,10,S,b+.75,-s/4,"#b9c2c6",{b:"metal"});for(let M of[-.3,.3])i.block(.08,.36,.08,S+M,b,-s/4,"#555555")}i.block(1.3,.95,1.1,-n/2+1,b,.4,c),i.box(1.5,.12,1.3,-n/2+1,b+1,.4,"#a8442f",{b:"tile"});for(let S=0;S<9;S++)Pr(i,T.range(-n/2+.4,n/2-.4),b,T.range(-s/2+.4,s/2-.8),T.range(.7,1.2));let y=s/2-1.1;for(let S of[-.2,n/2-.5])i.block(.06,.9,.06,S,b,y,"#6a4a2a");for(let S=.15;S<n/2-.6;S+=.5)i.box(.34,T.range(.3,.55),.03,S,b+.62,y,T.pick(["#e8ecf0","#d95a46","#4a78a8","#e9c65a"]),{b:"cloth",sway:.05})}}function Pr(i,t,e,n,s=1){i.cyl(.16*s,.11*s,.26*s,7,t,e+.13*s,n,T.pick(["#a8552f","#2f5f7a","#8c5a3a","#d8d0bc"]),{b:"gloss"});let r=T()<.3;for(let o=0;o<5;o++)i.ico(T.range(.09,.16)*s,t+T.range(-.1,.1)*s,e+(.34+T()*.2)*s,n+T.range(-.1,.1)*s,r&&o>2?T.pick(["#e0368a","#e8452f","#f2a5c0"]):T.pick(["#3f7a3a","#55913f","#2f6436"]),{b:"foliage",sway:.012})}var Bv="#a9a292",Rp="#8b8476",Ko="#cfc8ba",Jo="#a6301f";function Ir(i,t,e,n,s=0,r=1){i.push(t,e,n,s,r);let o="#bfb8a9";i.block(.6,.4,.7,0,0,0,"#a59e8f",{b:"stone"}),i.sphere(.27,0,.62,-.06,o,{sz:1.15}),i.sphere(.2,0,.98,.14,o);for(let l=0;l<9;l++){let a=l/9*Math.PI*2;i.sphere(.085,Math.cos(a)*.17,.98+Math.sin(a)*.17,.08,"#aea797",{ws:6,hs:4})}i.box(.16,.1,.12,0,.92,.33,o);for(let l of[-1,1])i.cyl(.07,.08,.42,6,l*.15,.6,.18,o),i.sphere(.035,l*.07,1.04,.32,"#2b2620",{ws:5,hs:3}),i.sphere(.06,l*.14,1.16,.12,o,{ws:5,hs:4});i.sphere(.1,.17,.48,.33,"#a59e8f",{ws:6,hs:4}),i.pop()}function Hc(i,t,e,n,s=1){i.push(t,e,n,0,s);let r="#8a6a32";i.block(1.9,.25,1.4,0,0,0,"#b9b2a4",{b:"stone"});for(let[l,a]of[[-.55,.3],[.55,.3],[0,-.42]])i.cyl(.13,.09,.55,6,l,.5,a,r,{b:"metal"});i.cyl(.82,.55,.62,12,0,1.05,0,r,{b:"metal"}),i.torus(.82,.09,0,1.36,0,"#a9853f",{rx:Math.PI/2,b:"metal"});for(let l of[-1,1])i.torus(.2,.05,l*.82,1.5,0,r,{b:"metal"});i.cyl(.7,.7,.04,12,0,1.34,0,"#b9ad9a");for(let l=0;l<26;l++){let a=T()*6.3,c=Math.sqrt(T())*.55,h=T.range(.4,.75);i.cyl(.012,.012,h,3,Math.cos(a)*c,1.34+h/2,Math.sin(a)*c,"#b4452a"),i.sphere(.022,Math.cos(a)*c,1.34+h,Math.sin(a)*c,"#ff8a2a",{b:"glow",ws:4,hs:3})}let o=i.world(0,2.1,0);return i.light(0,1.2,0,3.2,"#ff9a4a",.7),i.pop(),o}function lf(i,{east:t=!0}={}){let e=t?1.06:.99;i.push(0,0,0,0,e),i.cyl(5.6,5.9,.5,8,0,.25,0,"#bdb6a6",{b:"stone",ry:Math.PI/8}),i.cyl(4.9,5.1,.6,8,0,.8,0,"#aaa393",{b:"flood",ry:Math.PI/8});for(let c=0;c<4;c++){i.push(0,0,0,c*Math.PI/2);for(let h=0;h<4;h++)i.box(1.5,.26,.34,0,.13+h*.26,5.95-h*.3,"#c7c0b0",{b:"stone"});i.pop()}let n=[];for(let c=0;c<=8;c++){let h=c/8*Math.PI*2+Math.PI/8;n.push([Math.cos(h)*4.65,1.1,Math.sin(h)*4.65])}Xn(i,n,.62,"#c9c2b2",{step:1.15,bkt:"flood",post:.14});let s=1.1;for(let c=0;c<5;c++){let h=3.35-c*.26,u=3.25-c*.17,f=h*Math.cos(Math.PI/8);i.cyl(h,h*1.02,u,8,0,s+u/2,0,Bv,{b:"flood",ry:Math.PI/8}),i.cyl(h*1.05,h*1.05,.22,8,0,s+.11,0,Rp,{b:"flood",ry:Math.PI/8}),i.cyl(h*1.04,h*1.04,.16,8,0,s+u-.55,0,"#b9b2a2",{b:"flood",ry:Math.PI/8});for(let p=0;p<8;p++){let x=p/8*Math.PI*2+Math.PI/8;i.cyl(.14,.16,u-.1,6,Math.cos(x)*h,s+u/2,Math.sin(x)*h,"#bcb5a5",{b:"flood"})}for(let p=0;p<8;p++){let x=p/8*Math.PI*2;if(i.push(0,s,0,x),p%2===c%2){let g=h*.34,v=u*.55;i.box(g+.22,v,.14,0,.22+v/2,f+.02,"#c1baaa",{b:"flood"}),i.box(g,v-.08,.06,0,.22+v/2-.03,f+.1,"#2b2019",{b:"window",seed:.05+p%3*.1}),i.dome(g/2+.11,0,.22+v,f+.03,"#c1baaa",{sz:.18,b:"flood"}),i.dome(g/2,0,.22+v-.02,f+.11,"#2b2019",{sz:.04,b:"window",seed:.05})}else{let g=u*.55;i.box(h*.44,g,.08,0,.3+g/2,f+.02,"#8d8475",{b:"flood"}),i.dome(h*.22,0,.3+g,f+.03,"#8d8475",{sz:.18,b:"flood"});for(let v of[-1,1])i.box(.07,g,.13,v*h*.23,.3+g/2,f+.05,"#c6bfae",{b:"flood"});i.torus(h*.23,.04,0,.3+g,f+.06,"#c6bfae",{arc:Math.PI,b:"flood"}),i.cyl(.1,.25,g*.55,7,0,.36+g*.3,f+.12,"#cfc7b5",{b:"flood",sz:.6}),i.sphere(.21,0,.3+g*.6,f+.11,"#cfc7b5",{b:"flood",sy:.55,sz:.55,ws:7,hs:5}),i.sphere(.11,0,.3+g*.8,f+.14,"#d9d2c0",{b:"flood",ws:7,hs:5}),i.box(h*.42,.12,.2,0,.28,f+.1,"#b9b2a2",{b:"flood"})}for(let g of[-h*.24,0,h*.24])i.box(.14,.14,.34,g,u-.34,f+.12,"#bcb5a4",{b:"flood"}),i.box(.34,.11,.2,g,u-.19,f+.24,"#aaa393",{b:"flood"}),i.box(.16,.11,.6,g,u-.06,f+.2,"#bcb5a4",{b:"flood"});i.pop()}s+=u;let d=c<4?3.35-(c+1)*.26:.6;if(Ep(i,{ro:h+1.25,ri:d*.96,y:s-.04,rise:c<4?.55:1.7,lift:.42,color:"#8f887a"}),c<4){let p=[];for(let x=0;x<=8;x++){let m=x/8*Math.PI*2+Math.PI/8;p.push([Math.cos(m)*(d+.42),s+.55,Math.sin(m)*(d+.42)])}Xn(i,p,.36,"#c6bfae",{step:.85,bkt:"flood",post:.08}),i.cyl(d+.5,d+.4,.16,8,0,s+.52,0,"#a59e8e",{b:"flood",ry:Math.PI/8}),s+=.55}else s+=1.7}let r=s-.1;i.cyl(.55,.85,.55,8,0,r+.2,0,Rp,{b:"flood"}),i.cyl(.09,.14,4.2,6,0,r+2.4,0,"#6b5325",{b:"metal"});for(let c=0;c<7;c++)i.torus(.56-c*.045,.1,0,r+.8+c*.34,0,"#b98f34",{rx:Math.PI/2,b:"metal"});i.sphere(.38,0,r+3.45,0,"#d8ab3f",{b:"metal",sy:.85}),i.sphere(.24,0,r+3.95,0,"#e8bc48",{b:"metal"}),i.cone(.11,.8,0,r+4.6,0,"#e8bc48",{b:"metal"});let o=3.35-4*.26+1.25,l=s-1.7-.04+.42;for(let c=0;c<8;c++){let h=c/8*Math.PI*2+Math.PI/8,u=[0,r+3.3,0],f=[Math.cos(h)*o*.97,l+.1,Math.sin(h)*o*.97],d=u;for(let p=1;p<=6;p++){let x=p/6,m=[u[0]+(f[0]-u[0])*x,u[1]+(f[1]-u[1])*x-Math.sin(x*Math.PI)*.45,u[2]+(f[2]-u[2])*x];i.rod(d,m,.022,"#3b3020",{seg:3,open:!0,b:"metal"}),d=m}}i.light(0,.5,0,11,"#ffc37a",.85);let a=i.world(0,r+5,0);return i.pop(),a}function Cp(i,t){i.block(21,.55,13.6,0,0,0,"#bfb8a8",{b:"stone"}),i.block(19,.55,11.8,0,.55,-.2,"#cac3b3",{b:"stone"});for(let n=0;n<5;n++)i.box(5,.22,.34,0,.11+n*.22,7.65-n*.36,"#d3ccbc",{b:"stone"});Xn(i,[[-10.2,.55,2],[-10.2,.55,6.5],[-2.8,.55,6.5]],.65,"#d6cfbf"),Xn(i,[[10.2,.55,2],[10.2,.55,6.5],[2.8,.55,6.5]],.65,"#d6cfbf");let e=1.1;i.block(15.4,4.2,6.8,0,e,-1,Jo,{b:"brick"});for(let n=-3;n<=3;n++){let s=n*2.05;i.box(1.62,3.1,.1,s,e+1.55,2.44,"#6d2313",{b:"gloss"}),i.box(1.3,1.6,.06,s,e+2.05,2.51,"#3a1a0e",{b:"window",seed:.1+Math.abs(n)*.08});for(let r=-2;r<=2;r++)i.box(.05,1.6,.03,s+r*.26,e+2.05,2.56,"#c8912f",{b:"metal"});for(let r=-2;r<=2;r++)i.box(1.3,.04,.03,s,e+2.05+r*.33,2.57,"#c8912f",{b:"metal"});i.box(.04,3.1,.05,s,e+1.55,2.53,"#2a0f08")}for(let n=0;n<8;n++){let s=-7.6+2.1714285714285713*n;i.cyl(.38,.45,.3,10,s,e+.15,4.3,"#9d968a",{b:"stone"}),i.cyl(.24,.27,3.7,10,s,e+2.1,4.3,"#d2ccc0",{b:"stone"}),Zo(i,s,e+3.85,4.3,0,1.15),i.box(.2,.25,2.1,s,e+4.05,3.2,Jo)}i.box(15.8,.36,.3,0,e+4.02,4.3,"#7e2416");for(let n=0;n<14;n++)i.box(.55,.22,.34,-7.1+n*1.09,e+4.02,4.34,n%2?"#2e6b5a":"#c99a35",{b:"gloss"});Fi(i,{w:16.2,d:9.4,y:e+4.5,rise:1.7,over:1.2,lift:.85,ridgeLen:14,color:"#c05a34",swallow:!1}),i.block(12.6,2.2,5.6,0,e+5.6,-.2,Jo,{b:"brick"});for(let n=-4;n<=4;n++)i.box(.82,.7,.08,n*1.32,e+6.9,2.64,"#3a1a0e",{b:"window",seed:.2+(n&1)*.3}),i.box(.04,.7,.04,n*1.32,e+6.9,2.7,"#d6a640",{b:"metal"}),Zo(i,n*1.32+.66,e+7.3,2.65,0,1);Fi(i,{w:13.2,d:6.8,y:e+7.85,rise:3.1,over:1.55,lift:1.05,ridgeLen:9.4,color:"#c96337",ornament:!0}),t&&(i.box(4.3,1.25,.16,0,e+6.55,3.05,"#c9962f",{b:"metal",rx:.12}),i.sign(t.text("桑莲法界",{style:"black",size:96}),4,1.02,0,e+6.55,3.16,{rx:.12}));for(let n of[-1,1])we(i,n*5.45,e+2.95,4.75,.9),we(i,n*1.1,e+2.95,4.75,.9),Ir(i,n*3.2,.55,6.2,0,1.15);i.light(0,2,5.5,9,"#ff9a50",1)}function Pp(i,t){i.block(9.4,.3,4,0,0,0,Ko,{b:"stone"});for(let e of[-1,1])i.block(2.9,3,.9,e*3,.3,0,Jo,{b:"brick"}),i.box(1.4,1.4,.12,e*3,1.9,.48,Ko,{b:"stone"}),i.torus(.48,.07,e*3,1.9,.56,"#2f7b6e",{b:"gloss"});for(let e of[-1.55,1.55,-4.45,4.45])i.cyl(.21,.23,3.3,10,e,1.95,1.1,"#d2ccc0",{b:"stone"}),Zo(i,e,3.55,1.1,0,1);i.box(9.4,.5,1.1,0,3.55,0,"#7e2416"),t&&i.sign(t.text("开元寺",{style:"gold",size:96}),2.9,1.05,0,3.5,1.2),Fi(i,{w:9.2,d:2.8,y:4.15,rise:1.6,over:.9,lift:.75,ridgeLen:6.4,color:"#c05a34"});for(let e of[-1,1])we(i,e*2.1,2.75,1.45,.75),Ir(i,e*2.6,0,2.3,0,1)}function Ds(i,t,e,n,s){let r=Math.hypot(n-t,s-e),o=-Math.atan2(s-e,n-t);i.push((t+n)/2,0,(e+s)/2,o),i.block(r,.3,.55,0,0,0,Ko,{b:"stone"}),i.block(r,1.55,.4,0,.3,0,"#c4683f",{b:"matte"}),i.box(r+.1,.13,.62,0,1.91,0,"#57443a",{b:"tile"}),i.rod([-r/2,2.04,0],[r/2,2.04,0],.12,"#6b5348",{seg:6});for(let l=-r/2+.2;l<r/2;l+=.45)i.box(.17,.09,.72,l,1.97,0,"#7a5c4c",{b:"tile"});i.pop()}function Ip(i,t){let e="#a9a89f",n="#7e807c";i.push(-3.4,0,3.2),i.block(6.4,.3,4.2,0,0,0,"#bcb6a8",{b:"stone"}),Oi(i,{w:5.6,h:7.2,depth:.7,openings:[{x:0,w:3.5,h:5.9,pointed:!0}],color:e,bkt:"stone",z:1,y:.3}),Oi(i,{w:4.2,h:6.2,depth:.55,openings:[{x:0,w:2.6,h:4.8,pointed:!0}],color:"#8f9089",bkt:"stone",z:.3,y:.3}),Oi(i,{w:3.2,h:5.2,depth:.45,openings:[{x:0,w:1.6,h:3.3,pointed:!0}],color:"#9c9c93",bkt:"stone",z:-.35,y:.3}),i.box(1.9,3.5,.1,0,2,-.75,"#2c2118",{b:"window",seed:.12});for(let s of[-1,1])i.block(.9,7.2,3.1,s*2.4,.3,-.4,e,{b:"stone"});i.block(5.6,1.1,3.1,0,6.4,-.4,e,{b:"stone"});for(let s=-3;s<=3;s++)i.rod([s*.42,5.1,1],[0,5.95,.4],.05,"#c6c4ba",{seg:4});for(let s=0;s<3;s++)for(let r=-2+s*.5;r<=2-s*.5;r++)i.dome(.17,r*.46,4.75+s*.34,.92-s*.2,"#d6d3c8",{rx:Math.PI});for(let s=-2.65;s<=2.7;s+=.66)for(let r of[-1.8,1.55])i.block(.36,.55,.3,s,7.5,r,e,{b:"stone"});for(let s=-1.2;s<=1.1;s+=.66)for(let r of[-2.65,2.65])i.block(.3,.55,.36,r,7.5,s,e,{b:"stone"});i.box(5.62,.62,.08,0,6.95,1.72,n);for(let s=-2.6;s<2.6;s+=.17)i.box(.05,T.range(.12,.42),.04,s,6.95+T.range(-.08,.08),1.77,"#e1dccb"),T()<.45&&i.torus(.08,.022,s+.07,6.82,1.77,"#e1dccb",{arc:Math.PI*1.4});for(let s of[-1,1])for(let r of[-1.2,.6])i.block(.2,1.3,.2,s,7.5,r,"#8a5a3a");i.at([0,0,-.3,0],()=>Fi(i,{w:2.4,d:2.2,y:8.8,rise:1,over:.45,lift:.35,ridgeLen:.6,color:"#5f7d6e",ridge:"#3f5b50",swallow:!1,row:.36})),t&&i.sign(t.text("清净寺",{style:"stone",size:72}),2,.7,0,6.15,1.76),i.light(0,2,2.6,7,"#ffd08a",1),i.pop(),i.push(3.6,0,-.6),i.block(8,.24,8.6,0,0,0,"#b9b3a4",{b:"stone"}),i.block(8,3.4,.5,0,.24,-4.05,e,{b:"stone"}),i.block(.5,3.4,8.6,3.75,.24,0,e,{b:"stone"}),Oi(i,{w:8,h:3,depth:.45,openings:[{x:-2.6,w:1.1,h:2.1,pointed:!0},{x:0,w:1.1,h:2.1,pointed:!0},{x:2.6,w:1.1,h:2.1,pointed:!0}],color:e,bkt:"stone",y:.24,z:3.85}),Oi(i,{w:2.1,h:3.5,depth:.3,openings:[{x:0,w:1.25,h:2.6,pointed:!0}],color:"#b7b5aa",bkt:"stone",y:.24,z:-3.78});for(let s=0;s<4;s++)for(let r=0;r<4;r++){let o=-2.6+s*1.7,l=-2.4+r*1.6;i.cyl(.32,.4,.28,10,o,.38,l,"#cfc9ba",{b:"stone"}),(s*3+r)%5===0&&i.cyl(.2,.22,T.range(.8,2),8,o,1.2,l,"#c3bdae",{b:"stone"})}i.pop()}function cf(i,t,{name:e="通淮关岳庙",triple:n=!0,w:s=12}={}){i.block(s+1.4,.5,8.2,0,0,0,Ko,{b:"stone"});for(let o=0;o<3;o++)i.box(s*.42,.17,.3,0,.085+o*.165,4.85-o*.28,"#d5cebe",{b:"stone"});i.block(s,3.2,5,0,.5,-1.2,"#b23a22",{b:"brick"}),i.box(s*.34,2.5,.08,0,1.85,1.33,"#8a3a18",{b:"window",seed:.02}),i.box(1.1,1.5,.2,0,1.6,1.46,"#c99a2e",{b:"metal"}),i.sphere(.34,0,2.62,1.5,"#e7b64a",{b:"metal"}),i.box(2.4,.7,.8,0,.95,2,"#7a2414",{b:"gloss"});for(let o=-3;o<=3;o++)i.sphere(.13,o*.3,1.42,2.1,T.pick(["#e8a02f","#d5412a","#f0d060"]),{ws:6,hs:4});for(let o of[-1,1]){i.box(s*.22,1.9,.12,o*s*.33,1.9,1.33,"#e0d7c2",{b:"stone"}),i.torus(.62,.1,o*s*.33,1.95,1.46,"#2e7d6c",{b:"gloss"});for(let l=-2;l<=2;l++)i.box(.07,1.1,.06,o*s*.33+l*.2,1.95,1.43,"#3c8a72",{b:"gloss"})}[-s*.46,-s*.2,s*.2,s*.46].forEach((o,l)=>{if(i.cyl(.24,.27,3.25,10,o,2.1,2.9,"#cdc6b7",{b:"stone"}),i.cyl(.36,.42,.28,10,o,.62,2.9,"#aaa394",{b:"stone"}),Zo(i,o,3.66,2.9,0,1.1),l===1||l===2)for(let a=0;a<1;a+=.022){let c=a*Math.PI*7;i.sphere(.11*(1.15-a*.5),o+Math.cos(c)*.3,.9+a*2.5,2.9+Math.sin(c)*.3,"#8d9a90",{ws:6,hs:4})}}),i.box(s+.4,.45,.3,0,3.85,2.9,"#8e2a18");for(let o=0;o<16;o++)i.box(.45,.28,.1,-s*.47+o*s*.94/15,3.85,3.08,["#e0ab35","#2f8170","#2b6aa0","#d2502c"][o%4],{b:"gloss"});if(t&&i.sign(t.text(e,{style:"black",size:72}),Math.min(4.6,e.length*.9),Math.min(4.6,e.length*.9)/t.text(e,{style:"black",size:72}).aspect,0,3.35,3.15),n){for(let o of[-1,1])i.at([o*s*.34,0,-.1,0],()=>{Wn(i,{w:s*.3,d:5.8,y:4.05,rise:1.5,color:"#d0672f",ridge:"#9c3520",lift:.55,over:.7}),kv(i,5.85,o)});i.at([0,0,-.1,0],()=>{i.block(s*.38,1,4.4,0,4,0,"#a93420",{b:"brick"}),Wn(i,{w:s*.4,d:6,y:5.15,rise:1.9,color:"#dc7a30",ridge:"#8f2d1c",lift:.8,over:.8}),rf(i,7.3,s*.22)})}else Fi(i,{w:s+.2,d:6.2,y:4.15,rise:2.6,over:1.1,lift:1.1,ridgeLen:s*.62,color:"#d0672f",ridge:"#8f2d1c",ornament:!0});for(let o=-3;o<=3;o++)we(i,o*s*.14,3,3.55,.6,{light:o%2===0});for(let o of[-1,1])Ir(i,o*s*.33,.5,3.75,0,1);i.light(0,1.5,4.4,9,"#ff8a3a",1.1)}function kv(i,t,e){for(let n=0;n<12;n++){let s=n/11;i.ico(.16*(1-s*.6),-e*1.4+e*s*2.2,t+Math.sin(s*9)*.18,0,"#1f9d7c",{b:"gloss"})}i.sphere(.16,-e*1.55,t+.12,0,"#e8b52e",{b:"gloss"});for(let n=-1;n<=1;n++)i.cone(.07,.34,e*1+n*.16,t+.2,0,"#d9461f",{b:"gloss",rz:-n*.6,seg:4})}function Dp(i,t){let e="#e9dcc0",n="#b4492f";i.cyl(4.2,4.4,.25,24,0,.12,0,"#c5bca8",{b:"stone"});for(let s=0;s<24;s++){let r=s/24*Math.PI*2;i.ico(.26,Math.cos(r)*3.65,.42,Math.sin(r)*3.65,s%3?"#4f8a3d":"#d8437c",{b:"foliage",sway:.01})}for(let s=0;s<4;s++)i.push(0,0,0,s*Math.PI/2),Oi(i,{w:3.4,h:3.4,depth:.4,openings:[{x:0,w:1.9,h:2.9}],color:n,bkt:"brick",y:.25,z:1.3}),i.torus(.98,.08,0,2.2,1.73,e,{arc:Math.PI}),i.block(.45,3.4,.45,1.55,.25,1.55,e,{b:"stone"}),i.pop();i.box(3.8,.3,3.8,0,3.8,0,e),i.block(2.7,3.3,2.7,0,3.9,0,e,{b:"matte"});for(let s=0;s<4;s++){i.push(0,0,0,s*Math.PI/2);for(let r of[-1.2,1.2])i.block(.3,3.3,.14,r,3.9,1.38,n,{b:"brick"});i.torus(.92,.1,0,5.75,1.39,"#8a6a2e",{b:"metal"}),i.box(.34,.9,.05,0,4.5,1.37,"#3a2a1c",{b:"window",seed:.2+s*.1}),t&&i.sign(t.text(["泉州钟楼","刺桐古城","泉南佛国","海丝起点"][s],{style:"red",size:48}),1.9,.48,0,6.95,1.4),i.pop()}i.box(3.5,.3,3.5,0,7.35,0,n,{b:"brick"});for(let s of[-1,1])for(let r of[-1,1])i.block(.22,1.4,.22,s*1.1,7.5,r*1.1,n);i.box(1.4,1.2,1.4,0,8.15,0,"#5a3a22",{b:"window",seed:.01}),Fi(i,{w:2.8,d:2.8,y:8.95,rise:1.5,over:.75,lift:.6,ridgeLen:.3,color:"#c65b33",swallow:!1,row:.36}),i.cyl(.05,.08,1.4,5,0,11,0,"#c59a37",{b:"metal"}),i.sphere(.19,0,10.9,0,"#e3b540",{b:"metal"}),i.cone(.14,.45,.3,11.6,0,"#e3b540",{b:"metal",rz:-Math.PI/2});for(let s of[-1.6,1.6])for(let r of[-1.6,1.6])we(i,s,3.05,r,.55);i.light(0,1,0,10,"#ffd28a",1.1)}function Lp(i){let t="#b0a48c",e="#9c917b",n="#cfc6b0",s=(l,a,c,h,u,f={})=>i.sphere(l,a,c,h,u,{ws:16,hs:11,j:.05,b:"flood",...f});i.cyl(5.4,6,.5,14,0,.25,0,"#b8b1a0",{b:"stone"}),s(1,0,1.45,.2,e,{sx:3.5,sy:1.25,sz:2.4});for(let l of[-1,1])s(1.05,l*2.45,1.35,1.1,t,{sy:.8,sz:1.15,ry:l*.5});s(1,0,3.1,-.35,t,{sx:2.25,sy:2.2,sz:1.65}),s(1,0,4.25,-.45,t,{sx:2.3,sy:1,sz:1.35});let r=(l,a)=>{let c=-9;for(let[h,u,f,d,p]of[[1.45,.2,3.5,1.25,2.4],[3.1,-.35,2.25,2.2,1.65],[4.25,-.45,2.3,1,1.35]]){let x=1-(l/f)**2-((a-h)/d)**2;x>0&&(c=Math.max(c,u+p*Math.sqrt(x)))}return c},o=(l,a,c,h=.03)=>{let u=null;for(let f=0;f<=9;f++){let d=f/9,p=De(l[0],a[0],d)+Math.sin(d*Math.PI)*c,x=De(l[1],a[1],d),m=[p,x,r(p,x)-.012];u&&i.rod(u,m,h,"#aca189",{seg:5,j:0,b:"flood"}),u=m}};for(let l of[-1,1])o([l*1.45,4.55],[l*.12,2.75],l*.25,.055),o([l*1.3,3.1],[l*1.95,1.5],l*.3),o([l*.45,2.5],[l*.85,1.15],-l*.2),o([l*2.5,2],[l*.3,1],0);s(1.12,0,5.75,-.15,t,{sy:1.08}),s(.6,0,6.85,-.45,e,{sy:.8}),i.torus(.46,.08,0,6.65,-.42,e,{rx:Math.PI/2,b:"flood"});for(let l of[-1,1])s(.27,l*1.16,5.55,-.2,t,{sy:2.1,sz:.55}),i.box(.42,.07,.1,l*.42,5.9,.92,"#51483a",{rz:-l*.12}),i.rod([l*.12,6.15,.96],[l*.95,6.02,.6],.11,n,{rt:.04,b:"flood"}),i.rod([l*.14,5.25,1.02],[l*.95,4.35,.95],.17,n,{rt:.03,b:"flood"}),i.rod([l*1.9,4.2,-.3],[l*2.35,2.85,.6],.62,t,{rt:.5,seg:9,b:"flood"}),i.rod([l*2.35,2.85,.6],[l*.95+(l<0?-.7:0),2.55,2],.48,t,{rt:.34,seg:9,b:"flood"}),s(.34,l*.95+(l<0?-.7:0),2.55,2.1,"#bbae94",{sy:.6});s(.22,0,5.62,1,t,{sy:1.2}),i.box(.5,.09,.12,0,5.12,.93,"#6a5a48");for(let l=-2;l<=2;l++)i.rod([l*.2,5.05,.9],[l*.34,3.05+Math.abs(l)*.35,1.55],.19,n,{rt:.04,seg:6,b:"flood"});i.box(1.5,.22,.6,-1.65,2.35,2.15,e,{b:"flood"}),i.cyl(.14,.2,.9,6,-1.65,1.8,2.2,e,{b:"flood"}),i.light(0,.5,4,9,"#ffe0a8",1)}function hf(i,t,{r:e=2.4,sides:n=6,name:s=null,color:r="#c05a34",h:o=2.8}={}){i.cyl(e+.5,e+.7,.4,n,0,.2,0,Ko,{b:"stone"});for(let l=0;l<n;l++){let a=l/n*Math.PI*2,c=Math.cos(a)*e*.9,h=Math.sin(a)*e*.9;i.cyl(.13,.15,o,8,c,.4+o/2,h,Jo,{b:"gloss"});let u=(l+1)/n*Math.PI*2,f=Math.cos(u)*e*.9,d=Math.sin(u)*e*.9;if(i.rod([c,o+.15,h],[f,o+.15,d],.13,"#2f7b6e",{seg:4}),i.rod([c,o+.42,h],[f,o+.42,d],.16,"#8e2a18",{seg:4}),Math.sin((a+u)/2)<.7){i.rod([c,1.05,h],[f,1.05,d],.09,"#8e2a18",{seg:4});for(let y=1;y<5;y++)i.block(.07,.65,.07,c+(f-c)*(y/5),.4,h+(d-h)*(y/5),"#8e2a18")}let p=(y,S,M)=>[Math.cos(y)*S,M,Math.sin(y)*S],x=e+.75,m=null,g=null,v=null;for(let y=0;y<=4;y++){let S=y/4,M=x*(1-S)+.12*S,_=o+.6+1.9*Math.pow(S,1.5),E=.45*(1-S)*(1-S),D=p(a,M,_+E),A=p(u,M,_+E),I=p((a+u)/2,M*Math.cos(Math.PI/n),_);m&&(i.quad(m,v,I,D,r,{b:"tile"}),i.quad(v,g,A,I,r,{b:"tile"}),i.quad(m,D,I,v,"#6b3a28"),i.quad(v,I,A,g,"#6b3a28"),i.rod([m[0],m[1]+.07,m[2]],[D[0],D[1]+.07,D[2]],.11,"#8a3322",{seg:5,b:"tile"})),m=D,g=A,v=I}let b=p(a,x,o+1.05);i.rod([b[0],b[1]+.05,b[2]],[b[0]*1.14,b[1]+.55,b[2]*1.14],.09,"#8a3322",{rt:.015,b:"tile"})}i.sphere(.3,0,o+2.75,0,"#d8a52e",{b:"metal"}),i.cone(.12,.6,0,o+3.25,0,"#d8a52e",{b:"metal"}),t&&s&&i.sign(t.text(s,{style:"black",size:48}),1.7,.5,0,o+.28,e*.9*Math.cos(Math.PI/n)+.2),we(i,0,o-.1,0,.7),i.light(0,1,0,5,"#ffab60",1)}function uf(i,t,e,n,s=1){i.push(t,e,n,0,s),i.cyl(.55,.55,.6,14,0,.75,0,"#b02a1c",{b:"gloss"}),i.cyl(.5,.5,.62,14,0,.75,0,"#efe0bd");for(let r of[-1,1])i.rod([r*.35,0,.35],[-r*.2,.55,-.1],.06,"#5a3218");i.pop()}var Ls=["#3f6b31","#4c7d37","#355e2e","#578a3a","#2f5530"];function zi(i,t,e,n,s,r=Ls,{leaves:o=26,sway:l=.07,flat:a=.7,leafR:c=.22}={}){let h=T.pick(r);i.ico(s*.62,t,e,n,h,{b:"foliage",sy:a,sway:l*.6,d:1,j:.12});let u=Math.round(o*1.7);for(let f=0;f<u;f++){let d=T()*2-1,p=T()*6.283,x=Math.sqrt(1-d*d),m=T.range(.72,1.12);i.tet(c*T.range(.7,1.3),t+Math.cos(p)*x*s*m,e+d*s*a*m,n+Math.sin(p)*x*s*m,T.pick(r),{b:"foliage",sway:l*T.range(.8,1.4),sy:.5,j:.18})}}function ss(i,t,e,n,s=1){i.push(t,e,n,T()*6.3,s);let r="#6f5d49";for(let l=0;l<6;l++){let a=l/6*6.283,c=Math.cos(a)*.55,h=Math.sin(a)*.55;i.rod([c*2.1,0,h*2.1],[c*.7,.9,h*.7],.3,r,{rt:.24,seg:6}),i.rod([c*.7,.9,h*.7],[c*.55-h*.5,2.7,h*.55+c*.5],.3,r,{rt:.2,seg:6})}i.cyl(.45,.7,2.4,8,0,1.2,0,"#64523f");let o=[];for(let l=0;l<6;l++){let a=l/6*6.283+T()*.6,c=T.range(2,3.4),h=[Math.cos(a)*c,T.range(3.6,4.6),Math.sin(a)*c];i.rod([0,2.3,0],h,.22,r,{rt:.08,seg:6}),o.push(h)}o.push([0,5.2,0]);for(let l of o){zi(i,l[0],l[1]+.3,l[2],T.range(1.5,2),Ls,{leaves:38}),zi(i,l[0]*.6+T.range(-.8,.8),l[1]+T.range(.4,1.2),l[2]*.6+T.range(-.8,.8),T.range(.9,1.4),Ls,{leaves:18});for(let a=0;a<4;a++){let c=l[0]*T.range(.55,1)+T.range(-.4,.4),h=l[2]*T.range(.55,1)+T.range(-.4,.4),u=T()<.25?0:T.range(1.2,2.6);i.rod([c,l[1]-.5,h],[c+T.range(-.15,.15),u,h+T.range(-.15,.15)],.028,"#8a7558",{seg:3,open:!0,b:"foliage",sway:u?.06:0})}}i.pop()}function ff(i,t,e,n,s=1){let r=i.world(t,e,n);i.push(t,e,n,T()*6.3,s);let o="#8d8274";i.rod([0,0,0],[T.range(-.2,.2),1.9,T.range(-.2,.2)],.28,o,{rt:.2,seg:7});for(let l=0;l<6;l++){let a=l/6*6.283+T()*.8,c=T.range(.9,1.9),h=[Math.cos(a)*c*.6,T.range(2.6,3.1),Math.sin(a)*c*.6],u=[Math.cos(a)*c,T.range(3.3,4.3),Math.sin(a)*c];i.rod([0,1.8,0],h,.14,o,{rt:.09}),i.rod(h,u,.09,o,{rt:.04}),zi(i,h[0],h[1]+.25,h[2],.62,["#4f8638","#64983f","#477a33"],{leaves:12});for(let f=0;f<4;f++){let d=u[0]+T.range(-.55,.55),p=u[1]+T.range(-.2,.5),x=u[2]+T.range(-.55,.55);for(let m=0;m<7;m++){let g=m/7*6.283;i.cone(.07,.42,d+Math.cos(g)*.14,p+m%3*.09,x+Math.sin(g)*.14,T.pick(["#e8341f","#ff4a22","#d62218"]),{b:"foliage",sway:.06,seg:4,rz:-Math.cos(g)*1,rx:Math.sin(g)*1})}}}return i.pop(),{x:r.x,y:r.y+3.8*s,z:r.z,r:2.2*s}}function df(i,t,e,n,s=1,r=Ls){i.push(t,e,n,T()*6.3,s),i.cyl(.1,.17,1.3,6,0,.65,0,"#6a543e"),zi(i,0,1.9,0,.95,r,{leaves:22,flat:.85}),zi(i,.3,2.5,.15,.6,r,{leaves:10}),i.pop()}function Np(i,t,e,n,s=1){i.push(t,e,n,T()*6.3,s);let r=T.range(-.25,.25);i.rod([0,-.3,0],[r,2.6,0],.16,"#5e4636",{rt:.07,seg:6});let o=["#2f5b3a","#386843","#274d33","#416f45"];for(let l=0;l<4;l++){let a=1.15-l*.22,c=1.1+l*.55;i.cone(a,.62,r*(c/2.6)+T.range(-.12,.12),c+.1,T.range(-.12,.12),T.pick(o),{b:"foliage",sway:.035,seg:7,j:.14})}i.pop()}function jo(i,t,e,n,s=9,r=1){i.push(t,e,n,0,r);for(let o=0;o<s;o++){let l=T.range(-.9,.9),a=T.range(-.9,.9),c=T.range(2.8,4.6),h=l+T.range(-.5,.5),u=a+T.range(-.5,.5);i.rod([l,0,a],[h,c,u],.055,T.pick(["#8aab45","#769c3c","#a0b653"]),{rt:.028,seg:5,b:"foliage"});for(let f=1;f<5;f++){let d=f/5;i.cyl(.075,.075,.03,5,l+(h-l)*d,c*d,a+(u-a)*d,"#5d7a2e")}for(let f=0;f<16;f++){let d=T.range(.5,1.05);i.tet(T.range(.22,.36),l+(h-l)*d+T.range(-.4,.4),c*d+T.range(-.2,.25),a+(u-a)*d+T.range(-.4,.4),T.pick(["#6f9a3a","#8cb148","#557f30"]),{b:"foliage",sway:.13,sy:.16,sz:.4})}}i.pop()}function Dr(i,t,e,n,s=1){i.push(t,e,n,T()*6.3,s);let r=T.range(.3,.8),o=[0,0,0];for(let c=1;c<=7;c++){let h=c/7,u=[r*h*h,4.6*h,0];i.rod(o,u,.2-.09*h,c%2?"#8a7256":"#7a6249",{seg:7}),o=u}let[l,a]=o;for(let c=0;c<9;c++){let h=c/9*6.283+T()*.3,u=[l,a,0],f=.04;for(let d=1;d<=6;d++){let p=d/6,x=[l+Math.cos(h)*p*2.2,a+.9*Math.sin(p*2.2)-p*p*1.25,Math.sin(h)*p*2.2],m=.42*Math.sin(Math.min(1,p*.92)*Math.PI)+.02,g=-Math.sin(h),v=Math.cos(h);i.quad([u[0]+g*f,u[1]-f*.3,u[2]+v*f],[x[0]+g*m,x[1]-m*.3,x[2]+v*m],x,u,"#4f8538",{b:"foliage",sway:.09*p,j:.12}),i.quad(u,x,[x[0]-g*m,x[1]-m*.3,x[2]-v*m],[u[0]-g*f,u[1]-f*.3,u[2]-v*f],"#457832",{b:"foliage",sway:.09*p,j:.12}),u=x,f=m}}i.sphere(.2,l,a-.1,0,"#b08a3c"),i.pop()}function Vc(i,t,e,n,s=1,r=null){i.ico(.42*s,t,e+.26*s,n,T.pick(Ls),{b:"foliage",sy:.75,sway:.02,d:0,j:.15});for(let o=0;o<9;o++){let l=T()*6.3,a=T()*.42*s;i.tet(.13*s,t+Math.cos(l)*a,e+T.range(.25,.62)*s,n+Math.sin(l)*a,r&&o<6?r:T.pick(Ls),{b:"foliage",sway:.04,j:.15})}}function pf(i,t,e,n,s=2,r=1){let o=["#e0257f","#d01c6e","#f04596","#b9267a"];for(let l=0;l<70*r;l++){let a=T()-.5,c=Math.pow(T(),2)*1.2*(1-Math.abs(a));i.tet(T.range(.1,.19),t+a*s,e-c+T.range(-.05,.25),n+T.range(-.18,.28),T()<.22?T.pick(Ls):T.pick(o),{b:"foliage",sway:.035+c*.02,j:.12})}}function Up(i,t,e,n,s=1){i.push(t,e,n,T()*6.3,s);for(let r=0;r<6;r++){let o=T()*6.3,l=T.range(.3,.9);i.rod([Math.cos(o)*l,-.5,Math.sin(o)*l],[Math.cos(o)*.15,.55,Math.sin(o)*.15],.045,"#6b5138")}zi(i,0,.95,0,.85,["#33592c","#41702f","#2b4d2b","#4b7a34"],{leaves:18,flat:.62,sway:.04}),i.pop()}function Fp(i,t,e,n,s,r=!1){i.geo_disc(s,t,e,n,T.pick(["#3f7d3c","#4d8f43","#357036","#5a9a46"])),r&&mf(i,t+T.range(-.2,.2),e+.35,n+T.range(-.2,.2),T.range(.7,1.1),"#f49ac1")}function mf(i,t,e,n,s,r,o="foliage",l=!0){l&&i.cyl(.02,.025,.42,4,t,e-.21,n,"#4f7a34");for(let a=0;a<2;a++)for(let c=0;c<7;c++){let h=c/7*6.283+a*.45,u=a?.45:.95;i.sphere(.14*s,t+Math.cos(h)*.13*s*(a?.7:1.2),e+.07*s*(a+.4),n+Math.sin(h)*.13*s*(a?.7:1.2),r,{b:o,sx:.55,sy:1.15,sz:.3,ry:-h+Math.PI/2,rx:u,ws:6,hs:5,sway:.01})}i.sphere(.07*s,t,e+.12*s,n,"#f4cc3c",{ws:6,hs:4,b:o})}function Op(i,t,e,n,s=1){for(let r=0;r<4;r++)i.cone(.045*s,T.range(.22,.45)*s,t+T.range(-.18,.18),e+.12*s,n+T.range(-.18,.18),T.pick(["#87a84a","#709038","#9fb957"]),{b:"foliage",seg:3,sway:.05,rx:T.range(-.3,.3),rz:T.range(-.3,.3)})}function Lr(i,t,e,n){i.cyl(.5,.5,.07,12,t,e+.55,n,"#7a4a28",{b:"gloss"}),i.cyl(.08,.14,.52,6,t,e+.27,n,"#5d3720"),i.cyl(.3,.3,.035,10,t,e+.6,n,"#3a2416"),i.sphere(.11,t,e+.7,n,"#8d3f27",{sy:.8,b:"gloss",ws:8,hs:6}),i.rod([t+.08,e+.69,n],[t+.22,e+.77,n],.022,"#8d3f27");for(let s=0;s<4;s++){let r=s*1.57+.5;i.cyl(.05,.035,.07,7,t+Math.cos(r)*.23,e+.66,n+Math.sin(r)*.23,"#f4f1e8",{b:"gloss"})}}function li(i,t,e,n,s="#8a5530"){i.cyl(.2,.2,.08,9,t,e+.34,n,s,{b:"gloss"});for(let r=0;r<4;r++){let o=r*1.57+.78;i.rod([t+Math.cos(o)*.17,e,n+Math.sin(o)*.17],[t+Math.cos(o)*.1,e+.32,n+Math.sin(o)*.1],.028,"#5d3720")}}function Qo(i,t,e,n,s=0){i.push(t,e,n,s),i.box(1.7,.14,.52,0,.42,0,"#bfb8aa",{b:"stone"});for(let r of[-1,1])i.block(.22,.36,.45,r*.65,0,0,"#a59e90",{b:"stone"});i.pop()}function ta(i,t,e,n,s=0){i.push(t,e,n,s),i.cyl(.16,.2,.25,8,0,.12,0,"#2c2a26",{b:"metal"}),i.cyl(.055,.075,2.8,6,0,1.5,0,"#34302a",{b:"metal"}),i.rod([0,2.75,0],[.55,2.95,0],.035,"#34302a",{b:"metal"}),i.torus(.16,.022,.18,2.72,0,"#34302a",{b:"metal",arc:Math.PI*1.5}),we(i,.55,2.55,0,.55,{light:!1}),i.light(.55,2.4,0,4.6,"#ffb466",1),i.pop()}function gf(i,t,e,n,s,r,o,l="#c9412c"){i.push(e,n,s,r),i.block(1.9,.82,.85,0,.12,0,"#8a5a34"),i.box(2,.09,.98,0,.99,0,"#c7b08a",{b:"gloss"});for(let c of[-1,1])i.cyl(.19,.19,.1,10,c*.62,.19,.46,"#26221e",{rx:Math.PI/2}),i.block(.07,1.25,.07,c*.92,1,-.38,"#4a321e"),i.block(.07,1.25,.07,c*.92,1,.38,"#4a321e");for(let c=0;c<10;c++){let h=-1.1+c*.245;i.box(.245,.05,1.45,h,2.36,.08,c%2?"#f4ead2":l,{rx:.18,b:"cloth"}),i.box(.245,.2,.03,h,2.13,.8,c%2?l:"#f4ead2",{b:"cloth",sway:.025})}t&&i.sign(t.text(o,{style:"red",size:48}),Math.min(1.7,.36*o.length+.3),.36,0,.62,.44),i.cyl(.25,.22,.34,10,-.55,1.2,0,"#9aa0a4",{b:"metal"}),i.cyl(.27,.27,.04,10,-.55,1.39,0,"#c8a368");for(let c=0;c<9;c++)i.cone(.1,.17,.05+c%5*.17,1.11+Math.floor(c/5)*.14,.1-Math.floor(c/5)*.12,T.pick(["#c9a35a","#e0b86a","#8fa35a"]),{seg:4});for(let c=0;c<4;c++)i.cyl(.11,.07,.08,8,-.2+c*.28,1.08,.32,"#f2efe6",{b:"gloss"});we(i,.95,1.75,.55,.42,{light:!1}),i.light(0,1.3,.3,3.4,"#ffad55",1.1);let a=i.world(-.55,1.6,0);return i.pop(),a}function zp(i,t){let e="#a32a1a";i.block(4,1.5,1.7,0,0,0,"#8a2416",{b:"gloss"});for(let n=-3;n<=3;n++)i.box(.4,.7,.05,n*.54,.8,.87,n%2?"#d8a736":"#2f7b6e",{b:"gloss"});for(let n of[-1,1]){i.block(.22,2.2,.3,n*1.9,1.5,.65,"#c29332",{b:"metal"}),i.block(.22,2.2,.3,n*1.9,1.5,-.7,e);for(let s=0;s<4;s++)i.box(.16,1.55-s*.12,.05,n*(1.7-s*.14),2.65,.68-s%2*.06,s%2?"#c2321f":"#a82716",{b:"cloth",sway:.012})}i.box(3.6,1.9,.08,0,2.6,-.7,"#35213f",{b:"window",seed:.04});for(let n=0;n<26;n++)i.sphere(.04,T.range(-1.7,1.7),T.range(1.9,3.4),-.62,"#e8c24a",{b:"glow",ws:5,hs:3});return i.box(4.2,.5,.2,0,3.75,.68,"#c29332",{b:"metal"}),t&&i.sign(t.text("掌中乾坤",{style:"black",size:48}),1.9,.44,0,3.75,.8),Wn(i,{w:4,d:1.9,y:4,rise:.9,over:.45,sideOver:.45,lift:.5,color:"#c96337"}),we(i,-2.35,3.1,.8,.5),we(i,2.35,3.1,.8,.5),i.light(0,2,1.8,5,"#ffc07a",1.2),i.world(0,1.5,.45)}function Bp(i,t){i.block(5.4,.45,3.2,0,0,0,"#c4bdae",{b:"stone"}),i.block(5,.06,2.9,0,.45,0,"#9b4a30",{b:"brick"});for(let e=-2;e<=2;e++)i.box(.96,2.1,.09,e*1,1.55,-1.35,"#6d2a18",{b:"gloss"}),i.box(.74,1.2,.05,e*1,1.75,-1.29,"#d9c49a"),i.torus(.25,.028,e*1,1.75,-1.25,"#7a2a18"),i.box(.03,1.2,.02,e*1,1.75,-1.25,"#7a2a18"),i.box(.74,.03,.02,e*1,1.75,-1.25,"#7a2a18");t&&i.sign(t.text("御前清音",{style:"gold",size:48}),2.3,.52,0,2.9,-1.33);for(let e of[-1,1])we(i,e*2.75,2.2,-1.1,.65);i.light(0,1,.5,5.5,"#ffcf8a",1)}function xf(i,t,e,n,s=0,r="#2f6f8f"){i.push(t,e,n,s);for(let l of[-.42,.42])i.torus(.28,.03,l,.3,0,"#22201e",{ts:16}),i.cyl(.04,.04,.1,5,l,.3,0,"#9a9a9a",{rx:Math.PI/2});let o=[[-.42,.3,0],[-.08,.62,0],[.3,.62,0],[.02,.3,0],[.42,.3,0]];for(let[l,a]of[[0,1],[1,2],[2,3],[3,1],[0,3],[2,4]])i.rod(o[l],o[a],.025,r,{b:"metal"});i.box(.18,.05,.09,-.1,.72,0,"#2a1a10"),i.rod([.3,.6,0],[.34,.8,0],.02,r),i.box(.05,.04,.34,.34,.81,0,"#22201e"),i.pop()}function kp(i,t,e,n){i.cyl(.6,.65,.55,8,t,e+.27,n,"#b5ae9f",{b:"stone",open:!0}),i.torus(.6,.09,t,e+.55,n,"#c7c0b1",{rx:Math.PI/2,b:"stone",ts:8}),i.cyl(.52,.52,.05,8,t,e+.28,n,"#27444a",{b:"gloss"})}function _f(i,t,e,n,s,r=1.7){i.block(.09,r,.09,t,0,e,"#7a5a3a"),i.block(.09,r,.09,n,0,s,"#7a5a3a"),i.rod([t,r,e],[n,r,s],.016,"#d8d0bc",{seg:3});let o=Math.hypot(n-t,s-e),l=-Math.atan2(s-e,n-t);for(let a=.5;a<o-.4;a+=T.range(.55,.85)){let c=a/o,h=T.range(.35,.75);i.box(T.range(.3,.5),h,.03,t+(n-t)*c,r-h/2-.02,e+(s-e)*c,T.pick(["#eef0f2","#e0604a","#3f74a8","#efc458","#5f9a72","#d88aa8"]),{ry:l,b:"cloth",sway:.07})}}function Si(i,t,e,n,s,r,o,l=0){i.push(e,n,s,l);for(let c of[-.7,.7])i.cyl(.05,.06,1.7,6,c,.85,0,"#4a3522",{b:"metal"});let a=t.text(r,{style:"blue",size:56,sub:o});i.box(1.64,1.6/a.aspect+.06,.08,0,1.55,0,"#1a2c44"),i.sign(a,1.6,1.6/a.aspect,0,1.55,.05),i.sign(a,1.6,1.6/a.aspect,0,1.55,-.05,{ry:Math.PI}),i.pop()}function yf(i,t,e,n,s="#d8d2c4",r=1){i.cyl(.34*r,.24*r,.28*r,9,t,e+.14*r,n,"#b08a4f");for(let o=0;o<11;o++)i.sphere(.09*r,t+T.range(-.2,.2)*r,e+(.28+T()*.07)*r,n+T.range(-.2,.2)*r,s,{sy:.55,ws:6,hs:4,j:.15})}function vf(i,t,e=.02,n=1.1){for(let s=1;s<t.length;s++){let[r,o]=t[s-1],[l,a]=t[s],c=Math.hypot(l-r,a-o),h=Math.max(1,Math.round(c/n)),u=-Math.atan2(a-o,l-r);for(let f=0;f<h;f++){let d=(f+.5)/h;i.box(c/h-.04,.85,.5,r+(l-r)*d,e-.3,o+(a-o)*d,T.pick(["#b4ad9e","#a8a193","#bcb5a6"]),{ry:u,b:"stone"})}}}function Vp(i,t){let e=new Re,n={folk:[],smoke:[],petals:[],cats:[],landmarks:[],puppets:null,lanternsLaunch:[]},s=(w,P,F,z={})=>n.folk.push({behavior:w,x:P,z:F,y:z.y??Math.max(0,_e(P,F)),heading:0,...z}),r=(w,P,F,z)=>Math.atan2(F-w,z-P),o=(w,P,F=1)=>n.petals.push(ff(e,w,_e(w,P),P,F));Ds(e,-56,-8,-35,-8),Ds(e,-25,-8,-4,-8),Ds(e,-56,-37,-56,-8),Ds(e,-4,-8,-4,-37),Ds(e,-4,-37,-26,-37),Ds(e,-34,-37,-56,-37),e.at([-30,0,-8.6,0],()=>Pp(e,t)),e.at([-30,0,-28,0],()=>Cp(e,t));let l,a;e.at([-11.4,0,-18.5,0],()=>l=lf(e,{east:!0})),e.at([-48.6,0,-18.5,0],()=>a=lf(e,{east:!1})),n.pagodas=[l,a],n.smoke.push({...Hc(e,-30,.05,-16.2,1.15),rate:1.3,size:1.1}),n.censer=new U(-30,1.6,-16.2);for(let w of[-35.6,-24.4])e.block(1.3,.35,1.3,w,0,-17.5,"#bdb6a6",{b:"stone"}),e.cyl(.36,.46,.9,8,w,.8,-17.5,"#b0a999",{b:"flood"}),e.sphere(.5,w,1.55,-17.5,"#b9b2a2",{b:"flood",sy:.8}),e.cyl(.62,.3,.25,8,w,2.05,-17.5,"#a59e8f",{b:"flood"}),e.cone(.18,.8,w,2.55,-17.5,"#a59e8f",{b:"flood"}),e.light(w,1,-17.5,2.4,"#ffd39a",.6);for(let w of[-19.5,-12])for(let P of[-33.4,-26.6])ta(e,P,0,w,P<-30?0:Math.PI);ss(e,-38.5,0,-13.6,.95),ss(e,-21,0,-14.2,.9),ss(e,-52,0,-32.5,.9),ss(e,-8.4,0,-33,.85);for(let w=-54;w<-5;w+=3.6)Math.abs(w+30)<6.5||Vc(e,w,0,-9.6,T.range(.8,1.2),T()<.4?"#e2408e":null);for(let[w,P]of[[-42,-9.8],[-18,-9.8],[-6.5,-10.2],[-54,-10]])o(w,P,.85);Qo(e,-38.5,0,-10.6),Qo(e,-21,0,-11),Ir(e,-34.2,0,-12.5,0,.9),Ir(e,-25.8,0,-12.5,0,.9);let c={x:-46,z:-31};e.cyl(2.4,2.5,.3,12,c.x,.15,c.z,"#bcb5a5",{b:"stone"});let h=[];for(let w=0;w<=8;w++)h.push([c.x+Math.cos(w/8*6.283)*2.4,.3,c.z+Math.sin(w/8*6.283)*2.4]);Xn(e,h,.55,"#d2ccbd",{step:1});let u="#5c4634";e.rod([c.x,0,c.z],[c.x-.5,1.5,c.z],.55,u,{rt:.4,seg:8}),e.rod([c.x-.5,1.5,c.z],[c.x+.5,3,c.z+.2],.4,u,{rt:.24,seg:7}),e.rod([c.x-.5,1.5,c.z],[c.x-1.6,3.2,c.z-.3],.3,u,{rt:.15,seg:6}),e.rod([c.x+.25,0,c.z+.8],[c.x+.35,1.9,c.z+.35],.09,"#7a5a3a");let f=[];for(let[w,P,F,z]of[[.7,3.7,.2,1.4],[-1.7,3.8,-.3,1.25],[-.4,4.5,.1,1.2],[1.6,3,.7,.8],[-1,3,.9,.8]]){zi(e,c.x+w,P,c.z+F,z,["#6b8f3a","#7ea346","#557a2f"],{leaves:40,sway:.05});for(let V=0;V<7;V++){let G=T.range(-.4,3.6),Q=T.range(.1,1.2);f.push([c.x+w+Math.cos(G)*Math.cos(Q)*z*1.05,P+Math.sin(Q)*z*.8,c.z+F+Math.sin(G)*Math.cos(Q)*z*1.05])}}Si(e,t,c.x+3,0,c.z+2.3,"桑莲古迹","The Lotus Mulberry",.3),n.mulberry=new U(c.x,4,c.z);let d=[["面线糊","red"],["肉粽","black"],["润饼菜","green"],["土笋冻","white"],["安溪铁观音","black"],["簪花围","red"],["南音社","blue"],["提线木偶","black"],["花生汤","white"],["四果汤","green"],["金苍绣","red"],["刻纸花灯","black"],["古早味","green"],["海蛎煎","red"],["姜母鸭","black"],["麻糍","white"],["西街书屋","blue"],["老药铺","black"],["德化白瓷","white"],["漆线雕","red"],["牛肉羹","green"],["香饼","red"],["竹编","black"],["百年糕点","red"]],p=0,x=[null,null,"#b8402c",null,"#2f7b6e",null,"#c98a2c"],m=(w,P,F,z,V)=>{let G=w;for(;G<P-2.6;){let Q=Math.min(T.range(3.5,4.7),P-G),at=G+Q/2,ht=V.find(ut=>at+Q/2>ut[0]&&at-Q/2<ut[1]);if(ht){G=ht[1];continue}let[Ft,tt]=d[p%d.length];e.at([at,0,F,z],()=>af(e,t,{w:Q-.12,d:3.5,h:T.range(2.75,3.15),name:Ft,style:tt,awning:x[p%x.length]})),p++,G+=Q}};m(-63.5,10.4,-5.6,0,[[-34.9,-25.1]]),m(-63.5,10.4,5.6,Math.PI,[[-56.2,-53.8],[-43.3,-40.7],[-17.3,-14.7]]);for(let w=-61;w<10;w+=6.2)Math.abs(w+30)<5||Rr(e,[w,3.55,-3.7],[w+T.range(-.6,.6),3.55,3.7],5,.62,.35);Si(e,t,-62,0,3.1,"西街","West Street",Math.PI/2);for(let[w,P,F]of[[-50,2.9,"石花膏"],[-23,-2.9,"糖葫芦"],[-4,2.9,"麦芽糖"],[4,-2.9,"烧仙草"]]){let z=gf(e,t,w,0,P,P>0?Math.PI:0,F,T.pick(["#c9412c","#2f7b6e","#c98a2c"]));n.smoke.push({x:z.x,y:z.y,z:z.z,rate:.5,size:.55}),s("sell",w,P+(P>0?.85:-.85),{heading:P>0?Math.PI:0}),s("stand",w+.5,P-(P>0?.95:-.95),{heading:P>0?0:Math.PI})}for(let w of[-58,-46.5,-12,1])xf(e,w,0,-3.55,T.range(-.1,.1),T.pick(["#2f6f8f","#a8402c","#3d6b3a"]));for(let w of[-37,-20,7]){Lr(e,w,0,3.05);for(let P of[-1,1])li(e,w+P*.75,0,3.05),s("sit",w+P*.75,3.05,{heading:P>0?-Math.PI/2:Math.PI/2,seat:.38})}e.at([20,0,0,0],()=>Dp(e,t));for(let[w,P]of[[14.6,-6.6],[25.4,-6.6],[14.6,6.6],[25.4,6.6]])ta(e,w,0,P,w<20?0:Math.PI);Si(e,t,14.3,0,-7.6,"中山路","Zhongshan Road",-Math.PI/4);let g=["南北干货","新华钟表","源和堂蜜饯","泉苑茶庄","光明照相馆","锦记布庄","远芳书局","同春药行","侨批局","冰果室","华侨旅社","老街理发"],v=0,b=(w,P,F,z)=>{let V=w;for(;V<P-3.6;){let G=T.range(5.2,6.6);P-V-G<4&&(G=P-V),G=Math.min(G,7.2);let Q=g[v%g.length];e.at([F,0,V+G/2,z],()=>Ap(e,t,{w:G-.06,floors:T()<.35?1:2,name:Q,style:T.pick(["black","red","white","green"]),idx:v})),v++,V+=G}};b(-32,-8,13.3,Math.PI/2),b(8,14.5,13.3,Math.PI/2),b(-32,-8,26.7,-Math.PI/2),b(7.8,19.3,26.6,-Math.PI/2),b(24.8,30.8,26.6,-Math.PI/2),b(24.8,30.8,13.3,Math.PI/2);for(let w=-29;w<30;w+=8.5)Math.abs(w)<9||Math.abs(w-22)<4||Rr(e,[15.7,3.7,w],[24.3,3.7,w],6,.6,.45);e.at([3.2,0,-30,0],()=>Is(e,t,{w:11.5,d:9,variant:1})),e.at([3.2,0,-14,0],()=>Is(e,t,{w:11.5,d:8.6,variant:2})),ss(e,3.4,0,-22.3,.8);for(let[w,P]of[[-2,-22.5],[9,-22],[-1.5,-36]])o(w,P,.8);_f(e,6.2,-22.8,9.6,-20.6);let y=[[-60.2,8.4],[-48.5,10.6],[-35.4,10.4],[-23.4,11],[-9.4,10.8]],S=0;y.forEach(([w,P],F)=>{[16.2,26].forEach((z,V)=>{F===2&&V===0||F===0&&V===1||F===4&&V===1||(e.at([w,0,z,0],()=>Is(e,t,{w:P,d:8.4,variant:S++})),Pr(e,w-1.7,0,z+4.4,1.2),Pr(e,w+1.7,0,z+4.4,1.2),pf(e,w+T.pick([-1,1])*P*.33,1.6,z+4.05,2.4,1),(F+V)%3===0&&n.cats.push({x:w+T.range(-2,2),y:4.55,z:z-4.2+.2+1.7,sleep:!0}),s(V?"sweep":"stand",w+T.range(-.8,.8),z+1.2,{heading:T.range(-1,1)}))})}),e.block(10.6,.07,8.4,-9.4,0,26,"#b9ae9a",{b:"stone"}),e.cyl(3.4,3.4,.05,28,-9.4,.08,26,"#b56a4a",{b:"brick"});for(let w=0;w<9;w++){let P=w/9*6.283;s("dance",-9.4+Math.cos(P)*2.5,26+Math.sin(P)*2.5,{y:.1,center:[-9.4,26],angle:P,radius:2.5})}s("dance",-9.4,26,{y:.1,center:[-9.4,26],angle:0,radius:.01,lead:!0}),uf(e,-13.4,.07,23.3,1),s("drum",-13.4,22.5,{heading:r(-13.4,22.5,-9.4,26)}),e.block(.12,3.2,.12,-14.2,0,29.4,"#6a3a22"),e.box(.95,2,.04,-13.65,2.1,29.4,"#c9361f",{b:"cloth",sway:.1}),e.sign(t.text("拍胸舞",{vertical:!0,style:"gold",size:56}),.62,1.7,-13.65,2.1,29.45,{sway:.1});for(let[w,P]of[[4.2,-1.5],[4.4,.1],[4.1,1.8],[-4.3,1.2]])s("watch",-9.4+w,26+P,{heading:r(-9.4+w,26+P,-9.4,26),stand:!0});ss(e,-36.5,0,15.6,.85),Lr(e,-32.6,0,17.8);for(let w=0;w<3;w++){let P=w*2.1+.4,F=-32.6+Math.cos(P)*.85,z=17.8+Math.sin(P)*.85;li(e,F,0,z),s("sit",F,z,{heading:r(F,z,-32.6,17.8),seat:.38,elder:!0})}s("stand",-31.2,16.9,{heading:r(-31.2,16.9,-32.6,17.8),elder:!0}),kp(e,-39.4,0,19),Qo(e,-33,0,13.2),n.cats.push({x:-39.4,y:.62,z:19,sleep:!0});for(let w=22.4;w<30;w+=1.1){e.block(7.4,.12,.62,-60.2,0,w,"#7a5638");for(let P=-63.6;P<-56.6;P+=.55)e.ico(T.range(.14,.24),P,.24,w+T.range(-.08,.08),T.pick(["#5e9a3c","#80b44c","#4c8434","#9ab85a"]),{b:"foliage",sy:.8,sway:.01})}s("pick",-61,23,{farmer:!0,heading:.4}),_f(e,-64,30.4,-58.5,30.4);for(let w of[-54.9,-42,-16]){for(let P=11;P<31;P+=6.5)Pr(e,w+.75,0,P+T.range(-1,1),1.1);ta(e,w-.9,0,9.6)}xf(e,-40.9,0,27,Math.PI/2,"#a8402c"),e.at([4,0,19.5,0],()=>cf(e,t,{name:"天后宫",triple:!1,w:11})),n.smoke.push({...Hc(e,4,.02,26.4,.95),rate:1,size:.9});for(let w=-1;w<=1;w++)s("pray",4+w*1.5,28.2,{heading:Math.PI});uf(e,-2.6,0,25,1),e.cyl(.08,.11,6,6,10.6,3,26,"#8a3a20"),e.box(1.5,2.3,.05,11.4,4.5,26,"#c9361f",{b:"cloth",sway:.12}),e.sign(t.text("妈祖",{vertical:!0,style:"red",size:72}),.85,1.75,11.4,4.5,26.06,{sway:.12}),e.at([36.8,0,12,0],()=>Ip(e,t)),e.at([53,0,11.6,0],()=>cf(e,t,{name:"通淮关岳庙",triple:!0,w:12})),n.smoke.push({...Hc(e,53,.02,18.1,.8),rate:1.6,size:1}),n.smoke.push({x:49.5,y:1.6,z:18.2,rate:.7,size:.7});for(let w=-2;w<=2;w++)w&&s("pray",53+w*1.35,18.9+(w&1)*.3,{heading:Math.PI});Si(e,t,45.2,0,19.3,"涂门街","Tumen Street",0),s("photo",33.5,18.5,{heading:Math.PI}),s("stand",34.6,18.8,{heading:Math.PI}),Dr(e,30.4,0,17.6,1),Dr(e,44.8,0,8,1.1),Dr(e,45.8,0,17.8,.9),[["肉燕","#c9412c"],["蚵仔煎","#2f7b6e"],["绿豆饼","#c98a2c"],["甜汤","#c9412c"],["烤鱿鱼","#2b5a9a"]].forEach(([w,P],F)=>{let z=31.5+F*5.1,V=gf(e,t,z,0,27.6,Math.PI,w,P);if(n.smoke.push({x:V.x,y:V.y,z:V.z,rate:.55,size:.6}),s("sell",z,28.5,{heading:Math.PI}),s("stand",z+T.range(-.6,.6),26.4,{heading:0}),F<4){Lr(e,z+2.5,0,29.6);for(let G of[-1,1])li(e,z+2.5+G*.7,0,29.6,"#b8402c"),s("sit",z+2.5+G*.7,29.6,{heading:-G*1.57,seat:.38})}}),Rr(e,[29,3.4,25.6],[42,3.4,25.6],9,.55,.45),Rr(e,[42,3.4,25.6],[55.5,3.4,25.6],9,.55,.45);for(let w of[29,42,55.5])e.block(.14,3.5,.14,w,0,25.6,"#6a3a22");m(27.6,59.5,-5.6,0,[]),Si(e,t,61.2,0,-3.6,"东街","East Street",-Math.PI/2);for(let w=0;w<90;w++){let P=T()*6.283,F=Math.sqrt(T())*.82,z=Xe.x+Math.cos(P)*F*Xe.rx,V=Xe.z+Math.sin(P)*F*Xe.rz;z>48&&z<54&&V>-22||Fp(e,z,xe+.05,V,T.range(.32,.72),w%6===0)}for(let w=0;w<44;w++){let P=w/44*6.283,F=Xe.x+Math.cos(P)*(Xe.rx+.55),z=Xe.z+Math.sin(P)*(Xe.rz+.55);e.ico(T.range(.3,.6),F,0,z,T.pick(["#b4ad9e","#968f82","#c2bba9"]),{sy:.7,b:"stone"})}let _=[[50,-11],[50,-14.2],[52.6,-15.2],[52.6,-17.6],[51,-18.8]];for(let w=1;w<_.length;w++){let[P,F]=_[w-1],[z,V]=_[w],G=Math.hypot(z-P,V-F)+.9;e.box(G,.18,1.15,(P+z)/2,.02,(F+V)/2,"#c9c2b2",{ry:-Math.atan2(V-F,z-P),b:"stone"});let Q=-(V-F)/(G-.9),at=(z-P)/(G-.9);for(let ht of[-.55,.55])Xn(e,[[P+Q*ht,.1,F+at*ht],[z+Q*ht,.1,V+at*ht]],.45,"#8e2a18",{step:.9,bkt:"matte",post:.09})}e.cyl(2.9,2.9,1.2,6,50,-.55,-20.4,"#a8a193",{b:"stone"}),e.at([50,0,-20.4,0],()=>hf(e,t,{r:2.2,name:"听荷亭"})),s("stand",49.3,-20,{y:.45,heading:-1.2,elder:!0}),s("stand",50.8,-20.9,{y:.45,heading:.9}),e.at([43,0,-30.4,0],()=>Bp(e,t));let E=[["pipa",-1.5,.1],["xiao",-.55,-.35],["paiban",.35,-.55],["erxian",1.25,-.3],["sanxian",1.9,.3]];for(let[w,P,F]of E)li(e,43+P,.5,-30.4+F),s("play",43+P,-30.4+F,{y:.5,seat:.38,heading:r(43+P,-30.4+F,43,-22),instrument:w,musician:!0});for(let w=0;w<7;w++){let P=39.8+w*1.1+T.range(-.2,.2);li(e,P,0,-28.1),s("watch",P,-28.1,{heading:r(P,-28.1,43,-31),seat:.38})}let D;e.at([31.6,0,-23.5,.5],()=>D=zp(e,t)),n.puppets={pos:D,ry:.5};for(let w=0;w<10;w++){let P=Math.floor(w/5),F=-2+w%5*1,z=3+P*1.05,V=Math.cos(.5),G=Math.sin(.5),Q=31.6+F*V+z*G,at=-23.5-F*G+z*V;li(e,Q,0,at),s("watch",Q,at,{heading:r(Q,at,31.6,-23.5),seat:.38,child:w<7})}ss(e,59,0,-29.6,.7),Lr(e,58.6,0,-26.6);for(let w of[-1,1])li(e,58.6+w*.8,0,-26.6),s("sit",58.6+w*.8,-26.6,{heading:-w*1.57,seat:.38,elder:!0});s("stand",58.6,-25.4,{heading:Math.PI,elder:!0});for(let[w,P]of[[36.3,-14],[40,-11],[57,-17.5],[56.6,-10.5]])Hp(e,w,P);for(let[w,P]of[[29,-12],[37.5,-30],[55,-31],[29.5,-31]])o(w,P,.9);for(let w=0;w<26;w++){let P=T.range(28,60),F=T.range(-32,-9);He(P,F)<1.5||P<36&&F>-27||P>38&&P<48&&F<-26||Vc(e,P,0,F,T.range(.7,1.2),T()<.45?T.pick(["#e2408e","#f4a13a","#f6e27a"]):null)}e.at([70,0,-25,0],()=>Is(e,t,{w:10.5,d:8.4,variant:3})),e.at([81.6,0,-25,0],()=>Is(e,t,{w:10,d:8.4,variant:4})),e.at([81.6,0,-11,0],()=>Is(e,t,{w:10,d:8.4,variant:5})),e.at([69.6,0,-13,0],()=>af(e,t,{w:7,d:4,h:3,name:"蟳埔簪花",style:"red"}));for(let w=0;w<4;w++){let P=66.5+w*1.7;s(w===0?"photo":"pose",P,w===0?-5.6:-9.2,{heading:w===0?r(P,-5.6,70,-9):.2-w*.15,flower:w>0})}for(let[w,P]of[[65,-18],[75.5,-18],[87,-18],[76,-6]])o(w,P,.9);pf(e,72.8,2.4,-10.8,2.6,1.4),e.at([74,0,8,0],()=>Cr(e,t,{w:7,d:4.4})),Si(e,t,64.8,0,3.4,"海丝古港","Old Harbour of the Silk Route",-Math.PI/2);for(let[w,P]of[[66,7],[82,6],[68,-1.4+6]])o(w,P,.95);for(let w=-72;w<28;w+=6.4)w>-31&&w<-19||Math.abs(w+67)<4||(Math.floor((w+72)/6.4)%2?o(w+T.range(-.6,.6),36.9,T.range(.75,.95)):ta(e,w,0,36.1,Math.PI/2),T()<.55&&Qo(e,w+3,0,36,0));for(let w=0;w<6;w++)s("taichi",-48+w%3*1.9+(w>2?.9:0),35.8+(w>2?1.6:0),{heading:0,elder:!0});s("fish",-10,38.4,{heading:0,seat:.32}),li(e,-10,0,38.4),s("fish",9,38.6,{heading:0,seat:.32}),li(e,9,0,38.6),n.cats.push({x:-8.9,y:.05,z:38,sleep:!1});for(let w=38.5;w<50;w+=.6)e.box(3.2,.14,.54,-26,.02,w,T.pick(["#9a7048","#8a6240","#a87c52"]));for(let w=-33;w<-19;w+=.6)e.box(.54,.14,2.4,w,.02,49.4,T.pick(["#9a7048","#8a6240"]));for(let w of[-32.6,-29,-27.4,-24.6,-23,-19.6])for(let P of[39.5,44,48.4,50.5])(w<-28||w>-24)&&P<48||e.cyl(.17,.17,2.6,6,w,-.7,P,"#5f4028");for(let[w,P]of[[-27,41],[-25.2,45.5],[-31,49.4]])yf(e,w,.1,P,"#c7d0d4",1.1);we(e,-26,1.9,50.2,.7),e.block(.12,2.2,.12,-26,0,50.5,"#5a3a22"),s("stand",-26.5,47.8,{y:.1,heading:.2,farmer:!0}),s("sell",-24.8,40,{y:.1,heading:-1.2}),vf(e,ju.slice(0,9),.04);for(let w=1;w<Wo.length;w++){let[P,F]=Wo[w-1],[z,V]=Wo[w],G=Math.hypot(z-P,V-F),Q=-(V-F)/G*(bc/2+.15),at=(z-P)/G*(bc/2+.15);if(!(F<-38))for(let ht of[-1,1])vf(e,[[P+Q*ht,F+at*ht],[z+Q*ht,V+at*ht]],.04,1.3)}Mf(e,-69,0,7.6,5.8),Mf(e,-66.4,33,7.2,4.8),Mf(e,-69.8,10,6.6,2.2);for(let w=-30;w<30;w+=7)Math.abs(w)<6||Math.abs(w-10)<3||(Hp(e,-71.8,w,.85),w<0&&jo(e,-63.8,0,w+2,7,.9));Gv(e,t,s);for(let[w,P,F]of[[28,39.5,1.1],[31,41,.9],[34,39.8,1],[58,46,1],[56,49.5,.8],[57,40,.9],[61,34,1.1],[63,31,.9],[66,24,1],[72,19,.9]])for(let z=0;z<4;z++){let V=w+T.range(-2.6,2.6),G=P+T.range(-1.8,2.2);He(V,G)<.3&&Up(e,V,xe,G,F*T.range(.6,1))}e.at([70,0,50,-.45],()=>$o(e,t,{name:"蟳埔村",w:5.2})),e.at([80.5,0,50.5,-.2],()=>$o(e,t,{w:4.6,name:"蚵壳厝"})),e.at([79.5,0,59.5,-.7],()=>$o(e,t,{w:5,d:3.6})),e.at([67,0,59.5,.1],()=>$o(e,t,{w:4.2})),Si(e,t,64.2,0,48.2,"蟳埔","Xunpu — flower-hairpin village",-.9),Lr(e,73.2,0,55.6);for(let w=0;w<4;w++){let P=w*1.57+.8,F=73.2+Math.cos(P)*1.05,z=55.6+Math.sin(P)*1.05;li(e,F,0,z),s("shuck",F,z,{heading:r(F,z,73.2,55.6),seat:.38,flower:!0,xunpu:!0})}for(let[w,P]of[[71.6,56.8],[74.8,54.2],[74.6,57.2]])yf(e,w,0,P,"#cfc8b8",1.2);for(let w=0;w<130;w++){let P=T()*6.3,F=Math.sqrt(T())*1.6;e.sphere(T.range(.12,.24),66+Math.cos(P)*F,.1+(1.6-F)*.45*T(),53.6+Math.sin(P)*F,T.pick(["#e4ddcf","#c9c2b6","#f1ebdf","#a9a398"]),{sy:.35,sz:.7,ws:5,hs:4,rx:T()-.5,rz:T()-.5})}for(let w=0;w<2;w++){let P=63+w*1.1;for(let F of[71,76])e.block(.12,1.2,.12,F,0,P,"#6a4a2a");e.rod([71,1.2,P],[76,1.2,P],.035,"#6a4a2a");for(let F=71.3;F<76;F+=.3)e.box(.1,T.range(.4,.8),.1,F,.85,P,T.pick(["#8a8f7a","#a59a7a"]),{b:"cloth",sway:.04})}s("stand",68.5,54.6,{heading:-1.2,flower:!0,xunpu:!0,carry:"basket"}),Rr(e,[72.8,2.9,51.5],[77.8,2.9,53],4,.5,.3);for(let[w,P]of[[62.5,53],[85,56],[74,64.6],[63.5,63]])o(w,P,.85);Dr(e,75.2,0,46.2,1.15),Dr(e,85,0,49,.9);for(let w=gn.z0;w<=gn.z1;w+=7.2)e.box(gn.x1-gn.x0,.22,.4,(gn.x0+gn.x1)/2,.08,w,"#8c7a55");for(let[w,P]of[[-86,-20],[-82.4,-4],[-85,12],[-83,22]])s("pick",w,P,{farmer:!0,heading:T()*6,y:-.12});e.at([-84.6,0,-35,.6],()=>Cr(e,t,{w:5,d:3.6,front:!0,lanterns:!1})),n.buffalo={x:-84,z:4},jo(e,-87,0,-30,10,1.1),jo(e,-87,0,32,10,1.1),e.at([Se.x,Se.h-.05,Se.z-1.4,0],()=>Lp(e)),Si(e,t,Se.x+6,_e(Se.x+6,-43),-43,"老君岩","Laozi Rock · Mount Qingyuan",.1),s("pray",Se.x-2,Se.z+4.6,{heading:Math.PI}),s("photo",Se.x+2.4,Se.z+5.3,{heading:r(Se.x+2.4,Se.z+5.3,Se.x,Se.z)}),e.at([Ui.x,_e(Ui.x,Ui.z)-.05,Ui.z,0],()=>hf(e,t,{r:2,color:"#57806d",name:"清源阁"}));for(let w=0;w<190;w++){let P=T.range(-Ut+2,Ut-2),F=T.range(-Xt+2,-38),z=_e(P,F);z<.6||P>ke.x0&&P<ke.x1&&F<ke.z1||Math.hypot(P-Se.x,F-Se.z)<9||e.ico(T.range(.4,1.5),P,z-.15,F,T.pick(["#a9a08c","#8f8776","#bab19b"]),{sy:.7,b:"stone",d:0})}for(let w=0;w<46;w++){let P=-64+T.range(-6,6),F=-47.3+T.range(-.8,.5);Math.abs(P+64)<1.6||e.ico(T.range(.9,2),P,T.range(0,7),F,T.pick(["#8f8776","#7e776a","#9d947f"]),{sy:1.3,b:"stone"})}for(let w=-46;w>-48.6;w-=1)e.box(3.4,.6,1.2,-64,8.8,w,"#7e776a",{b:"stone"});let A=Sc.filter(w=>w.style==="stair"||w.style==="path"&&w.pts[0][1]<-30),I=(w,P)=>A.some(F=>F.pts.some((z,V)=>{if(!V)return!1;let[G,Q]=F.pts[V-1],at=z[0]-G,ht=z[1]-Q,Ft=Math.max(0,Math.min(1,((w-G)*at+(P-Q)*ht)/(at*at+ht*ht)));return Math.hypot(w-G-at*Ft,P-Q-ht*Ft)<1.6}));for(let w=-Xt+1.8;w<-37;w+=2.5)for(let P=-Ut+1.8;P<Ut-1;P+=2.5){let F=P+T.range(-1,1),z=w+T.range(-1,1),V=_e(F,z);if(He(F,z)<1.2||I(F,z)||F>ke.x0&&F<ke.x1&&z<ke.z1+1||Math.hypot(F-Se.x,(z-Se.z-1)*.9)<9.5||Math.hypot(F-Ui.x,z-Ui.z)<4.2||Math.abs(F+64)<4&&z>-52||Nn(F*.09+11,z*.09)<.33)continue;let G=T(),Q=T.range(.7,1.25);G<.55||V>9?Np(e,F,V,z,Q):G<.93?df(e,F,V-.1,z,Q*1.05):G<.97?ff(e,F,V,z,.75):jo(e,F,V,z,5,.8)}for(let w=ke.z0+1;w<ke.z1-.4;w+=1.15)for(let P=ke.x0+2.5;P<ke.x1-1.5;P+=.72){let F=w+Math.sin(P*.16)*.55,z=_e(P,F);z<.35||Math.abs(_e(P,F+.45)-_e(P,F-.45))>.5||e.ico(T.range(.36,.44),P,z+.2,F,T.pick(["#4e8a3a","#5f9a3e","#457c34"]),{b:"foliage",sy:.72,j:.1,sway:.006})}for(let[w,P]of[[44,-46],[52,-50],[60,-44.5],[66,-55],[49,-58],[72,-48],[57,-53]])s("pick",w,P,{heading:T()*6.3,tea:!0,farmer:!0,carry:"back"});e.at([74,_e(74,-40.6),-40.8,-.15],()=>Cr(e,t,{w:6,d:3.8,lanterns:!0})),Si(e,t,40,_e(40,-39),-39,"安溪茶园","Anxi tea terraces",0);for(let[w,P]of[[18,-39],[28,-40],[-18,-39],[0,-40],[31,-38.6],[-70,-38],[-48,-39]])o(w,P,.9);for(let w=0;w<2600;w++){let P=T.range(-Ut+.5,Ut-.5),F=T.range(-Xt+.5,Xt-.5);He(P,F)<.6||Xo(P,F)>3||P>-73&&P<61&&F>-38&&F<39||Op(e,P,_e(P,F),F,1)}for(let w=0;w<150;w++){let P=T.int(0,2),F=P===0?T.range(-78,-72):P===1?T.range(64,89):T.range(-89,-74),z=P===2?T.range(34,39):T.range(-36,9);He(F,z)<1||F>64&&z>-32&&z<-3||Math.abs(z)<4||(T()<.22?df(e,F,_e(F,z),z,T.range(.7,1.1)):Vc(e,F,_e(F,z),z,T.range(.7,1.3),T()<.3?"#f2a53a":null))}let N=e.build(i),O=new Re;for(let[w,P,F]of f)mf(O,w,P,F,T.range(1.1,1.7),"#fff3f7","glow",!1);return n.mulberryBloom=O.build(i,{cast:!1,receive:!1}),n.lights=e.lights,n.vertexCount=e.stats(),n.clock=Wv(N),n.landmarks=[{id:"pagodas",zh:"东西塔 · 开元寺",en:"Twin Pagodas of Kaiyuan",at:[-11.4,27,-18.5],view:[[-2,30,32],[-28,9,-22]],text:"Zhenguo (east) and Renshou (west): two stone pagodas raised in the 13th century, carved to imitate timber. Click one to ring its wind bells."},{id:"hall",zh:"桑莲法界",en:"Great Hall & Lotus Mulberry",at:[-30,14,-28],view:[[-42,17,4],[-35,4,-27]],text:"Legend says an old mulberry here burst into white lotus blossoms. Come back after dark and look at the tree west of the hall."},{id:"west",zh:"西街",en:"West Street",at:[-52,7,0],view:[[-66,9,13],[-34,2,-2]],text:"The oldest street in town: snack carts, tea tables, red-brick shopfronts and lanterns, with the East Pagoda rising behind."},{id:"clock",zh:"钟楼",en:"Clock Tower",at:[20,13.5,0],view:[[36,17,24],[19,4,-3]],text:"Built in 1934 where East, West and Zhongshan streets meet. Its clocks keep the diorama’s time."},{id:"qilou",zh:"中山路骑楼",en:"Zhongshan Road Arcades",at:[13.3,10,-22],view:[[36,20,4],[18,3,-20]],text:"Nanyang-style arcade houses, brought home by merchants who had sailed to Southeast Asia. Shade in summer, shelter in the rains."},{id:"mosque",zh:"清净寺",en:"Qingjing Mosque, 1009",at:[33,11,14],view:[[24,14,38],[37,4,11]],text:"Built by Arab traders when this was Zayton, one of the busiest ports on Earth. Its pointed granite gate still stands."},{id:"guandi",zh:"关岳庙",en:"Guandi Temple",at:[53,11,11],view:[[64,13,34],[51,4,12]],text:"Porcelain-shard dragons chase a flaming pearl across the roofs while incense drifts into Tumen Street."},{id:"tianhou",zh:"天后宫",en:"Tianhou (Mazu) Temple",at:[4,10,19],view:[[13,14,45],[3,3,20]],text:"For Mazu, guardian of sailors. Every voyage from this port began with a stick of incense."},{id:"bridge",zh:"洛阳桥",en:"Luoyang Bridge, 1059",at:[46.5,8,42.8],view:[[29,16,66],[49,1,43]],text:"A Song-dynasty stone bridge on boat-shaped piers. Builders farmed oysters on the foundations to cement them together."},{id:"xunpu",zh:"蟳埔 · 簪花围",en:"Xunpu Village",at:[73,7.5,55],view:[[62,13,80],[73,2,54]],text:"Women here wear whole gardens in their hair, and houses wear oyster shells."},{id:"laozi",zh:"老君岩",en:"Laozi Rock",at:[Se.x,Se.h+10,Se.z],view:[[-27,18,-26],[-38,9,-48]],text:"A Song-dynasty Laozi carved from a single boulder on Mount Qingyuan, smiling over the city since the Song dynasty."},{id:"tea",zh:"安溪茶园",en:"Tieguanyin Terraces",at:[58,16,-52],view:[[47,27,-13],[60,5,-52]],text:"Quanzhou’s own Anxi county grows Tieguanyin oolong. The giant cup on the table is waiting for it."},{id:"show",zh:"南音 · 掌中戏",en:"Nanyin & Puppet Theatre",at:[38,8,-28],view:[[47,12,-5],[37,2,-27]],text:"Nanyin, a thousand-year-old chamber music, plays by the lotus pond next to a glove-puppet stage."}],N.userData.info=n,{group:N,info:n,builder:e}}function Hp(i,t,e,n=1){i.push(t,0,e,T()*6.3,n),i.rod([0,0,0],[.3,2.4,0],.24,"#6e5a42",{rt:.16,seg:7});for(let s=0;s<5;s++){let r=s/5*6.283,o=[Math.cos(r)*1.1+.3,3.6,Math.sin(r)*1.1];i.rod([.3,2.3,0],o,.1,"#6e5a42",{rt:.04}),zi(i,o[0],o[1]+.1,o[2],.8,["#8db350","#9cc05a","#7ea346"],{leaves:10,flat:.55,sway:.08})}for(let s=0;s<46;s++){let r=T()*6.283,o=T.range(.7,1.95),l=Math.cos(r)*o+.3,a=Math.sin(r)*o,c=3.8-(o-.7)*.35,h=T.range(1,2.3);for(let u=0;u<7;u++){let f=u/7;i.tet(.11,l+T.range(-.05,.05),c-f*h,a+T.range(-.05,.05),T.pick(["#93b852","#a9c862","#84a844"]),{b:"foliage",sway:.05+f*.2,sy:1.5,sx:.55,sz:.55})}}i.pop()}function Mf(i,t,e,n,s){let o=a=>.04+Math.sin(a*Math.PI)*.55,l=[[],[]];for(let a=0;a<12;a++){let c=a/12,h=(a+1)/12,u=t-n/2+n*c,f=t-n/2+n*h,d=o(c),p=o(h),x=Math.atan2(p-d,f-u);i.box(Math.hypot(f-u,p-d)+.03,.22,s,(u+f)/2,(d+p)/2-.08,e,a%2?"#b9b2a2":"#aca595",{rz:x,b:"stone"})}for(let a=0;a<=8;a++){let c=a/8;[-1,1].forEach((h,u)=>l[u].push([t-n/2+n*c,o(c),e+h*(s/2-.1)]))}l.forEach(a=>Xn(i,a,.55,"#cfc8ba",{step:.95}))}function Gv(i,t,e){let[n,s]=wc.a,[r,o]=wc.b,l=Math.hypot(r-n,o-s),a=-Math.atan2(o-s,r-n),c=wc.deck;i.push(n,0,s,a);for(let m=2.6;m<l-1.5;m+=3.1){i.box(1.15,2.7,3,m,-1,0,"#8f897c",{b:"stone"});for(let g of[-1,1]){let v=g*1.5,b=g*2.55,y=[m-.575,-2.3,v],S=[m+.575,-2.3,v],M=[m,-2.3,b],_=[m-.575,.35,v],E=[m+.575,.35,v],D=[m,.35,b],A=g>0?[[y,M,D],[y,D,_],[M,S,E],[M,E,D],[_,D,E]]:[[M,y,_],[M,_,D],[S,M,D],[S,D,E],[E,D,_]];for(let I of A)i.tris(I,"#99938a",{b:"stone"})}}let h=Math.ceil(l/2.4);for(let m=0;m<h;m++){let g=m/h*l;for(let v=-1;v<=1;v++)i.box(l/h-.05,.24,.74,g+l/h/2,c-.12+T.range(-.012,.012),v*.76,T.pick(["#bcb5a5","#aea797","#c5bead"]),{b:"stone",j:.04})}i.box(l,.16,2.4,l/2,c-.3,0,"#8f897c",{b:"stone"});for(let m of[-1,1])Xn(i,[[.2,c,m*1.18],[l/2-2.6,c,m*1.18]],.48,"#cbc4b4",{step:1.02}),Xn(i,[[l/2+2.6,c,m*1.18],[l-.2,c,m*1.18]],.48,"#cbc4b4",{step:1.02});[2.6,11.9,27.4,36.7].forEach((m,g)=>{if(m>l-1)return;let b=(g%2?1:-1)*2.05;i.block(.8,.4,.8,m,.3,b,"#b3ac9c",{b:"stone"}),i.cyl(.22,.28,.6,8,m,1,b,"#bdb6a6",{b:"flood"}),i.sphere(.34,m,1.55,b,"#c5beae",{b:"flood",sy:.9}),i.cyl(.46,.2,.18,8,m,1.95,b,"#aaa393",{b:"flood"}),i.cyl(.18,.22,.34,8,m,2.2,b,"#bdb6a6",{b:"flood"}),i.cyl(.34,.12,.14,8,m,2.44,b,"#aaa393",{b:"flood"}),i.cone(.1,.5,m,2.75,b,"#aaa393",{b:"flood"}),i.light(m,1.2,b,2.4,"#ffd29a",.7)});for(let m=5.7;m<l-2;m+=9.3)we(i,m,c+1.5,1.18,.4),i.block(.07,1.45,.07,m,c,1.32,"#4a3522");let u=l/2;i.box(5.4,2.6,5.2,u,-.95,0,"#938d80",{b:"stone"}),i.box(5.6,.22,5.4,u,c-.11,0,"#bfb8a8",{b:"stone"}),Xn(i,[[u-2.7,c,-2.6],[u+2.7,c,-2.6]],.5,"#cbc4b4");for(let m of[-1.6,1.6])for(let g of[-2.1,-.95])i.cyl(.11,.13,2,8,u+m,c+1,g,"#a6301f",{b:"gloss"});i.box(3.2,1.3,.14,u,c+.95,-2.2,"#cfc8ba",{b:"stone"}),i.sign(t.text("万安桥",{style:"stone",size:56}),1.6,.7,u,c+1.05,-2.1),i.at([u,0,-1.55,0],()=>Fi(i,{w:3.5,d:1.5,y:c+2.05,rise:.95,over:.55,lift:.5,ridgeLen:2.2,color:"#c05a34",row:.36})),i.light(u,c+1.2,0,5,"#ffc07a",1),i.pop();let f=(m,g)=>[n+Math.cos(-a)*m-Math.sin(-a)*g,s+Math.sin(-a)*m+Math.cos(-a)*g],d=Math.atan2(r-n,o-s);for(let m=0;m<5;m++){let g=3+m*7.4,v=m%2?.45:-.45,[b,y]=f(3,v),[S,M]=f(l-3,v);e("walk",b,y,{y:c,path:[[b,y],[S,M]],offset:g,speed:T.range(.7,1.05),umbrella:m===2,flower:m===4})}let[p,x]=f(l/2+1.2,1.7);e("photo",p,x,{y:c,heading:d-Math.PI/2+Math.PI})}function Wv(i){let t=lp(),e=new We({map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:0,roughness:.6}),n=new We({color:"#20160c",roughness:.5}),s=[];for(let r=0;r<4;r++){let o=new Ae;o.position.set(20,0,0),o.rotation.y=r*Math.PI/2;let l=new ve(new Ii(.86,32),e);l.position.set(0,5.75,1.42),o.add(l);let a=(c,h,u)=>{let f=new Hn(c,h,.03);f.translate(0,h/2-.08,0);let d=new ve(f,n);return d.position.set(0,5.75,u),o.add(d),d};s.push({h:a(.09,.48,1.46),m:a(.055,.72,1.49)}),i.add(o)}return{hands:s,material:e}}var Xv=["#e8b48c","#d99c72","#f0c4a0","#c98a62","#e2a883"],qv=["#d84a38","#2f6f9f","#e8b83a","#3f8a68","#eee8da","#7a4a8a","#e07a3a","#48506a","#c4607a","#5a9ab0","#8a3a2a"],Yv=["#2d3448","#40362c","#56606a","#27435a","#6a5a48","#222222"],Zv=["#14100e","#1d1612","#2a1c14"],Gp=[["汝好！","Lí-hó — hello!"],["食饱未？","Have you eaten yet?"],["来食茶！","Come, have some tea!"],["爱拼才会赢","Strive, and you will win"],["真水！","So pretty!"],["慢慢行～","Take your time"],["刺桐花开啦","The coral trees are blooming"],["面线糊真好食","The noodle soup is so good"],["来听南音","Come and hear the nanyin"],["多谢！","Thank you!"]];function $v(i,t){let e=new pt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new fe(s,3)),i}function Ce(i){let t=i.map(([e,n,s=0,r=0,o=0,l=0,a=0,c=0])=>{let h=e.index?e.toNonIndexed():e.clone();h.deleteAttribute("uv");let u=new Wt().compose(new U(s,r,o),new Ze().setFromEuler(new Tn(l,a,c)),new U(1,1,1));return h.applyMatrix4(u),$v(h,n)});return Uc(t)}var qe=(i,t,e,n=7)=>new gi(i,t,e,n),xn=(i,t=9,e=7)=>new Vn(i,t,e),rs=(i,t,e)=>new Hn(i,t,e);function Jv(){let i="#ffffff",t=Ce([[qe(.082,.07,.25),i,0,-.12,0]]),e=Ce([[qe(.066,.055,.22),i,0,-.11,0],[rs(.11,.07,.17),"#3a2e28",0,-.225,.03]]),n=Ce([[qe(.135,.165,.4,8),i,0,.21,0],[xn(.135,8,5),i,0,.39,0]]),s=Ce([[qe(.15,.25,.3,9),i,0,-.11,0]]),r=Ce([[qe(.062,.048,.32,6),i,0,-.14,0]]),o=Ce([[xn(.055,6,5),i,0,-.335,0]]),l=Ce([[xn(.18,10,7),i,0,.14,0]]),a=Ce([[xn(.024,5,4),"#1a100c",-.065,.15,.17],[xn(.024,5,4),"#1a100c",.065,.15,.17],[xn(.03,5,3),"#e8776a",-.11,.09,.14],[xn(.03,5,3),"#e8776a",.11,.09,.14]]),c=Ce([[new Vn(.19,10,6,0,Math.PI*2,0,Math.PI*.55),i,0,.155,-.018,-.35,0,0]]),h=Ce([[xn(.1,8,6),i,0,.29,-.11]]),u=Ce([[new xi(.34,.17,14),"#d8b872",0,.36,0],[qe(.34,.34,.015,14),"#b8975a",0,.275,0]]),f=[],d=["#e8352a","#f7a3b8","#ffd23a","#ffffff","#ff6a9a","#f57a1f","#c43a8a"];for(let g=0;g<2;g++)for(let v=0;v<11;v++){let b=v/11*Math.PI*2+g*.3,y=g?.15:.205;f.push([xn(g?.058:.065,5,4),d[(v*3+g*2)%d.length],Math.cos(b)*y,.27+g*.085+Math.sin(b)*.035,Math.sin(b)*y-.06])}f.push([xn(.1,7,5),"#1a120e",0,.3,-.08]),f.push([qe(.01,.01,.42,4),"#f0d27a",0,.36,-.08,0,0,1.2]);let p=Ce(f),x=Ce([[new bs(.175,.03,5,14),"#d8321e",0,.22,0,Math.PI/2,0,0],[xn(.04,5,4),"#f0c23a",0,.23,.18]]),m={pipa:Ce([[new Vn(.16,10,8).scale(.85,1.15,.35),"#a8682e",0,0,0],[rs(.05,.34,.03),"#4a2c14",0,.3,.01],[xn(.035,6,5),"#e8c25a",0,.49,.01],[rs(.012,.42,.012),"#f4ead0",0,.1,.065]]),xiao:Ce([[qe(.022,.026,.55,6),"#b89a4a",0,0,0]]),paiban:Ce([[rs(.06,.22,.025),"#7a2c18",-.03,0,0,0,0,.15],[rs(.06,.22,.025),"#8a3420",.03,0,0,0,0,-.15]]),erxian:Ce([[qe(.085,.085,.12,8),"#6a3a1c",0,-.05,0,Math.PI/2,0,0],[qe(.016,.016,.55,5),"#3a2010",0,.2,0]]),sanxian:Ce([[rs(.16,.18,.07),"#6a2c18",0,0,0],[qe(.018,.018,.55,5),"#3a2010",0,.32,0]]),broom:Ce([[qe(.014,.014,.85,5),"#8a6a3a",0,-.15,0],[new xi(.12,.3,7),"#c8a85a",0,-.66,0]]),umbrella:Ce([[qe(.012,.012,.75,4),"#4a3a2a",0,.26,0],[new xi(.5,.17,12),"#d8402c",0,.66,0],[new xi(.2,.1,12),"#f2e2c0",0,.71,0]]),phone:Ce([[rs(.16,.095,.02),"#151515"],[rs(.13,.072,.005),"#8fd0ff",0,0,-.012]]),incense:Ce([[qe(.008,.008,.36,3),"#b4452a",0,.12,0],[qe(.008,.008,.34,3),"#b4452a",.03,.11,0],[xn(.018,4,3),"#ffa040",0,.3,0]]),rod:Ce([[qe(.008,.016,1.7,4),"#6a5020",0,.34,.72,1.15,0,0],[qe(.003,.003,1.1,3),"#eeeeee",0,.1,1.5]]),basket:Ce([[qe(.19,.13,.23,9),"#a98245",0,0,0],[xn(.15,7,4).scale(1,.4,1),"#cfc8b8",0,.12,0]]),back:Ce([[qe(.15,.11,.28,8),"#a98245",0,0,0],[xn(.13,7,4).scale(1,.45,1),"#5a9a3a",0,.14,0]]),sticks:Ce([[qe(.016,.016,.3,4),"#d8b880",0,0,0],[xn(.035,5,4),"#c0301c",0,.16,0]])};return{thigh:t,shin:e,torso:n,skirt:s,arm:r,hand:o,head:l,eyes:a,hair:c,bun:h,hat:u,crown:p,headband:x,props:m}}var Gc=class{constructor(t,e,{extraWalkers:n=[]}={}){this.people=e.concat(n).map((p,x)=>this.init(p,x));let s=this.people.length,r=Jv(),o=on(new We({vertexColors:!0,roughness:.82}));this.group=new Ae,this.group.name="people";let l=(p,x,m=!0)=>{let g=new kn(p,o,Math.max(1,x));return g.castShadow=m,g.receiveShadow=!0,g.frustumCulled=!1,g.count=x,this.group.add(g),g},a={skirt:p=>p.woman||p.robe,hair:p=>!p.robe,bun:p=>p.woman&&p.headwear!=="crown"&&p.headwear!=="hat",hat:p=>p.headwear==="hat",crown:p=>p.headwear==="crown",headband:p=>p.headwear==="headband"},c={};for(let p of this.people)p.slot={};for(let p in a){c[p]=0;for(let x of this.people)a[p](x)&&(x.slot[p]=c[p]++)}this.parts={thighL:l(r.thigh,s),thighR:l(r.thigh,s),shinL:l(r.shin,s),shinR:l(r.shin,s),torso:l(r.torso,s),skirt:l(r.skirt,c.skirt),armL:l(r.arm,s),armR:l(r.arm,s),handL:l(r.hand,s,!1),handR:l(r.hand,s,!1),head:l(r.head,s),eyes:l(r.eyes,s,!1),hair:l(r.hair,c.hair,!1),bun:l(r.bun,c.bun,!1),hat:l(r.hat,c.hat),crown:l(r.crown,c.crown),headband:l(r.headband,c.headband,!1)},this.propMeshes={};let h={};for(let p of this.people)p.prop&&(h[p.prop]=(h[p.prop]||0)+1);for(let p in h)this.propMeshes[p]=l(r.props[p],h[p]);let u={},f=new Wt().makeScale(0,0,0),d=new pt;this.people.forEach((p,x)=>{let m=this.parts,g=(b,y)=>b.setColorAt(x,d.set(y)),v=(b,y)=>b in p.slot&&m[b].setColorAt(p.slot[b],d.set(y));g(m.thighL,p.pants),g(m.thighR,p.pants),g(m.shinL,p.pants),g(m.shinR,p.pants),g(m.torso,p.shirt),g(m.armL,p.sleeve||p.shirt),g(m.armR,p.sleeve||p.shirt),g(m.handL,p.skin),g(m.handR,p.skin),g(m.head,p.skin),g(m.eyes,"#ffffff"),v("skirt",p.skirtColor||p.pants),v("hair",p.hairColor),v("bun",p.hairColor),v("hat","#ffffff"),v("crown","#ffffff"),v("headband","#ffffff"),p.prop&&(p.propIndex=u[p.prop]=(u[p.prop]??-1)+1,this.propMeshes[p.prop].setColorAt(p.propIndex,d.set("#ffffff")))}),t.add(this.group),this.flashes=[],this.m={root:new Wt,hip:new Wt,torso:new Wt,a:new Wt,b:new Wt},this.q=new Ze,this.e=new Tn,this.v=new U,this.s=new U,this.zero=f}init(t,e){let n=!!t.child,s=t.woman??(t.xunpu||t.flower||T()<.45),r={...t,i:e,woman:s,phase:T()*6.28,tempo:T.range(.8,1.2),scale:t.scale??(n?.72:T.range(.95,1.08)),skin:T.pick(Xv),shirt:t.shirt??T.pick(qv),pants:T.pick(Yv),hairColor:t.elder?T.pick(["#8d8a86","#c8c5c0","#55504c"]):T.pick(Zv),headwear:null,wave:0,x0:t.x,z0:t.z,y0:t.y,heading:t.heading??0,h0:t.heading??0,pause:0,s:t.offset??T()*100};t.flower?r.headwear="crown":(t.farmer||T()<.07)&&(r.headwear="hat"),t.xunpu&&(r.shirt=T.pick(["#2f5f9a","#c0392f","#3a78b0"]),r.pants="#23283a"),t.monk&&(r.shirt=T.pick(["#d9902a","#8d8478","#c4761f"]),r.pants=r.shirt,r.skirtColor=r.shirt,r.hairColor=r.skin,r.woman=!1,r.robe=!0),(t.behavior==="dance"||t.behavior==="drum")&&(r.woman=!1,r.shirt=r.skin,r.sleeve=r.skin,r.pants=t.lead?"#b8301f":"#1f2436",r.headwear="headband"),t.musician&&(r.shirt=T.pick(["#8a2f4a","#2f5a6a","#6a3a7a","#1f4a3a"]));let o={play:t.instrument,sweep:"broom",photo:"phone",pray:"incense",fish:"rod",drum:"sticks"}[t.behavior];if(r.prop=o||(t.umbrella?"umbrella":t.carry||null),r.prop==="umbrella"&&(r.headwear=null),r.path){r.seg=[];let l=0;for(let a=1;a<r.path.length;a++){let c=Math.hypot(r.path[a][0]-r.path[a-1][0],r.path[a][1]-r.path[a-1][1]);r.seg.push({a:r.path[a-1],b:r.path[a],s:l,d:c}),l+=c}r.len=l}return r}walkStep(t,e){t.pause>0?t.pause-=e:(t.s+=t.speed*e,!t.child&&T()<e*.025&&(t.pause=T.range(1.5,4)));let n=t.len,s,r=1;if(t.loop)s=t.s%n;else{let h=t.s%(n*2);s=h<n?h:n*2-h,r=h<n?1:-1}let o=t.seg[t.seg.length-1];for(let h of t.seg)if(s>=h.s&&s<=h.s+h.d){o=h;break}let l=he((s-o.s)/(o.d||1),0,1);t.x=De(o.a[0],o.b[0],l),t.z=De(o.a[1],o.b[1],l);let c=Math.atan2((o.b[0]-o.a[0])*r,(o.b[1]-o.a[1])*r)-t.heading;c=Math.atan2(Math.sin(c),Math.cos(c)),t.heading+=c*Math.min(1,e*7),(t.y0===void 0||t.ground)&&(t.y=Math.max(.02,_e(t.x,t.z)))}poke(t){let e=this.people[t];if(!e)return null;e.wave=3.2,e.pause=3.2;let n=Gp[Math.floor(T()*Gp.length)];return{person:e,phrase:n}}headPos(t,e){return e.set(t.x,(t.cy??t.y)+1.35*t.scale,t.z)}update(t,e,n){let s=this.parts;this.flashes.length=0;for(let r of this.people){let o=r.i,l=r.robe?.46:.47,a=0,c=0,h=0,u=0,f=0,d=0,p=.12,x=0,m=-.12,g=0,v=0,b=0,y=0,S=t*r.tempo+r.phase,M=r.x,_=r.z,E=r.y,D=null,A=()=>{l=(r.seat??.38)+.06,c=h=-1.48,u=f=1.45,d=x=-.55};switch(r.behavior){case"walk":{if(this.walkStep(r,e),M=r.x,_=r.z,E=r.y,r.pause<=0){let I=r.s*5.2/r.scale;c=Math.sin(I)*.55,h=-c,u=Math.max(0,-Math.cos(I))*.75,f=Math.max(0,Math.cos(I))*.75,d=-c*.8,x=-h*.8,b=Math.abs(Math.cos(I))*.035,r.child&&(a=.18)}else v=Math.sin(S*1.3)*.7;break}case"sit":A();{let I=Math.max(0,Math.sin(S*.55)-.8)*5;x=-.6-I*1.4,g=-I*.2,v=Math.sin(S*.7)*.4,d=-.6+Math.sin(S*1.7)*.08}break;case"watch":r.stand||A();{if(Math.sin(t*.21+r.phase*.2)>.82){d=x=-1.25;let N=Math.abs(Math.sin(t*13+r.phase));p=-.35*N+.1,m=.35*N-.1}g=Math.sin(S*2)*.08,b=r.child?Math.max(0,Math.sin(S*3))*.03:0}break;case"play":if(A(),g=.1+Math.sin(S*1.6)*.1,a=Math.sin(S*.8)*.07,d=-1.2,x=-.95,p=-.2,m=.25,r.instrument==="pipa")d=-1.55+Math.sin(S*2.3)*.12,x=-.85+Math.sin(S*7)*.12;else if(r.instrument==="xiao")d=-1.35,x=-1,p=-.3,m=.3,g=.18;else if(r.instrument==="paiban"){let I=Math.max(0,Math.sin(S*2.2))**6;d=x=-1.35,p=-.35-I*.15,m=.35+I*.15}else x=-.9+Math.sin(S*4)*.2;D=r.instrument;break;case"pray":{let I=S*.45%3,N=I<1.4?Math.sin(I/1.4*Math.PI*2-Math.PI/2)*.5+.5:0;a=N*.75,d=x=-1.3-N*.2,p=-.3,m=.3,g=N*.2;break}case"sweep":y=Math.sin(S*1.8)*.38,a=.24,d=-.95+Math.sin(S*1.8)*.2,x=-.65-Math.sin(S*1.8)*.2,p=-.25,m=.2;break;case"sell":x=-1+Math.sin(S*2.2)*.5,d=-.5+Math.sin(S*1.4+2)*.3,v=Math.sin(S*.6)*.5,y=Math.sin(S*.4)*.15;break;case"stand":v=Math.sin(S*.5)*.6,x=Math.max(0,Math.sin(S*.4)-.6)*-2.4,y=Math.sin(S*.23)*.2,d=Math.sin(S)*.04;break;case"pick":{let I=Math.sin(S*.3)>.85;a=I?.05:.6,c=h=I?0:-.45,u=f=I?0:.6,l=I?.47:.4,d=I?-.2:-1.25+Math.sin(S*4)*.35,x=I?-2.3:-1.25-Math.sin(S*4)*.35;break}case"shuck":A(),a=.22,d=-1.05,x=-1.05+Math.sin(S*6)*.22,p=-.15,m=.15,g=.2,v=Math.sin(S*.3)>.7?.7:0;break;case"photo":{d=x=-1.55,p=-.38,m=.38,y=Math.sin(S*.35)*.18,b=-Math.max(0,Math.sin(S*.5))*.05,(t+r.phase)%4.4<e*1.5&&this.flashes.push(r);break}case"pose":{let I=Math.floor((t+r.phase)/3.2)%3;I===0?(x=-2.6,m=-.55):I===1?(d=-.4,x=-.4,p=.6,m=-.6,y=.5):(d=-1.9,p=-.55,v=.35,y=-.35),g=-.05;break}case"taichi":{let I=t*.55;y=Math.sin(I)*.65,d=-1.2+Math.sin(I*2)*.5,x=-1.2-Math.sin(I*2)*.5,p=.35+Math.cos(I)*.35,m=-.35+Math.cos(I)*.35,c=-.3-Math.sin(I)*.18,h=-.3+Math.sin(I)*.18,u=f=.55,l=.42;break}case"fish":A(),d=x=-1.05,p=-.2,m=.2,v=Math.sin(S*.3)*.3,Math.sin(t*.37+r.phase*3)>.985&&(d=x=-2);break;case"drum":{let I=t*4.2;d=-1.1-Math.max(0,Math.sin(I))*1.1,x=-1.1-Math.max(0,-Math.sin(I))*1.1,a=.12,b=Math.abs(Math.sin(I))*.03;break}case"dance":{let I=t*4.2+(r.lead?0:Math.floor(r.angle*2)*.05),N=r.angle+t*.22;M=r.center[0]+Math.cos(N)*r.radius,_=r.center[1]+Math.sin(N)*r.radius,r.heading=r.lead?t*.6:Math.atan2(-Math.sin(N),Math.cos(N))+Math.sin(t*2.1)*.6-.2,r.x=M,r.z=_;let O=.5+.5*Math.sin(I);l=.47-O*.09,c=-O*.55,h=-O*.55,u=f=O*.95;let w=Math.sin(I*.5);d=w>0?-1.2:-.3-O*1.6,x=w>0?-.3-O*1.6:-1.2,p=w>0?-.55:.4,m=w>0?-.4:.55,v=Math.sin(I*.5)*.45,g=Math.sin(I)*.12,a=.12*O;break}default:break}if(r.wave>0){if(r.wave-=e,x=-.2,m=-2.6+Math.sin(t*11)*.35,n){let N=Math.atan2(n.x-M,n.z-_)-(r.heading+y);N=Math.atan2(Math.sin(N),Math.cos(N)),v=he(N,-1.3,1.3)}g=-.15,b+=Math.abs(Math.sin(t*7))*.05}r.cy=E,this.pose(o,r,M,E+b,_,r.heading+y,l,a,c,h,u,f,d,p,x,m,g,v,D)}for(let r in s)s[r].instanceMatrix.needsUpdate=!0;for(let r in this.propMeshes)this.propMeshes[r].instanceMatrix.needsUpdate=!0}compose(t,e,n,s,r,o,l,a,c=1,h=1,u=1){return this.e.set(o,l,a,"YXZ"),this.q.setFromEuler(this.e),t.compose(this.v.set(n,s,r),this.q,this.s.set(c,h,u)),e&&t.premultiply(e),t}pose(t,e,n,s,r,o,l,a,c,h,u,f,d,p,x,m,g,v,b){let y=this.parts,{root:S,torso:M,a:_,b:E}=this.m,D=e.scale*1.06;this.compose(S,null,n,s,r,0,o,0,D,D,D);let A=[[y.thighL,y.shinL,-.08,c,u],[y.thighR,y.shinR,.08,h,f]];for(let[N,O,w,P,F]of A)this.compose(_,S,w,l,0,P,0,0),N.setMatrixAt(t,_),this.compose(E,_,0,-.235,0,F,0,0),O.setMatrixAt(t,E);if(this.compose(M,S,0,l,0,a,0,0),y.torso.setMatrixAt(t,M),"skirt"in e.slot){let N=c<-1;this.compose(_,S,0,l,N?.08:0,N?-1.3:(c+h)*.3,0,0,1,e.robe?1.25:N?.8:1,1),y.skirt.setMatrixAt(e.slot.skirt,_)}let I=[[y.armL,y.handL,-.185,d,p],[y.armR,y.handR,.185,x,m]];for(let[N,O,w,P,F]of I)this.compose(_,M,w,.36,0,P,0,-F),N.setMatrixAt(t,_),O.setMatrixAt(t,_);this.compose(E,M,0,.42,0,g,v,0),y.head.setMatrixAt(t,E),y.eyes.setMatrixAt(t,E);for(let N of["hair","bun","hat","crown","headband"])N in e.slot&&y[N].setMatrixAt(e.slot[N],E);if(e.prop){let N=this.propMeshes[e.prop],O=null;switch(e.prop){case"pipa":O=this.compose(_,M,.02,.14,.26,-.15,0,.35);break;case"xiao":O=this.compose(_,M,0,.27,.31,-.55,0,0);break;case"paiban":O=this.compose(_,M,0,.17,.33,0,0,0);break;case"erxian":O=this.compose(_,M,-.08,.06,.29,-.12,0,.1);break;case"sanxian":O=this.compose(_,M,.04,.12,.27,0,0,1);break;case"broom":O=this.compose(_,S,.02,.77,.37,-.45,0,0);break;case"phone":O=this.compose(_,M,0,.45,.36,0,0,0);break;case"incense":O=this.compose(_,M,0,.29,.32,-.15+a*.3,0,0);break;case"rod":O=this.compose(_,M,0,.17,.25,d+1.05,0,0);break;case"umbrella":O=this.compose(_,M,.17,.2,.12,-.08,0,-.14);break;case"basket":O=this.compose(_,M,.27,0,.06,0,0,0);break;case"back":O=this.compose(_,M,0,.2,-.24,0,0,0);break;case"sticks":O=this.compose(_,M,.15,.2,.34,x+2.4,0,0);break;default:O=this.zero}N.setMatrixAt(e.propIndex,O)}}};function Wp(){let i=[],t=(e,n,s={})=>{for(let r=0;r<n;r++){let o=s.child??T()<.1;i.push({behavior:"walk",path:e,x:e[0][0],z:e[0][1],y:s.y,ground:s.y===void 0,offset:T()*400,speed:o?T.range(1,1.5):T.range(.55,1),child:o,flower:s.flower??T()<.12,umbrella:T()<(s.umbrella??.05),monk:s.monk,carry:T()<.1?"basket":void 0,loop:s.loop})}};return t([[-61,-2.75],[12,-2.75]],13),t([[-61,2.75],[12,2.75]],13),t([[-60,-2.35],[-30,-2.5],[-30,-9],[-30,-19]],4),t([[16.7,-31],[16.7,-8]],5,{umbrella:.2}),t([[23.3,-31],[23.3,-8]],5),t([[16.7,8],[16.7,30]],5),t([[23.3,8],[23.3,30]],5),t([[-42,-19],[-36,-11],[-24,-11],[-18,-19],[-24,-20],[-36,-20],[-42,-19]],6,{monk:!0,child:!1,flower:!1,loop:!0,y:.05}),t([[-19,-11],[-12,-10.8],[-5.6,-14],[-5.6,-26],[-18,-32],[-22,-20],[-19,-11]],5,{loop:!0,y:.05}),t([[-41,-11],[-55,-14],[-55,-26],[-44,-26],[-41,-11]],4,{loop:!0,y:.05}),t([[-72,35.4],[-30,35.4],[26,35.4]],12),t([[-55,3],[-55,31]],2),t([[-42,3],[-42,31]],3),t([[-16,3],[-16,31]],3),t([[-54,10.2],[13,10.2]],5),t([[-66,3],[-72,3],[-72,30]],2),t([[31,-12],[36,-17],[36.5,-26],[42,-28.6],[50,-28.6],[57,-25],[58,-14],[50,-10],[36,-10],[31,-12]],7,{loop:!0}),t([[29,19.7],[61,19.7]],6),t([[29,25],[55,25]],5),t([[-30,-35],[-30,-37],[-33,-40],[-42,-41],[-42,-44],[-39,-45]],4,{flower:!1,umbrella:0}),t([[64.5,-18],[86,-18]],3,{flower:!0}),t([[64.5,-30],[64.5,-3]],2),t([[66,54],[75,54],[76,49],[84,55]],3,{flower:!0}),t([[-37.6,13],[-33,14],[-33.5,20],[-39,17],[-37.6,13]],3,{child:!0,loop:!0,flower:!1}),i}var ln=class{constructor(t,{closed:e=!0,radius:n=2.4}={}){let s=[],r=t.length;for(let o=0;o<r;o++){let l=t[o],a=t[(o-1+r)%r],c=t[(o+1)%r];if(!e&&(o===0||o===r-1)){s.push(l);continue}let h=Math.hypot(a[0]-l[0],a[1]-l[1]),u=Math.hypot(c[0]-l[0],c[1]-l[1]),f=Math.min(n,h*.48),d=Math.min(n,u*.48),p=[l[0]+(a[0]-l[0])/h*f,l[1]+(a[1]-l[1])/h*f],x=[l[0]+(c[0]-l[0])/u*d,l[1]+(c[1]-l[1])/u*d];for(let m=0;m<=8;m++){let g=m/8,v=1-g;s.push([v*v*p[0]+2*v*g*l[0]+g*g*x[0],v*v*p[1]+2*v*g*l[1]+g*g*x[1]])}}e&&s.push(s[0]),this.pts=s,this.cum=[0];for(let o=1;o<s.length;o++)this.cum.push(this.cum[o-1]+Math.hypot(s[o][0]-s[o-1][0],s[o][1]-s[o-1][1]));this.length=this.cum[this.cum.length-1],this.closed=e}at(t,e={}){let n=this.length;t=(t%n+n)%n;let s=0,r=this.cum.length-1;for(;r-s>1;){let h=s+r>>1;this.cum[h]<=t?s=h:r=h}let o=this.pts[s],l=this.pts[r],a=this.cum[r]-this.cum[s]||1,c=(t-this.cum[s])/a;return e.x=o[0]+(l[0]-o[0])*c,e.z=o[1]+(l[1]-o[1])*c,e.tx=(l[0]-o[0])/a,e.tz=(l[1]-o[1])/a,e}};var Kv=["#e8b48c","#d99c72","#f0c4a0"],qp=["#d84a38","#2f6f9f","#e8b83a","#3f8a68","#eee8da","#7a4a8a","#48506a"];function Fn(i,t,e,n,s=T.pick(qp),{helmet:r=null,sit:o=!0,hat:l=!1}={}){let a=T.pick(Kv);if(i.cyl(.13,.16,.4,7,t,e+.2,n,s),i.sphere(.17,t,e+.55,n,a),i.sphere(.024,t-.06,e+.56,n+.16,"#1a100c",{ws:5,hs:4}),i.sphere(.024,t+.06,e+.56,n+.16,"#1a100c",{ws:5,hs:4}),r?i.dome(.2,t,e+.57,n,r,{b:"gloss"}):l?i.cone(.32,.16,t,e+.76,n,"#d8b872",{seg:12}):i.dome(.185,t,e+.565,n-.015,"#1a1310",{rx:-.3}),o)for(let c of[-1,1])i.rod([t+c*.08,e+.02,n],[t+c*.11,e+.02,n+.3],.07,"#2d3448"),i.rod([t+c*.11,e+.02,n+.3],[t+c*.11,e-.3,n+.34],.055,"#2d3448")}function Zc(i,t,e,n,s,r){let o=new Re;o.cyl(t,t,e,14,0,0,0,"#1d1b19",{rz:Math.PI/2}),o.cyl(t*.55,t*.55,e+.02,10,0,0,0,"#c9c9c4",{rz:Math.PI/2,b:"metal"}),o.box(e+.035,t*.9,t*.14,0,0,0,"#55534f"),o.box(e+.035,t*.14,t*.9,0,0,0,"#55534f");let l=o.build(i,{receive:!1});return l.position.set(n,s,r),l.userData.r=t,l}function Wc(i,t){let e=new Re;e.block(1.62,.55,3.5,0,.32,0,"#f6f4ec",{b:"gloss"}),e.block(1.66,.13,3.54,0,.55,0,"#2f8a6e",{b:"gloss"}),e.block(1.62,.3,.3,0,.87,1.55,"#f6f4ec",{b:"gloss"}),e.block(1.62,.3,.2,0,.87,-1.62,"#f6f4ec",{b:"gloss"});for(let s of[-.76,.76])for(let r of[-1.66,-.75,.15,1.05,1.66])e.block(.08,1.05,.08,s,.87,r,"#eeece4",{b:"gloss"});e.block(1.76,.14,3.64,0,1.92,0,"#f8f6ef",{b:"gloss"}),e.block(1.5,.08,3.1,0,2.06,0,"#2f8a6e",{b:"gloss"}),e.box(1.45,.8,.04,0,1.45,1.7,"#9fc6d4",{b:"window",seed:.3});for(let s=0;s<3;s++)Fn(e,-.38,.9,-1.15+s*.82),s!==1&&Fn(e,.38,.9,-1.15+s*.82);Fn(e,-.34,.9,1.15,"#2f5a6a");for(let s of[-.55,.55])e.sphere(.11,s,.66,1.76,"#fff2c8",{b:"glow",sz:.4}),e.box(.18,.1,.04,s,.66,-1.76,"#ff3a2a",{b:"glow"});if(t){let s=t.text("古城小白",{style:"green",size:48});e.sign(s,1.1,1.1/s.aspect,0,1.84,1.84);for(let r of[-1,1])e.sign(s,1.3,1.3/s.aspect,r*.835,.6,-.1,{ry:r*Math.PI/2})}let n=e.build(i,{receive:!1});n.userData.wheels=[];for(let s of[-.76,.76])for(let r of[-1.12,1.12]){let o=Zc(i,.34,.2,s,.34,r);n.add(o),n.userData.wheels.push(o)}return n.userData.length=3.8,n.userData.light=2.2,n}function jv(i,t,e){let n=new Re,s=e?"#f2b712":T.pick(["#d8402c","#2f6f9f","#e9e4da","#2f2f33","#3f8a68","#e88aa8"]);n.box(.3,.16,.85,0,.38,-.05,s,{b:"gloss"}),n.box(.34,.3,.45,0,.55,-.32,s,{b:"gloss"}),n.box(.3,.07,.5,0,.73,-.28,"#23201e"),n.rod([0,.4,.38],[0,.98,.52],.07,s,{b:"gloss"}),n.box(.3,.45,.07,0,.66,.46,s,{b:"gloss",rx:.22}),n.rod([-.3,1,.52],[.3,1,.52],.025,"#33302c",{b:"metal"}),n.sphere(.09,0,.9,.6,"#fff2c8",{b:"glow",sz:.5}),n.box(.14,.08,.04,0,.62,-.57,"#ff3a2a",{b:"glow"}),Fn(n,0,.76,-.2,e?"#f2b712":void 0,{helmet:e?"#f2b712":T.pick(["#d8402c","#ffffff","#2f6f9f","#f2b712"])});for(let o of[-1,1])n.rod([o*.15,1.15,-.15],[o*.26,1.02,.48],.05,e?"#f2b712":"#3a3a48");if(e){if(n.box(.58,.55,.52,0,1.08,-.62,"#1f6fc4",{b:"gloss"}),t){let o=t.text("外卖",{style:"blue",size:56});n.sign(o,.5,.5/o.aspect,0,1.1,-.89,{ry:Math.PI})}}else T()<.45&&Fn(n,0,.78,-.52,void 0,{sit:!1});let r=n.build(i,{receive:!1});r.userData.wheels=[];for(let o of[-.45,.55]){let l=Zc(i,.23,.13,0,.23,o);r.add(l),r.userData.wheels.push(l)}return r.userData.length=1.6,r.userData.light=1.2,r}function bf(i){let t=new Re;t.block(1.1,.1,1,0,.42,-.55,"#7a2a1c",{b:"gloss"}),t.block(1.05,.55,.14,0,.5,-1.04,"#a8321f",{b:"gloss"}),t.block(.95,.18,.45,0,.5,-.76,"#c9a24a");for(let s of[-1,1])t.rod([s*.52,.5,-1.05],[s*.52,1.95,-1.05],.028,"#3a2a18"),t.rod([s*.52,.5,-.1],[s*.52,1.95,-.1],.028,"#3a2a18");for(let s=0;s<7;s++)t.box(.17,.05,1.2,-.51+s*.17,1.99-Math.abs(s-3)*.02,-.57,s%2?"#f4ead2":"#c9361f");for(let s=0;s<7;s++)t.box(.17,.14,.03,-.51+s*.17,1.9,.03,s%2?"#c9361f":"#f4ead2",{b:"cloth",sway:.02});Fn(t,-.22,.72,-.72,"#e8b83a"),Fn(t,.24,.72,-.72,"#7a4a8a"),t.rod([0,.45,-.1],[0,.55,.8],.04,"#2a2620",{b:"metal"}),t.rod([0,.3,.95],[0,1,.72],.035,"#2a2620",{b:"metal"}),t.rod([-.25,1.02,.7],[.25,1.02,.7],.025,"#2a2620",{b:"metal"}),Fn(t,0,.82,.28,"#48506a",{sit:!1,hat:!0});for(let s of[-1,1])t.rod([s*.14,1.2,.3],[s*.2,1.03,.68],.045,"#48506a");let e=t.build(i,{receive:!1});e.userData.wheels=[];for(let[s,r]of[[-.62,-.6],[.62,-.6],[0,.95]]){let o=Zc(i,.3,.09,s,.3,r);e.add(o),e.userData.wheels.push(o)}let n=[];for(let s of[-1,1]){let r=new Re;r.rod([0,0,0],[0,-.28,.16],.065,"#2d3448"),r.rod([0,-.28,.16],[0,-.55,.12],.05,"#2d3448");let o=r.build(i,{receive:!1});o.position.set(s*.12,.86,.28),e.add(o),n.push(o)}return e.userData.legs=n,e.userData.length=2.6,e}function Sf(i,t){let e=new Re;e.block(1.45,.45,2.7,0,.28,0,t,{b:"gloss"}),e.block(1.34,.45,1.5,0,.73,-.18,"#8fb6c6",{b:"window",seed:.5}),e.block(1.4,.1,1.55,0,1.18,-.18,t,{b:"gloss"});for(let s of[-.67,.67])for(let r of[-.9,-.15,.55])e.block(.07,.46,.08,s,.73,r,t,{b:"gloss"});for(let s of[-.48,.48])e.sphere(.1,s,.52,1.36,"#fff2c8",{b:"glow",sz:.4}),e.box(.2,.09,.04,s,.52,-1.36,"#ff3a2a",{b:"glow"});let n=e.build(i,{receive:!1});n.userData.wheels=[];for(let s of[-.68,.68])for(let r of[-.85,.85]){let o=Zc(i,.3,.2,s,.3,r);n.add(o),n.userData.wheels.push(o)}return n.userData.length=2.9,n.userData.light=1.9,n}var qc=class{constructor(t,e,n){let s=new ln([[-74.7,1.3],[14.6,1.3],[16.8,3.2],[18.5,6.4],[18.5,31.6],[-74.7,31.6]]),r=new ln([[-77.3,34.3],[21.5,34.3],[21.5,6],[23.6,2.4],[23.5,-2.4],[21,-3.9],[17,-3.6],[14.4,-1.3],[-77.3,-1.3]]),o=new ln([[18.5,-33.6],[18.5,-6],[15.8,-3],[15.8,3],[18.5,6],[18.5,23.1],[63.1,23.1],[63.1,-36],[18.5,-36]]),l=new ln([[25.5,1.3],[59.6,1.3],[59.6,-1.3],[25.5,-1.3],[23,-3.5],[17.8,-4],[15.8,0],[17.8,4],[23,3.6]],{radius:1.6});this.paths=[s,r,o,l],this.list=[],this.group=new Ae,this.group.name="traffic",t.add(this.group);let a=Cc("rgba(255,226,160,0.9)","rgba(255,200,120,0)");this.glowMat=new ni({map:a,transparent:!0,opacity:0,blending:si,depthWrite:!1});let c=(u,f,d,p,x)=>{this.group.add(u);let m={model:u,path:f,s:d*f.length,speed:p,v:p,kind:x,blocked:0,p:{x:0,z:0,tx:0,tz:1}};if(u.userData.light){let g=new ve(new sn(2.6,4.2),this.glowMat);g.rotation.x=-Math.PI/2,g.position.set(0,.07,u.userData.length/2+1.6),u.add(g)}return this.list.push(m),m};this.buses=[c(Wc(e,n),s,.08,3.4,"bus"),c(Wc(e,n),r,.52,3.2,"bus"),c(Wc(e,n),o,.3,3.3,"bus"),c(Wc(e,n),s,.58,3.4,"bus")];let h=(u,f,d,p=!1)=>c(jv(e,n,p),u,f,d,"scooter");h(s,.2,4.6),h(s,.34,5.1,!0),h(s,.74,4.4),h(s,.9,4.8),h(r,.1,4.7),h(r,.3,4.3,!0),h(r,.78,5),h(o,.05,4.9),h(o,.55,4.5,!0),h(o,.8,4.2),h(l,.2,3.8),h(l,.7,4,!0),c(bf(e),r,.65,1.9,"pedicab"),c(bf(e),l,.45,1.8,"pedicab"),c(bf(e),s,.45,2.1,"pedicab"),c(Sf(e,"#c8402e"),o,.42,4.2,"car"),c(Sf(e,"#eae7df"),o,.93,4,"car"),c(Sf(e,"#35577a"),l,.95,3.6,"car")}update(t,e,n){this.glowMat.opacity=n*.55;let s=this.list;for(let r of s)r.path.at(r.s,r.p);for(let r=0;r<s.length;r++){let o=s[r],l=o.speed,a=o.model.userData.length/2+1.6;for(let u=0;u<s.length;u++){if(r===u)continue;let f=s[u],d=f.p.x-o.p.x,p=f.p.z-o.p.z,x=d*o.p.tx+p*o.p.tz;x<=0||x>a+f.model.userData.length/2||Math.abs(d*o.p.tz-p*o.p.tx)>1.05||o.p.tx*f.p.tx+o.p.tz*f.p.tz<-.3||-d*f.p.tx-p*f.p.tz>0&&r<u||(l=Math.min(l,he((x-a)*1.6,0,f.v)))}l<.3?o.blocked+=e:o.blocked=0,o.blocked>5&&(l=o.speed*.6);let c=o.path.at(o.s+2.2),h=1-(c.tx*o.p.tx+c.tz*o.p.tz);l*=1-he(h,0,1)*.5,o.v=De(o.v,l,Math.min(1,e*3.5)),o.s+=o.v*e}for(let r of s){r.path.at(r.s,r.p);let o=r.model,l=r.v>.2?Math.abs(Math.sin(t*9+r.path.length+r.speed*13))*.018:0;o.position.set(r.p.x,.04+l,r.p.z);let a=r.path.at(r.s+.9),h=Math.atan2(a.x-r.p.x,a.z-r.p.z)-o.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),o.rotation.y+=h*Math.min(1,e*9),r.kind==="scooter"&&(o.rotation.z=-he(h,-.6,.6)*.3);for(let u of o.userData.wheels)u.rotation.x+=r.v*e/u.userData.r;o.userData.legs&&(r.pedal=(r.pedal||0)+r.v*e*3.4,o.userData.legs.forEach((u,f)=>u.rotation.x=Math.sin(r.pedal+f*Math.PI)*.45-.2))}}};function $c(i,t,e,n,s,r,{sheer:o=.5,stern:l=.9}={}){let c=[];for(let u=0;u<=16;u++){let f=u/16,d=-t/2+t*f,p=e/2*Math.pow(Math.sin(Math.PI*he(f*.82+.16,0,1)),.55)*(f>.96?.35:1),x=n+o*Math.pow(Math.max(0,f-.55)/.45,2)+l*Math.pow(Math.max(0,.3-f)/.3,2),m=Math.pow(Math.max(0,f-.75)/.25,2)*n*.7;c.push({z:d,w:p,top:x,keel:m})}for(let u=0;u<16;u++){let f=c[u],d=c[u+1];for(let x of[-1,1]){let m=(v,b,y)=>[x*v.w*b,y,v.z],g=[[.15,v=>v.keel],[.82,v=>v.keel+(v.top-v.keel)*.4],[1,v=>v.top]];for(let v=0;v<2;v++){let b=m(f,g[v][0],g[v][1](f)),y=m(d,g[v][0],g[v][1](d)),S=m(d,g[v+1][0],g[v+1][1](d)),M=m(f,g[v+1][0],g[v+1][1](f));x>0?i.tris([b,y,S,b,S,M],s,{b:"matte"}):i.tris([b,S,y,b,M,S],s,{b:"matte"}),x>0?i.tris([b,S,y,b,M,S],"#8a5f3a"):i.tris([b,y,S,b,S,M],"#8a5f3a")}i.rod(m(f,1.02,f.top),m(d,1.02,d.top),e*.035,r,{b:"gloss"}),i.rod(m(f,.88,f.keel+(f.top-f.keel)*.6),m(d,.88,d.keel+(d.top-d.keel)*.6),e*.025,"#e8dcc0")}let p=n*.72;i.quad([-f.w*.9,p,f.z],[-d.w*.9,p,d.z],[d.w*.9,p,d.z],[f.w*.9,p,f.z],u%2?"#a9793f":"#9c6d38")}let h=c[0];return i.quad([-h.w*.15,h.keel,h.z],[h.w*.15,h.keel,h.z],[h.w,h.top,h.z],[-h.w,h.top,h.z],s),i.quad([-h.w*.15,h.keel,h.z],[-h.w,h.top,h.z],[h.w,h.top,h.z],[h.w*.15,h.keel,h.z],s),c}function Yp(i,t,e,n,s){for(let r of[-1,1]){let o=r*e*.33,l=n*.95+s*.2,a=t*.36;i.sphere(e*.11,o,l,a,"#fbf6e8",{sx:.45,b:"gloss"}),i.sphere(e*.052,o+r*e*.035,l,a+.02,"#151008",{sx:.5,b:"gloss"})}}function Xc(i,t,e="#2f6f7f"){let n=new Re;$c(n,6,2.1,.85,e,"#c9361f",{sheer:.6,stern:.45}),Yp(n,6,2.1,.85,.6),n.block(1.15,.85,1.25,0,.6,-1.3,"#d8c8a4"),n.block(1.4,.12,1.5,0,1.45,-1.3,"#8e3426");for(let s of[-1,1])n.box(.05,.34,.5,s*.59,1.12,-1.3,"#3a2a1c",{b:"window",seed:.08});n.cyl(.05,.07,3.2,6,0,2.2,.3,"#6a4424"),n.box(.04,.45,.85,0,3.55,-.12,"#d42a1a",{b:"cloth",sway:.14}),n.rod([0,3.6,.3],[0,1.2,2.8],.012,"#3a2a18"),Fn(n,.2,.72,1.3,"#3a5a78",{sit:!1,hat:!0}),n.sphere(.5,-.3,.75,.9,"#4a6a5a",{sy:.35});for(let s=0;s<4;s++)n.torus(.16,.06,T.range(-.55,.55),.72,1.8+T.range(-.3,.3),"#d8b056",{rx:Math.PI/2});return we(n,0,1.95,-.45,.45,{light:!1}),n.build(i,{receive:!1})}function Qv(i,t){let e=new Re;$c(e,13,4.2,1.7,"#6a3420","#d09a32",{sheer:1.1,stern:2.2}),Yp(e,13,4.2,1.7,1.1),e.block(2.6,1.2,2.6,0,1.2,-4.2,"#8a4428",{b:"brick"});for(let s=-1;s<=1;s++)e.box(.4,.45,.06,s*.75,1.85,-5.52,"#3a2416",{b:"window",seed:.1+(s+1)*.2});e.box(3,.16,3,0,2.48,-4.2,"#c9962f",{b:"gloss"}),e.block(2,.8,1.8,0,2.55,-4.5,"#a8321f"),e.box(2.6,.14,2.4,0,3.42,-4.5,"#3f6a58",{b:"tile"});for(let s=0;s<26;s++){let r=-3+s%13*.6,o=s<13?-1:1;e.block(.08,.45,.08,o*1.85,1.6,r,"#8e2a18")}[[2.9,6.8,1],[-.6,9.2,1.35],[-3.9,6.4,.85]].forEach(([s,r,o],l)=>{e.cyl(.09,.15,r,7,0,1.2+r/2,s,"#5a3a1e");let a=7,c=r*.72,h=1.2+r*.2,u=3.2*o;for(let f=0;f<a;f++){let d=h+f/a*c,p=h+(f+1)/a*c,x=y=>u*(1-.35*Math.pow(y/a,2)),m=y=>.55*Math.sin(y/a*Math.PI*.85+.25),g=x(f),v=x(f+1),b=f%2?"#c8703a":"#b96130";for(let y=0;y<5;y++){let S=y/5,M=(y+1)/5,_=(N,O,w,P)=>[(N-.45)*w,O,s+.16+m(P)*Math.sin(N*Math.PI)],E=_(S,d,g,f),D=_(M,d,g,f),A=_(M,p,v,f+1),I=_(S,p,v,f+1);e.tris([E,D,A,E,A,I],b,{b:"cloth",sway:.018}),e.rod(E,D,.035,"#5a3218",{seg:3,b:"cloth",sway:.018})}}e.box(.03,.4,.9,0,1.2+r+.1,s-.5,l===1?"#e0a91f":"#d42a1a",{b:"cloth",sway:.16}),we(e,.3,2.9,s-.3,.45,{light:!1})});for(let[s,r]of[[.8,1.4],[-.9,-2],[.3,4.2]])Fn(e,s,1.45,r,T.pick(qp),{sit:!1,hat:!0});for(let s of[-5.3,-3.1])for(let r of[-1,1])we(e,r*1.45,2.1,s,.55,{light:!1});if(t){let s=t.text("刺桐号",{style:"gold",size:56});for(let r of[-1,1])e.sign(s,2.1,2.1/s.aspect,r*2.14,1.35,-1.2,{ry:r*Math.PI/2})}return e.build(i,{receive:!1})}function wf(i){let t=new Re;$c(t,3.3,1.25,.45,"#7a4a28","#a8743c",{sheer:.3,stern:.3}),t.push(0,.42,-.35);for(let e=0;e<7;e++){let n=e/6*Math.PI;t.box(.3,.05,1.1,Math.cos(n)*.52,Math.sin(n)*.55,0,"#b0904c",{rz:n+Math.PI/2})}return t.pop(),Fn(t,0,.55,-1.15,"#3f5a78",{sit:!1,hat:!0}),t.rod([.25,1.1,-1.05],[.95,-.4,-1.8],.028,"#8a6a3a"),we(t,0,1.05,1.1,.35,{light:!1}),t.rod([0,.4,1.1],[0,1.25,1.1],.022,"#5a3a22"),t.build(i,{receive:!1})}function Xp(i,t,e){let n=new Re;$c(n,9,1.35,.42,t,e,{sheer:.35,stern:.45}),n.rod([0,.6,4.3],[0,1.45,4.95],.2,t,{rt:.16,b:"gloss"}),n.box(.44,.38,.62,0,1.55,5.15,t,{b:"gloss"}),n.box(.34,.1,.55,0,1.28,5.28,"#c9361f",{b:"gloss",rx:.25});for(let o of[-1,1])n.sphere(.09,o*.18,1.72,5.35,"#fff6d8",{b:"gloss"}),n.sphere(.045,o*.19,1.73,5.43,"#14100a"),n.rod([o*.12,1.72,5],[o*.34,2.2,4.6],.05,e,{rt:.012,b:"metal"}),n.rod([o*.18,1.4,5.4],[o*.55,1.55,5],.018,"#fff0c0",{rt:.006});for(let o=0;o<5;o++)n.cone(.09,.34,0,1.7-o*.2,4.85-o*.14,e,{b:"metal",seg:4});for(let o=0;o<6;o++)n.cone(.16,.6,(o-2.5)*.08,.9+Math.sin(o)*.2,-4.5-o%2*.2,o%2?e:t,{rx:-1,seg:4,b:"gloss"});n.cyl(.3,.3,.3,12,0,.68,2.9,"#b8281a",{b:"gloss"}),n.cyl(.27,.27,.31,12,0,.69,2.9,"#eadcb8"),Fn(n,0,.62,3.55,"#e8b83a",{sit:!1}),n.rod([0,.4,-3.4],[0,2.3,-3.4],.025,"#6a4a28"),n.box(.04,.55,.75,0,2,-3.82,e,{b:"cloth",sway:.14});let s=n.build(i,{receive:!1}),r=[];for(let o=0;o<7;o++)for(let l of[-1,1]){let a=new Re;Fn(a,0,0,0,t==="#1f6a4a"?"#e8e0c8":"#f2c32a",{sit:!1}),a.sphere(.19,0,.62,0,e,{sy:.35,ws:8,hs:5}),a.rod([l*.08,.3,.2],[l*.62,-.52,.34],.03,"#c9974e"),a.box(.06,.34,.2,l*.66,-.58,.35,"#c9974e",{rz:l*.5});let c=a.build(i,{receive:!1});c.position.set(l*.32,.36,-2.8+o*.75),s.add(c),r.push(c)}return s.userData.paddles=r,s}var Yc=class{constructor(t,e,n){this.group=new Ae,this.group.name="boats",t.add(this.group),this.list=[];let s=(f,d,p,x,m={})=>{this.group.add(f);let g={model:f,path:d,s:d?p*d.length:0,speed:x,p:{},wake:m.wake??1,bob:m.bob??.06,y:m.y??-.18,...m};return this.list.push(g),g},r=new ln([[-78,57],[-52,53.5],[-14,56],[20,58],[44,62],[46,67],[10,66],[-30,65],[-72,66]],{radius:9}),o=new ln([[-76,48],[-52,45.5],[-40,49],[-48,61],[-66,61]],{radius:7}),l=new ln([[-8,46],[14,46],[32,50],[46,58],[30,62],[0,52]],{radius:7}),a=new ln([[71,21],[84,20],[86,37],[76,39],[68,30]],{radius:6}),c=new ln([[-69,14],[-68.6,19],[-67.7,27],[-68,27],[-69.3,19],[-69.6,14]],{radius:.6}),h=new ln([[41,-23.5],[44,-24.5],[45.5,-20],[44,-15.5],[40.5,-17]],{radius:3});this.ship=s(Qv(e,n),r,.12,2.1,{wake:2.2,bob:.1,y:-.55}),s(Xc(e,n,"#2f6f7f"),o,.1,1.6,{y:-.5}),s(Xc(e,n,"#3a5a8a"),l,.5,1.4,{y:-.5}),s(Xc(e,n,"#3f7a4a"),a,.3,1.2,{y:-.5}),s(wf(e),c,.2,.55,{wake:.4,bob:.03,y:-.62}),s(wf(e),h,.4,.5,{wake:.4,bob:.03,y:-.62});for(let[f,d,p,x]of[[-31.4,42.5,.1,"#8a3a2a"],[-20.6,45,-.15,"#2f5a70"]]){let m=Xc(e,n,x);m.scale.setScalar(.82),m.position.set(f,-.5,d),m.rotation.y=p+Math.PI,s(m,null,0,0,{wake:0,y:-.5})}let u=wf(e);u.position.set(61.5,-.6,58.5),u.rotation.y=.4,s(u,null,0,0,{wake:0,y:-.62}),this.dragons=[s(Xp(e,"#c0281c","#f2c32a"),null,0,0,{dragon:!0,lane:49.5,x:-72,y:-.45,wake:1.4}),s(Xp(e,"#1f6a4a","#f2c32a"),null,0,0,{dragon:!0,lane:53,x:-76,y:-.45,wake:1.4})];for(let f of this.dragons)f.model.visible=!1;this.festival=!1}setFestival(t){this.festival=t;for(let e of this.dragons)e.model.visible=t,e.x=e.lane>51?-76:-72,e.dir=1}update(t,e,n){let s=0;for(let r of this.list){s++;let o=r.model;if(r.dragon){if(!this.festival)continue;let l=t*4.6+s,a=4.2+Math.sin(t*.31+s*2.2)*1.2+Math.max(0,Math.sin(l))*1.2;r.x+=a*e*r.dir,r.x>20&&(r.dir=-1),r.x<-76&&(r.dir=1);let h=(r.dir>0?Math.PI/2:-Math.PI/2)-o.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),o.rotation.y+=h*Math.min(1,e*1.6),o.position.set(r.x,r.y+Math.sin(l)*.04,r.lane),o.userData.paddles.forEach(u=>{u.rotation.x=Math.sin(l)*.55,u.position.y=.36+Math.max(0,-Math.cos(l))*.05})}else if(r.path){r.s+=r.speed*e,r.path.at(r.s,r.p);let l=r.path.at(r.s+1.5),c=Math.atan2(l.x-r.p.x,l.z-r.p.z)-o.rotation.y;c=Math.atan2(Math.sin(c),Math.cos(c)),o.rotation.y+=c*Math.min(1,e*2),o.position.set(r.p.x,r.y+Math.sin(t*1.3+s)*r.bob,r.p.z),o.rotation.z=Math.sin(t*.9+s*2)*.025-c*.1,o.rotation.x=Math.sin(t*1.1+s)*.015}else o.position.y=r.y+Math.sin(t*1.2+s)*.05,o.rotation.z=Math.sin(t*.8+s)*.035;if(r.wake&&(r.path||r.dragon)&&(r.acc=(r.acc||0)+e,r.acc>.28)){r.acc=0;let l=o.rotation.y,a=r===this.ship?6:r.dragon?4:2;n.spawn(o.position.x-Math.sin(l)*a,xe+.02,o.position.z-Math.cos(l)*a,r.wake)}}}};function qn(i,t,e=!0){let n=new Re;return n.jitter=.03,t(n),n.build(i,{cast:e,receive:!1})}function Ef(i,{body:t,wing:e,beak:n,neck:s=.5,s:r=1}){let o=new Ae;o.add(qn(i,a=>{a.sphere(.26,0,0,0,t,{sz:1.75,sy:.85}),a.rod([0,.08,.35],[0,.08+s*.35,.35+s*.75],.07,t),a.sphere(.11,0,.1+s*.37,.38+s*.77,t,{ws:8,hs:6}),a.cone(.035,.3,0,.09+s*.36,.58+s*.8,n,{rx:Math.PI/2,seg:5});for(let c of[-1,1])a.rod([c*.07,-.12,-.25],[c*.08,-.16,-.85-s*.2],.018,n),a.sphere(.018,c*.075,.14+s*.37,.45+s*.77,"#111",{ws:4,hs:3});a.tris([[-.14,0,-.35],[.14,0,-.35],[0,.02,-.75]],t),a.tris([[.14,-.01,-.35],[-.14,-.01,-.35],[0,.01,-.75]],t)}));let l=[-1,1].map(a=>{let c=qn(i,h=>{let u=[[0,.02,.22],[a*.75,.04,.16],[a*1.35,0,-.18],[a*.7,.01,-.2],[0,.02,-.18]];for(let[f,d,p]of[[0,1,3],[1,2,3],[0,3,4]])h.tris([u[f],u[d],u[p]],e),h.tris([u[f],u[p],u[d]],e)});return c.position.set(a*.12,.08,0),o.add(c),c});return o.scale.setScalar(r),o.userData.wings=l,o}var Jc=class{constructor(t,e,n){this.group=new Ae,this.group.name="fauna",t.add(this.group);let s=d=>(this.group.add(d),d);this.egrets=[],[[46,46,20,12,9],[34,52,26,10,7],[-40,50,30,14,8],[-10,44,40,20,14],[60,20,18,16,10],[-58,-30,16,14,18],[70,50,14,16,8],[0,10,62,36,30]].forEach(([d,p,x,m,g],v)=>{let b=v===3||v===0?3:1;for(let y=0;y<b;y++){let S=s(Ef(e,{body:"#f8f7f2",wing:"#fdfcf8",beak:"#e0a32a",neck:.55,s:.95}));this.egrets.push({m:S,cx:d,cz:p,rx:x,rz:m,h:g+y*.6,a:v*1.7-y*.12,sp:T.range(3.2,4.4)/Math.max(x,m),off:y,ph:T()*6})}}),this.waders=[];for(let[d,p]of[[33,41],[29.5,42],[59,44],[57,47],[63,36],[66,28],[-60,40.8],[-4,41.6],[45.5,-18.5]]){let x=s(Ef(e,{body:"#f8f7f2",wing:"#f1efe8",beak:"#e0a32a",neck:.75,s:.85}));x.userData.wings.forEach((v,b)=>{v.scale.set(.2,1,.9),v.rotation.z=b?-.1:.1});let m=qn(e,v=>{for(let b of[-1,1])v.rod([d+b*.08,xe-.1,p],[d+b*.06,xe+.55,p],.02,"#2a2620")});s(m);let g=T()*6.3;x.position.set(d,xe+.72,p),x.rotation.y=g,this.waders.push({m:x,ph:T()*6.3,heading:g})}this.pigeons=[];for(let d=0;d<18;d++){let p=T.pick(["#8c929c","#a9aeb6","#6f747e","#e8e8e6","#9a8f86"]),x=s(Ef(e,{body:p,wing:p,beak:"#d0743a",neck:.18,s:.55})),m={x:-30+T.range(-6.5,6.5),z:-12+T.range(-2.6,2.2)};this.pigeons.push({m:x,home:m,x:m.x,z:m.z,tx:m.x,tz:m.z,ph:T()*6.3,heading:T()*6.3,delay:0})}this.flight=-1,this.nextFlight=25,this.cats=n.cats.map((d,p)=>{let x=["#e39238","#3a3532","#e8e2d8","#a8896a","#d8a860"][p%5],m=s(new Ae),g=qn(e,y=>{y.sphere(.3,0,.2,0,x,{sx:1,sy:.72,sz:1.35});for(let S=-1;S<=1;S++)y.torus(.25,.022,0,.22,S*.17,"#5a3a20",{arc:Math.PI,sy:.8})}),v=qn(e,y=>{y.sphere(.19,0,0,0,x,{sy:.9});for(let S of[-1,1])y.cone(.075,.15,S*.11,.18,0,x,{seg:4}),y.sphere(.025,S*.07,.02,.175,"#2a2418",{ws:5,hs:4,sy:d.sleep?.25:1});y.sphere(.022,0,-.04,.19,"#e8847a",{ws:5,hs:4}),y.sphere(.07,0,-.07,.14,"#f4eee2",{ws:7,hs:5,sy:.7})});v.position.set(0,.3,.36);let b=qn(e,y=>{let S=[0,0,0];for(let M=1;M<=6;M++){let _=[Math.sin(M*.45)*.28,M*.02,-M*.09+Math.pow(M/6,2)*.22];y.rod(S,_,.055,M>4?"#5a3a20":x),S=_}});return b.position.set(0,.15,-.36),m.add(g,v,b),m.position.set(d.x,d.y,d.z),m.rotation.y=T.range(-1,1),m.scale.setScalar(1.05),m.userData={cat:p},{g:m,head:v,tail:b,base:d.y,sleep:d.sleep,wake:0}});let o=[new ln([[-38.2,12.6],[-33,13.4],[-33,20.4],[-39.6,17.5]],{radius:2}),new ln([[-66,35.8],[-30,36.2],[-30,35.4],[-66,35]],{radius:.5}),new ln([[30,-10.5],[36,-10.5],[36.4,-16],[31,-13]],{radius:2})];this.dogs=o.map((d,p)=>{let x=["#d8a050","#f0e6d4","#4a3a30"][p],m=s(new Ae);m.add(qn(e,v=>{v.sphere(.24,0,.42,0,x,{sz:1.6,sy:.9}),v.sphere(.17,0,.66,.4,x),v.box(.13,.11,.18,0,.6,.56,x),v.sphere(.035,0,.64,.66,"#1a1410",{ws:5,hs:4});for(let b of[-1,1])v.sphere(.025,b*.07,.71,.54,"#1a1410",{ws:4,hs:3}),v.cone(.07,.17,b*.11,.83,.36,x,{seg:4});v.torus(.12,.04,0,.66,-.42,x,{ry:Math.PI/2,arc:Math.PI*1.3}),v.torus(.13,.025,0,.56,.3,"#c9361f",{rx:1.2})}));let g=[[-.12,.24],[.12,.24],[-.12,-.26],[.12,-.26]].map(([v,b])=>{let y=qn(e,S=>S.rod([0,0,0],[0,-.34,0],.052,x));return y.position.set(v,.36,b),m.add(y),y});return{g:m,path:d,legs:g,s:p*7,speed:1.3+p*.25}}),this.ducks=[];let l=(d,p,x,m)=>{let g=T()<.5,v=s(qn(e,b=>{b.sphere(.24,0,.1,0,g?"#f6f3ea":"#8a6a46",{sz:1.5,sy:.75}),b.sphere(.12,0,.34,.25,g?"#f6f3ea":"#2f6a4a",{ws:8,hs:6}),b.box(.09,.035,.13,0,.31,.39,"#f0a020");for(let y of[-1,1])b.sphere(.02,y*.07,.37,.33,"#111",{ws:4,hs:3});b.cone(.09,.2,0,.17,-.34,g?"#f6f3ea":"#6a4a30",{rx:-2.1,seg:5})},!1));this.ducks.push({m:v,x:d,z:p,rx:x,rz:m,a:T()*6.3,sp:T.range(.15,.3)*(T()<.5?-1:1),acc:0})};for(let d=0;d<4;d++)l(Xe.x-4.5+T.range(-.4,.4),Xe.z+.5,2+d*.25,3+d*.3);for(let d=0;d<4;d++)l(-67.3,-16-d*1.3,.8,4);for(let d=0;d<3;d++)l(-68.5+d*.2,21+d*1.6,.7,2.6);this.fish=Array.from({length:3},()=>{let d=s(qn(e,p=>{p.sphere(.2,0,0,0,"#e8763a",{sz:2,sx:.55,b:"gloss"}),p.tris([[0,0,-.34],[0,.22,-.62],[0,-.22,-.62]],"#f09a50",{b:"gloss"}),p.tris([[0,0,-.34],[0,-.22,-.62],[0,.22,-.62]],"#f09a50",{b:"gloss"})},!1));return d.visible=!1,{m:d,t:-1,wait:T.range(1,8)}});let a=new sn(.16,.2);a.translate(.09,0,0),a.rotateX(-Math.PI/2),this.wingsMesh=new kn(a,new We({side:Be,roughness:.6}),60),this.wingsMesh.frustumCulled=!1;let c=[[-60,24],[-46,-10],[34,-12],[55,-31],[-20,22],[70,-16],[-35,14],[20,-38]];this.flies=Array.from({length:30},(d,p)=>{let[x,m]=c[p%c.length],g=new pt(T.pick(["#ffd23a","#ff7ab0","#ffffff","#7ac8ff","#ff9a3a"]));return this.wingsMesh.setColorAt(p*2,g),this.wingsMesh.setColorAt(p*2+1,g),{x:x+T.range(-3,3),z:m+T.range(-3,3),ph:T()*30}}),this.group.add(this.wingsMesh),this.d=new Le;let h=n.buffalo,u=s(new Ae);u.add(qn(e,d=>{d.sphere(.7,0,.85,0,"#4a4440",{sz:1.6,sy:.9});for(let p of[-.38,.38])for(let x of[-.65,.65])d.cyl(.13,.1,.8,7,p,.35,x,"#3c3734");d.rod([0,1.1,-1.05],[.1,.4,-1.3],.045,"#2c2825")}));let f=qn(e,d=>{d.sphere(.36,0,0,.3,"#4a4440",{sz:1.3,sy:.85}),d.box(.34,.24,.24,0,-.1,.74,"#5c534c");for(let p of[-1,1])d.torus(.42,.07,p*.45,.3,.2,"#cdbf9e",{rx:Math.PI/2,arc:Math.PI*.8,rz:p>0?-.4:1.2}),d.sphere(.04,p*.2,.08,.68,"#110e0c",{ws:5,hs:4}),d.sphere(.14,p*.42,.05,.14,"#4a4440",{sy:.45})});f.position.set(0,1.15,.85),u.add(f),u.position.set(h.x,-.1,h.z),u.rotation.y=.9,this.buffalo=f}scatter(){if(this.flight>=0)return!1;this.flight=0;for(let t of this.pigeons)t.delay=T()*.7;return!0}pokeCat(t){let e=this.cats[t];return e&&(e.wake=4),!!e}update(t,e,n,s,r){for(let a of this.egrets){a.a+=a.sp*e;let c=a.cx+Math.cos(a.a)*a.rx,h=a.cz+Math.sin(a.a)*a.rz,u=a.h+Math.sin(a.a*2.3+a.ph)*1.6+1,f=-Math.sin(a.a)*a.rx,d=Math.cos(a.a)*a.rz;a.m.position.set(c+a.off*1.1,u,h+a.off*.9),a.m.rotation.set(-Math.cos(a.a*2.3+a.ph)*.1,Math.atan2(f,d),-.12,"YXZ");let x=Math.sin(t*.5+a.ph)>.55?.12:Math.sin(t*7+a.ph)*.65;a.m.userData.wings[0].rotation.z=-x,a.m.userData.wings[1].rotation.z=x}for(let a of this.waders){let c=Math.max(0,Math.sin(t*.6+a.ph)-.6)*2.5;a.m.rotation.set(c*.6,a.heading+Math.sin(t*.13+a.ph)*.8,0,"YXZ"),c>.95&&T()<e*1.5&&s.spawn(a.m.position.x+Math.sin(a.m.rotation.y),xe+.02,a.m.position.z+Math.cos(a.m.rotation.y),.4)}this.nextFlight-=e,this.nextFlight<=0&&(this.scatter(),this.nextFlight=T.range(30,55)),this.flight>=0&&(this.flight+=e);let o=!1;this.pigeons.forEach((a,c)=>{let h=a.m,f=this.flight>=0?he((this.flight-a.delay)/8,0,1):0;if(f>0&&f<1){o=!0;let d=Math.sin(f*Math.PI),p=f*Math.PI*4+c*.16,x=Math.min(1,d*2.2),m=-30+Math.cos(p)*(10+c%5),g=-20+Math.sin(p)*(8+c%3),v=a.home.x*(1-x)+m*x,b=a.home.z*(1-x)+g*x;h.rotation.set(0,Math.atan2(v-h.position.x,b-h.position.z),0),h.position.set(v,.2+d*(11+c%4),b);let y=Math.sin(t*19+c)*.9;h.userData.wings[0].rotation.z=-y,h.userData.wings[1].rotation.z=y,h.userData.wings.forEach(S=>S.scale.set(1,1,1))}else{let d=a.tx-a.x,p=a.tz-a.z,x=Math.hypot(d,p);x<.1?T()<e*.4&&(a.tx=a.home.x+T.range(-1.4,1.4),a.tz=a.home.z+T.range(-1.4,1.4)):(a.x+=d/x*e*.7,a.z+=p/x*e*.7,a.heading=Math.atan2(d,p));let m=x<.1?Math.max(0,Math.sin(t*6+a.ph))*.6:0;h.position.set(a.x,.22,a.z),h.rotation.set(m,a.heading,0,"YXZ"),h.userData.wings.forEach((g,v)=>{g.scale.set(.2,1,.9),g.rotation.z=v?-.1:.1})}}),this.flight>9&&!o&&(this.flight=-1);for(let a of this.cats){a.wake=Math.max(0,a.wake-e);let c=a.wake>0||!a.sleep;a.head.position.y+=((c?.52:.24)-a.head.position.y)*Math.min(1,e*6),a.head.rotation.y=c?Math.sin(t*1.7)*.6:.3,a.head.rotation.z=c?0:.28,a.tail.rotation.y=Math.sin(t*(c?5:1.1)+a.base)*(c?.7:.18);let h=a.wake>3.2?Math.sin((4-a.wake)/.8*Math.PI)*1.1:0;a.g.position.y=a.base+h,a.g.children[0].scale.y=1+(c?0:Math.sin(t*2.2+a.base)*.05)}for(let a of this.dogs){a.s+=a.speed*e;let c=a.path.at(a.s);a.g.position.set(c.x,Math.max(0,_e(c.x,c.z))+Math.abs(Math.sin(a.s*6))*.04,c.z),a.g.rotation.y=Math.atan2(c.tx,c.tz),a.legs.forEach((h,u)=>h.rotation.x=Math.sin(a.s*6+(u%3?Math.PI:0))*.55)}for(let a of this.ducks){a.a+=a.sp*e;let c=a.x+Math.cos(a.a)*a.rx,h=a.z+Math.sin(a.a)*a.rz,u=-Math.sin(a.a)*a.rx*a.sp,f=Math.cos(a.a)*a.rz*a.sp,d=He(c,h)<0;d&&a.m.position.set(c,xe+Math.sin(t*3+a.a*9)*.025,h),a.m.visible=d||a.m.position.x!==0,a.m.rotation.y=Math.atan2(u,f),a.acc+=e,a.acc>.6&&d&&(a.acc=0,s.spawn(c-u,xe+.02,h-f,.28))}for(let a of this.fish){if(a.t<0){if(a.wait-=e,a.wait<=0){for(let h=0;h<20;h++){let u=T()<.2?Xe.x+T.range(-7,-3):T.range(-78,50),f=u>38&&u<45?Xe.z+T.range(-4,4):T.range(45,66);if(He(u,f)<-1){Object.assign(a,{t:0,x:u,z:f,a:T()*6.3}),s.spawn(u,xe+.02,f,.6);break}}a.wait=T.range(3,10)}continue}a.t+=e/.9;let c=a.t;a.m.visible=c<1,a.m.position.set(a.x+Math.sin(a.a)*c*2.2,xe+Math.sin(c*Math.PI)*1.5-.15,a.z+Math.cos(a.a)*c*2.2),a.m.rotation.set(-Math.cos(c*Math.PI)*1.1,a.a,Math.sin(c*9)*.3,"YXZ"),c>=1&&(s.spawn(a.m.position.x,xe+.02,a.m.position.z,.7),a.t=-1)}let l=n<.45;if(this.wingsMesh.visible=l,l){let a=this.d;this.flies.forEach((c,h)=>{let u=c.x+Math.sin(t*.5+c.ph)*2*r+Math.sin(t*1.3+c.ph*2)*.5,f=c.z+Math.cos(t*.37+c.ph)*2,d=1.1+Math.sin(t*2.3+c.ph)*.4+Math.abs(Math.sin(t*9+c.ph))*.08,p=Math.sin(t*16+c.ph)*1,x=t*.4+c.ph;for(let m=0;m<2;m++)a.position.set(u,d,f),a.rotation.set(0,x+m*Math.PI,p,"YXZ"),a.updateMatrix(),this.wingsMesh.setMatrixAt(h*2+m,a.matrix)}),this.wingsMesh.instanceMatrix.needsUpdate=!0}this.buffalo.rotation.x=.25+Math.max(-.1,Math.sin(t*.4))*.45,this.buffalo.rotation.y=Math.sin(t*.17)*.3}};var os=class{constructor(t,{additive:e=!1}={}){this.n=t,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t);let n=new ge;n.setAttribute("position",new fe(this.pos,3).setUsage(Sr)),n.setAttribute("aColor",new fe(this.col,4).setUsage(Sr)),n.setAttribute("aSize",new fe(this.size,1).setUsage(Sr)),this.mat=new $e({uniforms:{uScale:{value:800}},vertexShader:`attribute vec4 aColor; attribute float aSize; uniform float uScale; varying vec4 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv;
        gl_PointSize = aSize * uScale / max(1.0, -mv.z); }`,fragmentShader:`varying vec4 vC; void main(){ vec2 p = gl_PointCoord*2.0-1.0; float d = dot(p,p);
        if (d>1.0) discard; float a = (1.0-d); a*=a; gl_FragColor = vec4(vC.rgb, vC.a*a); }`,transparent:!0,depthWrite:!1,blending:e?si:Ki}),this.mesh=new ao(n,this.mat),this.mesh.frustumCulled=!1}set(t,e,n,s,r,o,l,a,c){this.pos[t*3]=e,this.pos[t*3+1]=n,this.pos[t*3+2]=s,this.size[t]=r,this.col[t*4]=o,this.col[t*4+1]=l,this.col[t*4+2]=a,this.col[t*4+3]=c}commit(){let t=this.mesh.geometry.attributes;t.position.needsUpdate=t.aColor.needsUpdate=t.aSize.needsUpdate=!0}},Kc=class{constructor(t,e){this.emitters=e,this.n=700,this.pts=new os(this.n),this.p=Array.from({length:this.n},()=>({life:0,age:1})),this.cursor=0,this.acc=e.map(()=>T()),t.add(this.pts.mesh),this.boost=e.map(()=>0)}spawn(t,e,n,s,r=3.5,o=.75){let l=this.p[this.cursor];this.cursor=(this.cursor+1)%this.n,Object.assign(l,{x:t+T.range(-.15,.15)*s,y:e,z:n+T.range(-.15,.15)*s,size:s,life:r,age:0,rise:o,w:T()*6})}update(t,e,n){this.emitters.forEach((r,o)=>{for(this.boost[o]=Math.max(0,this.boost[o]-e),this.acc[o]+=e*r.rate*6*(this.boost[o]>0?5:1);this.acc[o]>=1;)this.acc[o]-=1,this.spawn(r.x,r.y,r.z,r.size,r.life??T.range(3,4.6),r.rise)});let s=.55+.45*n;for(let r=0;r<this.n;r++){let o=this.p[r];if(o.age>=o.life){this.pts.set(r,0,-100,0,0,0,0,0,0);continue}o.age+=e,o.y+=o.rise*e,o.x+=(Math.sin(t*.9+o.w+o.y)*.25+.3)*e,o.z+=Math.cos(t*.7+o.w)*.14*e;let l=o.age/o.life,a=Math.sin(Math.min(1,l*3.5)*Math.PI*.5)*(1-l)*.34;this.pts.set(r,o.x,o.y,o.z,o.size*(.35+l*1.5),s,s,s*1.03,a)}this.pts.commit()}},jc=class{constructor(t,e,n=1100){this.crowns=e;let s=new sn(.22,.11,2,1),r=s.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,Math.abs(r.getX(a))*.4);s.computeVertexNormals();let o=new We({color:"#ffffff",side:Be,roughness:.7,emissive:"#4a0802",emissiveIntensity:.6});this.mesh=new kn(s,o,n),this.mesh.frustumCulled=!1;let l=new pt;this.p=[];for(let a=0;a<n;a++)this.mesh.setColorAt(a,l.set(T.pick(["#f0341c","#ff5126","#d81f14","#ff6a3a"]))),this.p.push(this.make(!0));t.add(this.mesh),this.d=new Le,this.gust=0}make(t){let e=T.pick(this.crowns),n=T()*6.283,s=Math.sqrt(T())*e.r,r=e.x+Math.cos(n)*s,o=e.z+Math.sin(n)*s,l=Math.max(He(r,o)<0?xe:_e(r,o),xe)+.06+T()*.04,a={x:r,y:e.y+T.range(-.8,.6),z:o,ground:l,ph:T()*6.3,spin:T.range(1,3),rest:0,fall:T.range(.35,.75)};return t&&(a.y=l+T()*(a.y-l),T()<.45&&(a.y=l,a.x+=T.range(-1.5,2.5),a.rest=T.range(2,30),a.ground=Math.max(He(a.x,a.z)<0?xe:_e(a.x,a.z),xe)+.07,a.y=a.ground)),a}update(t,e,n){let s=this.d;this.gust=Math.max(0,this.gust-e);let r=(.35+.25*Math.sin(t*.4))*n+this.gust*1.5;for(let o=0;o<this.p.length;o++){let l=this.p[o];l.y<=l.ground+.01&&l.rest>0?(l.rest-=e,s.position.set(l.x,l.y,l.z),s.rotation.set(-Math.PI/2,0,l.ph),l.rest<=0&&(l=this.p[o]=this.make(!1))):(l.y-=l.fall*e,l.x+=(r+Math.sin(t*2+l.ph)*.5)*e,l.z+=Math.cos(t*1.6+l.ph)*.35*e,l.y<=l.ground&&(l.y=l.ground,l.rest||(l.rest=T.range(4,22))),s.position.set(l.x,l.y,l.z),s.rotation.set(t*l.spin+l.ph,l.ph+t*.7,Math.sin(t*3+l.ph))),s.updateMatrix(),this.mesh.setMatrixAt(o,s.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}},Qc=class{constructor(t){this.mat=new $e({uniforms:{uColor:{value:new pt("#ffffff")},uShade:{value:new pt("#aab4d0")},uOpacity:{value:.75},uSun:{value:new U(0,1,0)}},vertexShader:`varying vec3 vN; varying vec3 vV; void main(){ vec4 wp = modelMatrix*instanceMatrix*vec4(position,1.0);
        vN = normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); vV = cameraPosition - wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }`,fragmentShader:`uniform vec3 uColor, uShade, uSun; uniform float uOpacity; varying vec3 vN; varying vec3 vV;
        void main(){ vec3 n = normalize(vN); float f = max(dot(n, normalize(vV)), 0.0);
          float soft = smoothstep(0.05, 0.85, f);
          vec3 c = mix(uShade, uColor, smoothstep(-0.6, 0.8, dot(n, uSun)*0.5 + n.y*0.6));
          float near = smoothstep(14.0, 45.0, length(vV));
          gl_FragColor = vec4(c, soft*uOpacity*near); }`,transparent:!0,depthWrite:!1});let e=new vs(1,3);this.clouds=[],[[-70,25,-56],[-22,30,-64],[16,23,-52],[56,33,-60],[84,27,-34],[-86,29,-4],[30,40,-66],[-48,19,-60],[70,22,44]].forEach(([s,r,o],l)=>{let a=l===8?8:15,c=new kn(e,this.mat,a),h=new Le,u=l===7||l===8?.6:1;for(let f=0;f<a;f++){let d=f/(a-1)*2-1,p=(1-Math.abs(d)*.6)*T.range(1.6,3)*u;h.position.set(d*7*u+T.range(-1,1),T.range(-.3,.8)*p*.5,T.range(-2.2,2.2)*u),h.scale.set(p,p*.66,p),h.updateMatrix(),c.setMatrixAt(f,h.matrix)}c.position.set(s,r,o),c.userData={speed:T.range(.25,.6),y:r},c.frustumCulled=!1,c.renderOrder=5,t.add(c),this.clouds.push(c)})}update(t,e){for(let n of this.clouds)n.position.x+=n.userData.speed*e,n.position.x>Ut+22&&(n.position.x=-Ut-22),n.position.y=n.userData.y+Math.sin(t*.2+n.userData.speed*20)*.6}},th=class{constructor(t){this.n=2600,this.pos=new Float32Array(this.n*6),this.d=[];for(let n=0;n<this.n;n++)this.d.push([T.range(-Ut,Ut),T.range(0,45),T.range(-Xt,Xt),T.range(28,40)]);let e=new ge;e.setAttribute("position",new fe(this.pos,3).setUsage(Sr)),this.mat=new dr({color:"#cfe0f4",transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new oo(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.amount=0,this.acc=0,t.add(this.mesh)}update(t,e,n,s){if(this.amount=he(this.amount+(n?e:-e)*.7,0,1),this.mesh.visible=this.amount>.01,this.mat.opacity=this.amount*.42,!!this.mesh.visible){for(let r=0;r<this.n;r++){let o=this.d[r];o[1]-=o[3]*e,o[0]+=3*e,o[1]<0&&(o[1]+=45,o[0]=T.range(-Ut,Ut)),this.pos.set([o[0],o[1],o[2],o[0]-.09,o[1]+1.1,o[2]],r*6)}for(this.mesh.geometry.attributes.position.needsUpdate=!0,this.acc+=e*60*this.amount;this.acc>1;){this.acc-=1;for(let r=0;r<8;r++){let o=T.range(-Ut+1,Ut-1),l=T.range(-40,Xt-1);if(He(o,l)<-.5){s.spawn(o,xe+.02,l,.3);break}}}}}},eh=class{constructor(t,e=420){let n=new Ms(.82,1,24);n.rotateX(-Math.PI/2),this.mesh=new kn(n,new ni({transparent:!0,blending:si,depthWrite:!1,opacity:1}),e),this.mesh.frustumCulled=!1,this.n=e,this.p=Array.from({length:e},()=>({age:9,life:1})),this.cursor=0,this.d=new Le,this.col=new pt;for(let s=0;s<e;s++)this.d.scale.set(0,0,0),this.d.updateMatrix(),this.mesh.setMatrixAt(s,this.d.matrix),this.mesh.setColorAt(s,this.col.setRGB(0,0,0));t.add(this.mesh)}spawn(t,e,n,s=1){let r=this.p[this.cursor];this.cursor=(this.cursor+1)%this.n,Object.assign(r,{x:t,y:e,z:n,s,age:0,life:1.1+s*.9})}update(t,e){for(let n=0;n<this.n;n++){let s=this.p[n];if(s.age>=s.life)continue;s.age+=t;let r=Math.min(1,s.age/s.life),o=s.s*(.35+r*2.1);this.d.position.set(s.x,s.y,s.z),this.d.scale.setScalar(r>=1?0:o),this.d.updateMatrix(),this.mesh.setMatrixAt(n,this.d.matrix);let l=(1-r)*.2*(.25+.75*e);this.mesh.setColorAt(n,this.col.setRGB(l,l*1.05,l*1.1))}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}},nh=class{constructor(t){this.pts=new os(260,{additive:!0}),this.f=[];let e=[[47,-20,14],[-66,-10,8],[-64,-44,8],[-20,-48,20],[30,-48,18],[-46,-31,6],[59,-29,8],[-69,20,6]];for(let n=0;n<260;n++){let[s,r,o]=e[n%e.length],l=s+T.range(-o,o),a=r+T.range(-o,o)*.7;this.f.push({x:l,z:a,y:Math.max(_e(l,a),0)+T.range(.4,3),ph:T()*20,sp:T.range(.4,1.1)})}t.add(this.pts.mesh)}update(t,e){this.pts.mesh.visible=e>.3,this.pts.mesh.visible&&(this.f.forEach((n,s)=>{let r=Math.max(0,Math.sin(t*n.sp*2+n.ph*3));this.pts.set(s,n.x+Math.sin(t*n.sp*.6+n.ph)*1.4,n.y+Math.sin(t*n.sp+n.ph*2)*.5,n.z+Math.cos(t*n.sp*.5+n.ph)*1.4,.34,2.2,2.6,.7,r*e)}),this.pts.commit())}},ih=class{constructor(t,e){this.n=4200,this.pts=new os(this.n,{additive:!0}),this.p=Array.from({length:this.n},()=>({age:9,life:1})),this.cursor=0,this.rockets=[],this.acc=0,this.sound=e,t.add(this.pts.mesh)}launch(t=T.range(-70,45),e=T.range(50,68)){this.rockets.push({x:t,z:e,y:0,vy:T.range(24,31),t:T.range(.9,1.35),color:new pt().setHSL(T.pick([0,.08,.13,.33,.55,.85,.95]),.95,.6),ring:T()<.25})}emit(t,e,n,s,r,o,l,a,c){let h=this.p[this.cursor];this.cursor=(this.cursor+1)%this.n,Object.assign(h,{x:t,y:e,z:n,vx:s,vy:r,vz:o,r:l.r,g:l.g,b:l.b,age:0,life:a,size:c})}burst(t){let n=new pt("#ffd27a"),s=T.range(-.7,.7);for(let r=0;r<170;r++){let o,l,a;if(t.ring){let h=r/170*6.283;o=Math.cos(h),l=Math.sin(h)*Math.cos(s),a=Math.sin(h)*Math.sin(s)}else{let h=T()*2-1,u=T()*6.283,f=Math.sqrt(1-h*h);o=f*Math.cos(u),l=h,a=f*Math.sin(u)}let c=t.ring?14:T.range(7,16);this.emit(t.x,t.y,t.z,o*c,l*c,a*c,r%6===0?n:t.color,T.range(1.3,2.4),T.range(.45,.75))}this.sound?.boom()}update(t,e,n){n&&(this.acc+=e,this.acc>.75&&(this.acc=T.range(0,.3),this.launch()));for(let s=this.rockets.length-1;s>=0;s--){let r=this.rockets[s];r.t-=e,r.y+=r.vy*e,r.vy-=9*e,this.emit(r.x+T.range(-.1,.1),r.y,r.z,0,-1,0,r.color,.35,.5),r.t<=0&&(this.burst(r),this.rockets.splice(s,1))}for(let s=0;s<this.n;s++){let r=this.p[s];if(r.age>=r.life){this.pts.set(s,0,-100,0,0,0,0,0,0);continue}r.age+=e;let o=Math.exp(-e*1.3);r.vx*=o,r.vy=r.vy*o-3.2*e,r.vz*=o,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let l=r.age/r.life,a=(1-l*l)*(l>.7?.6+.4*Math.sin(t*40+s):1),c=Math.min(1,.25+r.age*2.2);this.pts.set(s,r.x,r.y,r.z,r.size*c,r.r*2,r.g*2,r.b*2,a*c)}this.pts.commit()}},sh=class{constructor(t,e=90){let n=new gi(.55,.34,1.05,10,1,!0),s=new ni({color:"#ffffff",side:Be});this.mesh=new kn(n,s,e),this.mesh.frustumCulled=!1,this.p=[],this.d=new Le;let r=new pt;for(let o=0;o<e;o++)this.p.push({alive:!1,delay:T.range(0,30)}),this.d.scale.setScalar(0),this.d.updateMatrix(),this.mesh.setMatrixAt(o,this.d.matrix),r.set(T.pick(["#ff9a3c","#ffb250","#ff7a2a"])).multiplyScalar(2.2),this.mesh.setColorAt(o,r);t.add(this.mesh)}update(t,e,n){this.p.forEach((s,r)=>{if(!s.alive){if(!n||(s.delay-=e,s.delay>0))return;Object.assign(s,{alive:!0,x:T.range(-70,45),z:T.range(34,39),y:.8,vy:T.range(1.1,2.1),ph:T()*6.3,s:T.range(.7,1.15)})}s.y+=s.vy*e,s.x+=Math.sin(t*.3+s.ph)*.5*e+.5*e,s.z-=(.5+Math.cos(t*.23+s.ph)*.4)*e,s.y>60&&(s.alive=!1,s.delay=T.range(0,8)),this.d.position.set(s.x,s.y,s.z),this.d.rotation.set(Math.sin(t+s.ph)*.08,s.ph,Math.cos(t*.8+s.ph)*.08),this.d.scale.setScalar(s.alive?s.s*Math.min(1,s.y/3):0),this.d.updateMatrix(),this.mesh.setMatrixAt(r,this.d.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}},rh=class{constructor(t){let e=Cc("rgba(255,255,255,1)","rgba(190,215,255,0)");this.list=Array.from({length:8},()=>{let n=new ro(new ur({map:e,color:new pt(2.2,2.2,2.5),blending:si,depthWrite:!1}));return n.visible=!1,t.add(n),{s:n,t:0}}),this.i=0}fire(t,e,n){let s=this.list[this.i];this.i=(this.i+1)%this.list.length,s.s.position.set(t,e,n),s.t=.16}update(t){for(let e of this.list)e.t-=t,e.s.visible=e.t>0,e.s.visible&&e.s.scale.setScalar(.85*(e.t/.16)+.15)}},oh=class{constructor(t,e,n,s){this.group=new Ae,this.group.position.copy(n),this.group.rotation.y=s;let r=(o,l)=>{let a=new Re;a.cone(.3,.7,0,.35,0,o,{seg:10,b:"gloss"}),a.sphere(.17,0,.78,0,"#f2cfae",{b:"gloss"}),a.sphere(.02,-.06,.8,.16,"#1a100c"),a.sphere(.02,.06,.8,.16,"#1a100c"),a.cyl(.16,.19,.12,8,0,.94,0,l,{b:"metal"}),a.sphere(.06,0,1.06,0,"#e8352a",{b:"gloss"});for(let h of[-1,1])a.rod([h*.12,.55,0],[h*.38,.5,.14],.065,o,{b:"gloss"}),a.rod([h*.14,.98,0],[h*.34,1.28,-.05],.015,l,{b:"metal"});a.rod([.38,.5,.14],[.62,.9,.2],.022,"#d8dde2",{b:"metal"});let c=a.build(e,{cast:!1});return this.group.add(c),c};this.a=r("#e0351f","#e8b92f"),this.b=r("#1f8a6a","#d8d8dc"),t.add(this.group)}update(t){let e=t*.32%3,n=e>2?Math.sin((e-2)*Math.PI):0,s=(r,o,l)=>{r.position.set(o*(.85-n*.45)+Math.sin(t*1.7+l)*.22,Math.abs(Math.sin(t*5+l))*.09+(n>.6?.18*Math.abs(Math.sin(t*11+l)):0),0),r.rotation.set(Math.max(0,Math.sin(t*.9+l*2)-.6)*.7,-o*(.4+n*.9)+Math.sin(t*1.3+l)*.25,Math.sin(t*3.1+l)*.14)};s(this.a,-1,0),s(this.b,1,2.1)}},ah=class{constructor(t,e){this.origin=e.clone(),this.N=420,this.extra=260,this.pts=new os(this.N+this.extra),this.pts.mesh.visible=!1,this.pts.mesh.renderOrder=8,t.add(this.pts.mesh);let n=this.origin;this.curve=new mr([n,[n.x+4,n.y+12,n.z-2],[n.x+22,26,n.z+14],[-52,34,44],[-8,26,28],[36,34,34],[68,38,0],[32,40,-34],[-16,36,-30],[-56,34,-22],[-84,40,6],[-104,34,36],[n.x,n.y+34,n.z],[n.x,n.y+48,n.z]].map(s=>Array.isArray(s)?new U(...s):s.clone()),!1,"centripetal"),this.len=this.curve.getLength(),this.t=-1,this.a=new U,this.tan=new U}start(){return this.t>=0?!1:(this.t=0,this.pts.mesh.visible=!0,!0)}update(t,e,n){if(this.t<0)return;this.t+=e;let s=this.t*26,r=62,o=.72+.28*n,l=(S,M)=>{let _=he(S/this.len,0,1);this.curve.getPointAt(_,M),this.curve.getTangentAt(_,this.tan);let E=-this.tan.z,D=this.tan.x,A=Math.sin(S*.28-this.t*5)*2.2;return M.x+=E*A,M.z+=D*A,M.y+=Math.cos(S*.23-this.t*4)*1.2,M},a=he((this.len+r-s)/60,0,1);for(let S=0;S<this.N;S++){let M=S/this.N,_=s-M*r;if(_<0||_>this.len){this.pts.set(S,0,-100,0,0,0,0,0,0);continue}l(_,this.a);let E=M<.1?.7+M*3:1-(M-.1)*.85;if(S%7===0)this.pts.set(S,this.a.x,this.a.y+1.45*E,this.a.z,1.25*E,2.1*o,1.35*o,.4*o,.95*a);else{let D=1+.3*Math.sin((s-_)*2.1),A=.86+.14*Math.sin((s-_)*2.1);this.pts.set(S,this.a.x,this.a.y,this.a.z,2.55*E*D,o*A*.88,o*A,o*A*.95,(.6-M*.3)*a)}}let c=this.N,h=this.N+this.extra,u=[2.3*o,1.45*o,.4*o],f=[o,o,o],d=(S,M,_)=>{let E=l(he(S,0,this.len),new U),D=l(he(S-3,0,this.len),new U);return M.copy(E).sub(D).normalize(),_.set(-M.z,0,M.x).normalize(),E},p=new U,x=new U,m=(S,M,_,E,D,A,I)=>{c<h&&this.pts.set(c++,S.x+p.x*M+x.x*E,S.y+p.y*M+_,S.z+p.z*M+x.z*E,D,A[0],A[1],A[2],I*a)};[.2,.6].forEach((S,M)=>{let _=s-S*r;if(_<0||_>this.len)return;let E=d(_,p,x);for(let D of[-1,1]){let A=Math.sin(this.t*7+M*2+D)*.9;for(let I=1;I<=7;I++){let N=I/7;m(E,A*N*N,-N*2.6,D*(.9+N*2),1.25-N*.45,f,.8)}for(let I of[-.6,0,.6])m(E,A+.7,-3.1,D*(2.9+I),.55,u,1)}});let g=s-r;if(g>0&&g<this.len){let S=d(g,p,x);for(let M=0;M<7;M++)for(let _=1;_<=4;_++)m(S,-_*.9,Math.sin(M+this.t*6)*_*.35,(M-3)*_*.3,1.2-_*.2,u,.8)}let v=d(he(s,0,this.len),p,x),b=1.55,y=(S,M,_,E,D,A)=>m(v,S*b,M*b,_*b,E*b,D,A);for(let S=0;S<22;S++){let M=S/22*Math.PI*2,_=Math.sin(t*9+S*1.7)*.25;y(-1.3-S%3*.55,Math.sin(M)*1.5+_,Math.cos(M)*1.5,1.15,u,.75)}y(0,0,0,3.5,f,.95),y(1.2,.05,0,2.6,f,.95),y(2.3,-.05,0,1.9,f,.95),y(3,.15,0,1,u,1),y(1.3,-1,0,1.3,f,.9),y(2.2,-1.15,0,.9,f,.9),y(3.6+Math.sin(t*3)*.3,-.7,0,.9,[2.6*o,.9*o,.5*o],1);for(let S of[-1,1]){y(1,.85,S*.75,.95,[1.9,.14,.08],1);for(let M=1;M<10;M++)y(.3-M*.45,1+M*.36,S*(.7+M*.16),.75-M*.04,u,1);for(let M=1;M<4;M++)y(-1-M*.3,2.1+M*.5,S*(1.2+M*.02),.45,u,1);for(let M=1;M<14;M++)y(2.7-M*.45,-.2+Math.sin(t*6+M*.55)*M*.08,S*(.6+M*.27),.55-M*.025,u,.9)}for(;c<h;)this.pts.set(c++,0,-100,0,0,0,0,0,0);this.pts.commit(),s>this.len+r&&(this.t=-1,this.pts.mesh.visible=!1)}};var Zp=i=>293.66*Math.pow(2,i/12),lh=[0,2,4,7,9,12,14,16,19,21],ch=class{constructor(){this.on=!1,this.ctx=null,this.night=0,this.rain=0}async toggle(){return this.ctx||this.build(),this.on=!this.on,this.on&&await this.ctx.resume(),this.master.gain.setTargetAtTime(this.on?.7:0,this.ctx.currentTime,.25),this.on}build(){let t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=0,this.master.connect(e.destination);let n=e.sampleRate*2.2,s=e.createBuffer(2,n,e.sampleRate);for(let c=0;c<2;c++){let h=s.getChannelData(c);for(let u=0;u<n;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/n,2.8)}this.reverb=e.createConvolver(),this.reverb.buffer=s;let r=e.createGain();r.gain.value=.3,this.reverb.connect(r).connect(this.master);let o=e.createBuffer(1,e.sampleRate*3,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noise=o;let a=(c,h,u,f,d)=>{let p=e.createBufferSource();p.buffer=o,p.loop=!0;let x=e.createBiquadFilter();x.type=h,x.frequency.value=c;let m=e.createGain();if(m.gain.value=u,p.connect(x).connect(m).connect(this.master),f){let g=e.createOscillator();g.frequency.value=f;let v=e.createGain();v.gain.value=d,g.connect(v).connect(m.gain),g.start()}return p.start(),m};a(420,"lowpass",.09,.13,.055),this.rainGain=a(2600,"highpass",0,0,0),this.plucks=new Map,this.nextPhrase=0,this.nextBird=0,this.nextChirp=0,this.last=4,this.timer=setInterval(()=>this.schedule(),200)}out(t,e=1){let n=this.ctx.createGain();n.gain.value=e,t.connect(n).connect(this.master),t.connect(this.reverb)}pluckBuffer(t){let e=this.plucks.get(t);if(e)return e;let n=this.ctx.sampleRate,s=Math.floor(n*1.8);e=this.ctx.createBuffer(1,s,n);let r=e.getChannelData(0),o=Math.max(2,Math.round(n/t)),l=new Float32Array(o);for(let a=0;a<o;a++)l[a]=Math.random()*2-1;for(let a=0;a<s;a++){let c=a%o,h=l[c];l[c]=(h+l[(c+1)%o])*.4975,r[a]=h*(1-a/s)}return this.plucks.set(t,e),e}pluck(t,e,n){let s=this.ctx.createBufferSource();s.buffer=this.pluckBuffer(t);let r=this.ctx.createGain();r.gain.value=n,s.connect(r),this.out(r,.8),s.start(e)}flute(t,e,n,s){let r=this.ctx,o=r.createOscillator();o.type="triangle",o.frequency.setValueAtTime(t*.985,e),o.frequency.linearRampToValueAtTime(t,e+.18);let l=r.createOscillator();l.frequency.value=5.2;let a=r.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(t*.012,e+n*.6),l.connect(a).connect(o.frequency);let c=r.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+.22),c.gain.setValueAtTime(s,e+n-.3),c.gain.linearRampToValueAtTime(0,e+n);let h=r.createBiquadFilter();h.type="lowpass",h.frequency.value=1700,o.connect(h).connect(c),this.out(c,.6),o.start(e),l.start(e),o.stop(e+n+.05),l.stop(e+n+.05)}tone(t,e,n,s,r="sine",o=0){let l=this.ctx,a=l.createOscillator();a.type=r,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(t*o,e+n);let c=l.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(s,e+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(c),this.out(c,.8),a.start(e),a.stop(e+n+.05)}schedule(){if(!this.on||!this.ctx)return;let t=this.ctx.currentTime;if(this.rainGain.gain.setTargetAtTime(this.rain*.12,t,.3),t>this.nextPhrase){let e=t+.1,n=4+Math.floor(Math.random()*4);for(let s=0;s<n;s++){this.last=Math.max(0,Math.min(lh.length-1,this.last+Math.floor(Math.random()*5)-2));let r=[.6,.9,1.2,1.8][Math.floor(Math.random()*4)],o=Zp(lh[this.last]);if(this.flute(o,e,r*1.05,.05),this.pluck(o/2,e,.16),r>.8&&this.pluck(o,e+r*.5,.09),r>1.5)for(let l=0;l<4;l++)this.pluck(o,e+r*.68+l*.09,.05);s%3===0&&this.tone(1900,e,.05,.035,"square"),e+=r}this.nextPhrase=e+1.5+Math.random()*3}if(this.night<.4&&this.rain<.5&&t>this.nextBird){let e=2200+Math.random()*1600;for(let n=0;n<2+Math.random()*4;n++)this.tone(e*(1+Math.random()*.2),t+n*.11,.08,.02,"sine",1.35);this.nextBird=t+1+Math.random()*4}if(this.night>.6&&t>this.nextChirp){for(let e=0;e<3;e++)this.tone(4300,t+e*.055,.035,.012);this.nextChirp=t+.35+Math.random()*.5}}bell(t=1){if(!this.on)return;let e=this.ctx.currentTime;for(let n=0;n<5;n++){let s=Zp(lh[n*3%lh.length])*3*t,r=e+n*.16+Math.random()*.05;this.tone(s,r,2.2,.055),this.tone(s*2.76,r,.8,.018)}}gong(){if(!this.on)return;let t=this.ctx.currentTime;for(let[e,n]of[[110,.22],[164,.11],[233,.07],[347,.04]])this.tone(e,t,3.4,n,"sine",.985)}blip(t=660){if(!this.on)return;let e=this.ctx.currentTime;this.tone(t,e,.14,.08,"triangle",1.5)}meow(){this.on&&this.tone(780,this.ctx.currentTime,.45,.09,"sawtooth",.6)}boom(){if(!this.on)return;let t=this.ctx,e=t.currentTime+.05,n=t.createBufferSource();n.buffer=this.noise;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(2400,e),s.frequency.exponentialRampToValueAtTime(120,e+1.1);let r=t.createGain();r.gain.setValueAtTime(.28,e),r.gain.exponentialRampToValueAtTime(.001,e+1.3),n.connect(s).connect(r),this.out(r),n.start(e),n.stop(e+1.4),this.tone(70,e,.5,.2,"sine",.5)}};var $p={type:"change"},Af={type:"start"},Kp={type:"end"},hh=new Pi,Jp=new Mn,t2=Math.cos(70*wr.DEG2RAD),Qe=new U,Cn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tf=1e-6,uh=class extends Po{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ze,this._lastTargetPosition=new U,this._quat=new Ze().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vr,this._sphericalDelta=new vr,this._scale=1,this._panOffset=new U,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new U,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=n2.bind(this),this._onPointerDown=e2.bind(this),this._onPointerUp=i2.bind(this),this._onContextMenu=h2.bind(this),this._onMouseWheel=o2.bind(this),this._onKeyDown=a2.bind(this),this._onTouchStart=l2.bind(this),this._onTouchMove=c2.bind(this),this._onMouseDown=s2.bind(this),this._onMouseMove=r2.bind(this),this._interceptControlDown=u2.bind(this),this._interceptControlUp=f2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent($p),this.update(),this.state=Me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Qe.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hh.origin.copy(this.object.position),hh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hh.direction))<t2?this.object.lookAt(this.target):(Jp.setFromNormalAndCoplanarPoint(this.object.up,this.target),hh.intersectPlane(Jp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tf||this._lastTargetPosition.distanceToSquared(this.target)>Tf?(this.dispatchEvent($p),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qe.copy(s).sub(this.target);let r=Qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function e2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function n2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function i2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kp),this.state=Me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function s2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case Zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case Zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Af)}function r2(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function o2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(Af),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kp))}function a2(i){this.enabled!==!1&&this._handleKeyDown(i)}function l2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1){this.state=Me.NONE;break}this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1){this.state=Me.NONE;break}this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Af)}function c2(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function h2(i){this.enabled!==!1&&i.preventDefault()}function u2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function f2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var as={pos:[-88,116,176],target:[0,-7,1]},fh=class{constructor(t,e){this.camera=t;let n=this.controls=new uh(t,e);n.enableDamping=!0,n.dampingFactor=.07,n.minDistance=6,n.maxDistance=700,n.maxPolarAngle=Math.PI*.475,n.screenSpacePanning=!1,n.zoomToCursor=!0,n.rotateSpeed=.7,n.target.fromArray(as.target),t.position.fromArray(as.pos),this.flight=null,this.mode="orbit",this.onMode=null,this.keys=new Set,this.idle=0,e.addEventListener("pointerdown",()=>this.userTook()),e.addEventListener("wheel",()=>this.userTook(),{passive:!0}),window.addEventListener("keydown",s=>{s.target instanceof HTMLInputElement||/^(Arrow|Key[WASDQE]$)/.test(s.code)&&!s.metaKey&&!s.ctrlKey&&(this.keys.add(s.code),this.userTook(),s.code.startsWith("Arrow")&&s.preventDefault())}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>this.keys.clear())}userTook(){this.idle=0,this.flight&&(this.flight=null),this.mode!=="orbit"&&this.setMode("orbit")}setMode(t,e){this.mode=t,this.data=e,this.flight=null,this.controls.enabled=!0,this.tourIndex=-1,this.tourWait=0,this.followInit=!1,this.controls.minDistance=t==="ride"||t==="egret"?.1:6,this.onMode?.(t)}fly(t,e,n=2.2){this.flight={t:0,dur:n,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:new U(...t),t1:new U(...e)}}home(t=2){this.setMode("orbit");let e=this.camera.aspect,n=as.pos;if(e<1){let s=305/e;n=[-.3*s,.72*s,.63*s].map((r,o)=>as.target[o]+r)}else e<1.25&&(n=as.pos.map((s,r)=>as.target[r]+(s-as.target[r])*(1.25/e)));this.fly(n,as.target,t)}update(t,e,n){let s=this.controls;if(this.mode==="tour"&&this.tour(t,n),this.mode==="ride"||this.mode==="egret"){this.follow(t,n);return}if(this.flight){let r=this.flight;r.t+=t/r.dur;let o=je(0,1,r.t);this.camera.position.lerpVectors(r.p0,r.p1,o),s.target.lerpVectors(r.t0,r.t1,o),this.camera.position.y+=Math.sin(Math.PI*he(r.t,0,1))*Math.min(18,r.p0.distanceTo(r.p1)*.12),r.t>=1&&(this.flight=null)}else if(this.keys.size){let r=new U().subVectors(s.target,this.camera.position);r.y=0,r.normalize();let o=new U(-r.z,0,r.x),l=t*this.camera.position.distanceTo(s.target)*.55,a=new U,c=this.keys;if((c.has("KeyW")||c.has("ArrowUp"))&&a.add(r),(c.has("KeyS")||c.has("ArrowDown"))&&a.sub(r),(c.has("KeyD")||c.has("ArrowRight"))&&a.add(o),(c.has("KeyA")||c.has("ArrowLeft"))&&a.sub(o),a.multiplyScalar(l),s.target.add(a),this.camera.position.add(a),c.has("KeyQ")||c.has("KeyE")){let h=this.camera.position.clone().sub(s.target);h.applyAxisAngle(new U(0,1,0),(c.has("KeyQ")?-1:1)*t*.9),this.camera.position.copy(s.target).add(h)}}s.target.x=he(s.target.x,-Ut-40,Ut+40),s.target.z=he(s.target.z,-Xt-30,Xt+40),s.target.y=he(s.target.y,-10,40),s.update(t),this.camera.position.y<-7&&(this.camera.position.y=-7)}tour(t,e){let n=e.landmarks;if(!this.flight)if(this.tourWait-=t,this.tourWait<=0){this.tourIndex=(this.tourIndex+1)%n.length;let s=n[this.tourIndex];this.fly(s.view[0],s.view[1],4.2),this.tourWait=6,e.onStop(s)}else{let s=this.controls,r=this.camera.position.clone().sub(s.target);r.applyAxisAngle(new U(0,1,0),t*.055),this.camera.position.copy(s.target).add(r)}}follow(t,e){let n=this.controls,s,r;if(this.mode==="ride"){let l=e.bus.model,a=Math.sin(l.rotation.y),c=Math.cos(l.rotation.y);s=new U(l.position.x-a*8,9.8,l.position.z-c*8),r=new U(l.position.x+a*5,1,l.position.z+c*5)}else{let l=e.egret.m,a=Math.sin(l.rotation.y),c=Math.cos(l.rotation.y);s=new U(l.position.x-a*6,l.position.y+2.4,l.position.z-c*6);let h=new U(e.egret.cx-l.position.x,0,e.egret.cz-l.position.z).normalize();r=new U(l.position.x+a*7,l.position.y-4,l.position.z+c*7).addScaledVector(h,2.5)}let o=this.followInit?1-Math.exp(-t*3.2):.04;this.camera.position.lerp(s,o),n.target.lerp(r,this.followInit?1-Math.exp(-t*6):.08),this.camera.position.distanceTo(s)<3&&(this.followInit=!0),this.camera.lookAt(n.target)}};var Ve=i=>document.querySelector(i);function Rf(i){let t=Math.floor(i)%24,e=Math.floor(i%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}var ea={bells:"Rang the pagoda wind bells",lotus:"Saw the mulberry bloom at night",dragon:"Woke the dragon in the teacup",cat:"Disturbed a sleeping cat",hello:"Said hello to a local",show:"Watched the glove puppets",dance:"Found the chest-slapping dancers",festival:"Lit up a festival night"},dh=class{constructor({landmarks:t,onPreset:e,onTime:n,onToggle:s,onMode:r,onLandmark:o,onHome:l}){this.landmarks=t,this.found=new Set,this.notes=[],this.labelsOn=!0,this.v=new U;let a=Ve("#time");a.addEventListener("input",()=>n(parseFloat(a.value))),this.slider=a,document.querySelectorAll("[data-preset]").forEach(u=>u.addEventListener("click",()=>e(parseFloat(u.dataset.preset)))),document.querySelectorAll("[data-toggle]").forEach(u=>u.addEventListener("click",async()=>{let f=await s(u.dataset.toggle);this.setToggle(u.dataset.toggle,f)})),document.querySelectorAll("[data-mode]").forEach(u=>u.addEventListener("click",()=>r(u.dataset.mode))),Ve("#home").addEventListener("click",l),Ve("#card-close").addEventListener("click",()=>this.hideCard()),Ve("#secrets-btn").addEventListener("click",()=>Ve("#secrets").classList.toggle("open")),Ve("#panel-btn").addEventListener("click",()=>document.body.classList.toggle("panel-hidden")),Ve("#places-btn").addEventListener("click",()=>Ve("#places").classList.toggle("open"));let c=Ve("#places"),h=Ve("#pins");this.pins=t.map(u=>{let f=document.createElement("button");f.innerHTML=`<b lang="zh">${u.zh}</b><span>${u.en}</span>`,f.addEventListener("click",()=>{c.classList.remove("open"),o(u)}),c.appendChild(f);let d=document.createElement("button");return d.className="pin",d.innerHTML=`<i></i><span><b lang="zh">${u.zh}</b><em>${u.en}</em></span>`,d.setAttribute("aria-label",`${u.en}: fly there`),d.addEventListener("click",()=>o(u)),h.appendChild(d),{l:u,el:d,p:new U(...u.at)}}),this.renderSecrets()}setToggle(t,e){let n=document.querySelector(`[data-toggle="${t}"]`);if(n){if(t==="weather"){let s={clear:"☀ Clear",mist:"≋ Sea mist",rain:"☂ Drizzle"};n.textContent=s[e],n.setAttribute("aria-pressed",String(e!=="clear"));return}n.setAttribute("aria-pressed",String(!!e))}}setMode(t){document.querySelectorAll("[data-mode]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.mode===t)))}setTime(t){document.activeElement!==this.slider&&(this.slider.value=t);let e=Rf(t);this.lastT!==e&&(this.lastT=e,Ve("#time-label").textContent=e)}showCard(t){Ve("#card-zh").textContent=t.zh,Ve("#card-en").textContent=t.en,Ve("#card-text").textContent=t.text,Ve("#card").classList.add("open"),clearTimeout(this.cardTimer),this.cardTimer=setTimeout(()=>this.hideCard(),11e3)}hideCard(){Ve("#card").classList.remove("open")}toast(t,e=3600){let n=Ve("#toast");this.notes.length&&(t=[t,...this.notes.splice(0)].filter(Boolean).map(s=>`<div>${s}</div>`).join(""),e=Math.max(e,4800)),n.innerHTML=t,n.classList.add("open"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("open"),e)}discover(t){if(this.found.has(t)||!ea[t])return;this.found.add(t),this.renderSecrets();let e=this.found.size,n=Object.keys(ea).length;this.notes.push(`<b>Secret ${e}/${n}</b> ${ea[t]}${e===n?" — 你是真正的泉州通! (a true Quanzhou insider)":""}`),queueMicrotask(()=>this.notes.length&&this.toast(""))}renderSecrets(){let t=Ve("#secrets ul");t.innerHTML=Object.entries(ea).map(([e,n])=>`<li class="${this.found.has(e)?"got":""}">${this.found.has(e)?n:d2(e)}</li>`).join(""),Ve("#secrets-count").textContent=`${this.found.size}/${Object.keys(ea).length}`}bubble(t){let e=Ve("#bubble");e.innerHTML=`<b lang="zh">${t[0]}</b><span>${t[1]}</span>`,e.classList.add("open")}project(t,e,n,s){return e.project(t),e.z<1&&e.z>-1?[(e.x*.5+.5)*n,(-e.y*.5+.5)*s]:null}update(t,e){let n=window.innerWidth,s=window.innerHeight,r=[],o=this.pins.map(a=>{this.v.copy(a.p);let c=t.position.distanceTo(a.p);return{p:a,s:this.project(t,this.v,n,s),dist:c}});o.sort((a,c)=>a.dist-c.dist);for(let{p:a,s:c,dist:h}of o){let u=!this.labelsOn||!c||h<16,f=h>175||n<700;if(!u){let d=f?74:150;r.some(p=>Math.abs(p[0]-c[0])<(p[2]+d)/2&&Math.abs(p[1]-c[1])<30)&&(f="dot"),r.push([c[0],c[1],f==="dot"?12:d]),a.el.style.transform=`translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px) translate(-50%, -100%)`}a.el.classList.toggle("hidden",u),a.el.classList.toggle("compact",f===!0),a.el.classList.toggle("dot",f==="dot")}let l=Ve("#bubble");if(e){let a=this.project(t,this.v.copy(e),n,s);a&&(l.style.transform=`translate(${a[0].toFixed(1)}px, ${a[1].toFixed(1)}px) translate(-50%, -100%)`)}else l.classList.remove("open")}};function d2(i){return{bells:"??? Something on the twin towers chimes",lotus:"??? A temple legend, best seen after dark",dragon:"??? Someone left tea on the table",cat:"??? Somebody is napping on a roof",hello:"??? The locals are friendly",show:"??? Small actors, smaller stage",dance:"??? Listen for slapping near the sea goddess",festival:"??? Some nights are louder than others"}[i]}var Yn=new URLSearchParams(location.search),jp=()=>new Promise(i=>requestAnimationFrame(()=>i()));async function p2(){let i=document.getElementById("loading"),t=async X=>{i.querySelector("em").textContent=X,await jp(),await jp()};await t("Firing bricks and glazing tiles…");try{await document.fonts.ready}catch{}let e=document.getElementById("scene"),n=document.getElementById("lost");e.addEventListener("webglcontextlost",X=>{X.preventDefault(),n.hidden=!1}),e.addEventListener("webglcontextrestored",()=>n.hidden=!0);let s=new xc({canvas:e,antialias:!1,powerPreference:"high-performance"}),r=Math.min(window.devicePixelRatio||1,1.6);s.setPixelRatio(r),s.setSize(window.innerWidth,window.innerHeight,!1),s.shadowMap.enabled=!0,s.shadowMap.type=ws,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;let o=2,l=0,a=new io;a.fog=new no("#e8cfae",300,900);let c=new bn(30,window.innerWidth/window.innerHeight,.8,2600),h=new Tc(2048,4096),u=hp(h.texture);await t("Raising the twin pagodas…");let f=Vp(u,h),d=f.info;a.add(f.group),await t("Carving the river and Mount Qingyuan…");let p=Mp();a.add(p);let x=bp(u);a.add(x),a.add(Sp(u));let m=wp(u);a.add(m),Rn.uGlow.value=sp(d.lights);let g=new Ic(a),v=dp(a,rp(),{size:window.innerWidth>900?1024:512});await t("Waking up the neighbours…");let b=new Gc(a,d.folk,{extraWalkers:Wp()}),y=u,S={...y,gloss:y.matte,metal:y.matte,tile:y.matte,brick:y.matte,stone:y.matte},M=new qc(a,S,h),_=new Yc(a,S,h),E=new Jc(a,S,d);c.layers.enable(1);let D=X=>X.traverse(K=>K.layers.set(1));[p,x,m,b.group].forEach(D);let A=new ch,I=new eh(a),N=new Kc(a,[...d.smoke,{x:m.userData.teaSteam.x,y:m.userData.teaSteam.y,z:m.userData.teaSteam.z,rate:.9,size:9,rise:3.4,life:6}]),O=new jc(a,d.petals),w=new Qc(a),P=new th(a),F=new nh(a),z=new ih(a,A),V=new sh(a),G=new rh(a),Q=new oh(a,u,d.puppets.pos,d.puppets.ry),at=new ah(a,m.userData.teaSteam),ht=new os(70,{additive:!0});a.add(ht.mesh);let Ft=d.mulberryBloom,tt=d.mulberry;Ft.traverse(X=>{X.isMesh&&X.geometry.translate(-tt.x,-tt.y,-tt.z)}),Ft.position.copy(tt),a.add(Ft);let ut=new _r("#ffffff",2);ut.castShadow=!0;let Rt=Math.min(4096,s.capabilities.maxTextureSize);ut.shadow.mapSize.set(Rt,Rt),Object.assign(ut.shadow.camera,{left:-158,right:158,top:130,bottom:-130,near:20,far:520}),ut.shadow.bias=-25e-5,ut.shadow.normalBias=.12,a.add(ut,ut.target);let Nt=new To("#cfd8f4","#8a6c50",1);a.add(Nt);let Mt=new _r("#8fa2ff",.2);Mt.position.set(60,50,-40),a.add(Mt);let nt={hour:Yn.has("t")?parseFloat(Yn.get("t")):17.25,targetHour:null,auto:!1,weather:Yn.get("weather")||"clear",festival:!1,tilt:Yn.get("tilt")!=="0",mist:0,rain:0,night:0},$t=new fh(c,s.domElement),zt=new Nc(s),jt=new it,oe=()=>{let X=window.innerWidth,K=window.innerHeight;c.aspect=X/K,c.fov=X/K<.8?40:30,c.updateProjectionMatrix(),s.setPixelRatio(r),s.setSize(X,K,!1),s.getDrawingBufferSize(jt),zt.setSize(jt.x,jt.y);let st=jt.y/(2*Math.tan(wr.degToRad(c.fov)/2));for(let lt of[N.pts,F.pts,z.pts,at.pts,ht])lt.mat.uniforms.uScale.value=st};window.addEventListener("resize",oe),oe();let J=new dh({landmarks:d.landmarks,onPreset:X=>{nt.targetHour=X,nt.auto=!1,J.setToggle("auto",!1)},onTime:X=>{nt.hour=X,nt.targetHour=null,nt.auto=!1,J.setToggle("auto",!1)},onToggle:async X=>gt(X),onMode:X=>{X===$t.mode&&(X="orbit"),X==="orbit"?$t.home():($t.setMode(X),J.hideCard(),X==="ride"&&J.toast('Riding the <b lang="zh">古城小白</b>, the old town’s little white bus. Drag to get off.'),X==="egret"&&J.toast("Flying with an egret over the river. Drag to let it go."))},onLandmark:X=>{$t.setMode("orbit"),$t.fly(X.view[0],X.view[1]),J.showCard(X)},onHome:()=>{J.hideCard(),$t.home()}});$t.onMode=X=>J.setMode(X);async function gt(X){switch(X){case"sound":return A.toggle();case"labels":return J.labelsOn=!J.labelsOn;case"tilt":return nt.tilt=!nt.tilt;case"auto":return nt.targetHour=null,nt.auto=!nt.auto;case"weather":{let K={clear:"mist",mist:"rain",rain:"clear"}[nt.weather];return nt.weather=K,K}case"festival":return ft(!nt.festival),nt.festival;default:return!1}}function ft(X){nt.festival=X,_.setFestival(X),J.setToggle("festival",X),X&&(nt.hour>6&&nt.hour<18.8&&(nt.targetHour=19.6),A.gong(),J.discover("festival"),J.toast('<b lang="zh">元宵节</b> Lantern Festival: fireworks, sky lanterns and dragon boats on the Jin River!',4800))}Yn.get("festival")&&ft(!0),J.setToggle("weather",nt.weather),J.setToggle("tilt",nt.tilt),J.setToggle("labels",!0),Yn.get("labels")==="0"&&J.setToggle("labels",J.labelsOn=!1);let Tt=new Co,_t=new it,qt=null,Pt=null,se=new U;e.addEventListener("pointerdown",X=>qt={x:X.clientX,y:X.clientY,t:performance.now()}),e.addEventListener("pointerup",X=>{!qt||Math.hypot(X.clientX-qt.x,X.clientY-qt.y)>6||performance.now()-qt.t>500||X.button!==0||(_t.set(X.clientX/window.innerWidth*2-1,-(X.clientY/window.innerHeight)*2+1),Tt.setFromCamera(_t,c),ue())});let Jt=(X,K,st,lt)=>{let W=new Bn(new U(X,K,st),lt);return Tt.ray.intersectSphere(W,new U)?.distanceTo(Tt.ray.origin)??1/0};function ue(){let X=[],K=(W,Z)=>W<1/0&&X.push([W,Z]);for(let W of b.people){let Z=Jt(W.x,(W.cy??W.y)+.7,W.z,.65);K(Z,()=>{let ct=b.poke(W.i);Pt=ct.person,J.bubble(ct.phrase),J.discover("hello"),W.behavior==="dance"&&J.discover("dance"),A.blip(520+T()*400)})}E.cats.forEach((W,Z)=>K(Jt(W.g.position.x,W.g.position.y+.25,W.g.position.z,.8),()=>{E.pokeCat(Z),A.meow(),J.discover("cat"),J.toast('<b lang="zh">喵～</b> The cat was in the middle of something important.')}));for(let W of[-11.4,-48.6])for(let Z=4;Z<=24;Z+=4)K(Jt(W,Z,-18.5,4.2-Z*.08),()=>{A.bell(W<-30?.9:1),E.scatter(),J.discover("bells"),J.toast('<b lang="zh">风铎</b> The eave bells ring, and the pigeons take off.'+(A.on?"":" (Turn sound on to hear them.)"));for(let ct=0;ct<40;ct++)I.spawn(W+T.range(-1,1),.2+T()*.05,-18.5+T.range(-1,1),T.range(1,3))});let st=m.userData.tea;K(Jt(st.x,-5,st.z,14),()=>{at.start()&&(A.gong(),J.discover("dragon"),J.toast('<b lang="zh">茶龙</b> The tea steam remembers it used to be a dragon.',4200))}),K(Jt(d.puppets.pos.x,d.puppets.pos.y+.5,d.puppets.pos.z,2.6),()=>{J.discover("show"),A.gong()}),K(Jt(20,6,0,3),()=>{A.bell(.45),J.toast(`<b lang="zh">钟楼</b> The clock tower says ${Rf(nt.hour)}.`)});for(let W of N.emitters.entries()){let[Z,ct]=W;ct.size<.8||ct.size>3||K(Jt(ct.x,ct.y-.6,ct.z,1.4),()=>{N.boost[Z]=5,A.blip(330),J.toast('A pinch of sandalwood. <b lang="zh">平安</b> — may you be safe.')})}if(K(Jt(tt.x,tt.y,tt.z,2.6),()=>{nt.night>.6?J.discover("lotus"):J.toast("The old mulberry is waiting for nightfall.")}),X.length){X.sort((W,Z)=>W[0]-Z[0]),X[0][1]();return}let lt=(xe-Tt.ray.origin.y)/Tt.ray.direction.y;if(lt>0){let W=Tt.ray.at(lt,new U);if(He(W.x,W.z)<-.3&&Math.abs(W.x)<90&&Math.abs(W.z)<70){for(let Z=0;Z<5;Z++)I.spawn(W.x+T.range(-.4,.4),xe+.02,W.z+T.range(-.4,.4),.5+Z*.3);A.blip(240)}}}if(Yn.has("cam")){let X=Yn.get("cam").split(",").map(Number);c.position.set(X[0],X[1],X[2]),$t.controls.target.set(X[3],X[4],X[5])}else if(Yn.has("view")){let X=d.landmarks.find(K=>K.id===Yn.get("view"));X&&(c.position.fromArray(X.view[0]),$t.controls.target.fromArray(X.view[1]))}else Yn.has("nointro")?$t.home(.001):(c.position.set(-20,250,300),$t.home(4.5));let k=new U,Ne=new pt,ie=new pt("#ffffff"),de=new pt("#8b94a6"),mt=new Ro;mt.connect(document);let Qt=0,Ot=0,Ht=0,L={landmarks:d.landmarks,bus:M.buses[0],egret:E.egrets[E.egrets.length-1],onStop:X=>J.showCard(X)};function R(){if(r>1)r=Math.max(1,r-.3);else if(!v.userData.cheap)v.userData.setCheap();else if(o<6)o=6;else if(r>.75)r=.75;else return;oe()}function q(X){++l%o===0&&(s.shadowMap.needsUpdate=!0),mt.update(X);let K=mt.getDelta(),st=Math.min(.05,K);if(Qt+=st,Rn.uTime.value=Qt,nt.targetHour!==null){let vt=nt.targetHour-nt.hour;vt<-.02&&(vt+=24);let xt=Math.min(vt,st*Math.max(1.2,vt*1.4));nt.hour=(nt.hour+xt)%24,vt<.02&&(nt.hour=nt.targetHour%24,nt.targetHour=null)}else nt.auto&&(nt.hour=(nt.hour+st/5)%24);nt.mist=he(nt.mist+(nt.weather==="mist"?st:-st)*.6,0,1),nt.rain=he(nt.rain+(nt.weather==="rain"?st:-st)*.6,0,1);let lt=up(nt.hour),W=nt.night=lt.night,Z=Math.max(nt.rain,nt.mist*.45),ct=1-W;Rn.uNight.value=Math.min(1,W+nt.rain*.18),Rn.uCloud.value=.3*(1-Z),Rn.uWet.value=nt.rain,Rn.uWind.value=1+nt.rain*1.2,fp(nt.hour,k),ut.position.copy(k).multiplyScalar(260);let Ct=nt.hour,B=je(0,.45,Math.min(Math.abs(Ct-5.6),Math.abs(Ct-19.1)));ut.color.copy(lt.sunColor).lerp(ie,nt.mist*.3),ut.intensity=lt.sunInt*B*(1-Z*.68),Nt.color.copy(lt.hemiSky).lerp(de,Z*.6),Nt.groundColor.copy(lt.hemiGround),Nt.intensity=lt.hemiInt*(1+Z*.35),Mt.intensity=.18+W*.22;let et=lt.fog.clone().lerp(de.clone().multiplyScalar(De(1,.18,W)),Z*.75);a.fog.color.copy(et);let rt=c.position.distanceTo($t.controls.target),dt=rt+130,bt=rt+760;a.fog.near=De(De(dt,rt*.5,nt.mist),rt*.75,nt.rain),a.fog.far=De(De(bt,rt+150,nt.mist),rt+330,nt.rain),g.mesh.position.copy(c.position),g.u.uTop.value.copy(lt.top).lerp(de.clone().multiplyScalar(De(.8,.1,W)),Z*.8),g.u.uHor.value.copy(lt.horizon).lerp(et,Z*.85),g.u.uSunDir.value.copy(k),g.u.uSunCol.value.copy(lt.sunColor).multiplyScalar(1-Z*.85),g.u.uNight.value=W*(1-Z),g.u.uTime.value=Qt,g.u.uCloudy.value=.55+nt.rain*.4;let yt=v.material.uniforms;yt.uSunDir.value.copy(k),yt.uSunColor.value.copy(lt.sunColor).multiplyScalar(B*(W>.5?.45:1)),yt.uDeep.value.set("#12505e").lerp(new pt("#07172a"),W),yt.uShallow.value.set("#3f9488").lerp(new pt("#163048"),W),yt.uRain.value=nt.rain,yt.uSky.value.copy(g.u.uTop.value).lerp(g.u.uHor.value,.2).multiplyScalar(.6),x.userData.glass.color.set("#3d93a3").lerp(new pt("#10303e"),W),w.mat.uniforms.uColor.value.copy(lt.sunColor).lerp(ie,.55).multiplyScalar(De(1.05,.22,W)).lerp(de,Z*.5),w.mat.uniforms.uShade.value.copy(lt.hemiSky).multiplyScalar(De(.85,.22,W)).lerp(de,Z*.6),w.mat.uniforms.uSun.value.copy(k),w.mat.uniforms.uOpacity.value=.5+nt.mist*.2+nt.rain*.3,d.clock.hands.forEach(vt=>{vt.h.rotation.z=-(nt.hour%12/12)*Math.PI*2,vt.m.rotation.z=-(nt.hour%1)*Math.PI*2}),d.clock.material.emissiveIntensity=W*.8,M.update(Qt,st,W),_.update(Qt,st,I),b.update(Qt,st,c.position);for(let vt of b.flashes){let xt=vt.scale;G.fire(vt.x+Math.sin(vt.heading)*.42*xt,vt.cy+.98*xt,vt.z+Math.cos(vt.heading)*.42*xt)}E.update(Qt,st,W,I,Rn.uWind.value),Q.update(Qt),N.update(Qt,st,ct),O.update(Qt,st,Rn.uWind.value),w.update(Qt,st),P.update(Qt,st,nt.weather==="rain",I),I.update(st,ct),F.update(Qt,W*(1-nt.rain)),z.update(Qt,st,nt.festival),V.update(Qt,st,nt.festival),G.update(st),at.update(Qt,st,ct);let Bt=je(.55,.95,W);if(Ft.visible=Bt>.01,Ft.scale.setScalar(.2+.8*Bt),ht.mesh.visible=Bt>.3,ht.mesh.visible){for(let vt=0;vt<70;vt++){let xt=(Qt*.07+vt*.137)%1,ee=vt*2.4+Qt*.2,Ue=1.2+vt%7*.4;ht.set(vt,tt.x+Math.cos(ee)*Ue,tt.y-2+xt*5,tt.z+Math.sin(ee)*Ue,.22,2.4,2.2,2,Math.sin(xt*Math.PI)*Bt)}ht.commit()}A.night=W,A.rain=nt.rain,$t.update(st,Qt,L);let ot=$t.controls.target;rt<45&&(Math.hypot(ot.x-d.puppets.pos.x,ot.z-d.puppets.pos.z)<8&&J.discover("show"),Math.hypot(ot.x+9.4,ot.z-26)<8&&J.discover("dance")),W>.75&&rt<70&&Math.hypot(ot.x-tt.x,ot.z-tt.z)<14&&J.discover("lotus"),J.setTime(nt.hour),Pt&&Pt.wave<=0&&(Pt=null),J.update(c,Pt?b.headPos(Pt,se):null),Ne.setRGB(1,1,1).lerp(new pt(.9,.95,1.08),W*.5+Z*.4);let te=je(20,150,rt);zt.render(a,c,{focus:$t.mode==="orbit"||$t.mode==="tour"?rt:c.position.distanceTo(ot),tilt:nt.tilt?$t.mode==="ride"||$t.mode==="egret"?.35:.35+.65*te:0,bloom:De(.28,.75,W)+nt.rain*.1,exposure:lt.exposure,saturation:lt.saturation-Z*.22,time:Qt,tint:Ne}),Ht++,Ht>60&&K<.5&&(Ot=Ot*.98+(K>.034?.02:0),Ot>.7&&!Yn.has("hq")&&(R(),Ot=0,Ht=0)),Ht===3&&(i.classList.add("done"),document.body.classList.add("ready"),window.__ready=!0),s.info.autoReset=!1,window.__stats={calls:s.info.render.calls,triangles:s.info.render.triangles},s.info.reset()}window.__city={scene:a,camera:c,director:$t,state:nt,renderer:s,info:d,people:b,traffic:M,boats:_,fauna:E,dragon:at,setFestival:ft,toggle:gt,ui:J},s.setAnimationLoop(q)}p2().catch(i=>{console.error(i);let t=document.getElementById("loading");t.classList.remove("done"),t.querySelector("em").textContent="The city could not be built: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
