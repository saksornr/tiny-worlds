(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const qa="188",ls={ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fu=0,Jl=1,Bu=2,Ho=1,xh=2,Os=3,Ii=0,Qe=1,Pe=2,Pi=0,zs=1,cs=2,Kl=3,$l=4,zu=5,is=100,ku=101,Gu=102,Hu=103,Vu=104,Wu=200,Xu=201,Yu=202,qu=203,vh=204,Mh=205,Zu=206,Ju=207,Ku=208,$u=209,Qu=210,ju=211,td=212,ed=213,nd=214,ia=0,sa=1,oa=2,Ws=3,ra=4,aa=5,la=6,ca=7,Za=0,id=1,sd=2,ti=0,Ja=1,Ka=2,$a=3,fr=4,Qa=5,ja=6,tl=7,Sh=300,ui=301,Di=302,Vo=303,Wo=304,Xs=1e3,In=1001,ha=1002,Ue=1003,Sr=1004,Ql=1005,cn=1006,od=1007,ds=1008,gn=1009,wh=1010,yh=1011,Ys=1012,el=1013,Hn=1014,wn=1015,un=1016,nl=1017,il=1018,fs=1020,bh=35902,Eh=35899,Th=1021,Ah=1022,Gn=1023,ni=1026,Kn=1027,sl=1028,ol=1029,Ni=1030,rl=1031,al=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,xa=37488,va=37489,jo=37490,Ma=37491,Sa=37808,wa=37809,ya=37810,ba=37811,Ea=37812,Ta=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,La=37818,Ia=37819,Da=37820,Na=37821,Ua=36492,Oa=36494,Fa=36495,Ba=36283,za=36284,tr=36285,ka=36286,rd=3200,er=0,ad=1,$n="",mn="srgb",nr="srgb-linear",ir="linear",we="srgb",wr=7680,ld=519,cd=512,hd=513,ud=514,Rh=515,dd=516,fd=517,Ch=518,Ph=519,Lh=35044,jl="300 es",Dn=2e3,qs=2001;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){const i=sr("canvas");return i.style.display="block",i}const tc={};function or(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ih(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=Ih(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=Ih(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Nn(...i){const t=i.join(" ");t in tc||(tc[t]=!0,ie(...i))}function gd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const _d={[ia]:ia,[oa]:la,[ra]:ra,[Ws]:aa,[sa]:sa,[la]:oa,[ca]:ca,[aa]:Ws};class pi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ec=1234567;const ks=Math.PI/180,Zs=180/Math.PI;function si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function ll(i,t){return(i%t+t)%t}function xd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vd(i,t,e){return i!==t?(e-i)/(t-i):0}function Gs(i,t,e){return(1-e)*i+e*t}function Md(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))}function Sd(i,t=1){return t-Math.abs(ll(i,t*2)-t)}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ed(i,t){return i+Math.random()*(t-i)}function Td(i){return i*(.5-Math.random())}function Ad(i){i!==void 0&&(ec=i);let t=ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rd(i){return i*ks}function Cd(i){return i*Zs}function Pd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ld(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function rr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Id(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),p=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*h,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=pr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=pr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const hn={DEG2RAD:ks,RAD2DEG:Zs,generateUUID:si,clamp:oe,euclideanModulo:ll,mapLinear:xd,inverseLerp:vd,lerp:Gs,damp:Md,pingpong:Sd,smoothstep:wd,smootherstep:yd,randInt:bd,randFloat:Ed,randFloatSpread:Td,seededRandom:Ad,degToRad:Rd,radToDeg:Cd,isPowerOfTwo:Pd,ceilPowerOfTwo:Ld,floorPowerOfTwo:rr,setQuaternionFromProperEuler:Id,normalize:hl,denormalize:cl},Nl=class Nl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nl.prototype.isVector2=!0;let gt=Nl;class di{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=o[r+0],f=o[r+1],_=o[r+2],y=o[r+3];if(p!==y||l!==d||c!==f||h!==_){let g=l*d+c*f+h*_+p*y;g<0&&(d=-d,f=-f,_=-_,y=-y,g=-g);let m=1-a;if(g<.9995){const w=Math.acos(g),E=Math.sin(w);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E,l=l*m+d*a,c=c*m+f*a,h=h*m+_*a,p=p*m+y*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+_*a,p=p*m+y*a;const w=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=w,c*=w,h*=w,p*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=o[r],d=o[r+1],f=o[r+2],_=o[r+3];return t[e]=a*_+h*p+l*f-c*d,t[e+1]=l*_+h*d+c*p-a*f,t[e+2]=c*_+h*f+a*d-l*p,t[e+3]=h*_-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(o/2),d=l(n/2),f=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=d*h*p+c*f*_,this._y=c*f*p-d*h*_,this._z=c*h*_+d*f*p,this._w=c*h*p-d*f*_;break;case"YXZ":this._x=d*h*p+c*f*_,this._y=c*f*p-d*h*_,this._z=c*h*_-d*f*p,this._w=c*h*p+d*f*_;break;case"ZXY":this._x=d*h*p-c*f*_,this._y=c*f*p+d*h*_,this._z=c*h*_+d*f*p,this._w=c*h*p-d*f*_;break;case"ZYX":this._x=d*h*p-c*f*_,this._y=c*f*p+d*h*_,this._z=c*h*_-d*f*p,this._w=c*h*p+d*f*_;break;case"YZX":this._x=d*h*p+c*f*_,this._y=c*f*p+d*h*_,this._z=c*h*_-d*f*p,this._w=c*h*p-d*f*_;break;case"XZY":this._x=d*h*p-c*f*_,this._y=c*f*p-d*h*_,this._z=c*h*_+d*f*p,this._w=c*h*p+d*f*_;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>p){const f=2*Math.sqrt(1+n-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>p){const f=2*Math.sqrt(1+a-n-p);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+p-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ul=class Ul{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),p=2*(o*n-r*e);return this.x=e+l*c+r*p-a*h,this.y=n+l*h+a*c-o*p,this.z=s+l*p+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yr.copy(this).projectOnVector(t),this.sub(yr)}reflect(t){return this.sub(yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;let U=Ul;const yr=new U,nc=new di,Ol=class Ol{constructor(t,e,n,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],_=n[8],y=s[0],g=s[3],m=s[6],w=s[1],E=s[4],x=s[7],b=s[2],M=s[5],u=s[8];return o[0]=r*y+a*w+l*b,o[3]=r*g+a*E+l*M,o[6]=r*m+a*x+l*u,o[1]=c*y+h*w+p*b,o[4]=c*g+h*E+p*M,o[7]=c*m+h*x+p*u,o[2]=d*y+f*w+_*b,o[5]=d*g+f*E+_*M,o[8]=d*m+f*x+_*u,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*r-a*c,d=a*l-h*o,f=c*o-r*l,_=e*p+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return t[0]=p*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*r)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*o-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(br.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(br.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ol.prototype.isMatrix3=!0;let se=Ol;const br=new se,ic=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===we&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const fe=Dd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Nd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=sr("canvas")),Bi.width=t.width,Bi.height=t.height;const s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ei(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ud=0;class ul{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Er(s[r].image)):o.push(Er(s[r]))}else o=Er(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}let Od=0;const Tr=new U;class je extends pi{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=In,s=In,o=cn,r=ds,a=Gn,l=gn,c=je.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=si(),this.name="",this.source=new ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tr).x}get height(){return this.source.getSize(Tr).y}get depth(){return this.source.getSize(Tr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Sh;je.DEFAULT_ANISOTROPY=1;const Fl=class Fl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=oe(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],_=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,x=(f+1)/2,b=(m+1)/2,M=(h+d)/4,u=(p+y)/4,v=(_+g)/4;return E>x&&E>b?E<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(E),s=M/n,o=u/n):x>b?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=M/s,o=v/s):b<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),n=u/o,s=v/o),this.set(n,s,o,e),this}let w=Math.sqrt((g-_)*(g-_)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-_)/w,this.y=(p-y)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;let Ce=Fl;class Fd extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=new je({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,r=this.textures.length;o<r;o++){const a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ul(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends Fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dh extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const dr=class dr{constructor(t,e,n,s,o,r,a,l,c,h,p,d,f,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,p,d,f,_,y,g)}set(t,e,n,s,o,r,a,l,c,h,p,d,f,_,y,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=_,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),o=1/zi.setFromMatrixColumn(t,1).length(),r=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),p=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*p,_=a*h,y=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+_*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=_+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*p,_=c*h,y=c*p;e[0]=d+y*a,e[4]=_*a-f,e[8]=r*c,e[1]=r*p,e[5]=r*h,e[9]=-a,e[2]=f*a-_,e[6]=y+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*p,_=c*h,y=c*p;e[0]=d-y*a,e[4]=-r*p,e[8]=_+f*a,e[1]=f+_*a,e[5]=r*h,e[9]=y-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*p,_=a*h,y=a*p;e[0]=l*h,e[4]=_*c-f,e[8]=d*c+y,e[1]=l*p,e[5]=y*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,_=a*l,y=a*c;e[0]=l*h,e[4]=y-d*p,e[8]=_*p+f,e[1]=p,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*p+_,e[10]=d-y*p}else if(t.order==="XZY"){const d=r*l,f=r*c,_=a*l,y=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+y,e[5]=r*h,e[9]=f*p-_,e[2]=_*p-f,e[6]=a*h,e[10]=y*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ri.crossVectors(n,fn),ri.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ri.crossVectors(n,fn)),ri.normalize(),so.crossVectors(fn,ri),s[0]=ri.x,s[4]=so.x,s[8]=fn.x,s[1]=ri.y,s[5]=so.y,s[9]=fn.y,s[2]=ri.z,s[6]=so.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],_=n[2],y=n[6],g=n[10],m=n[14],w=n[3],E=n[7],x=n[11],b=n[15],M=s[0],u=s[4],v=s[8],R=s[12],S=s[1],P=s[5],I=s[9],N=s[13],z=s[2],G=s[6],j=s[10],B=s[14],st=s[3],J=s[7],W=s[11],ct=s[15];return o[0]=r*M+a*S+l*z+c*st,o[4]=r*u+a*P+l*G+c*J,o[8]=r*v+a*I+l*j+c*W,o[12]=r*R+a*N+l*B+c*ct,o[1]=h*M+p*S+d*z+f*st,o[5]=h*u+p*P+d*G+f*J,o[9]=h*v+p*I+d*j+f*W,o[13]=h*R+p*N+d*B+f*ct,o[2]=_*M+y*S+g*z+m*st,o[6]=_*u+y*P+g*G+m*J,o[10]=_*v+y*I+g*j+m*W,o[14]=_*R+y*N+g*B+m*ct,o[3]=w*M+E*S+x*z+b*st,o[7]=w*u+E*P+x*G+b*J,o[11]=w*v+E*I+x*j+b*W,o[15]=w*R+E*N+x*B+b*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],f=t[14],_=t[3],y=t[7],g=t[11],m=t[15],w=l*f-c*d,E=a*f-c*p,x=a*d-l*p,b=r*f-c*h,M=r*d-l*h,u=r*p-a*h;return e*(y*w-g*E+m*x)-n*(_*w-g*b+m*M)+s*(_*E-y*b+m*u)-o*(_*x-y*M+g*u)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-n*(o*h-a*l)+s*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],f=t[11],_=t[12],y=t[13],g=t[14],m=t[15],w=e*a-n*r,E=e*l-s*r,x=e*c-o*r,b=n*l-s*a,M=n*c-o*a,u=s*c-o*l,v=h*y-p*_,R=h*g-d*_,S=h*m-f*_,P=p*g-d*y,I=p*m-f*y,N=d*m-f*g,z=w*N-E*I+x*P+b*S-M*R+u*v;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/z;return t[0]=(a*N-l*I+c*P)*G,t[1]=(s*I-n*N-o*P)*G,t[2]=(y*u-g*M+m*b)*G,t[3]=(d*M-p*u-f*b)*G,t[4]=(l*S-r*N-c*R)*G,t[5]=(e*N-s*S+o*R)*G,t[6]=(g*x-_*u-m*E)*G,t[7]=(h*u-d*x+f*E)*G,t[8]=(r*I-a*S+c*v)*G,t[9]=(n*S-e*I-o*v)*G,t[10]=(_*M-y*x+m*w)*G,t[11]=(p*x-h*M-f*w)*G,t[12]=(a*R-r*P-l*v)*G,t[13]=(e*P-n*R+s*v)*G,t[14]=(y*E-_*b-g*w)*G,t[15]=(h*b-p*E+d*w)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,p=a+a,d=o*c,f=o*h,_=o*p,y=r*h,g=r*p,m=a*p,w=l*c,E=l*h,x=l*p,b=n.x,M=n.y,u=n.z;return s[0]=(1-(y+m))*b,s[1]=(f+x)*b,s[2]=(_-E)*b,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(d+m))*M,s[6]=(g+w)*M,s[7]=0,s[8]=(_+E)*u,s[9]=(g-w)*u,s[10]=(1-(d+y))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Tn.copy(this);const c=1/r,h=1/a,p=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=p,Tn.elements[9]*=p,Tn.elements[10]*=p,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,s,o,r,a=Dn,l=!1){const c=this.elements,h=2*o/(e-t),p=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let _,y;if(l)_=o/(r-o),y=r*o/(r-o);else if(a===Dn)_=-(r+o)/(r-o),y=-2*r*o/(r-o);else if(a===qs)_=-r/(r-o),y=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Dn,l=!1){const c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let _,y;if(l)_=1/(r-o),y=r/(r-o);else if(a===Dn)_=-2/(r-o),y=-(r+o)/(r-o);else if(a===qs)_=-1/(r-o),y=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};dr.prototype.isMatrix4=!0;let be=dr;const zi=new U,Tn=new be,zd=new U(0,0,0),kd=new U(1,1,1),ri=new U,so=new U,fn=new U,oc=new be,rc=new di;class ii{constructor(t=0,e=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gd=0;const ac=new U,ki=new di,Wn=new be,oo=new U,Es=new U,Hd=new U,Vd=new di,lc=new U(1,0,0),cc=new U(0,1,0),hc=new U(0,0,1),uc={type:"added"},Wd={type:"removed"},Gi={type:"childadded",child:null},Ar={type:"childremoved",child:null};let Rr=!0,Cr=!0;class qe extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new U,e=new ii,n=new di,s=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Rr,this.matrixWorldAutoUpdate=Cr,this.matrixWorldNeedsUpdate=!1,this.layers=new Nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(hc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Es,oo,this.up):Wn.lookAt(oo,Es,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Wn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];o(t.shapes,p)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),p=r(t.shapes),d=r(t.skeletons),f=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rr}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rr=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cr=t}}qe.DEFAULT_UP=new U(0,1,0);class qt extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class Pr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const y of t.hand.values()){const g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Lr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ll(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Lr(r,o,t+1/3),this.g=Lr(r,o,t),this.b=Lr(r,o,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(o){o!==void 0&&parseFloat(o)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return fe.workingToColorSpace($e.copy(this),t),Math.round(oe($e.r*255,0,255))*65536+Math.round(oe($e.g*255,0,255))*256+Math.round(oe($e.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,o=$e.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const p=r-a;switch(c=h<=.5?p/(r+a):p/(2-r-a),r){case n:l=(s-o)/p+(s<o?6:0);break;case s:l=(o-n)/p+2;break;case o:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=mn){fe.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Mi),An.s===0&&(An.h=Mi.h),Mi.s===0&&(Mi.h=An.h);const n=Gs(An.h,Mi.h,e),s=Gs(An.s,Mi.s,e),o=Gs(An.l,Mi.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new vt;vt.NAMES=Uh;class dl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oh extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Rn=new U,Xn=new U,Ir=new U,Yn=new U,Hi=new U,Vi=new U,dc=new U,Dr=new U,Nr=new U,Ur=new U,Or=new Ce,Fr=new Ce,Br=new Ce;class Qn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Rn.subVectors(s,e),Xn.subVectors(n,e),Ir.subVectors(t,e);const r=Rn.dot(Rn),a=Rn.dot(Xn),l=Rn.dot(Ir),c=Xn.dot(Xn),h=Xn.dot(Ir),p=r*c-a*a;if(p===0)return o.set(0,0,0),null;const d=1/p,f=(c*l-a*h)*d,_=(r*h-a*l)*d;return o.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Yn.x),l.addScaledVector(r,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Or.setScalar(0),Fr.setScalar(0),Br.setScalar(0),Or.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,n),Br.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Or,o.x),r.addScaledVector(Fr,o.y),r.addScaledVector(Br,o.z),r}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Xn.subVectors(t,e),Rn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Rn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Hi.subVectors(s,n),Vi.subVectors(o,n),Dr.subVectors(t,n);const l=Hi.dot(Dr),c=Vi.dot(Dr);if(l<=0&&c<=0)return e.copy(n);Nr.subVectors(t,s);const h=Hi.dot(Nr),p=Vi.dot(Nr);if(h>=0&&p<=h)return e.copy(s);const d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(n).addScaledVector(Hi,r);Ur.subVectors(t,o);const f=Hi.dot(Ur),_=Vi.dot(Ur);if(_>=0&&f<=_)return e.copy(o);const y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Vi,a);const g=h*_-f*p;if(g<=0&&p-h>=0&&f-_>=0)return dc.subVectors(o,s),a=(p-h)/(p-h+(f-_)),e.copy(s).addScaledVector(dc,a);const m=1/(g+y+d);return r=y*m,a=d*m,e.copy(n).addScaledVector(Hi,r).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Oi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Cn):Cn.fromBufferAttribute(o,r),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ts),ao.subVectors(this.max,Ts),Wi.subVectors(t.a,Ts),Xi.subVectors(t.b,Ts),Yi.subVectors(t.c,Ts),!zr(Yd,Wi,Xi,Yi,ao)))return!1;ai.subVectors(Xi,Wi),li.subVectors(Yi,Xi),Si.subVectors(Wi,Yi);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Si.z,Si.y,ai.z,0,-ai.x,li.z,0,-li.x,Si.z,0,-Si.x,-ai.y,ai.x,0,-li.y,li.x,0,-Si.y,Si.x,0];return zr(e,Wi,Xi,Yi,ao)?(lo.crossVectors(ai,li),e=[lo.x,lo.y,lo.z],zr(e,Wi,Xi,Yi,ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new U,new U,new U,new U,new U,new U,new U,new U],Cn=new U,ro=new Oi,Wi=new U,Xi=new U,Yi=new U,ai=new U,li=new U,Si=new U,Ts=new U,ao=new U,lo=new U,wi=new U,Yd=[1,0,0,0,1,0,0,0,1];function zr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){wi.fromArray(i,o);const a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ke=new U,co=new gt;let qd=0;class Un extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?pr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hl(t,this.array)}}class Fh extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bh extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Zd=new Oi,As=new U,kr=new U;class xs{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(kr)),this.expandByPoint(As.copy(t.center).sub(kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Jd=0;const vn=new be,Gr=new qe,qi=new U,pn=new Oi,Rs=new Oi,Fn=new U,ho=new U,uo=new U;class Me extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?Bh:Fh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new se().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Gr.lookAt(t),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];pn.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,pn.min),uo.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(ho.addVectors(pn.min,Rs.min),uo.addVectors(pn.max,Rs.max),pn.expandByPoint(ho),pn.expandByPoint(uo)):(pn.expandByPoint(Rs.min),pn.expandByPoint(Rs.max))}pn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Fn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fn.fromBufferAttribute(a,c),l&&(qi.fromBufferAttribute(t,c),Fn.add(qi)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;const h=new U,p=new U,d=new U,f=new gt,_=new gt,y=new gt,g=new U,m=new U;function w(R,S,P){c[R]=c[S]=c[P]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,S),d.fromBufferAttribute(n,P),f.fromBufferAttribute(o,R),_.fromBufferAttribute(o,S),y.fromBufferAttribute(o,P),p.sub(h),d.sub(h),_.sub(f),y.sub(f);const I=1/(_.x*y.y-y.x*_.y);isFinite(I)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(I),m.copy(d).multiplyScalar(_.x).addScaledVector(p,-y.x).multiplyScalar(I),a[R].add(g),a[S].add(g),a[P].add(g),l[R].add(m),l[S].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,S=E.length;R<S;++R){const P=E[R],I=P.start,N=P.count;for(let z=I,G=Math.min(t.count,I+N);z<G;z+=3)w(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new U,b=new U,M=new U,u=new U;function v(R){M.fromBufferAttribute(s,R),u.copy(M);const S=a[R];x.copy(S),x.sub(M.multiplyScalar(M.dot(S))).normalize(),x.lengthSq()===0&&(Math.abs(u.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(u,x).normalize()),b.crossVectors(u,S);const I=b.dot(l[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,I)}for(let R=0,S=n.count;R<S;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new U,o=new U,r=new U,a=new U,l=new U,c=new U,h=new U,p=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const _=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,g),h.subVectors(r,o),p.subVectors(s,o),h.cross(p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),p.subVectors(s,o),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h);let f=0,_=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)d[_++]=c[f++]}return new Un(d,h,p)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,p=c.length;h<p;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){const f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],p=o[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function fc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const nn=new U;class ar{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hl(t,this.data.array)}}const Hr=new U,$d=new U,Qd=new se;class Pn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Hr.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Hr),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(Hr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let jd=0;class mi extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=si(),this.name="",this.type="Material",this.blending=zs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=Mh,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jo extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Cs=new U,Ji=new U,Ki=new U,$i=new gt,Ps=new gt,zh=new be,fo=new U,Ls=new U,po=new U,pc=new gt,Vr=new gt,mc=new gt;class Wr extends qe{constructor(t=new Jo){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kd(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new ar(n,3,0,!1)),Zi.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),zh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Ki.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;mo(fo.set(-.5,-.5,0),Ki,r,Ji,s,o),mo(Ls.set(.5,-.5,0),Ki,r,Ji,s,o),mo(po.set(.5,.5,0),Ki,r,Ji,s,o),pc.set(0,0),Vr.set(1,0),mc.set(1,1);let a=t.ray.intersectTriangle(fo,Ls,po,!1,Cs);if(a===null&&(mo(Ls.set(-.5,.5,0),Ki,r,Ji,s,o),Vr.set(0,1),a=t.ray.intersectTriangle(fo,po,Ls,!1,Cs),a===null))return;const l=t.ray.origin.distanceTo(Cs);l<t.near||l>t.far||e.push({distance:l,point:Cs.clone(),uv:Qn.getInterpolation(Cs,fo,Ls,po,pc,Vr,mc,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function mo(i,t,e,n,s,o){$i.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ps.x=o*$i.x-s*$i.y,Ps.y=s*$i.x+o*$i.y):Ps.copy($i),i.copy(t),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(zh)}const Zn=new U,Xr=new U,go=new U,_o=new U;class fl{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xr.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),_o.copy(this.origin).sub(Xr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(go),a=_o.dot(this.direction),l=-_o.dot(go),c=_o.lengthSq(),h=Math.abs(1-r*r);let p,d,f,_;if(h>0)if(p=r*l-a,d=r*a-l,_=o*h,p>=0)if(d>=-_)if(d<=_){const y=1/h;p*=y,d*=y,f=p*(p+r*d+2*a)+d*(r*p+d+2*l)+c}else d=o,p=Math.max(0,-(r*d+a)),f=-p*p+d*(d+2*l)+c;else d=-o,p=Math.max(0,-(r*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-_?(p=Math.max(0,-(-r*o+a)),d=p>0?-o:Math.min(Math.max(-o,-l),o),f=-p*p+d*(d+2*l)+c):d<=_?(p=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(p=Math.max(0,-(r*o+a)),d=p>0?o:Math.min(Math.max(-o,-l),o),f=-p*p+d*(d+2*l)+c);else d=r>0?-o:o,p=Math.max(0,-(r*d+a)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Xr).addScaledVector(go,d),f}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-r.x,d=t.y-r.y,f=t.z-r.z,_=e.x-r.x,y=e.y-r.y,g=e.z-r.z,m=n.x-r.x,w=n.y-r.y,E=n.z-r.z,x=Math.abs(l),b=Math.abs(c),M=Math.abs(h);let u,v,R,S,P,I,N,z,G,j,B,st;if(x>=b&&x>=M?(R=l,I=p,G=_,st=m,l>=0?(u=c,v=h,S=d,P=f,N=y,z=g,j=w,B=E):(u=h,v=c,S=f,P=d,N=g,z=y,j=E,B=w)):b>=M?(R=c,I=d,G=y,st=w,c>=0?(u=h,v=l,S=f,P=p,N=g,z=_,j=E,B=m):(u=l,v=h,S=p,P=f,N=_,z=g,j=m,B=E)):(R=h,I=f,G=g,st=E,h>=0?(u=l,v=c,S=p,P=d,N=_,z=y,j=m,B=w):(u=c,v=l,S=d,P=p,N=y,z=_,j=w,B=m)),R===0)return null;const J=u/R,W=v/R,ct=1/R,ut=S-J*I,Ft=P-W*I,q=N-J*G,pt=z-W*G,wt=j-J*st,At=B-W*st,yt=wt*pt-At*q,Lt=ut*At-Ft*wt,Mt=q*Ft-pt*ut;if(s){if(yt<0||Lt<0||Mt<0)return null}else if((yt<0||Lt<0||Mt<0)&&(yt>0||Lt>0||Mt>0))return null;const at=yt+Lt+Mt;if(at===0)return null;const X=ct*(yt*I+Lt*G+Mt*st);return(at>0?X<0:X>0)?null:this.at(X/at,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gc=new be,yi=new fl,xo=new xs,_c=new U,vo=new U,Mo=new U,So=new U,xc=new U,vc=new U,Mc=new U,wo=new gt,yo=new gt,bo=new gt,Yr=new Ce,Eo=new Ce,Sc=new U,To=new U;class A extends qe{constructor(t=new Me,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,o=s.attributes[t],r=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(o,e);const l=this.morphTargetInfluences;if(r&&l){Eo.setScalar(0);for(let c=0,h=r.length;c<h;c++){const p=l[c];p!==0&&(Yr.fromBufferAttribute(r[c],e),a?Eo.addScaledVector(Yr,p):Eo.addScaledVector(Yr.sub(n),p))}n.add(Eo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(o),yi.copy(t.ray).recast(t.near),!(xo.containsPoint(yi.origin)===!1&&(yi.intersectSphere(xo,_c)===null||yi.origin.distanceToSquared(_c)>(t.far-t.near)**2))&&(gc.copy(o).invert(),yi.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,p=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,y=d.length;_<y;_++){const g=d[_],m=r[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=w,b=E;x<b;x+=3){const M=a.getX(x),u=a.getX(x+1),v=a.getX(x+2);s=Ao(this,m,t,n,c,h,p,M,u,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=_,m=y;g<m;g+=3){const w=a.getX(g),E=a.getX(g+1),x=a.getX(g+2);s=Ao(this,r,t,n,c,h,p,w,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,y=d.length;_<y;_++){const g=d[_],m=r[g.materialIndex],w=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=w,b=E;x<b;x+=3){const M=x,u=x+1,v=x+2;s=Ao(this,m,t,n,c,h,p,M,u,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=_,m=y;g<m;g+=3){const w=g,E=g+1,x=g+2;s=Ao(this,r,t,n,c,h,p,w,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function tf(i,t,e,n,s,o,r,a){let l;if(t.side===Qe?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Ii,a),l===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(To);return c<e.near||c>e.far?null:{distance:c,point:To.clone(),object:i}}function Ao(i,t,e,n,s,o,r,a,l,c){i.getVertexAttribute("position",a,vo),i.getVertexAttribute("position",l,Mo),i.getVertexAttribute("position",c,So);const h=tf(i,t,e,n,vo,Mo,So,Sc);if(h){const p=new U;Qn.getBarycoord(Sc,vo,Mo,So,p),s&&(i.getVertexAttribute("uv",a,wo),i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",c,bo),h.uv=new gt().addScaledVector(wo,p.x).addScaledVector(yo,p.y).addScaledVector(bo,p.z)),o&&(i.getVertexAttribute("uv1",a,wo),i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",c,bo),h.uv1=new gt().addScaledVector(wo,p.x).addScaledVector(yo,p.y).addScaledVector(bo,p.z)),r&&(i.getVertexAttribute("normal",a,xc),i.getVertexAttribute("normal",l,vc),i.getVertexAttribute("normal",c,Mc),h.normal=new U().addScaledVector(xc,p.x).addScaledVector(vc,p.y).addScaledVector(Mc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};Qn.getNormal(vo,Mo,So,d.normal),h.face=d,h.barycoord=p}return h}class kh extends je{constructor(t=null,e=1,n=1,s,o,r,a,l,c=Ue,h=Ue,p,d){super(null,r,a,l,c,h,s,o,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wc extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new be,yc=new be,Ro=[],bc=new Oi,ef=new be,Is=new A,Ds=new xs;class Ga extends A{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ef)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),bc.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qi),Ds.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),t.ray.intersectsSphere(Ds)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Qi),yc.multiplyMatrices(n,Qi),Is.matrixWorld=yc,Is.raycast(t,Ro);for(let r=0,a=Ro.length;r<a;r++){const l=Ro[r];l.instanceId=o,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kh(new Float32Array(s*this.count),s,this.count,sl,wn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const bi=new xs,nf=new gt(.5,.5),Co=new U;class Js{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,o=new Pn,r=new Pn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],p=o[5],d=o[6],f=o[7],_=o[8],y=o[9],g=o[10],m=o[11],w=o[12],E=o[13],x=o[14],b=o[15];if(s[0].setComponents(c-r,f-h,m-_,b-w).normalize(),s[1].setComponents(c+r,f+h,m+_,b+w).normalize(),s[2].setComponents(c+a,f+p,m+y,b+E).normalize(),s[3].setComponents(c-a,f-p,m-y,b-E).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,b-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-x).normalize(),e===Dn)s[5].setComponents(c+l,f+d,m+g,b+x).normalize();else if(e===qs)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){bi.center.set(0,0,0);const e=nf.distanceTo(t.center);return bi.radius=.7071067811865476+e,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ec=new be;class pl{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const o=e[s];Ec.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(Ec,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Js),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new pl().copy(this)}}class ml extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tc=new be,Ha=new fl,Po=new xs,Lo=new U;class Gh extends qe{constructor(t=new Me,e=new ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=o,t.ray.intersectsSphere(Po)===!1)return;Tc.copy(s).invert(),Ha.copy(t.ray).applyMatrix4(Tc);const a=o/s.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let _=d,y=f;_<y;_++){const g=c.getX(_);Lo.fromBufferAttribute(p,g),Ac(Lo,g,l,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(p.count,r.start+r.count);for(let _=d,y=f;_<y;_++)Lo.fromBufferAttribute(p,_),Ac(Lo,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ac(i,t,e,n,s,o,r){const a=Ha.distanceSqToPoint(i);if(a<e){const l=new U;Ha.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Hh extends je{constructor(t=[],e=ui,n,s,o,r,a,l,c,h){super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sf extends je{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps extends je{constructor(t,e,n=Hn,s,o,r,a=Ue,l=Ue,c,h=ni,p=1){if(h!==ni&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:p};super(d,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Vh extends ps{constructor(t,e=Hn,n=ui,s,o,r=Ue,a=Ue,l,c=ni){const h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,o,r,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Wh extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class it extends Me{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],p=[];let d=0,f=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function _(y,g,m,w,E,x,b,M,u,v,R){const S=x/u,P=b/v,I=x/2,N=b/2,z=M/2,G=u+1,j=v+1;let B=0,st=0;const J=new U;for(let W=0;W<j;W++){const ct=W*P-N;for(let ut=0;ut<G;ut++){const Ft=ut*S-I;J[y]=Ft*w,J[g]=ct*E,J[m]=z,c.push(J.x,J.y,J.z),J[y]=0,J[g]=0,J[m]=M>0?1:-1,h.push(J.x,J.y,J.z),p.push(ut/u),p.push(1-W/v),B+=1}}for(let W=0;W<v;W++)for(let ct=0;ct<u;ct++){const ut=d+ct+G*W,Ft=d+ct+G*(W+1),q=d+(ct+1)+G*(W+1),pt=d+(ct+1)+G*W;l.push(ut,Ft,pt),l.push(Ft,q,pt),st+=6}a.addGroup(f,st,R),f+=st,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new it(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Li extends Me{constructor(t=1,e=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],h=e/2,p=Math.PI/2*t,d=e,f=2*p+d,_=n*2+o,y=s+1,g=new U,m=new U;for(let w=0;w<=_;w++){let E=0,x=0,b=0,M=0;if(w<=n){const R=w/n,S=R*Math.PI/2;x=-h-t*Math.cos(S),b=t*Math.sin(S),M=-t*Math.cos(S),E=R*p}else if(w<=n+o){const R=(w-n)/o;x=-h+R*e,b=t,M=0,E=p+R*d}else{const R=(w-n-o)/n,S=R*Math.PI/2;x=h+t*Math.sin(S),b=t*Math.cos(S),M=t*Math.sin(S),E=p+d+R*p}const u=Math.max(0,Math.min(1,E/f));let v=0;w===0?v=-.5/s:w===_&&(v=.5/s);for(let R=0;R<=s;R++){const S=R/s,P=S*Math.PI*2,I=Math.sin(P),N=Math.cos(P);m.x=-b*N,m.y=x,m.z=b*I,a.push(m.x,m.y,m.z),g.set(-b*N,M,b*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+v,u)}if(w>0){const R=(w-1)*y;for(let S=0;S<s;S++){const P=R+S,I=R+S+1,N=w*y+S,z=w*y+S+1;r.push(P,I,N),r.push(I,z,N)}}}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class us extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new U,h=new gt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){const f=n+p/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)o.push(p,p+1,0);this.setIndex(o),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ct extends Me{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],p=[],d=[],f=[];let _=0;const y=[],g=n/2;let m=0;w(),r===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function w(){const x=new U,b=new U;let M=0;const u=(e-t)/n;for(let v=0;v<=o;v++){const R=[],S=v/o,P=S*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,z=N*l+a,G=Math.sin(z),j=Math.cos(z);b.x=P*G,b.y=-S*n+g,b.z=P*j,p.push(b.x,b.y,b.z),x.set(G,u,j).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-S),R.push(_++)}y.push(R)}for(let v=0;v<s;v++)for(let R=0;R<o;R++){const S=y[R][v],P=y[R+1][v],I=y[R+1][v+1],N=y[R][v+1];(t>0||R!==0)&&(h.push(S,P,N),M+=3),(e>0||R!==o-1)&&(h.push(P,I,N),M+=3)}c.addGroup(m,M,0),m+=M}function E(x){const b=_,M=new gt,u=new U;let v=0;const R=x===!0?t:e,S=x===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),_++;const P=_;for(let I=0;I<=s;I++){const z=I/s*l+a,G=Math.cos(z),j=Math.sin(z);u.x=R*j,u.y=g*S,u.z=R*G,p.push(u.x,u.y,u.z),d.push(0,S,0),M.x=G*.5+.5,M.y=j*.5*S+.5,f.push(M.x,M.y),_++}for(let I=0;I<s;I++){const N=b+I,z=P+I;x===!0?h.push(z,z+1,N):h.push(z+1,z,N),v+=3}c.addGroup(m,v,x===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class De extends Ct{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new De(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gl extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(o.slice(),3)),this.setAttribute("uv",new $t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const E=new U,x=new U,b=new U;for(let M=0;M<e.length;M+=3)f(e[M+0],E),f(e[M+1],x),f(e[M+2],b),l(E,x,b,w)}function l(w,E,x,b){const M=b+1,u=[];for(let v=0;v<=M;v++){u[v]=[];const R=w.clone().lerp(x,v/M),S=E.clone().lerp(x,v/M),P=M-v;for(let I=0;I<=P;I++)I===0&&v===M?u[v][I]=R:u[v][I]=R.clone().lerp(S,I/P)}for(let v=0;v<M;v++)for(let R=0;R<2*(M-v)-1;R++){const S=Math.floor(R/2);R%2===0?(d(u[v][S+1]),d(u[v+1][S]),d(u[v][S])):(d(u[v][S+1]),d(u[v+1][S+1]),d(u[v+1][S]))}}function c(w){const E=new U;for(let x=0;x<o.length;x+=3)E.x=o[x+0],E.y=o[x+1],E.z=o[x+2],E.normalize().multiplyScalar(w),o[x+0]=E.x,o[x+1]=E.y,o[x+2]=E.z}function h(){const w=new U;for(let E=0;E<o.length;E+=3){w.x=o[E+0],w.y=o[E+1],w.z=o[E+2];const x=g(w)/2/Math.PI+.5,b=m(w)/Math.PI+.5;r.push(x,1-b)}_(),p()}function p(){for(let w=0;w<r.length;w+=6){const E=r[w+0],x=r[w+2],b=r[w+4],M=Math.max(E,x,b),u=Math.min(E,x,b);M>.9&&u<.1&&(E<.2&&(r[w+0]+=1),x<.2&&(r[w+2]+=1),b<.2&&(r[w+4]+=1))}}function d(w){o.push(w.x,w.y,w.z)}function f(w,E){const x=w*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function _(){const w=new U,E=new U,x=new U,b=new U,M=new gt,u=new gt,v=new gt;for(let R=0,S=0;R<o.length;R+=9,S+=6){w.set(o[R+0],o[R+1],o[R+2]),E.set(o[R+3],o[R+4],o[R+5]),x.set(o[R+6],o[R+7],o[R+8]),M.set(r[S+0],r[S+1]),u.set(r[S+2],r[S+3]),v.set(r[S+4],r[S+5]),b.copy(w).add(E).add(x).divideScalar(3);const P=g(b);y(M,S+0,w,P),y(u,S+2,E,P),y(v,S+4,x,P)}}function y(w,E,x,b){b<0&&w.x===1&&(r[E]=w.x-1),x.x===0&&x.z===0&&(r[E]=b/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.vertices,t.indices,t.radius,t.detail)}}class Ln extends gl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ln(t.radius,t.detail)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new gt:new U);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],o=[],r=[],a=new U,l=new be;for(let f=0;f<=t;f++){const _=f/t;s[f]=this.getTangentAt(_,new U)}o[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(oe(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,_))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(oe(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),r[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class _l extends Vn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class of extends _l{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function xl(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,p){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+p)+(l-a)/p;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Rc=new U,Cc=new U,qr=new xl,Zr=new xl,Jr=new xl;class Ri extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Cc.subVectors(s[0],s[1]).add(s[0]),c=Cc);const p=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Rc.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),_<1e-4&&(_=y),g<1e-4&&(g=y),qr.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,_,y,g),Zr.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,_,y,g),Jr.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,_,y,g)}else this.curveType==="catmullrom"&&(qr.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Zr.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),Jr.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(qr.calc(l),Zr.calc(l),Jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function rf(i,t){const e=1-i;return e*e*t}function af(i,t){return 2*(1-i)*i*t}function lf(i,t){return i*i*t}function Hs(i,t,e,n){return rf(i,t)+af(i,e)+lf(i,n)}function cf(i,t){const e=1-i;return e*e*e*t}function hf(i,t){const e=1-i;return 3*e*e*i*t}function uf(i,t){return 3*(1-i)*i*i*t}function df(i,t){return i*i*i*t}function Vs(i,t,e,n,s){return cf(i,t)+hf(i,e)+uf(i,n)+df(i,s)}class Xh extends Vn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Vs(t,s.x,o.x,r.x,a.x),Vs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ff extends Vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Vs(t,s.x,o.x,r.x,a.x),Vs(t,s.y,o.y,r.y,a.y),Vs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yh extends Vn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pf extends Vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends Vn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Hs(t,s.x,o.x,r.x),Hs(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zh extends Vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Hs(t,s.x,o.x,r.x),Hs(t,s.y,o.y,r.y),Hs(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jh extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return n.set(Pc(a,l.x,c.x,h.x,p.x),Pc(a,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var lr=Object.freeze({__proto__:null,ArcCurve:of,CatmullRomCurve3:Ri,CubicBezierCurve:Xh,CubicBezierCurve3:ff,EllipseCurve:_l,LineCurve:Yh,LineCurve3:pf,QuadraticBezierCurve:qh,QuadraticBezierCurve3:Zh,SplineCurve:Jh});class mf extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new lr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Lc extends mf{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yh(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new qh(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Xh(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Jh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new _l(t,e,n,s,o,r,a,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fi extends Lc{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Lc().fromJSON(s))}return this}}function gf(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Kh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(n&&(o=Sf(i,t,o,e)),i.length>80*e){a=i[0],l=i[1];let h=a,p=l;for(let d=e;d<s;d+=e){const f=i[d],_=i[d+1];f<a&&(a=f),_<l&&(l=_),f>h&&(h=f),_>p&&(p=_)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Ks(o,r,e,a,l,c,0),r}function Kh(i,t,e,n,s){let o;if(s===If(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=Ic(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=Ic(r/n|0,i[r],i[r+1],o);return o&&ms(o,o.next)&&(Qs(o),o=o.next),o}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ms(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Qs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Tf(i,n,s,o);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(o?xf(i,n,s,o):_f(i)){t.push(l.i,i.i,c.i),Qs(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=vf(Ui(i),t),Ks(i,t,e,n,s,o,2)):r===2&&Mf(i,t,e,n,s,o):Ks(Ui(i),t,e,n,s,o,1);break}}}function _f(i){const t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,o,r),p=Math.min(a,l,c),d=Math.max(s,o,r),f=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=p&&_.y<=f&&Fs(s,a,o,l,r,c,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function xf(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ie(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,p=o.y,d=r.y,f=Math.min(a,l,c),_=Math.min(h,p,d),y=Math.max(a,l,c),g=Math.max(h,p,d),m=Va(f,_,t,e,n),w=Va(y,g,t,e,n);let E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=w;){if(E.x>=f&&E.x<=y&&E.y>=_&&E.y<=g&&E!==s&&E!==r&&Fs(a,h,l,p,c,d,E.x,E.y)&&Ie(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=y&&x.y>=_&&x.y<=g&&x!==s&&x!==r&&Fs(a,h,l,p,c,d,x.x,x.y)&&Ie(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=y&&E.y>=_&&E.y<=g&&E!==s&&E!==r&&Fs(a,h,l,p,c,d,E.x,E.y)&&Ie(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=w;){if(x.x>=f&&x.x<=y&&x.y>=_&&x.y<=g&&x!==s&&x!==r&&Fs(a,h,l,p,c,d,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vf(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ms(n,s)&&Qh(n,e,e.next,s)&&$s(n,s)&&$s(s,n)&&(t.push(n.i,e.i,s.i),Qs(e),Qs(e.next),e=i=s),e=e.next}while(e!==i);return Ui(e)}function Mf(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Cf(r,a)){let l=jh(r,a);r=Ui(r,r.next),l=Ui(l,l.next),Ks(r,t,e,n,s,o,0),Ks(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Sf(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=Kh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Rf(c))}s.sort(wf);for(let o=0;o<s.length;o++)e=yf(s[o],e);return e}function wf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function yf(i,t){const e=bf(i,t);if(!e)return t;const n=jh(e,i);return Ui(n,n.next),Ui(e,e.next)}function bf(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(ms(i,e))return e;do{if(ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>o&&(o=p,r=e.x<e.next.x?e:e.next,p===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$h(s<c?n:o,s,l,c,s<c?o:n,s,e.x,e.y)){const p=Math.abs(s-e.y)/(n-e.x);$s(e,i)&&(p<h||p===h&&(e.x>r.x||e.x===r.x&&Ef(r,e)))&&(r=e,h=p)}e=e.next}while(e!==a);return r}function Ef(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function Tf(i,t,e,n){let s=i;do s.z===0&&(s.z=Va(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Af(s)}function Af(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Va(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $h(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Fs(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&$h(i,t,e,n,s,o,r,a)}function Cf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pf(i,t)&&($s(i,t)&&$s(t,i)&&Lf(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||ms(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ms(i,t){return i.x===t.x&&i.y===t.y}function Qh(i,t,e,n){const s=Do(Ie(i,t,e)),o=Do(Ie(i,t,n)),r=Do(Ie(e,n,i)),a=Do(Ie(e,n,t));return!!(s!==o&&r!==a||s===0&&Io(i,e,t)||o===0&&Io(i,n,t)||r===0&&Io(e,i,n)||a===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Do(i){return i>0?1:i<0?-1:0}function Pf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $s(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function Lf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jh(i,t){const e=Wa(i.i,i.x,i.y),n=Wa(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Ic(i,t,e,n){const s=Wa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function If(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Df{static triangulate(t,e,n=2){return gf(t,e,n)}}class jn{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Dc(t),Nc(n,t);let r=t.length;e.forEach(Dc);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Nc(n,e[l]);const a=Df.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Dc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class vs extends Me{constructor(t=new Fi([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Nf;let E,x=!1,b,M,u,v;if(m){E=m.getSpacedPoints(h),x=!0,d=!1;const H=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,H),M=new U,u=new U,v=new U}d||(g=0,f=0,_=0,y=0);const R=a.extractPoints(c);let S=R.shape;const P=R.holes;!jn.isClockWise(S)&&(S=S.reverse());for(let H=0,nt=P.length;H<nt;H++){const ot=P[H];jn.isClockWise(ot)&&(P[H]=ot.reverse())}function N(H){const ot=10000000000000001e-36;let _t=H[0];for(let ht=1;ht<=H.length;ht++){const Wt=ht%H.length,Gt=H[Wt],V=Gt.x-_t.x,St=Gt.y-_t.y,Rt=V*V+St*St,F=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(_t.x),Math.abs(_t.y)),Kt=ot*F*F;if(Rt<=Kt){H.splice(Wt,1),ht--;continue}_t=Gt}}N(S),P.forEach(N);const z=P.length,G=S;for(let H=0;H<z;H++){const nt=P[H];S=S.concat(nt)}function j(H,nt,ot){return nt||me("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(nt,ot)}const B=S.length;function st(H,nt,ot){let _t,ht,Wt;const Gt=H.x-nt.x,V=H.y-nt.y,St=ot.x-H.x,Rt=ot.y-H.y,F=Gt*Gt+V*V,Kt=Gt*Rt-V*St;if(Math.abs(Kt)>Number.EPSILON){const Vt=Math.sqrt(F),ae=Math.sqrt(St*St+Rt*Rt),Pt=nt.x-V/Vt,Se=nt.y+Gt/Vt,Qt=ot.x-Rt/ae,te=ot.y+St/ae,L=((Qt-Pt)*Rt-(te-Se)*St)/(Gt*Rt-V*St);_t=Pt+Gt*L-H.x,ht=Se+V*L-H.y;const T=_t*_t+ht*ht;if(T<=2)return new gt(_t,ht);Wt=Math.sqrt(T/2)}else{let Vt=!1;Gt>Number.EPSILON?St>Number.EPSILON&&(Vt=!0):Gt<-Number.EPSILON?St<-Number.EPSILON&&(Vt=!0):Math.sign(V)===Math.sign(Rt)&&(Vt=!0),Vt?(_t=-V,ht=Gt,Wt=Math.sqrt(F)):(_t=Gt,ht=V,Wt=Math.sqrt(F/2))}return new gt(_t/Wt,ht/Wt)}const J=[];for(let H=0,nt=G.length,ot=nt-1,_t=H+1;H<nt;H++,ot++,_t++)ot===nt&&(ot=0),_t===nt&&(_t=0),J[H]=st(G[H],G[ot],G[_t]);const W=[];let ct,ut=J.concat();for(let H=0,nt=z;H<nt;H++){const ot=P[H];ct=[];for(let _t=0,ht=ot.length,Wt=ht-1,Gt=_t+1;_t<ht;_t++,Wt++,Gt++)Wt===ht&&(Wt=0),Gt===ht&&(Gt=0),ct[_t]=st(ot[_t],ot[Wt],ot[Gt]);W.push(ct),ut=ut.concat(ct)}let Ft;if(g===0)Ft=jn.triangulateShape(G,P);else{const H=[],nt=[];for(let ot=0;ot<g;ot++){const _t=ot/g,ht=f*Math.cos(_t*Math.PI/2),Wt=_*Math.sin(_t*Math.PI/2)+y;for(let Gt=0,V=G.length;Gt<V;Gt++){const St=j(G[Gt],J[Gt],Wt);Lt(St.x,St.y,-ht),_t===0&&H.push(St)}for(let Gt=0,V=z;Gt<V;Gt++){const St=P[Gt];ct=W[Gt];const Rt=[];for(let F=0,Kt=St.length;F<Kt;F++){const Vt=j(St[F],ct[F],Wt);Lt(Vt.x,Vt.y,-ht),_t===0&&Rt.push(Vt)}_t===0&&nt.push(Rt)}}Ft=jn.triangulateShape(H,nt)}const q=Ft.length,pt=_+y;for(let H=0;H<B;H++){const nt=d?j(S[H],ut[H],pt):S[H];x?(u.copy(b.normals[0]).multiplyScalar(nt.x),M.copy(b.binormals[0]).multiplyScalar(nt.y),v.copy(E[0]).add(u).add(M),Lt(v.x,v.y,v.z)):Lt(nt.x,nt.y,0)}for(let H=1;H<=h;H++)for(let nt=0;nt<B;nt++){const ot=d?j(S[nt],ut[nt],pt):S[nt];x?(u.copy(b.normals[H]).multiplyScalar(ot.x),M.copy(b.binormals[H]).multiplyScalar(ot.y),v.copy(E[H]).add(u).add(M),Lt(v.x,v.y,v.z)):Lt(ot.x,ot.y,p/h*H)}for(let H=g-1;H>=0;H--){const nt=H/g,ot=f*Math.cos(nt*Math.PI/2),_t=_*Math.sin(nt*Math.PI/2)+y;for(let ht=0,Wt=G.length;ht<Wt;ht++){const Gt=j(G[ht],J[ht],_t);Lt(Gt.x,Gt.y,p+ot)}for(let ht=0,Wt=P.length;ht<Wt;ht++){const Gt=P[ht];ct=W[ht];for(let V=0,St=Gt.length;V<St;V++){const Rt=j(Gt[V],ct[V],_t);x?Lt(Rt.x,Rt.y+E[h-1].y,E[h-1].x+ot):Lt(Rt.x,Rt.y,p+ot)}}}wt(),At();function wt(){const H=s.length/3;if(d){let nt=0,ot=B*nt;for(let _t=0;_t<q;_t++){const ht=Ft[_t];Mt(ht[2]+ot,ht[1]+ot,ht[0]+ot)}nt=h+g*2,ot=B*nt;for(let _t=0;_t<q;_t++){const ht=Ft[_t];Mt(ht[0]+ot,ht[1]+ot,ht[2]+ot)}}else{for(let nt=0;nt<q;nt++){const ot=Ft[nt];Mt(ot[2],ot[1],ot[0])}for(let nt=0;nt<q;nt++){const ot=Ft[nt];Mt(ot[0]+B*h,ot[1]+B*h,ot[2]+B*h)}}n.addGroup(H,s.length/3-H,0)}function At(){const H=s.length/3;let nt=0;yt(G,nt),nt+=G.length;for(let ot=0,_t=P.length;ot<_t;ot++){const ht=P[ot];yt(ht,nt),nt+=ht.length}n.addGroup(H,s.length/3-H,1)}function yt(H,nt){let ot=H.length;for(;--ot>=0;){const _t=ot;let ht=ot-1;ht<0&&(ht=H.length-1);for(let Wt=0,Gt=h+g*2;Wt<Gt;Wt++){const V=B*Wt,St=B*(Wt+1),Rt=nt+_t+V,F=nt+ht+V,Kt=nt+ht+St,Vt=nt+_t+St;at(Rt,F,Kt,Vt)}}}function Lt(H,nt,ot){l.push(H),l.push(nt),l.push(ot)}function Mt(H,nt,ot){X(H),X(nt),X(ot);const _t=s.length/3,ht=w.generateTopUV(n,s,_t-3,_t-2,_t-1);lt(ht[0]),lt(ht[1]),lt(ht[2])}function at(H,nt,ot,_t){X(H),X(nt),X(_t),X(nt),X(ot),X(_t);const ht=s.length/3,Wt=w.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);lt(Wt[0]),lt(Wt[1]),lt(Wt[3]),lt(Wt[1]),lt(Wt[2]),lt(Wt[3])}function X(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function lt(H){o.push(H.x),o.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Uf(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lr[s.type]().fromJSON(s)),new vs(n,t.options)}}const Nf={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(o,r),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],d=t[s*3],f=t[s*3+1],_=t[s*3+2],y=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new gt(r,1-l),new gt(c,1-p),new gt(d,1-_),new gt(y,1-m)]:[new gt(a,1-l),new gt(h,1-p),new gt(f,1-_),new gt(g,1-m)]}};function Uf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ye extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,f=[],_=[],y=[],g=[];for(let m=0;m<h;m++){const w=m*d-r;for(let E=0;E<c;E++){const x=E*p-o;_.push(x,-w,0),y.push(0,0,1),g.push(E/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){const E=w+c*m,x=w+c*(m+1),b=w+1+c*(m+1),M=w+1+c*m;f.push(E,x,M),f.push(x,b,M)}this.setIndex(f),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class mr extends Me{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let p=t;const d=(e-t)/s,f=new U,_=new gt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){const m=o+g/n*r;f.x=p*Math.cos(m),f.y=p*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/e+1)/2,_.y=(f.y/e+1)/2,h.push(_.x,_.y)}p+=d}for(let y=0;y<s;y++){const g=y*(n+1);for(let m=0;m<n;m++){const w=m+g,E=w,x=w+n+1,b=w+n+2,M=w+1;a.push(E,x,M),a.push(x,b,M)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class vl extends Me{constructor(t=new Fi([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(r,2));function c(h){const p=s.length/3,d=h.extractPoints(e);let f=d.shape;const _=d.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=_.length;g<m;g++){const w=_[g];jn.isClockWise(w)===!0&&(_[g]=w.reverse())}const y=jn.triangulateShape(f,_);for(let g=0,m=_.length;g<m;g++){const w=_[g];f=f.concat(w)}for(let g=0,m=f.length;g<m;g++){const w=f[g];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let g=0,m=y.length;g<m;g++){const w=y[g],E=w[0]+p,x=w[1]+p,b=w[2]+p;n.push(E,x,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Of(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new vl(n,t.curveSegments)}}function Of(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Be extends Me{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],p=new U,d=new U,f=[],_=[],y=[],g=[];for(let m=0;m<=n;m++){const w=[],E=m/n,x=r+E*a,b=t*Math.cos(x),M=Math.sqrt(t*t-b*b);let u=0;m===0&&r===0?u=.5/e:m===n&&l===Math.PI&&(u=-.5/e);for(let v=0;v<=e;v++){const R=v/e,S=s+R*o;p.x=-M*Math.cos(S),p.y=b,p.z=M*Math.sin(S),_.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),g.push(R+u,1-E),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){const E=h[m][w+1],x=h[m][w],b=h[m+1][w],M=h[m+1][w+1];(m!==0||r>0)&&f.push(E,x,M),(m!==n-1||l<Math.PI)&&f.push(x,b,M)}this.setIndex(f),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends Me{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],p=[],d=new U,f=new U,_=new U;for(let y=0;y<=n;y++){const g=r+y/n*a;for(let m=0;m<=s;m++){const w=m/s*o;f.x=(t+e*Math.cos(g))*Math.cos(w),f.y=(t+e*Math.cos(g))*Math.sin(w),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),_.subVectors(f,d).normalize(),h.push(_.x,_.y,_.z),p.push(m/s),p.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){const m=(s+1)*y+g-1,w=(s+1)*(y-1)+g-1,E=(s+1)*(y-1)+g,x=(s+1)*y+g;l.push(m,w,x),l.push(w,E,x)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class hi extends Me{constructor(t=new Zh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new U,l=new U,c=new gt;let h=new U;const p=[],d=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){for(let E=0;E<e;E++)g(E);g(o===!1?e:0),w(),m()}function g(E){h=t.getPointAt(E/e,h);const x=r.normals[E],b=r.binormals[E];for(let M=0;M<=s;M++){const u=M/s*Math.PI*2,v=Math.sin(u),R=-Math.cos(u);l.x=R*x.x+v*b.x,l.y=R*x.y+v*b.y,l.z=R*x.z+v*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,p.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=e;E++)for(let x=1;x<=s;x++){const b=(s+1)*(E-1)+(x-1),M=(s+1)*E+(x-1),u=(s+1)*E+x,v=(s+1)*(E-1)+x;_.push(b,M,v),_.push(M,u,v)}}function w(){for(let E=0;E<=e;E++)for(let x=0;x<=s;x++)c.x=E/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new hi(new lr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Uc(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uc(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=gs(i[e]);for(const s in n)t[s]=n[s]}return t}function Uc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ff(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const js={clone:gs,merge:sn};var Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class eu extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Z extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=er,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nu extends Z{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class kf extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=er,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gf extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hf extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ml extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Vf extends Ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Kr=new be,Oc=new U,Fc=new U;class iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kr,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const No=new U,Uo=new di,Bn=new U;class su extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Uo,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(No,Uo,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ci=new U,Bc=new gt,zc=new gt;class Sn extends su{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Wf extends iu{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class ou extends Ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Sl extends su{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Xf extends iu{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ru extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Xf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ji=-90,ts=1;class wl extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(ji,ts,t,e);s.layers=this.layers,this.add(s);const o=new Sn(ji,ts,t,e);o.layers=this.layers,this.add(o);const r=new Sn(ji,ts,t,e);r.layers=this.layers,this.add(r);const a=new Sn(ji,ts,t,e);a.layers=this.layers,this.add(a);const l=new Sn(ji,ts,t,e);l.layers=this.layers,this.add(l);const c=new Sn(ji,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yf extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class qf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zf(){this._document.hidden===!1&&this.reset()}class Jf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ie("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class kc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kf extends pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Gc(i,t,e,n){const s=$f(n);switch(e){case Th:return i*t;case sl:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case fa:return Math.max(i,8)*Math.max(t,8)/2;case ma:case ga:case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case jo:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case Oa:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tr:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(i){switch(i){case gn:case wh:return{byteLength:1,components:1};case Ys:case yh:case un:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Hn:case el:case wn:return{byteLength:4,components:1};case bh:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);function au(){let i=null,t=!1,e=null,n=null;function s(o,r){n=i.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Qf(i){const t=new WeakMap;function e(l,c){const h=l.array,p=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){const p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){const y=d[f],g=d[_];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let _=0,y=d.length;_<y;_++){const g=d[_];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:o,remove:r,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ANISOTROPY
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,Kp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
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
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Em=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:jf,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:op,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:_p,color_fragment:xp,color_pars_fragment:vp,color_pars_vertex:Mp,color_vertex:Sp,common:wp,defaultnormal_vertex:yp,displacementmap_pars_vertex:bp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Rp,colorspace_pars_fragment:Cp,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Ip,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Up,fog_pars_vertex:Op,fog_fragment:Fp,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Xp,lights_toon_pars_fragment:Yp,lights_phong_fragment:qp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:Kp,lights_fragment_begin:$p,lights_fragment_maps:Qp,lights_fragment_end:jp,lightprobes_pars_fragment:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:o0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:_0,normal_pars_fragment:x0,normal_pars_vertex:v0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:O0,shadowmask_pars_fragment:F0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:k0,skinnormal_vertex:G0,specularmap_fragment:H0,specularmap_pars_fragment:V0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:q0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:$0,background_vert:Q0,background_frag:j0,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:om,distance_vert:rm,distance_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:um,meshbasic_vert:dm,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:_m,meshnormal_vert:xm,meshnormal_frag:vm,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:wm,meshphysical_frag:ym,meshtoon_vert:bm,meshtoon_frag:Em,points_vert:Tm,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Lm};class yl extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new it(5,5,5),o=new rn({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Pi});o.uniforms.tEquirect.value=e;const r=new A(s,o),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=cn),new wl(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class lu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wl(1,10,null),this._boxMesh=new A(new it(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=t,o.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function cr(i,t,e){return new yl(i,{minFilter:ds,generateMipmaps:t,type:un,colorSpace:nr,depthBuffer:e})}function Ms(i,t,e){return new rn({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Qe,blending:Pi,depthTest:!1,depthWrite:!1})}function Hc(i){return Ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vc(i){return Ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Im=256,Wc=256,Dm=512;class Nm{constructor(t){this._cubeMapGenerator=new lu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(rr(6/o),16),Im),a=Math.min(2*r,Wc),l=2/a,c=2/r,h=Math.max(Math.sqrt(Math.max(o*o-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=cr(r,!1,!1),n.texture.minFilter=cn);const p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Um());const d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ui||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(rr(s),Wc),Dm);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cr(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Um(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const kt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},kn={basic:{uniforms:sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:sn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:sn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new vt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:sn([kt.points,kt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:sn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:sn([kt.common,kt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:sn([kt.sprite,kt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:sn([kt.common,kt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:sn([kt.lights,kt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};kn.physical={uniforms:sn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Oo={r:0,b:0,g:0},Om=new be,cu=new se;cu.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t,e,n,s,o){const r=new vt(0);let a=s===!0?0:1,l,c,h=null,p=0,d=null,f=new WeakMap,_=null;function y(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){const u=M.mapping;(u===ui||u===Di||u===Vo||u===Wo)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(b):M=t.get(M)}return M}function g(b){const M=b.background;let u=f.get(b);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},f.set(b,u));const v=b.backgroundBlurriness;if(u.texture!==M||u.version!==M.pmremVersion||u.blurriness!==v){const R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new Nm(i)),u.renderTarget=_.fromTexture(M,v,u.renderTarget),u.texture!==M&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),M.addEventListener("dispose",u.onTextureDispose),u.texture=M),u.version=M.pmremVersion,u.blurriness=v}return u.renderTarget.texture}function m(b){let M=!1;const u=y(b);u===null?E(r,a):u&&u.isColor&&(E(u,1),M=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(b,M){const u=y(M);u&&u.isCubeTexture?(c===void 0&&(c=new A(new it(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:gs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(M.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cu),c.material.toneMapped=fe.getTransfer(u.colorSpace)!==we,(h!==u||p!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,p=u.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new A(new ye(2,2),new rn({name:"BackgroundMaterial",uniforms:gs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(u.colorSpace)!==we,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||p!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,p=u.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function E(b,M){b.getRGB(Oo,tu(i)),e.buffers.color.setClear(Oo.r,Oo.g,Oo.b,M,o)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return r},setClearColor:function(b,M=1){r.set(b),a=M,E(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,E(r,a)},render:m,addToRenderList:w,dispose:x}}function Bm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(P,I,N,z,G){let j=!1;const B=p(P,z,N,I);o!==B&&(o=B,c(o.object)),j=f(P,z,N,G),j&&_(P,z,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(P,I,N,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function p(P,I,N,z){const G=z.wireframe===!0;let j=n[I.id];j===void 0&&(j={},n[I.id]=j);const B=P.isInstancedMesh===!0?P.id:0;let st=j[B];st===void 0&&(st={},j[B]=st);let J=st[N.id];J===void 0&&(J={},st[N.id]=J);let W=J[G];return W===void 0&&(W=d(l()),J[G]=W),W}function d(P){const I=[],N=[],z=[];for(let G=0;G<e;G++)I[G]=0,N[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,I,N,z){const G=o.attributes,j=I.attributes;let B=0;const st=N.getAttributes();for(const J in st)if(st[J].location>=0){const ct=G[J];let ut=j[J];if(ut===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor)),ct===void 0||ct.attribute!==ut||ut&&ct.data!==ut.data)return!0;B++}return o.attributesNum!==B||o.index!==z}function _(P,I,N,z){const G={},j=I.attributes;let B=0;const st=N.getAttributes();for(const J in st)if(st[J].location>=0){let ct=j[J];ct===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor));const ut={};ut.attribute=ct,ct&&ct.data&&(ut.data=ct.data),G[J]=ut,B++}o.attributes=G,o.attributesNum=B,o.index=z}function y(){const P=o.newAttributes;for(let I=0,N=P.length;I<N;I++)P[I]=0}function g(P){m(P,0)}function m(P,I){const N=o.newAttributes,z=o.enabledAttributes,G=o.attributeDivisors;N[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),G[P]!==I&&(i.vertexAttribDivisor(P,I),G[P]=I)}function w(){const P=o.newAttributes,I=o.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==P[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function E(P,I,N,z,G,j,B){B===!0?i.vertexAttribIPointer(P,I,N,G,j):i.vertexAttribPointer(P,I,N,z,G,j)}function x(P,I,N,z){y();const G=z.attributes,j=N.getAttributes(),B=I.defaultAttributeValues;for(const st in j){const J=j[st];if(J.location>=0){let W=G[st];if(W===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const ct=W.normalized,ut=W.itemSize,Ft=t.get(W);if(Ft===void 0)continue;const q=Ft.buffer,pt=Ft.type,wt=Ft.bytesPerElement,At=pt===i.INT||pt===i.UNSIGNED_INT||W.gpuType===el;if(W.isInterleavedBufferAttribute){const yt=W.data,Lt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Mt=W.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let at=0;at<J.locationSize;at++)m(J.location+at,yt.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let at=0;at<J.locationSize;at++)g(J.location+at);i.bindBuffer(i.ARRAY_BUFFER,q);for(let at=0;at<J.locationSize;at++)E(J.location+at,ut/J.locationSize,pt,ct,Lt*wt,(Mt+ut/J.locationSize*at)*wt,At)}else{if(W.isInstancedBufferAttribute){for(let yt=0;yt<J.locationSize;yt++)m(J.location+yt,W.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let yt=0;yt<J.locationSize;yt++)g(J.location+yt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let yt=0;yt<J.locationSize;yt++)E(J.location+yt,ut/J.locationSize,pt,ct,ut*wt,ut/J.locationSize*yt*wt,At)}}else if(B!==void 0){const ct=B[st];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(J.location,ct);break;case 3:i.vertexAttrib3fv(J.location,ct);break;case 4:i.vertexAttrib4fv(J.location,ct);break;default:i.vertexAttrib1fv(J.location,ct)}}}}w()}function b(){R();for(const P in n){const I=n[P];for(const N in I){const z=I[N];for(const G in z){const j=z[G];for(const B in j)h(j[B].object),delete j[B];delete z[G]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;const I=n[P.id];for(const N in I){const z=I[N];for(const G in z){const j=z[G];for(const B in j)h(j[B].object),delete j[B];delete z[G]}}delete n[P.id]}function u(P){for(const I in n){const N=n[I];for(const z in N){const G=N[z];if(G[P.id]===void 0)continue;const j=G[P.id];for(const B in j)h(j[B].object),delete j[B];delete G[P.id]}}}function v(P){for(const I in n){const N=n[I],z=P.isInstancedMesh===!0?P.id:0,G=N[z];if(G!==void 0){for(const j in G){const B=G[j];for(const st in B)h(B[st].object),delete B[st];delete G[j]}delete N[z],Object.keys(N).length===0&&delete n[I]}}}function R(){S(),r=!0,o!==s&&(o=s,c(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:u,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function zm(i,t,e){let n;function s(l){n=l}function o(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function km(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(u){return!(u!==Gn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){const v=u===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==gn&&u!==wn&&!v&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:x,maxSamples:b,samples:M}}function Gm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Pn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){const _=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||_===null||_.length===0||o&&!g)o?h(null):c();else{const w=o?0:n,E=w*4;let x=m.clippingState||null;l.value=x,x=h(_,d,E,f);for(let b=0;b!==E;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,f,_){const y=p!==null?p.length:0;let g=null;if(y!==0){if(g=l.value,_!==!0||g===null){const m=f+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,x=f;E!==y;++E,x+=4)r.copy(p[E]).applyMatrix4(w,a),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}const Xc=256,Hm=3,Vm=20,hu=256,uu=16,Wm=3,Xm=new U,Ym=new vt;class to{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Xm}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ym));const g=new wl(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xc,rr(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Di?this._setSize(t.image.length===0?Xc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=cr(t,!1,!1),n=Math.log2(t)-Hm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qm(),this._integrationMaterial=Zm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/uu);for(let r=0;r<=n;r++){const a=to.lodToRoughness(r,n);if(r>n-Wm)o.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(hu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jm());const n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}}function qm(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hu}u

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
	`)}function Zm(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uu}},`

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
	`)}function Jm(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vm}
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
	`)}function Km(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===Vo||f===Wo)if(t.has(d)){const _=t.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const y=new yl(_.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,_=f===Vo||f===Wo,y=f===ui||f===Di;if(_||y){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new to(i)),g=_?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const w=d.image;return _&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new to(i)),g=_?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Vo?d.mapping=ui:f===Wo&&(d.mapping=Di),d}function l(d){let f=0;const _=6;for(let y=0;y<_;y++)d[y]!==void 0&&f++;return f===_}function c(d){const f=d.target;f.removeEventListener("dispose",c);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function $m(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,t,e,n){const s={},o=new WeakMap,r=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",a),delete s[_.id],r.unregister(_);const y=o.get(_);y&&(t.remove(y),o.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),r.register(y,y.id,y),e.memory.geometries++),y}function h(_){const y=_.attributes;for(const g in y)t.update(y[g],i.ARRAY_BUFFER)}function p(_){const y=_.index,g=_.attributes.position;let m=0;if(g===void 0)return;const w=y!==null?y.count:g.count-1,E=g.count>=65535?Bh:Fh,x=new E(Math.ceil(w/3)*6,1),b=x.array;if(y!==null){const u=y.array;m=y.version;for(let v=0,R=0;v<w;v+=3){const S=u[v+0],P=u[v+1],I=u[v+2];b[R++]=S,b[R++]=P,b[R++]=P,b[R++]=I,b[R++]=I,b[R++]=S}}else{m=g.version;for(let u=0,v=0;u<w;u+=3){const R=u+0,S=u+1,P=u+2;b[v++]=R,b[v++]=S,b[v++]=S,b[v++]=P,b[v++]=P,b[v++]=R}}x.version=m;const M=o.get(_);M&&t.remove(M),o.set(_,x)}function d(_){const y=o.get(_);if(y){const g=_.index;g!==null&&y.version<g.version&&p(_)}else p(_);return o.get(_)}function f(){for(const _ in s){const y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function jm(i,t,e){let n;function s(p){n=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function l(p,d){i.drawElements(n,d,o,p*r),e.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,o,p*r,f),e.update(d,n,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,p,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:me("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,t,e){const n=new WeakMap,s=new Ce;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==p){let S=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),y===!0&&(x=2),g===!0&&(x=3);let b=a.attributes.position.count*x,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const u=new Float32Array(b*M*4*p),v=new Dh(u,b,M,p);v.type=wn,v.needsUpdate=!0;const R=x*4;for(let P=0;P<p;P++){const I=m[P],N=w[P],z=E[P],G=b*M*4*P;for(let j=0;j<I.count;j++){const B=j*R;_===!0&&(s.fromBufferAttribute(I,j),u[G+B+0]=s.x,u[G+B+1]=s.y,u[G+B+2]=s.z,u[G+B+3]=0),y===!0&&(s.fromBufferAttribute(N,j),u[G+B+4]=s.x,u[G+B+5]=s.y,u[G+B+6]=s.z,u[G+B+7]=0),g===!0&&(s.fromBufferAttribute(z,j),u[G+B+8]=s.x,u[G+B+9]=s.y,u[G+B+10]=s.z,u[G+B+11]=z.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new gt(b,M)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const y=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function ng(i,t,e,n,s){let o=new WeakMap;function r(c){const h=s.render.frame,p=c.geometry,d=t.get(c,p);if(o.get(d)!==h&&(t.update(d),o.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==h&&(f.update(),o.set(f,h))}return d}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const ig={[Ja]:"LINEAR_TONE_MAPPING",[Ka]:"REINHARD_TONE_MAPPING",[$a]:"CINEON_TONE_MAPPING",[fr]:"ACES_FILMIC_TONE_MAPPING",[ja]:"AGX_TONE_MAPPING",[tl]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function sg(i,t,e,n,s,o){const r=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Me;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));const p=new eu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new A(h,p),f=new Sl(-1,1,1,-1,0,1);let _=null,y=null,g=!1,m,w=null,E=[],x=!1,b=performance.now();this.setSize=function(M,u){r.setSize(M,u),a!==null&&a.setSize(M,u),l!==null&&l.setSize(M,u);for(let v=0;v<E.length;v++){const R=E[v];R.setSize&&R.setSize(M,u)}},this.setEffects=function(M){E=M,x=E.length>0&&E[0].isRenderPass===!0;const u=r.width,v=r.height;E.length>0&&a===null&&(a=new dn(u,v,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new dn(u,v,{type:un,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&E.some(S=>S.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new ps(u,v),o===!0&&(c.format=Kn,c.type=fs)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let S=0;S<E.length;S++){const P=E[S];P.setSize&&P.setSize(u,v),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,u){if(g||M.toneMapping===ti&&E.length===0)return!1;if(w=u,u!==null){const v=u.width,R=u.height;(r.width!==v||r.height!==R)&&this.setSize(v,R)}return x===!1&&M.setRenderTarget(r),m=M.toneMapping,M.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=m,g=!0;const u=performance.now(),v=(u-b)/1e3;b=u;let R=r,S=a;for(let P=0;P<E.length;P++){const I=E[P];I.enabled!==!1&&(I.render(M,S,R,v),I.needsSwap!==!1&&(R=S,S=S===a?l:a))}if(_!==M.outputColorSpace||y!==M.toneMapping){_=M.outputColorSpace,y=M.toneMapping,p.defines={},fe.getTransfer(_)===we&&(p.defines.SRGB_TRANSFER="");const P=ig[y];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(w),M.render(d,f),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const du=new je,fu=new ps(1,1),pu=new Vh(1),mu=new Dh,gu=new Bd,_u=new Hh,Yc=[],qc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),Kc=new Float32Array(4);function Ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Yc[s];if(o===void 0&&(o=new Float32Array(s),Yc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gr(i,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function og(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),We(e,n)}}function hg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),We(e,n)}}function ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),We(e,n)}}function dg(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function _r(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function Mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=_r(fu):o=du,e.setTexture2D(t||o,s)}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_r(pu):o=_u,e.setTextureCube(t||o,s)}function yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function bg(i){switch(i){case 5126:return og;case 35664:return rg;case 35665:return ag;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return _g;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return yg}}function Eg(i,t){i.uniform1fv(this.addr,t)}function Tg(i,t){const e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Ag(i,t){const e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){const e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Cg(i,t){const e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pg(i,t){const e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lg(i,t){const e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ig(i,t){i.uniform1iv(this.addr,t)}function Dg(i,t){i.uniform2iv(this.addr,t)}function Ng(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Og(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Bg(i,t){i.uniform3uiv(this.addr,t)}function zg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){const n=this.cache,s=t.length,o=gr(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),We(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=_r(fu):r=du;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Gg(i,t,e){const n=this.cache,s=t.length,o=gr(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),We(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||gu,o[r])}function Hg(i,t,e){const n=this.cache,s=t.length,o=gr(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),We(n,o));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_r(pu):r=_u;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function Vg(i,t,e){const n=this.cache,s=t.length,o=gr(e,s);Ve(n,o)||(i.uniform1iv(this.addr,o),We(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||mu,o[r])}function Wg(i){switch(i){case 5126:return Eg;case 35664:return Tg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Ig;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Ug;case 5125:return Og;case 36294:return Fg;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}class Xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}}class Yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}}class qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const $r=/(\w+)(\])?(\[|\.)?/g;function $c(i,t){i.seq.push(t),i.map[t.id]=t}function Zg(i,t,e){const n=i.name,s=n.length;for($r.lastIndex=0;;){const o=$r.exec(n),r=$r.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){$c(e,c===void 0?new Xg(a,i,t):new Yg(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new qg(a),$c(e,p)),e=p}}}class Ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Zg(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Qc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jg=37297;let Kg=0;function $g(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const jc=new se;function Qg(i){fe._getMatrix(jc,fe.workingColorSpace,i);const t=`mat3( ${jc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+$g(i.getShaderSource(t),a)}else return o}function jg(i,t){const e=Qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const t_={[Ja]:"Linear",[Ka]:"Reinhard",[$a]:"Cineon",[fr]:"ACESFilmic",[ja]:"AgX",[tl]:"Neutral",[Qa]:"Custom"};function e_(i,t){const e=t_[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new U;function n_(){fe.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function s_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Bs(i){return i!==""}function eh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(r_,a_)}function a_(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xa(e)}const l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(l_,c_)}function c_(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function sh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const h_={[Ho]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function u_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const d_={[Di]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const p_={[Za]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=u_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f_(e),p=m_(e),d=i_(e),f=s_(o),_=s.createProgram();let y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bs).join(`
`),g.length>0&&(g+=`
`)):(y=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),g=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ce.tonemapping_pars_fragment:"",e.toneMapping!==ti?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),r=Xa(r),r=eh(r,e),r=nh(r,e),a=Xa(a),a=eh(a,e),a=nh(a,e),r=ih(r),a=ih(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=m+y+r,E=m+g+a,x=Qc(s,s.VERTEX_SHADER,w),b=Qc(s,s.FRAGMENT_SHADER,E);s.attachShader(_,x),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(S){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(b)||"",z=P.trim(),G=I.trim(),j=N.trim();let B=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,b);else{const J=th(s,x,"vertex"),W=th(s,b,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+z+`
`+J+`
`+W)}else z!==""?ie("WebGLProgram: Program Info Log:",z):(G===""||j==="")&&(st=!1);st&&(S.diagnostics={runnable:B,programLog:z,vertexShader:{log:G,prefix:y},fragmentShader:{log:j,prefix:g}})}s.deleteShader(x),s.deleteShader(b),u=new Ko(s,_),v=o_(s,_)}let u;this.getUniforms=function(){return u===void 0&&M(this),u};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,Jg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=b,this}let __=0;class x_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v_(t),e.set(t,n)),n}}class v_{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}}function M_(i){return i===Ni||i===jo||i===tr}function S_(i,t,e,n,s,o){const r=new Nh,a=new x_,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(u){return l.add(u),u===0?"uv":`uv${u}`}function _(u,v,R,S,P,I){const N=S.fog,z=P.geometry,G=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?S.environment:null,j=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,B=t.get(u.envMap||G,j),st=d[u.type];let J=n.precision;u.precision!==null&&(J=n.getMaxPrecision(u.precision),J!==u.precision&&ie("WebGLProgram.getParameters:",u.precision,"not supported, using",J,"instead."));const W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ct=W!==void 0?W.length:0;let ut=0;z.morphAttributes.position!==void 0&&(ut=1),z.morphAttributes.normal!==void 0&&(ut=2),z.morphAttributes.color!==void 0&&(ut=3);let Ft,q,pt,wt;if(st){const zt=kn[st];Ft=zt.vertexShader,q=zt.fragmentShader}else{Ft=u.vertexShader,q=u.fragmentShader;const zt=a.getVertexShaderStage(u),le=a.getFragmentShaderStage(u);a.update(u,zt,le),pt=zt.id,wt=le.id}const At=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Lt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,at=!!u.map,X=!!u.matcap,lt=!!B,H=lt&&B.isPMREMTexture===!0,nt=!!u.aoMap,ot=!!u.lightMap,_t=!!u.bumpMap&&u.wireframe===!1,ht=!!u.normalMap,Wt=!!u.displacementMap,Gt=!!u.emissiveMap,V=!!u.metalnessMap,St=!!u.roughnessMap,Rt=u.anisotropy>0,F=u.clearcoat>0,Kt=u.diffuseRoughness>0,Vt=u.dispersion>0,ae=u.retroreflectivity>0,Pt=u.iridescence>0,Se=u.sheen>0,Qt=u.transmission>0,te=Rt&&!!u.anisotropyMap,L=F&&!!u.clearcoatMap,T=F&&!!u.clearcoatNormalMap,K=F&&!!u.clearcoatRoughnessMap,bt=Kt&&!!u.diffuseRoughnessMap,mt=Pt&&!!u.iridescenceMap,Dt=Pt&&!!u.iridescenceThicknessMap,Nt=Se&&!!u.sheenColorMap,ft=Se&&!!u.sheenRoughnessMap,O=!!u.specularMap,Y=!!u.specularColorMap,dt=!!u.specularIntensityMap,D=Qt&&!!u.transmissionMap,$=Qt&&!!u.thicknessMap,xt=!!u.gradientMap,Tt=!!u.alphaMap,It=u.alphaTest>0,Bt=!!u.alphaHash,ee=!!u.extensions;let Et=ti;u.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(Et=i.toneMapping);const re=H?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Jt={shaderID:st,shaderType:u.type,shaderName:u.name,vertexShader:Ft,fragmentShader:q,defines:u.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:J,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&P.instanceColor!==null,instancingMorph:Lt&&P.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:at,matcap:X,envMap:lt,envMapMode:lt&&B.mapping,envMapPMREM:H,envMapMaxLod:H?re.length-1:null,envMapSize:H?re[0].width:null,aoMap:nt,lightMap:ot,bumpMap:_t,normalMap:ht,displacementMap:Wt,emissiveMap:Gt,normalMapObjectSpace:ht&&u.normalMapType===ad,normalMapTangentSpace:ht&&u.normalMapType===er,packedNormalMap:ht&&u.normalMapType===er&&M_(u.normalMap.format),metalnessMap:V,roughnessMap:St,anisotropy:Rt,anisotropyMap:te,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Kt,diffuseRoughnessMap:bt,dispersion:Vt,retroreflection:ae,iridescence:Pt,iridescenceMap:mt,iridescenceThicknessMap:Dt,sheen:Se,sheenColorMap:Nt,sheenRoughnessMap:ft,specularMap:O,specularColorMap:Y,specularIntensityMap:dt,transmission:Qt,transmissionMap:D,thicknessMap:$,gradientMap:xt,opaque:u.transparent===!1&&u.blending===zs&&u.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Bt,combine:u.combine,mapUv:at&&f(u.map.channel),aoMapUv:nt&&f(u.aoMap.channel),lightMapUv:ot&&f(u.lightMap.channel),bumpMapUv:_t&&f(u.bumpMap.channel),normalMapUv:ht&&f(u.normalMap.channel),displacementMapUv:Wt&&f(u.displacementMap.channel),emissiveMapUv:Gt&&f(u.emissiveMap.channel),metalnessMapUv:V&&f(u.metalnessMap.channel),roughnessMapUv:St&&f(u.roughnessMap.channel),anisotropyMapUv:te&&f(u.anisotropyMap.channel),clearcoatMapUv:L&&f(u.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&f(u.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&f(u.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&f(u.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&f(u.sheenColorMap.channel),sheenRoughnessMapUv:ft&&f(u.sheenRoughnessMap.channel),specularMapUv:O&&f(u.specularMap.channel),specularColorMapUv:Y&&f(u.specularColorMap.channel),specularIntensityMapUv:dt&&f(u.specularIntensityMap.channel),transmissionMapUv:D&&f(u.transmissionMap.channel),thicknessMapUv:$&&f(u.thicknessMap.channel),alphaMapUv:Tt&&f(u.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ht||Rt),vertexNormals:!!z.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(at||Tt),fog:!!N,useFog:u.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||z.attributes.normal===void 0&&ht===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(zt=>zt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:at&&u.map.isVideoTexture===!0&&fe.getTransfer(u.map.colorSpace)===we,decodeVideoTextureEmissive:Gt&&u.emissiveMap.isVideoTexture===!0&&fe.getTransfer(u.emissiveMap.colorSpace)===we,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Pe,flipSided:u.side===Qe,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:ee&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&u.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(u){const v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(const R in u.defines)v.push(R),v.push(u.defines[R]);return u.isRawShaderMaterial===!1&&(g(v,u),m(v,u)),v.push(u.customProgramCacheKey),v.join()}function g(u,v){u.push(v.precision),u.push(v.outputColorSpace),u.push(v.envMapMode),u.push(v.envMapPMREM),u.push(v.envMapMaxLod),u.push(v.envMapSize),u.push(v.mapUv),u.push(v.alphaMapUv),u.push(v.lightMapUv),u.push(v.aoMapUv),u.push(v.bumpMapUv),u.push(v.normalMapUv),u.push(v.displacementMapUv),u.push(v.emissiveMapUv),u.push(v.metalnessMapUv),u.push(v.roughnessMapUv),u.push(v.anisotropyMapUv),u.push(v.clearcoatMapUv),u.push(v.clearcoatNormalMapUv),u.push(v.clearcoatRoughnessMapUv),u.push(v.diffuseRoughnessMapUv),u.push(v.iridescenceMapUv),u.push(v.iridescenceThicknessMapUv),u.push(v.sheenColorMapUv),u.push(v.sheenRoughnessMapUv),u.push(v.specularMapUv),u.push(v.specularColorMapUv),u.push(v.specularIntensityMapUv),u.push(v.transmissionMapUv),u.push(v.thicknessMapUv),u.push(v.combine),u.push(v.fogExp2),u.push(v.sizeAttenuation),u.push(v.morphTargetsCount),u.push(v.numSunLights),u.push(v.numDirLights),u.push(v.numPointLights),u.push(v.numSpotLights),u.push(v.numSpotLightMaps),u.push(v.numHemiLights),u.push(v.numRectAreaLights),u.push(v.numSunLightShadows),u.push(v.numDirLightShadows),u.push(v.numPointLightShadows),u.push(v.numSpotLightShadows),u.push(v.numSpotLightShadowsWithMaps),u.push(v.numLightProbeGrids),u.push(v.shadowMapType),u.push(v.toneMapping),u.push(v.numClippingPlanes),u.push(v.numClipIntersection),u.push(v.depthPacking)}function m(u,v){r.disableAll(),v.instancing&&r.enable(0),v.instancingColor&&r.enable(1),v.instancingMorph&&r.enable(2),v.matcap&&r.enable(3),v.envMap&&r.enable(4),v.normalMapObjectSpace&&r.enable(5),v.normalMapTangentSpace&&r.enable(6),v.clearcoat&&r.enable(7),v.iridescence&&r.enable(8),v.alphaTest&&r.enable(9),v.vertexColors&&r.enable(10),v.vertexAlphas&&r.enable(11),v.vertexUv1s&&r.enable(12),v.vertexUv2s&&r.enable(13),v.vertexUv3s&&r.enable(14),v.vertexTangents&&r.enable(15),v.anisotropy&&r.enable(16),v.alphaHash&&r.enable(17),v.batching&&r.enable(18),v.dispersion&&r.enable(19),v.retroreflection&&r.enable(24),v.diffuseRoughness&&r.enable(25),v.batchingColor&&r.enable(20),v.gradientMap&&r.enable(21),v.packedNormalMap&&r.enable(22),v.vertexNormals&&r.enable(23),u.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),v.numLightProbeGrids>0&&r.enable(22),v.hasPositionAttribute&&r.enable(23),u.push(r.mask)}function w(u){const v=d[u.type];let R;if(v){const S=kn[v];R=js.clone(S.uniforms)}else R=u.uniforms;return R}function E(u,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new g_(i,v,u,s),c.push(R),h.set(v,R)),R}function x(u){if(--u.usedTimes===0){const v=c.indexOf(u);c[v]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function b(u){a.remove(u)}function M(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:w,acquireProgram:E,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:M}}function w_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,y,g,m){let w=i[t];return w===void 0?(w={id:d.id,object:d,geometry:f,material:_,materialVariant:r(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},i[t]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=_,w.materialVariant=r(d),w.groupOrder=y,w.renderOrder=d.renderOrder,w.z=g,w.group=m),t++,w}function l(d,f,_,y,g,m,w){w.reversedDepth===!0&&(g=-g);const E=a(d,f,_,y,g,m);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(d,f,_,y,g,m){const w=a(d,f,_,y,g,m);_.transmission>0?n.unshift(w):_.transparent===!0?s.unshift(w):e.unshift(w)}function h(d,f){e.length>1&&e.sort(d||y_),n.length>1&&n.sort(f||oh),s.length>1&&s.sort(f||oh)}function p(){for(let d=t,f=i.length;d<f;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:l,unshift:c,finish:p,sort:h}}function b_(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new rh,i.set(n,[r])):s>=o.length?(r=new rh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function E_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new vt};break;case"SpotLight":e={position:new U,direction:new U,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function T_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let A_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C_(i){const t=new E_,e=T_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,o=new be,r=new be;function a(c){let h=0,p=0,d=0,f=0,_=0,y=0,g=0,m=0,w=0,E=0,x=0,b=0,M=0,u=0,v=0,R=0;c.sort(R_);for(let P=0,I=c.length;P<I;P++){const N=c[P],z=N.color,G=N.intensity,j=N.distance;let B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ni?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*G,p+=z.g*G,d+=z.b*G;else if(N.isSunLight){const st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,W=e.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=W,n.sunShadowMap[_]=B;const ct=J.getViewportCount();for(let ut=0;ut<ct;ut++)n.sunShadowMatrix[y+ut]=J.getMatrix(ut),n.sunShadowCascade[y+ut]=J._cascadeData[ut];y+=ct,_++}n.sun[f]=st,f++}else if(N.isDirectionalLight){const st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,W=e.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=N.shadow.matrix,b++}n.directional[g]=st,g++}else if(N.isSpotLight){const st=t.get(N);st.position.setFromMatrixPosition(N.matrixWorld),st.color.copy(z).multiplyScalar(G),st.distance=j,st.coneCos=Math.cos(N.angle),st.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),st.decay=N.decay,n.spot[w]=st;const J=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,J.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[w]=J.matrix,N.castShadow){const W=e.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[w]=W,n.spotShadowMap[w]=B,u++}w++}else if(N.isRectAreaLight){const st=t.get(N);st.color.copy(z).multiplyScalar(G),st.halfWidth.set(N.width*.5,0,0),st.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=st,E++}else if(N.isPointLight){const st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),st.distance=N.distance,st.decay=N.decay,N.castShadow){const J=N.shadow,W=e.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=N.shadow.matrix,M++}n.point[m]=st,m++}else if(N.isHemisphereLight){const st=t.get(N);st.skyColor.copy(N.color).multiplyScalar(G),st.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[x]=st,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;const S=n.hash;(S.sunLength!==f||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==w||S.rectAreaLength!==E||S.hemiLength!==x||S.numSunShadows!==_||S.numDirectionalShadows!==b||S.numPointShadows!==M||S.numSpotShadows!==u||S.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=g,n.spot.length=w,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,S.sunLength=f,S.directionalLength=g,S.pointLength=m,S.spotLength=w,S.rectAreaLength=E,S.hemiLength=x,S.numSunShadows=_,S.numDirectionalShadows=b,S.numPointShadows=M,S.numSpotShadows=u,S.numSpotMaps=v,n.version=A_++)}function l(c,h){let p=0,d=0,f=0,_=0,y=0,g=0;const m=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){const x=c[w];if(x.isSunLight){const b=n.sun[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),p++}else if(x.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(x.isSpotLight){const b=n.spot[_];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),_++}else if(x.isRectAreaLight){const b=n.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),y++}else if(x.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function ah(i){const t=new C_(i),e=[],n=[],s=[];function o(p){h.camera=p,e.length=0,n.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function P_(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ah(i),t.set(s,[a])):o>=r.length?(a=new ah(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,D_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],N_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lh=new be,Ns=new U,Qr=new U;function U_(i,t,e){let n=new Js;const s=new gt,o=new gt,r=new Ce,a=new Gf,l=new Hf,c={},h=e.maxTextureSize,p={[Ii]:Qe,[Qe]:Ii,[Pe]:Pe},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:L_,fragmentShader:I_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Me;_.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new A(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let m=this.type;this.render=function(M,u,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===xh&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);const R=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Pi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=m!==this.type;N&&u.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=M.length;z<G;z++){const j=M[z],B=j.shadow;if(B===void 0){ie("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const st=B.getFrameExtents();s.multiply(st),o.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/st.x),s.x=o.x*st.x,B.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/st.y),s.y=o.y*st.y,B.mapSize.y=o.y));const J=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=J,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Os){if(j.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new dn(s.x,s.y,{format:Ni,type:un,minFilter:cn,magFilter:cn,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new ps(s.x,s.y,wn),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ue,B.map.depthTexture.magFilter=Ue}else j.isPointLight?(B.map=new yl(s.x),B.map.depthTexture=new Vh(s.x,Hn)):(B.map=new dn(s.x,s.y),B.map.depthTexture=new ps(s.x,s.y,Hn)),B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=ni,this.type===Ho?(B.map.depthTexture.compareFunction=J?Ch:Rh,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ue,B.map.depthTexture.magFilter=Ue);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();j.isPointLight!==!0&&B.updateMatrices(j,v);const ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let ut=0;ut<W;ut++){const Ft=B.getCamera(ut);if(j.isPointLight){const q=B.camera,pt=B.matrix,wt=j.distance||q.far;wt!==q.far&&(q.far=wt,q.updateProjectionMatrix()),Ns.setFromMatrixPosition(j.matrixWorld),q.position.copy(Ns),Qr.copy(q.position),Qr.add(D_[ut]),q.up.copy(N_[ut]),q.lookAt(Qr),q.updateMatrixWorld(),pt.makeTranslation(-Ns.x,-Ns.y,-Ns.z),lh.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(lh,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(B.map),i.clear());const q=B.getViewport(ut);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),I.viewport(r)}n=B.getFrustum(ut),x(u,v,Ft,j,ct,this.type)}B.isPointLightShadow!==!0&&this.type===Os&&w(B,v),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,S,P)};function w(M,u){const v=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new dn(s.x,s.y,{format:Ni,type:un}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(u,null,v,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(u,null,v,f,y,null)}function E(M,u,v,R){let S=null;const P=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)S=P;else if(S=v.isPointLight===!0?l:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){const I=S.uuid,N=u.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let G=z[N];G===void 0&&(G=S.clone(),z[N]=G,u.addEventListener("dispose",b)),S=G}if(S.visible=u.visible,S.wireframe=u.wireframe,R===Os?S.side=u.shadowSide!==null?u.shadowSide:u.side:S.side=u.shadowSide!==null?u.shadowSide:p[u.side],S.alphaMap=u.alphaMap,S.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,S.map=u.map,S.clipShadows=u.clipShadows,S.clippingPlanes=u.clippingPlanes,S.clipIntersection=u.clipIntersection,S.displacementMap=u.displacementMap,S.displacementScale=u.displacementScale,S.displacementBias=u.displacementBias,S.wireframeLinewidth=u.wireframeLinewidth,S.linewidth=u.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=v}return S}function x(M,u,v,R,S,P){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Os)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const z=t.update(M),G=M.material;if(Array.isArray(G)){const j=z.groups;for(let B=0,st=j.length;B<st;B++){const J=j[B],W=G[J.materialIndex];if(W&&W.visible){const ct=E(M,W,R,P);M.onBeforeShadow(i,M,u,v,z,ct,J),i.renderBufferDirect(v,null,z,ct,M,J),M.onAfterShadow(i,M,u,v,z,ct,J)}}}else if(G.visible){const j=E(M,G,R,P);M.onBeforeShadow(i,M,u,v,z,j,null),i.renderBufferDirect(v,null,z,j,M,null),M.onAfterShadow(i,M,u,v,z,j,null)}}const N=M.children;for(let z=0,G=N.length;z<G;z++)x(N[z],u,v,R,S,P)}function b(M){M.target.removeEventListener("dispose",b);for(const v in c){const R=c[v],S=M.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function O_(i,t){function e(){let D=!1;const $=new Ce;let xt=null;const Tt=new Ce(0,0,0,0);return{setMask:function(It){xt!==It&&!D&&(i.colorMask(It,It,It,It),xt=It)},setLocked:function(It){D=It},setClear:function(It,Bt,ee,Et,re){re===!0&&(It*=Et,Bt*=Et,ee*=Et),$.set(It,Bt,ee,Et),Tt.equals($)===!1&&(i.clearColor(It,Bt,ee,Et),Tt.copy($))},reset:function(){D=!1,xt=null,Tt.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,xt=null,Tt=null,It=null;return{setReversed:function(Bt){if($!==Bt){const ee=t.get("EXT_clip_control");Bt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),$=Bt;const Et=It;It=null,this.setClear(Et)}},getReversed:function(){return $},setTest:function(Bt){Bt?yt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Bt){xt!==Bt&&!D&&(i.depthMask(Bt),xt=Bt)},setFunc:function(Bt){if($&&(Bt=_d[Bt]),Tt!==Bt){switch(Bt){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Bt}},setLocked:function(Bt){D=Bt},setClear:function(Bt){It!==Bt&&(It=Bt,$&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){D=!1,xt=null,Tt=null,It=null,$=!1}}}function s(){let D=!1,$=null,xt=null,Tt=null,It=null,Bt=null,ee=null,Et=null,re=null;return{setTest:function(Jt){D||(Jt?yt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Jt){$!==Jt&&!D&&(i.stencilMask(Jt),$=Jt)},setFunc:function(Jt,zt,le){(xt!==Jt||Tt!==zt||It!==le)&&(i.stencilFunc(Jt,zt,le),xt=Jt,Tt=zt,It=le)},setOp:function(Jt,zt,le){(Bt!==Jt||ee!==zt||Et!==le)&&(i.stencilOp(Jt,zt,le),Bt=Jt,ee=zt,Et=le)},setLocked:function(Jt){D=Jt},setClear:function(Jt){re!==Jt&&(i.clearStencil(Jt),re=Jt)},reset:function(){D=!1,$=null,xt=null,Tt=null,It=null,Bt=null,ee=null,Et=null,re=null}}}const o=new e,r=new n,a=new s;let l={};const c=new WeakMap;let h={},p={},d={},f=new WeakMap,_=[],y=null,g=!1,m=null,w=null,E=null,x=null,b=null,M=null,u=null,v=new vt(0,0,0),R=0,S=!1,P=null,I=null,N=null,z=null,G=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,st=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),B=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),B=st>=2);let W=null,ct={};const ut=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),q=new Ce().fromArray(ut),pt=new Ce().fromArray(Ft);function wt(D,$,xt,Tt){const It=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(D,Bt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<xt;ee++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D($+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Bt}const At={};At[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),r.setFunc(Ws),ht(!1),Wt(Jl),yt(i.CULL_FACE),ot(Pi);function yt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Lt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Mt(D,$){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[D]===$?!1:(i.bindFramebuffer(D,$),d[D]=$,!0)}function at(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function X(D,$){let xt=_,Tt=!1;if(D){xt=f.get($),xt===void 0&&(xt=[],f.set($,xt));const It=D.textures;if(xt.length!==It.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,ee=It.length;Bt<ee;Bt++)xt[Bt]=i.COLOR_ATTACHMENT0+Bt;xt.length=It.length,Tt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(xt)}function lt(D){return y!==D?(i.useProgram(D),y=D,!0):!1}const H={[is]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};H[Hu]=i.MIN,H[Vu]=i.MAX;const nt={[Wu]:i.ZERO,[Xu]:i.ONE,[Yu]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[Mh]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(D,$,xt,Tt,It,Bt,ee,Et,re,Jt){if(D===Pi){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(yt(i.BLEND),g=!0),D!==zu){if(D!==m||Jt!==S){if((w!==is||b!==is)&&(i.blendEquation(i.FUNC_ADD),w=is,b=is),Jt)switch(D){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",D);break}else switch(D){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",D);break}E=null,x=null,M=null,u=null,v.set(0,0,0),R=0,m=D,S=Jt}return}It=It||$,Bt=Bt||xt,ee=ee||Tt,($!==w||It!==b)&&(i.blendEquationSeparate(H[$],H[It]),w=$,b=It),(xt!==E||Tt!==x||Bt!==M||ee!==u)&&(i.blendFuncSeparate(nt[xt],nt[Tt],nt[Bt],nt[ee]),E=xt,x=Tt,M=Bt,u=ee),(Et.equals(v)===!1||re!==R)&&(i.blendColor(Et.r,Et.g,Et.b,re),v.copy(Et),R=re),m=D,S=!1}function _t(D,$){D.side===Pe?Lt(i.CULL_FACE):yt(i.CULL_FACE);let xt=D.side===Qe;$&&(xt=!xt),ht(xt),D.blending===zs&&D.transparent===!1?ot(Pi):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),o.setMask(D.colorWrite);const Tt=D.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),V(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function Wt(D){D!==Fu?(yt(i.CULL_FACE),D!==I&&(D===Jl?i.cullFace(i.BACK):D===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),I=D}function Gt(D){D!==N&&(B&&i.lineWidth(D),N=D)}function V(D,$,xt){D?(yt(i.POLYGON_OFFSET_FILL),(z!==$||G!==xt)&&(z=$,G=xt,r.getReversed()&&($=-$,xt=-xt),i.polygonOffset($,xt))):Lt(i.POLYGON_OFFSET_FILL)}function St(D){D?yt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Rt(D){D===void 0&&(D=i.TEXTURE0+j-1),W!==D&&(i.activeTexture(D),W=D)}function F(D,$,xt){xt===void 0&&(W===null?xt=i.TEXTURE0+j-1:xt=W);let Tt=ct[xt];Tt===void 0&&(Tt={type:void 0,texture:void 0},ct[xt]=Tt),(Tt.type!==D||Tt.texture!==$)&&(W!==xt&&(i.activeTexture(xt),W=xt),i.bindTexture(D,$||At[D]),Tt.type=D,Tt.texture=$)}function Kt(){const D=ct[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function Se(){try{i.texSubImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function L(){try{i.texStorage2D(...arguments)}catch(D){me("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){me("WebGLState:",D)}}function K(){try{i.texImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function bt(){try{i.texImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function mt(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function Dt(D,$){p[D]!==$&&(i.pixelStorei(D,$),p[D]=$)}function Nt(D){q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function ft(D){pt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function O(D,$){let xt=c.get($);xt===void 0&&(xt=new WeakMap,c.set($,xt));let Tt=xt.get(D);Tt===void 0&&(Tt=i.getUniformBlockIndex($,D.name),i.uniformBlockBinding($,Tt,Tt),xt.set(D,Tt))}function Y(D,$,xt){const It=c.get($).get(D);l[It]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,xt),l[It]=xt)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},W=null,ct={},d={},l={},f=new WeakMap,_=[],y=null,g=!1,m=null,w=null,E=null,x=null,b=null,M=null,u=null,v=new vt(0,0,0),R=0,S=!1,P=null,I=null,N=null,z=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:yt,disable:Lt,bindFramebuffer:Mt,getBoundFramebuffer:at,drawBuffers:X,useProgram:lt,setBlending:ot,setMaterial:_t,setFlipSided:ht,setCullFace:Wt,setLineWidth:Gt,setPolygonOffset:V,setScissorTest:St,activeTexture:Rt,bindTexture:F,unbindTexture:Kt,compressedTexImage2D:Vt,compressedTexImage3D:ae,texImage2D:K,texImage3D:bt,pixelStorei:Dt,getParameter:mt,updateUBOMapping:O,uniformBlockBinding:Y,texStorage2D:L,texStorage3D:T,texSubImage2D:Pt,texSubImage3D:Se,compressedTexSubImage2D:Qt,compressedTexSubImage3D:te,scissor:Nt,viewport:ft,reset:dt}}function F_(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,p=new Set;let d;const f=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):sr("canvas")}function w(L,T,K){let bt=1;const mt=te(L);if((mt.width>K||mt.height>K)&&(bt=K/Math.max(mt.width,mt.height)),bt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Dt=Math.floor(bt*mt.width),Nt=Math.floor(bt*mt.height);d===void 0&&(d=m(Dt,Nt));const ft=T?m(Dt,Nt):d;return ft.width=Dt,ft.height=Nt,ft.getContext("2d").drawImage(L,0,0,Dt,Nt),ie("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Dt+"x"+Nt+")."),ft}else return"data"in L&&ie("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function E(L){return L.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function x(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,T,K,bt,mt,Dt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Nt;bt&&(Nt=t.get("EXT_texture_norm16"),Nt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=T;if(T===i.RED&&(K===i.FLOAT&&(ft=i.R32F),K===i.HALF_FLOAT&&(ft=i.R16F),K===i.UNSIGNED_BYTE&&(ft=i.R8),K===i.UNSIGNED_SHORT&&Nt&&(ft=Nt.R16_EXT),K===i.SHORT&&Nt&&(ft=Nt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ft=i.R8UI),K===i.UNSIGNED_SHORT&&(ft=i.R16UI),K===i.UNSIGNED_INT&&(ft=i.R32UI),K===i.BYTE&&(ft=i.R8I),K===i.SHORT&&(ft=i.R16I),K===i.INT&&(ft=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ft=i.RG32F),K===i.HALF_FLOAT&&(ft=i.RG16F),K===i.UNSIGNED_BYTE&&(ft=i.RG8),K===i.UNSIGNED_SHORT&&Nt&&(ft=Nt.RG16_EXT),K===i.SHORT&&Nt&&(ft=Nt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ft=i.RG8UI),K===i.UNSIGNED_SHORT&&(ft=i.RG16UI),K===i.UNSIGNED_INT&&(ft=i.RG32UI),K===i.BYTE&&(ft=i.RG8I),K===i.SHORT&&(ft=i.RG16I),K===i.INT&&(ft=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),K===i.UNSIGNED_INT&&(ft=i.RGB32UI),K===i.BYTE&&(ft=i.RGB8I),K===i.SHORT&&(ft=i.RGB16I),K===i.INT&&(ft=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),K===i.UNSIGNED_INT&&(ft=i.RGBA32UI),K===i.BYTE&&(ft=i.RGBA8I),K===i.SHORT&&(ft=i.RGBA16I),K===i.INT&&(ft=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&Nt&&(ft=Nt.RGB16_EXT),K===i.SHORT&&Nt&&(ft=Nt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),T===i.RGBA){const O=Dt?ir:fe.getTransfer(mt);K===i.FLOAT&&(ft=i.RGBA32F),K===i.HALF_FLOAT&&(ft=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ft=O===we?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Nt&&(ft=Nt.RGBA16_EXT),K===i.SHORT&&Nt&&(ft=Nt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function u(L,T){let K;return L?T===null||T===Hn||T===fs?K=i.DEPTH24_STENCIL8:T===wn?K=i.DEPTH32F_STENCIL8:T===Ys&&(K=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===fs?K=i.DEPTH_COMPONENT24:T===wn?K=i.DEPTH_COMPONENT32F:T===Ys&&(K=i.DEPTH_COMPONENT16),K}function v(L,T){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ue&&L.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){const T=new WeakRef(L);n.get(L).__ref=T,_.add(T),y.register(L,T,T)}function S(L){const T=n.get(L).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function P(L){N(L.target)}function I(L){z(L.target)}function N(L){L.removeEventListener("dispose",P),S(L),j(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&p.delete(L)}function z(L){L.removeEventListener("dispose",I),S(L),st(L)}function G(){for(const L of _){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):N(T))}_.clear(),p.clear()}function j(L){const T=n.get(L);if(T.__webglInit===void 0)return;const K=L.source,bt=f.get(K);if(bt){const mt=bt[T.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&B(L),Object.keys(bt).length===0&&f.delete(K)}n.remove(L)}function B(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const K=L.source,bt=f.get(K);delete bt[T.__cacheKey],r.memory.textures--}function st(L){const T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=L.depthTexture;if(K&&K.renderTarget===L&&N(K),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let Dt=0;Dt<T.__webglFramebuffer[mt].length;Dt++)i.deleteFramebuffer(T.__webglFramebuffer[mt][Dt]);else i.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)i.deleteFramebuffer(T.__webglFramebuffer[mt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const bt=L.textures;for(let mt=0,Dt=bt.length;mt<Dt;mt++){const Nt=n.get(bt[mt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),r.memory.textures--),n.remove(bt[mt])}n.remove(L)}let J=0;function W(){J=0}function ct(){return J}function ut(L){J=L}function Ft(){const L=J;return L>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,L}function q(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function pt(L,T){const K=n.get(L);if(L.isVideoTexture&&Se(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){const bt=L.image;if(bt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function wt(L,T){const K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ot(K,L,T);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function At(L,T){const K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ot(K,L,T);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function yt(L,T){const K=n.get(L);if(L.version>0&&K.__version!==L.version){_t(K,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const Lt={[Xs]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},Mt={[Ue]:i.NEAREST,[Sr]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},at={[cd]:i.NEVER,[Ph]:i.ALWAYS,[hd]:i.LESS,[Rh]:i.LEQUAL,[ud]:i.EQUAL,[Ch]:i.GEQUAL,[dd]:i.GREATER,[fd]:i.NOTEQUAL};function X(L,T){let K=T.magFilter,bt=T.minFilter;if(T.type===wn&&T.format!==ni&&T.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((K!==Ue||bt!==Ue&&bt!==Sr)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ue,bt=bt!==Ue&&bt!==cn&&T.mipmaps.length>0?Sr:Ue),i.texParameteri(L,i.TEXTURE_WRAP_S,Lt[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Lt[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Lt[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Mt[K]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Mt[bt]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ue||T.minFilter!==Ql&&T.minFilter!==ds||T.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function lt(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));const bt=T.source;let mt=f.get(bt);mt===void 0&&(mt={},f.set(bt,mt));const Dt=q(T);if(Dt!==L.__cacheKey){mt[Dt]===void 0&&(mt[Dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),mt[Dt].usedTimes++;const Nt=mt[L.__cacheKey];Nt!==void 0&&(mt[L.__cacheKey].usedTimes--,Nt.usedTimes===0&&B(T)),L.__cacheKey=Dt,L.__webglTexture=mt[Dt].texture}return K}function H(L,T,K){return Math.floor(Math.floor(L/K)/T)}function nt(L,T,K,bt){const Dt=L.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,bt,T.data);else{Dt.sort((dt,D)=>dt.start-D.start);let Nt=0;for(let dt=1;dt<Dt.length;dt++){const D=Dt[Nt],$=Dt[dt],xt=D.start+D.count,Tt=H($.start,T.width,4),It=H(D.start,T.width,4);$.start<=xt+1&&Tt===It&&H($.start+$.count-1,T.width,4)===Tt?D.count=Math.max(D.count,$.start+$.count-D.start):(++Nt,Dt[Nt]=$)}Dt.length=Nt+1;const ft=e.getParameter(i.UNPACK_ROW_LENGTH),O=e.getParameter(i.UNPACK_SKIP_PIXELS),Y=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let dt=0,D=Dt.length;dt<D;dt++){const $=Dt[dt],xt=Math.floor($.start/4),Tt=Math.ceil($.count/4),It=xt%T.width,Bt=Math.floor(xt/T.width),ee=Tt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,It,Bt,ee,Et,K,bt,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,O),e.pixelStorei(i.UNPACK_SKIP_ROWS,Y)}}function ot(L,T,K){let bt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=i.TEXTURE_3D);const mt=lt(L,T),Dt=T.source;e.bindTexture(bt,L.__webglTexture,i.TEXTURE0+K);const Nt=n.get(Dt);if(Dt.version!==Nt.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Et=fe.getPrimaries(fe.workingColorSpace),re=T.colorSpace===$n?null:fe.getPrimaries(T.colorSpace),Jt=T.colorSpace===$n||Et===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let O=w(T.image,!1,s.maxTextureSize);O=Qt(T,O);const Y=o.convert(T.format,T.colorSpace),dt=o.convert(T.type);let D=M(T.internalFormat,Y,dt,T.normalized,T.colorSpace,T.isVideoTexture);X(bt,T);let $;const xt=T.mipmaps,Tt=T.isVideoTexture!==!0,It=Nt.__version===void 0||mt===!0,Bt=Dt.dataReady,ee=v(T,O);if(T.isDepthTexture)D=u(T.format===Kn,T.type),It&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,D,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,D,O.width,O.height,0,Y,dt,null));else if(T.isDataTexture)if(xt.length>0){Tt&&It&&e.texStorage2D(i.TEXTURE_2D,ee,D,xt[0].width,xt[0].height);for(let Et=0,re=xt.length;Et<re;Et++)$=xt[Et],Tt?Bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,$.width,$.height,Y,dt,$.data):e.texImage2D(i.TEXTURE_2D,Et,D,$.width,$.height,0,Y,dt,$.data);T.generateMipmaps=!1}else Tt?(It&&e.texStorage2D(i.TEXTURE_2D,ee,D,O.width,O.height),Bt&&nt(T,O,Y,dt)):e.texImage2D(i.TEXTURE_2D,0,D,O.width,O.height,0,Y,dt,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Tt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,D,xt[0].width,xt[0].height,O.depth);for(let Et=0,re=xt.length;Et<re;Et++)if($=xt[Et],T.format!==Gn)if(Y!==null)if(Tt){if(Bt)if(T.layerUpdates.size>0){const Jt=Gc($.width,$.height,T.format,T.type);for(const zt of T.layerUpdates){const le=$.data.subarray(zt*Jt/$.data.BYTES_PER_ELEMENT,(zt+1)*Jt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,zt,$.width,$.height,1,Y,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,$.width,$.height,O.depth,Y,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,D,$.width,$.height,O.depth,0,$.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,$.width,$.height,O.depth,Y,dt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,D,$.width,$.height,O.depth,0,Y,dt,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Tt&&It&&e.texStorage2D(i.TEXTURE_2D,ee,D,xt[0].width,xt[0].height);for(let Et=0,re=xt.length;Et<re;Et++)$=xt[Et],T.format!==Gn?Y!==null?Tt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,$.width,$.height,Y,$.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,D,$.width,$.height,0,$.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,$.width,$.height,Y,dt,$.data):e.texImage2D(i.TEXTURE_2D,Et,D,$.width,$.height,0,Y,dt,$.data)}else if(T.isDataArrayTexture)if(Tt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,D,O.width,O.height,O.depth),Bt)if(T.layerUpdates.size>0){const Et=Gc(O.width,O.height,T.format,T.type);for(const re of T.layerUpdates){const Jt=O.data.subarray(re*Et/O.data.BYTES_PER_ELEMENT,(re+1)*Et/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,O.width,O.height,1,Y,dt,Jt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,Y,dt,O.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,O.width,O.height,O.depth,0,Y,dt,O.data);else if(T.isData3DTexture)Tt?(It&&e.texStorage3D(i.TEXTURE_3D,ee,D,O.width,O.height,O.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,Y,dt,O.data)):e.texImage3D(i.TEXTURE_3D,0,D,O.width,O.height,O.depth,0,Y,dt,O.data);else if(T.isFramebufferTexture){if(It)if(Tt)e.texStorage2D(i.TEXTURE_2D,ee,D,O.width,O.height);else{let Et=O.width,re=O.height;for(let Jt=0;Jt<ee;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,D,Et,re,0,Y,dt,null),Et>>=1,re>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const Et=i.canvas;if(Et.getAttribute("content")!=="drawable"&&Et.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==Et){Et.appendChild(O),p.add(T),Et.onpaint=le=>{const ze=le.changedElements;for(const bn of p)ze.includes(bn.image)&&(bn.needsUpdate=!0)},Et.requestPaint();return}let re;try{re=Et.getElementImageDefaultSize(O)}catch(le){if(le.name!=="InvalidStateError")throw le;Et.requestPaint();return}const Jt=Math.ceil(re.width),zt=Math.ceil(re.height);if(Jt===0||zt===0)return;(It||L.__width!==Jt||L.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Jt,L.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,O,{width:Jt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Tt&&It){const Et=te(xt[0]);e.texStorage2D(i.TEXTURE_2D,ee,D,Et.width,Et.height)}for(let Et=0,re=xt.length;Et<re;Et++)$=xt[Et],Tt?Bt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Y,dt,$):e.texImage2D(i.TEXTURE_2D,Et,D,Y,dt,$);T.generateMipmaps=!1}else if(Tt){if(It){const Et=te(O);e.texStorage2D(i.TEXTURE_2D,ee,D,Et.width,Et.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,dt,O)}else e.texImage2D(i.TEXTURE_2D,0,D,Y,dt,O);E(T)&&T.mipmapsAutoUpdate===!0&&x(bt),Nt.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _t(L,T,K){if(T.image.length!==6)return;const bt=lt(L,T),mt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);const Dt=n.get(mt);if(mt.version!==Dt.__version||bt===!0){e.activeTexture(i.TEXTURE0+K);const Nt=fe.getPrimaries(fe.workingColorSpace),ft=T.colorSpace===$n?null:fe.getPrimaries(T.colorSpace),O=T.colorSpace===$n||Nt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);const Y=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let zt=0;zt<6;zt++)!Y&&!dt?D[zt]=w(T.image[zt],!0,s.maxCubemapSize):D[zt]=dt?T.image[zt].image:T.image[zt],D[zt]=Qt(T,D[zt]);const $=D[0],xt=o.convert(T.format,T.colorSpace),Tt=o.convert(T.type);let It=M(T.internalFormat,xt,Tt,T.normalized,T.colorSpace);const Bt=T.isVideoTexture!==!0,ee=Dt.__version===void 0||bt===!0,Et=mt.dataReady;let re=v(T,$);X(i.TEXTURE_CUBE_MAP,T);let Jt;if(T.isDepthTexture){if(It=u(T.format===Kn,T.type),ee)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,$.width,$.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,$.width,$.height,0,xt,Tt,null)}else if(Y){Bt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,It,$.width,$.height);for(let zt=0;zt<6;zt++){Jt=D[zt].mipmaps;for(let le=0;le<Jt.length;le++){const ze=Jt[le];T.format!==Gn?xt!==null?Bt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le,0,0,ze.width,ze.height,xt,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le,It,ze.width,ze.height,0,ze.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le,0,0,ze.width,ze.height,xt,Tt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le,It,ze.width,ze.height,0,xt,Tt,ze.data)}}}else{if(Jt=T.mipmaps,Bt&&ee){Jt.length>0&&re++;const zt=te(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,It,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(dt){Bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,D[zt].width,D[zt].height,xt,Tt,D[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,D[zt].width,D[zt].height,0,xt,Tt,D[zt].data);for(let le=0;le<Jt.length;le++){const bn=Jt[le].image[zt].image;Bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le+1,0,0,bn.width,bn.height,xt,Tt,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le+1,It,bn.width,bn.height,0,xt,Tt,bn.data)}}else{Bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,xt,Tt,D[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,It,xt,Tt,D[zt]);for(let le=0;le<Jt.length;le++){const ze=Jt[le];Bt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le+1,0,0,xt,Tt,ze.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,le+1,It,xt,Tt,ze.image[zt])}}}E(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Dt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ht(L,T,K,bt,mt,Dt){const Nt=o.convert(K.format,K.colorSpace),ft=o.convert(K.type),O=M(K.internalFormat,Nt,ft,K.normalized,K.colorSpace),Y=n.get(T),dt=n.get(K);if(dt.__renderTarget=T,!Y.__hasExternalTextures){const D=Math.max(1,T.width>>Dt),$=Math.max(1,T.height>>Dt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Dt,O,D,$,T.depth,0,Nt,ft,null):e.texImage2D(mt,Dt,O,D,$,0,Nt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,mt,dt.__webglTexture,0,ae(T)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,mt,dt.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(L,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const bt=T.depthTexture,mt=bt&&bt.isDepthTexture?bt.type:null,Dt=u(T.stencilBuffer,mt),Nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(T),Dt,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(T),Dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,L)}else{const bt=T.textures;for(let mt=0;mt<bt.length;mt++){const Dt=bt[mt],Nt=o.convert(Dt.format,Dt.colorSpace),ft=o.convert(Dt.type),O=M(Dt.internalFormat,Nt,ft,Dt.normalized,Dt.colorSpace);Pt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(T),O,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(T),O,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,O,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(L,T,K){const bt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const mt=n.get(T.depthTexture);mt.__renderTarget=T;const Dt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!mt.__webglTexture||Dt.width!==T.width||Dt.height!==T.height)&&(Dt.width=T.width,Dt.height=T.height,T.depthTexture.needsUpdate=!0),bt?yt(T.depthTexture,0):pt(T.depthTexture,0);const Nt=mt.__webglTexture,ft=ae(T),O=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Y=T.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ni)Pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,O,Nt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Y,O,Nt,0);else if(T.depthTexture.format===Kn)Pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,O,Nt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Y,O,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(L){const T=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const bt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){const mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",mt)};bt.addEventListener("dispose",mt),T.__depthDisposeCallback=mt}T.__boundDepthTexture=bt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let bt=0;bt<6;bt++)Gt(T.__webglFramebuffer[bt],L,bt);else L.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],L,0):Gt(T.__webglFramebuffer,L,0);else if(K){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=i.createRenderbuffer(),Wt(T.__webglDepthbuffer[bt],L,!1);else{const mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Wt(T.__webglDepthbuffer,L,!1);else{const mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(L,T,K){const bt=n.get(L);T!==void 0&&ht(bt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&V(L)}function Rt(L){const T=L.texture,K=n.get(L),bt=n.get(T);L.addEventListener("dispose",I),R(L);const mt=L.textures,Dt=L.isWebGLCubeRenderTarget===!0,Nt=mt.length>1;if(Nt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=T.version,r.memory.textures++),Dt){K.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0){K.__webglFramebuffer[ft]=[];for(let O=0;O<T.mipmaps.length;O++)K.__webglFramebuffer[ft][O]=i.createFramebuffer()}else K.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ft=0;ft<T.mipmaps.length;ft++)K.__webglFramebuffer[ft]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let ft=0,O=mt.length;ft<O;ft++){const Y=n.get(mt[ft]);Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&Pt(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ft=0;ft<mt.length;ft++){const O=mt[ft];K.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ft]);const Y=o.convert(O.format,O.colorSpace),dt=o.convert(O.type),D=M(O.internalFormat,Y,dt,O.normalized,O.colorSpace,L.isXRRenderTarget===!0),$=ae(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,D,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,K.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),X(i.TEXTURE_CUBE_MAP,T);for(let ft=0;ft<6;ft++)if(T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)ht(K.__webglFramebuffer[ft][O],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,O);else ht(K.__webglFramebuffer[ft],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);E(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let ft=0,O=mt.length;ft<O;ft++){const Y=mt[ft],dt=n.get(Y);let D=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,dt.__webglTexture),X(D,Y),ht(K.__webglFramebuffer,L,Y,i.COLOR_ATTACHMENT0+ft,D,0),E(Y)&&x(D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ft=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,bt.__webglTexture),X(ft,T),T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)ht(K.__webglFramebuffer[O],L,T,i.COLOR_ATTACHMENT0,ft,O);else ht(K.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ft,0);E(T)?x(ft):T.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&V(L)}function F(L){const T=L.textures;for(let K=0,bt=T.length;K<bt;K++){const mt=T[K];if(E(mt)&&mt.mipmapsAutoUpdate===!0){const Dt=b(L),Nt=n.get(mt).__webglTexture;e.bindTexture(Dt,Nt),x(Dt),e.unbindTexture()}}}const Kt=[];function Vt(L){if(L.samples>0){if(Pt(L)===!1){const T=L.textures,K=L.width,bt=L.height;let mt=i.COLOR_BUFFER_BIT;const Dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(L),ft=T.length>1;if(ft)for(let Y=0;Y<T.length;Y++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Y=0;Y<T.length;Y++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Y]);const dt=n.get(T[Y]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,K,bt,0,0,K,bt,mt,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Y),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Kt.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Y=0;Y<T.length;Y++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Y]);const dt=n.get(T[Y]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ae(L){return Math.min(s.maxSamples,L.samples)}function Pt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(L){const T=r.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Qt(L,T){const K=L.colorSpace,bt=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==nr&&K!==$n&&(fe.getTransfer(K)===we?(bt!==Gn||mt!==gn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",K)),T}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=W,this.getTextureUnits=ct,this.setTextureUnits=ut,this.setTexture2D=pt,this.setTexture2DArray=wt,this.setTexture3D=At,this.setTextureCube=yt,this.rebindTextures=St,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Pt,this.dispose=G}function B_(i,t){function e(n,s=$n){let o;const r=fe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===yh)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Gn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===qo||n===Zo)if(r===we)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ua)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===jo||n===Ma)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ma||n===ga)return r===we?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===_a)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===xa)return o.COMPRESSED_R11_EAC;if(n===va)return o.COMPRESSED_SIGNED_R11_EAC;if(n===jo)return o.COMPRESSED_RG11_EAC;if(n===Ma)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sa||n===wa||n===ya||n===ba||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Na)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Sa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Oa||n===Fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ua)return r===we?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===za||n===tr||n===ka)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ba)return o.COMPRESSED_RED_RGTC1_EXT;if(n===za)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Wh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rn({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new A(new ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends pi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,_=null;const y=typeof XRWebGLBinding<"u",g=new G_,m={},w=e.getContextAttributes();let E=null,x=null;const b=[],M=[],u=new gt;let v=null,R=null;const S=new Sn;S.viewport=new Ce;const P=new Sn;P.viewport=new Ce;const I=[S,P],N=new Yf;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pt=b[q];return pt===void 0&&(pt=new Pr,b[q]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(q){let pt=b[q];return pt===void 0&&(pt=new Pr,b[q]=pt),pt.getGripSpace()},this.getHand=function(q){let pt=b[q];return pt===void 0&&(pt=new Pr,b[q]=pt),pt.getHandSpace()};function j(q){const pt=M.indexOf(q.inputSource);if(pt===-1)return;const wt=b[pt];wt!==void 0&&(wt.update(q.inputSource,q.frame,c||r),wt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",st);for(let q=0;q<b.length;q++){const pt=M[q];pt!==null&&(M[q]=null,b[q].disconnect(pt))}z=null,G=null,g.reset();for(const q in m)delete m[q];if(t.setRenderTarget(E),f=null,d=null,p=null,s=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(u.width,u.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",B),s.addEventListener("inputsourceschange",st),w.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(u),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,At=null,yt=null;w.depth&&(yt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?Kn:ni,At=w.stencil?fs:Hn);const Lt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:o};p=this.getBinding(),d=p.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new dn(d.textureWidth,d.textureHeight,{format:Gn,type:gn,depthTexture:new ps(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new dn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(q){for(let pt=0;pt<q.removed.length;pt++){const wt=q.removed[pt],At=M.indexOf(wt);At>=0&&(M[At]=null,b[At].disconnect(wt))}for(let pt=0;pt<q.added.length;pt++){const wt=q.added[pt];let At=M.indexOf(wt);if(At===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=M.length){M.push(wt),At=Lt;break}else if(M[Lt]===null){M[Lt]=wt,At=Lt;break}if(At===-1)break}const yt=b[At];yt&&yt.connect(wt)}}function J(q,pt){pt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let pt=q.near,wt=q.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),N.near=P.near=S.near=pt,N.far=P.far=S.far=wt,(z!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,G=N.far),N.layers.mask=q.layers.mask|6,S.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const At=q.parent,yt=N.cameras;J(N,At);for(let Lt=0;Lt<yt.length;Lt++)J(yt[Lt],At);N.projectionMatrix.copy(S.projectionMatrix),N.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),W(q,N,At)};function W(q,pt,wt){wt===null?q.matrix.copy(pt.matrixWorld):(q.matrix.copy(wt.matrixWorld),q.matrix.invert(),q.matrix.multiply(pt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pt.projectionMatrix),q.projectionMatrixInverse.copy(pt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(q){return m[q]};let ct=null;function ut(q,pt){if(h=pt.getViewerPose(c||r),_=pt,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let At=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,At=!0);for(let at=0;at<wt.length;at++){const X=wt[at];let lt=null;if(f!==null)lt=f.getViewport(X);else{const nt=p.getViewSubImage(d,X);lt=nt.viewport,at===0&&(t.setRenderTargetTextures(x,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(x))}let H=I[at];H===void 0&&(H=new Sn,H.layers.enable(at),H.viewport=new Ce,I[at]=H),H.matrix.fromArray(X.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(X.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(lt.x,lt.y,lt.width,lt.height),at===0&&(N.matrix.copy(H.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),At===!0&&N.cameras.push(H)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();const at=p.getDepthInformation(wt[0]);at&&at.isValid&&at.texture&&g.init(at,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let at=0;at<wt.length;at++){const X=wt[at].camera;if(X){let lt=m[X];lt||(lt=new Wh,m[X]=lt);const H=p.getCameraImage(X);lt.sourceTexture=H}}}}for(let wt=0;wt<b.length;wt++){const At=M[wt],yt=b[wt];At!==null&&yt!==void 0&&yt.update(At,pt,c||r)}ct&&ct(q,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),_=null}const Ft=new au;Ft.setAnimationLoop(ut),this.setAnimationLoop=function(q){ct=q},this.dispose=function(){}}}const V_=new be,xu=new se;xu.set(-1,0,0,0,1,0,0,0,1);function W_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,tu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(g,m):m.isMeshLambertMaterial?(o(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(g,m),p(g,m)):m.isMeshPhongMaterial?(o(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(o(g,m),_(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),y(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const w=t.get(m),E=w.envMap,x=w.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,w){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){const w=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,t,e,n){let s={},o={};function r(w,E){const x=E.program;n.uniformBlockBinding(w,x,s[w.id])}function a(w,E){let x=s[w.id];x===void 0&&(_(w),x=l(w),s[w.id]=x,w.addEventListener("dispose",g));const b=E.program;n.updateUBOMapping(w,b);const M=t.render.frame;o[w.id]!==M&&(c(w),o[w.id]=M)}function l(w){const E=i.createBuffer(),x=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){const E=s[w.id],x=w.uniforms,b=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,u=x.length;M<u;M++){const v=x[M];if(Array.isArray(v))for(let R=0,S=v.length;R<S;R++)h(v[R],M,R,b);else h(v,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,E,x,b){if(d(w,E,x,b)===!0){const M=w.__offset,u=w.value;if(Array.isArray(u)){let v=0;for(let R=0;R<u.length;R++){const S=u[R],P=y(S,!0);p(S,w.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(u,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,w.__data)}}function p(w,E,x){typeof w=="number"||typeof w=="boolean"?E[x]=w:w.isMatrix3?(E[x]=w.elements[0],E[x+1]=w.elements[1],E[x+2]=w.elements[2],E[x+3]=0,E[x+4]=w.elements[3],E[x+5]=w.elements[4],E[x+6]=w.elements[5],E[x+7]=0,E[x+8]=w.elements[6],E[x+9]=w.elements[7],E[x+10]=w.elements[8],E[x+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-x),x):w.toArray(E,x)}function d(w,E,x,b){const M=w.value,u=E+"_"+x;if(Array.isArray(M)){b[u]===void 0&&(b[u]=[]);const v=b[u];let R=!1;for(let S=0;S<M.length;S++)f(M[S],v,S)===!0&&(R=!0);return R}return f(M,b,u)}function f(w,E,x){if(E[x]===void 0)return typeof w=="number"||typeof w=="boolean"?E[x]=w:ArrayBuffer.isView(w)?E[x]=w.slice():E[x]=w.clone(),!0;{const b=E[x];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return E[x]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function _(w){const E=w.uniforms;let x=0;const b=16;for(let u=0,v=E.length;u<v;u++){const R=Array.isArray(E[u])?E[u]:[E[u]];for(let S=0,P=R.length;S<P;S++){const I=R[S],N=Array.isArray(I.value)?I.value:[I.value],z=Array.isArray(E[u])||Array.isArray(I.value);let G=x;for(let B=0,st=N.length;B<st;B++){const J=N[B],W=y(J,z),ct=x%b,ut=ct%W.boundary,Ft=ct+ut;x+=ut,Ft!==0&&b-Ft<W.storage&&(x+=b-Ft),B===0&&(G=x),x+=W.storage}const j=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new j((x-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}const M=x%b;return M>0&&(x+=b-M),w.__size=x,w.__cache={},this}function y(w,E){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=16,x.storage=48):w.isMatrix4?(x.boundary=16,x.storage=64):w.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(x.boundary=16,x.storage=w.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(w){const E=w.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function m(){for(const w in s)i.deleteBuffer(s[w]);s={},o={}}return{bind:r,update:a,dispose:m}}const Y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function q_(){return zn===null&&(zn=new kh(Y_,16,16,Ni,un),zn.name="DFG_LUT",zn.minFilter=cn,zn.magFilter=cn,zn.wrapS=In,zn.wrapT=In,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class Z_{constructor(t={}){const{canvas:e=md(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;const y=f,g=new Set([al,rl,ol]),m=new Set([gn,Hn,Ys,fs,nl,il]),w=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,M=null;const u=[],v=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let P=!1,I=null,N=null,z=null,G=null;this._outputColorSpace=mn;let j=0,B=0,st=null,J=-1,W=null;const ct=new Ce,ut=new Ce;let Ft=null;const q=new vt(0);let pt=0,wt=e.width,At=e.height,yt=1,Lt=null,Mt=null;const at=new Ce(0,0,wt,At),X=new Ce(0,0,wt,At);let lt=!1;const H=new Js,nt=new pl;let ot=!1,_t=!1;const ht=new be,Wt=new U,Gt=new Ce,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Rt(){return st===null?yt:1}let F=n;function Kt(C,k){return e.getContext(C,k)}let Vt,ae,Pt,Se,Qt,te,L,T,K,bt,mt,Dt,Nt,ft,O,Y,dt,D,$,xt,Tt,It,Bt;try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qa}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),F===null){const k="webgl2";if(F=Kt(k,C),F===null)throw Kt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(C){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),me("WebGLRenderer: "+C.message),C}function ee(){Vt=new $m(F),Vt.init(),Tt=new B_(F,Vt),ae=new km(F,Vt,t,Tt),Pt=new O_(F,Vt),ae.reversedDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),N=F.createFramebuffer(),z=F.createFramebuffer(),G=F.createFramebuffer(),Se=new tg(F),Qt=new w_,te=new F_(F,Vt,Pt,Qt,ae,Tt,Se),L=new Km(S),T=new Qf(F),It=new Bm(F,T),K=new Qm(F,T,Se,It),bt=new ng(F,K,T,It,Se),D=new eg(F,ae,te),O=new Gm(Qt),mt=new S_(S,L,Vt,ae,It,O),Dt=new W_(S,Qt),Nt=new b_,ft=new P_(Vt),dt=new Fm(S,L,Pt,bt,_,l),Y=new U_(S,bt,ae),Bt=new X_(F,Se,ae,Pt),$=new zm(F,Vt,Se),xt=new jm(F,Vt,Se),Se.programs=mt.programs,S.capabilities=ae,S.extensions=Vt,S.properties=Qt,S.renderLists=Nt,S.shadowMap=Y,S.state=Pt,S.info=Se}y!==gn&&(R=new sg(y,e.width,e.height,a,s,o));const Et=new H_(S,F);this.xr=Et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(C){C===void 0||C===yt||(yt=C,this.setSize(wt,At,!1))},this.getSize=function(C){return C.set(wt,At)},this.setSize=function(C,k,rt=!0){if(Et.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=C,At=k,e.width=Math.floor(C*yt),e.height=Math.floor(k*yt),rt===!0&&(e.style.width=C+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(wt*yt,At*yt).floor()},this.setDrawingBufferSize=function(C,k,rt){wt=C,At=k,yt=rt,e.width=Math.floor(C*rt),e.height=Math.floor(k*rt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(y===gn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ct)},this.getViewport=function(C){return C.copy(at)},this.setViewport=function(C,k,rt,tt){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,k,rt,tt),Pt.viewport(ct.copy(at).multiplyScalar(Rt()).round())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,k,rt,tt){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,k,rt,tt),Pt.scissor(ut.copy(X).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){Pt.setScissorTest(lt=C)},this.setOpaqueSort=function(C){Lt=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,rt=!0){let tt=0;if(C){let et=!1;if(st!==null){const Ut=st.texture.format;et=g.has(Ut)}if(et){const Ut=st.texture.type,Xt=m.has(Ut),Ot=dt.getClearColor(),Ht=dt.getClearAlpha(),jt=Ot.r,ne=Ot.g,de=Ot.b;Xt?(w[0]=jt,w[1]=ne,w[2]=de,w[3]=Ht,F.clearBufferuiv(F.COLOR,0,w)):(E[0]=jt,E[1]=ne,E[2]=de,E[3]=Ht,F.clearBufferiv(F.COLOR,0,E))}else tt|=F.COLOR_BUFFER_BIT}k&&(tt|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&F.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),R!==null&&R.dispose(),dt.dispose(),Nt.dispose(),ft.dispose(),te.dispose(),Qt.dispose(),L.dispose(),bt.dispose(),K.dispose(),It.dispose(),Bt.dispose(),mt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",zl),Et.removeEventListener("sessionend",kl),_i.stop()};function re(C){C.preventDefault(),or("WebGLRenderer: Context Lost."),P=!0}function Jt(){or("WebGLRenderer: Context Restored."),P=!1;const C=Se.autoReset,k=Y.enabled,rt=Y.autoUpdate,tt=Y.needsUpdate,et=Y.type;ee(),Se.autoReset=C,Y.enabled=k,Y.autoUpdate=rt,Y.needsUpdate=tt,Y.type=et}function zt(C){me("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){const k=C.target;k.removeEventListener("dispose",le),ze(k)}function ze(C){bn(C),Qt.remove(C)}function bn(C){const k=Qt.get(C).programs;k!==void 0&&(k.forEach(function(rt){mt.releaseProgram(rt)}),(C.isShaderMaterial||C.isNodeMaterial)&&mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,rt,tt,et,Ut){k===null&&(k=V);const Xt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Ot=Nu(C,k,rt,tt,et);Pt.setMaterial(tt,Xt);let Ht=rt.index,jt=1;if(tt.wireframe===!0){if(Ht=K.getWireframeAttribute(rt),Ht===void 0)return;jt=2}const ne=rt.drawRange,de=rt.attributes.position;let Zt=ne.start*jt,he=(ne.start+ne.count)*jt;Ut!==null&&(Zt=Math.max(Zt,Ut.start*jt),he=Math.min(he,(Ut.start+Ut.count)*jt)),Ht!==null?(Zt=Math.max(Zt,0),he=Math.min(he,Ht.count)):de!=null&&(Zt=Math.max(Zt,0),he=Math.min(he,de.count));const Ne=he-Zt;if(Ne<0||Ne===1/0)return;It.setup(et,tt,Ot,rt,Ht);let Te,Ee=$;if(Ht!==null&&(Te=T.get(Ht),Ee=xt,Ee.setIndex(Te)),et.isMesh)tt.wireframe===!0?(Pt.setLineWidth(tt.wireframeLinewidth*Rt()),Ee.setMode(F.LINES)):Ee.setMode(F.TRIANGLES);else if(et.isLine){let Ze=tt.linewidth;Ze===void 0&&(Ze=1),Pt.setLineWidth(Ze*Rt()),et.isLineSegments?Ee.setMode(F.LINES):et.isLineLoop?Ee.setMode(F.LINE_LOOP):Ee.setMode(F.LINE_STRIP)}else et.isPoints?Ee.setMode(F.POINTS):et.isSprite&&Ee.setMode(F.TRIANGLES);if(et.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Ze=et._multiDrawStarts,Yt=et._multiDrawCounts,en=et._multiDrawCount,_e=Ht?T.get(Ht).bytesPerElement:1,xi=Qt.get(tt).currentProgram.getUniforms();for(let Je=0;Je<en;Je++)xi.setValue(F,"_gl_DrawID",Je),Ee.render(Ze[Je]/_e,Yt[Je])}else if(et.isInstancedMesh)Ee.renderInstances(Zt,Ne,et.count);else if(rt.isInstancedBufferGeometry){const Ze=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Yt=Math.min(rt.instanceCount,Ze);Ee.renderInstances(Zt,Ne,Yt)}else Ee.render(Zt,Ne)};function Bl(C,k,rt,tt){I!==null&&C.isNodeMaterial&&I.setObject(tt,C),ot===!0&&O.setState(C,rt,!1),C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=Qe,C.needsUpdate=!0,bs(C,k,tt),C.side=Ii,C.needsUpdate=!0,bs(C,k,tt),C.side=Pe):bs(C,k,tt)}this.compile=function(C,k,rt=null){rt===null&&(rt=C),I!==null&&I.renderStart(C,k,rt),M=ft.get(rt),M.init(k),v.push(M),rt.traverseVisible(function(et){et.isLight&&et.layers.test(k.layers)&&(M.pushLight(et),et.castShadow&&M.pushShadow(et))}),C!==rt&&C.traverseVisible(function(et){et.isLight&&et.layers.test(k.layers)&&(M.pushLight(et),et.castShadow&&M.pushShadow(et))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),_t=this.localClippingEnabled,ot=O.init(this.clippingPlanes,_t),ot===!0&&O.setGlobalState(this.clippingPlanes,k),I!==null&&Y.render(M.state.shadowsArray,rt,k);const tt=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Ut=et.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){const Ot=Ut[Xt];Bl(Ot,rt,k,et),tt.add(Ot)}else Bl(Ut,rt,k,et),tt.add(Ut)}),M=v.pop(),I!==null&&I.renderEnd(),tt},this.compileAsync=function(C,k,rt=null){const tt=this.compile(C,k,rt);return new Promise(et=>{function Ut(){if(tt.forEach(function(Xt){const Ht=Qt.get(Xt).currentProgram;(Ht===void 0||Ht.isReady())&&tt.delete(Xt)}),tt.size===0){et(C);return}setTimeout(Ut,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let vr=null;function Iu(C){vr&&vr(C)}function zl(){_i.stop()}function kl(){_i.start()}const _i=new au;_i.setAnimationLoop(Iu),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(C){vr=C,Et.setAnimationLoop(C),C===null?_i.stop():_i.start()},Et.addEventListener("sessionstart",zl),Et.addEventListener("sessionend",kl),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(C,k);const rt=Et.enabled===!0&&Et.isPresenting===!0,tt=R!==null&&(st===null||rt)&&R.begin(S,st);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(k),k=Et.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,k,st),M=ft.get(C,v.length),M.init(k),M.state.textureUnits=te.getTextureUnits(),v.push(M),ht.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?nt.setFromArrayCamera(k):H.setFromProjectionMatrix(ht,Dn,k.reversedDepth),_t=this.localClippingEnabled,ot=O.init(this.clippingPlanes,_t),b=Nt.get(C,u.length),b.init(),u.push(b),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){const Xt=S.xr.getDepthSensingMesh();Xt!==null&&Mr(Xt,k,-1/0,S.sortObjects)}Mr(C,k,0,S.sortObjects),b.finish(),I!==null&&I.updateLights(M.state.lightsArray),S.sortObjects===!0&&b.sort(Lt,Mt),St=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,St&&dt.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),ot===!0&&O.beginShadows();const et=M.state.shadowsArray;if(Y.render(et,C,k),ot===!0&&O.endShadows(),(tt&&R.hasRenderPass())===!1){const Xt=b.opaque,Ot=b.transmissive;if(M.setupLights(),k.isArrayCamera){const Ht=k.cameras;if(Ot.length>0)for(let jt=0,ne=Ht.length;jt<ne;jt++){const de=Ht[jt];Hl(Xt,Ot,C,de)}St&&dt.render(C);for(let jt=0,ne=Ht.length;jt<ne;jt++){const de=Ht[jt];Gl(b,C,de,de.viewport)}}else Ot.length>0&&Hl(Xt,Ot,C,k),St&&dt.render(C),Gl(b,C,k)}st!==null&&B===0&&(te.updateMultisampleRenderTarget(st),te.updateRenderTargetMipmap(st)),tt&&R.end(S),C.isScene===!0&&C.onAfterRender(S,C,k),It.resetDefaultState(),J=-1,W=null,v.pop(),v.length>0?(M=v[v.length-1],te.setTextureUnits(M.state.textureUnits),ot===!0&&O.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,u.pop(),u.length>0?b=u[u.length-1]:b=null,I!==null&&I.renderEnd()};function Mr(C,k,rt,tt){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){const Xt=k.isArrayCamera?nt:H;if(!C.frustumCulled||C.intersectsFrustum(Xt)){tt&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ht);const Ot=bt.update(C),Ht=C.material;Ht.visible&&b.push(C,Ot,Ht,rt,Gt.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){const Xt=k.isArrayCamera?nt:H;if(!C.frustumCulled||C.intersectsFrustum(Xt)){const Ot=bt.update(C),Ht=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Gt.copy(Ot.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(ht)),Array.isArray(Ht)){const jt=Ot.groups;for(let ne=0,de=jt.length;ne<de;ne++){const Zt=jt[ne],he=Ht[Zt.materialIndex];he&&he.visible&&b.push(C,Ot,he,rt,Gt.z,Zt,k)}}else Ht.visible&&b.push(C,Ot,Ht,rt,Gt.z,null,k)}}}const Ut=C.children;for(let Xt=0,Ot=Ut.length;Xt<Ot;Xt++)Mr(Ut[Xt],k,rt,tt)}function Gl(C,k,rt,tt){const{opaque:et,transmissive:Ut,transparent:Xt}=C;M.setupLightsView(rt),ot===!0&&O.setGlobalState(S.clippingPlanes,rt),tt&&Pt.viewport(ct.copy(tt)),et.length>0&&no(et,k,rt),Ut.length>0&&no(Ut,k,rt),Xt.length>0&&no(Xt,k,rt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Hl(C,k,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[tt.id]===void 0){const Zt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[tt.id]=new dn(1,1,{generateMipmaps:!0,type:Zt?un:gn,minFilter:ds,samples:Math.max(4,ae.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Ut=M.state.transmissionRenderTarget[tt.id],Xt=tt.viewport||ct;Ut.setSize(Xt.z*S.transmissionResolutionScale,Xt.w*S.transmissionResolutionScale);const Ot=S.getRenderTarget(),Ht=S.getActiveCubeFace(),jt=S.getActiveMipmapLevel();S.setRenderTarget(Ut),S.getClearColor(q),pt=S.getClearAlpha(),pt<1&&S.setClearColor(16777215,.5),S.clear(),St&&dt.render(rt);const ne=S.toneMapping;S.toneMapping=ti;const de=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),M.setupLightsView(tt),ot===!0&&O.setGlobalState(S.clippingPlanes,tt),no(C,rt,tt),te.updateMultisampleRenderTarget(Ut),te.updateRenderTargetMipmap(Ut),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let he=0,Ne=k.length;he<Ne;he++){const Te=k[he],{object:Ee,geometry:Ze,material:Yt,group:en}=Te;if(Yt.side===Pe&&Ee.layers.test(tt.layers)){const _e=Yt.side;Yt.side=Qe,Yt.needsUpdate=!0,Vl(Ee,rt,tt,Ze,Yt,en),Yt.side=_e,Yt.needsUpdate=!0,Zt=!0}}Zt===!0&&(te.updateMultisampleRenderTarget(Ut),te.updateRenderTargetMipmap(Ut))}S.setRenderTarget(Ot,Ht,jt),S.setClearColor(q,pt),de!==void 0&&(tt.viewport=de),S.toneMapping=ne}function no(C,k,rt){const tt=k.isScene===!0?k.overrideMaterial:null;for(let et=0,Ut=C.length;et<Ut;et++){const Xt=C[et],{object:Ot,geometry:Ht,group:jt}=Xt;let ne=Xt.material;ne.allowOverride===!0&&tt!==null&&(ne=tt),Ot.layers.test(rt.layers)&&Vl(Ot,k,rt,Ht,ne,jt)}}function Vl(C,k,rt,tt,et,Ut){I!==null&&et.isNodeMaterial&&I.setObject(C,et),C.onBeforeRender(S,k,rt,tt,et,Ut),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(S,k,rt,tt,C,Ut),et.transparent===!0&&et.side===Pe&&et.forceSinglePass===!1?(et.side=Qe,et.needsUpdate=!0,S.renderBufferDirect(rt,k,tt,et,C,Ut),et.side=Ii,et.needsUpdate=!0,S.renderBufferDirect(rt,k,tt,et,C,Ut),et.side=Pe):S.renderBufferDirect(rt,k,tt,et,C,Ut),C.onAfterRender(S,k,rt,tt,et,Ut)}function Wl(C){let k=0;for(const rt of C)rt.texture!==null&&k++;return k}function bs(C,k,rt){k.isScene!==!0&&(k=V);const tt=Qt.get(C),et=M.state.lights,Ut=M.state.shadowsArray,Xt=et.state.version,Ot=mt.getParameters(C,et.state,Ut,k,rt,M.state.lightProbeGridArray),Ht=mt.getProgramCacheKey(Ot);let jt=tt.programs;tt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,tt.fog=k.fog;const ne=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;tt.envMap=L.get(C.envMap||tt.environment,ne),tt.envMapRotation=tt.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,jt===void 0&&(C.addEventListener("dispose",le),jt=new Map,tt.programs=jt,tt.programVariants=new Map);let de=jt.get(Ht);if(de!==void 0){if(tt.currentProgram===de&&tt.lightsStateVersion===Xt)return Yl(C,Ot),de}else Ot.uniforms=mt.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,rt,Ot),C.onBeforeCompile(Ot,S),de=mt.acquireProgram(Ot,Ht),jt.set(Ht,de),tt.uniforms=Ot.uniforms;const Zt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Zt.clippingPlanes=O.uniform),Yl(C,Ot),tt.needsLights=Ou(C),tt.lightsStateVersion=Xt,tt.needsLights&&(Zt.ambientLightColor.value=et.state.ambient,Zt.sunLights.value=et.state.sun,Zt.sunLightShadows.value=et.state.sunShadow,Zt.directionalLights.value=et.state.directional,Zt.directionalLightShadows.value=et.state.directionalShadow,Zt.spotLights.value=et.state.spot,Zt.spotLightShadows.value=et.state.spotShadow,Zt.rectAreaLights.value=et.state.rectArea,Zt.ltc_1.value=et.state.rectAreaLTC1,Zt.ltc_2.value=et.state.rectAreaLTC2,Zt.pointLights.value=et.state.point,Zt.pointLightShadows.value=et.state.pointShadow,Zt.hemisphereLights.value=et.state.hemi,Zt.sunShadowMatrix.value=et.state.sunShadowMatrix,Zt.sunShadowCascade.value=et.state.sunShadowCascade,Zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Zt.spotLightMatrix.value=et.state.spotLightMatrix,Zt.spotLightMap.value=et.state.spotLightMap,Zt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=Wl(M.state.lightProbeGridArray),tt.currentProgram=de,tt.uniformsList=null,de}function Du(C,k,rt,tt,et){const Ut=Qt.get(C),Xt=Ut.currentProgram.id+","+tt+","+et;let Ot=Ut.programVariants.get(Xt);return Ot===void 0?(Ot=bs(C,k,rt),Ut.programVariants.set(Xt,Ot)):(Ut.currentProgram=Ot,Ut.uniformsList=null,Ut.outputColorSpace=tt,Ut.toneMapping=et),Ot}function Xl(C){if(C.uniformsList===null){const k=C.currentProgram.getUniforms();C.uniformsList=Ko.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Yl(C,k){const rt=Qt.get(C);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function Nu(C,k,rt,tt,et){k.isScene!==!0&&(k=V),te.resetTextureUnits();const Ut=k.fog,Xt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?k.environment:null,Ot=st===null?S.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fe.workingColorSpace,Ht=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,jt=L.get(tt.envMap||Xt,Ht),ne=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,de=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Zt=!!rt.morphAttributes.position,he=!!rt.morphAttributes.normal,Ne=!!rt.morphAttributes.color;let Te=ti;tt.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Te=S.toneMapping);const Ee=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ze=Ee!==void 0?Ee.length:0,Yt=Qt.get(tt),en=M.state.lights;if(ot===!0&&(_t===!0||C!==W)){const Ae=C===W&&tt.id===J;O.setState(tt,C,Ae)}let _e=!1,xi=!1;tt.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==en.state.version||et.isBatchedMesh&&Yt.batching===!1||!et.isBatchedMesh&&Yt.batching===!0||et.isBatchedMesh&&Yt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Yt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Yt.instancing===!1||!et.isInstancedMesh&&Yt.instancing===!0||et.isSkinnedMesh&&Yt.skinning===!1||!et.isSkinnedMesh&&Yt.skinning===!0||et.isInstancedMesh&&Yt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Yt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Yt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Yt.instancingMorph===!1&&et.morphTexture!==null||Yt.envMap!==jt||tt.fog===!0&&Yt.fog!==Ut||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==O.numPlanes||Yt.numIntersection!==O.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==de||Yt.morphTargets!==Zt||Yt.morphNormals!==he||Yt.morphColors!==Ne||Yt.morphTargetsCount!==Ze||Yt.numLightProbeGrids!==Wl(M.state.lightProbeGridArray)?_e=!0:(Yt.outputColorSpace!==Ot||Yt.toneMapping!==Te)&&(xi=!0):(_e=!0,Yt.__version=tt.version);let Je=Yt.currentProgram;(_e===!0||xi===!0)&&(Je=xi===!0?Du(tt,k,et,Ot,Te):bs(tt,k,et),I&&tt.isNodeMaterial&&I.onUpdateProgram(tt,Je,Yt));let io=!1,oi=!1,vi=!1;const pe=Je.getUniforms(),Ye=Yt.uniforms;if(Pt.useProgram(Je.program)&&(io=!0,oi=!0,vi=!0),tt.id!==J&&(J=tt.id,oi=!0),io||W!==C){Pt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",C.projectionMatrix),pe.setValue(F,"viewMatrix",C.matrixWorldInverse);const Ge=pe.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,Wt.setFromMatrixPosition(C.matrixWorld)),ae.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&pe.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,oi=!0,vi=!0)}if(Yt.needsLights&&(en.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",en.state.sunShadowMap,te),en.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",en.state.directionalShadowMap,te),en.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",en.state.spotShadowMap,te),en.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",en.state.pointShadowMap,te)),et.isSkinnedMesh){pe.setOptional(F,et,"bindMatrix"),pe.setOptional(F,et,"bindMatrixInverse");const Ae=et.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),pe.setValue(F,"boneTexture",Ae.boneTexture,te))}et.isBatchedMesh&&(pe.setOptional(F,et,"batchingTexture"),pe.setValue(F,"batchingTexture",et._matricesTexture,te),pe.setOptional(F,et,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",et._indirectTexture,te),pe.setOptional(F,et,"batchingColorTexture"),et._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",et._colorsTexture,te));const En=rt.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&D.update(et,rt,Je),(oi||Yt.receiveShadow!==et.receiveShadow)&&(Yt.receiveShadow=et.receiveShadow,pe.setValue(F,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&k.environment!==null&&(Ye.envMapIntensity.value=k.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=q_()),oi){if(pe.setValue(F,"toneMappingExposure",S.toneMappingExposure),Yt.needsLights&&Uu(Ye,vi),Ut&&tt.fog===!0&&Dt.refreshFogUniforms(Ye,Ut),Dt.refreshMaterialUniforms(Ye,tt,yt,At,M.state.transmissionRenderTarget[C.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const Ae=x;let Ge=0;for(const On of M.state.lightProbeGridArray)On.texture!==null&&(Ae.textures[Ge]=On.texture,Ae.min[Ge]=On.boundingBox.min,Ae.max[Ge]=On.boundingBox.max,Ae.resolution[Ge]=On.resolution,Ae.intensity[Ge]=On.intensity,Ge++);for(const On in Ae)Ae[On].length=Ge;Ye.probesSH.value=Ae.textures,Ye.probesMin.value=Ae.min,Ye.probesMax.value=Ae.max,Ye.probesResolution.value=Ae.resolution,Ye.probesIntensity.value=Ae.intensity}Ko.upload(F,Xl(Yt),Ye,te)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ko.upload(F,Xl(Yt),Ye,te),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&pe.setValue(F,"center",et.center),pe.setValue(F,"modelViewMatrix",et.modelViewMatrix),pe.setValue(F,"normalMatrix",et.normalMatrix),pe.setValue(F,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){const Ae=tt.uniformsGroups;for(let Ge=0,On=Ae.length;Ge<On;Ge++){const Zl=Ae[Ge];Bt.update(Zl,Je),Bt.bind(Zl,Je)}}return Je}function Uu(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Ou(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(C,k,rt){const tt=Qt.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Qt.get(C.texture).__webglTexture=k,Qt.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){const rt=Qt.get(C);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,rt=0){st=C,j=k,B=rt;let tt=null,et=!1,Ut=!1;if(C){const Ot=Qt.get(C);if(Ot.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(F.FRAMEBUFFER,Ot.__webglFramebuffer),ct.copy(C.viewport),ut.copy(C.scissor),Ft=C.scissorTest,Pt.viewport(ct),Pt.scissor(ut),Pt.setScissorTest(Ft),J=-1;return}else if(Ot.__webglFramebuffer===void 0)te.setupRenderTarget(C);else if(Ot.__hasExternalTextures)te.rebindTextures(C,Qt.get(C.texture).__webglTexture,Qt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ne=C.depthTexture;if(Ot.__boundDepthTexture!==ne){if(ne!==null&&Qt.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(C)}}const Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ut=!0);const jt=Qt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[k])?tt=jt[k][rt]:tt=jt[k],et=!0):C.samples>0&&te.useMultisampledRTT(C)===!1?tt=Qt.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?tt=jt[rt]:tt=jt,ct.copy(C.viewport),ut.copy(C.scissor),Ft=C.scissorTest}else ct.copy(at).multiplyScalar(yt).round(),ut.copy(X).multiplyScalar(yt).round(),Ft=lt;if(rt!==0&&(tt=N),Pt.bindFramebuffer(F.FRAMEBUFFER,tt)&&Pt.drawBuffers(C,tt),Pt.viewport(ct),Pt.scissor(ut),Pt.setScissorTest(Ft),et){const Ot=Qt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,rt)}else if(Ut){const Ot=k;for(let Ht=0;Ht<C.textures.length;Ht++){const jt=Qt.get(C.textures[Ht]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ht,jt.__webglTexture,rt,Ot)}}else if(C!==null&&rt!==0){const Ot=Qt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,rt)}J=-1};function ql(C){const k=Qt.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=ae.textureFormatReadable(C.format),k.__typeReadable=ae.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,rt,tt,et,Ut,Xt,Ot=0){if(!(C&&C.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){const jt=Pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);try{const ne=C.textures[Ot],de=ne.format,Zt=ne.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot);const he=ql(ne);if(he.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-tt&&rt>=0&&rt<=C.height-et&&F.readPixels(k,rt,tt,et,Tt.convert(de),Tt.convert(Zt),Ut)}finally{Pt.bindFramebuffer(F.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(C,k,rt,tt,et,Ut,Xt,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Qt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(k>=0&&k<=C.width-tt&&rt>=0&&rt<=C.height-et){const jt=Pt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);const ne=C.textures[Ot],de=ne.format,Zt=ne.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot);const he=ql(ne);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.bufferData(F.PIXEL_PACK_BUFFER,Ut.byteLength,F.STREAM_READ),F.readPixels(k,rt,tt,et,Tt.convert(de),Tt.convert(Zt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(F.READ_FRAMEBUFFER,jt);const Te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gd(F,Te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ne),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ut),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ne),F.deleteSync(Te),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,rt=0){const tt=Math.pow(2,-rt),et=Math.floor(C.image.width*tt),Ut=Math.floor(C.image.height*tt),Xt=k!==null?k.x:0,Ot=k!==null?k.y:0;te.setTexture2D(C,0),Pt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,rt,0,0,Xt,Ot,et,Ut),Pt.unbindTexture()},this.copyTextureToTexture=function(C,k,rt=null,tt=null,et=0,Ut=0){let Xt,Ot,Ht,jt,ne,de,Zt,he,Ne;const Te=C.isCompressedTexture?C.mipmaps[Ut]:C.image;if(rt!==null)Xt=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,Ht=rt.isBox3?rt.max.z-rt.min.z:1,jt=rt.min.x,ne=rt.min.y,de=rt.isBox3?rt.min.z:0;else{const pe=Math.pow(2,-et);Xt=Math.floor(C.width*pe),Ot=Math.floor(C.height*pe),C.isDataArrayTexture?Ht=Te.depth:C.isData3DTexture?Ht=Math.floor(Te.depth*pe):Ht=1,jt=0,ne=0,de=0}tt!==null?(Zt=tt.x,he=tt.y,Ne=tt.z):(Zt=0,he=0,Ne=0);const Ee=Tt.convert(k.format),Ze=Tt.convert(k.type);let Yt;k.isData3DTexture?(te.setTexture3D(k,0),Yt=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(te.setTexture2DArray(k,0),Yt=F.TEXTURE_2D_ARRAY):(te.setTexture2D(k,0),Yt=F.TEXTURE_2D),Pt.activeTexture(F.TEXTURE0),Pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),Pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Pt.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);const en=Pt.getParameter(F.UNPACK_ROW_LENGTH),_e=Pt.getParameter(F.UNPACK_IMAGE_HEIGHT),xi=Pt.getParameter(F.UNPACK_SKIP_PIXELS),Je=Pt.getParameter(F.UNPACK_SKIP_ROWS),io=Pt.getParameter(F.UNPACK_SKIP_IMAGES);Pt.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),Pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),Pt.pixelStorei(F.UNPACK_SKIP_PIXELS,jt),Pt.pixelStorei(F.UNPACK_SKIP_ROWS,ne),Pt.pixelStorei(F.UNPACK_SKIP_IMAGES,de);const oi=C.isDataArrayTexture||C.isData3DTexture,vi=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){const pe=Qt.get(C),Ye=Qt.get(k),En=Qt.get(pe.__renderTarget),Ae=Qt.get(Ye.__renderTarget);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,En.__webglFramebuffer),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ge=0;Ge<Ht;Ge++)oi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.get(C).__webglTexture,et,de+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.get(k).__webglTexture,Ut,Ne+Ge)),F.blitFramebuffer(jt,ne,jt+Xt,ne+Ot,Zt,he,Zt+Xt,he+Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||Qt.has(C)){const pe=Qt.get(C),Ye=Qt.get(k);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,z),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let En=0;En<Ht;En++)oi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,et,de+En):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,et),vi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ye.__webglTexture,Ut,Ne+En):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ye.__webglTexture,Ut),et!==0?F.blitFramebuffer(jt,ne,jt+Xt,ne+Ot,Zt,he,Zt+Xt,he+Ot,F.COLOR_BUFFER_BIT,F.NEAREST):vi?F.copyTexSubImage3D(Yt,Ut,Zt,he,Ne+En,jt,ne,Xt,Ot):F.copyTexSubImage2D(Yt,Ut,Zt,he,jt,ne,Xt,Ot);Pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vi?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Yt,Ut,Zt,he,Ne,Xt,Ot,Ht,Ee,Ze,Te.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Yt,Ut,Zt,he,Ne,Te.width,Te.height,Ht,Ee,Te.data):F.texSubImage3D(Yt,Ut,Zt,he,Ne,Xt,Ot,Ht,Ee,Ze,Te):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ut,Zt,he,Xt,Ot,Ee,Ze,Te.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ut,Zt,he,Te.width,Te.height,Ee,Te.data):F.texSubImage2D(F.TEXTURE_2D,Ut,Zt,he,Xt,Ot,Ee,Ze,Te);Pt.pixelStorei(F.UNPACK_ROW_LENGTH,en),Pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_e),Pt.pixelStorei(F.UNPACK_SKIP_PIXELS,xi),Pt.pixelStorei(F.UNPACK_SKIP_ROWS,Je),Pt.pixelStorei(F.UNPACK_SKIP_IMAGES,io),Ut===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Yt),Pt.unbindTexture()},this.initRenderTarget=function(C){Qt.get(C).__webglFramebuffer===void 0&&te.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?te.setTextureCube(C,0):C.isData3DTexture?te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?te.setTexture2DArray(C,0):te.setTexture2D(C,0),Pt.unbindTexture()},this.resetState=function(){j=0,B=0,st=null,Pt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const ch={type:"change"},bl={type:"start"},vu={type:"end"},Bo=new fl,hh=new Pn,J_=Math.cos(70*hn.DEG2RAD),He=new U,ln=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jr=1e-6;class K_ extends Kf{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new di,this._lastTargetPosition=new U,this._quat=new di().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kc,this._sphericalDelta=new kc,this._scale=1,this._panOffset=new U,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new U,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=j_.bind(this),this._onContextMenu=rx.bind(this),this._onMouseWheel=nx.bind(this),this._onKeyDown=ix.bind(this),this._onTouchStart=sx.bind(this),this._onTouchMove=ox.bind(this),this._onMouseDown=tx.bind(this),this._onMouseMove=ex.bind(this),this._interceptControlDown=ax.bind(this),this._interceptControlUp=lx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ch),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=He.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Bo.origin.copy(this.object.position),Bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bo.direction))<J_?this.object.lookAt(this.target):(hh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bo.intersectPlane(hh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>jr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jr||this._lastTargetPosition.distanceToSquared(this.target)>jr?(this.dispatchEvent(ch),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let o=He.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function $_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Q_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function j_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vu),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(bl)}function ex(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nx(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(bl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vu))}function ix(i){this.enabled!==!1&&this._handleKeyDown(i)}function sx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(bl)}function ox(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function rx(i){this.enabled!==!1&&i.preventDefault()}function ax(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class cx extends Oh{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new it;t.deleteAttribute("uv");const e=new Z({side:Qe}),n=new Z,s=new ou(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new A(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new Ga(t,n,6),a=new qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);const l=new A(t,es(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new A(t,es(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new A(t,es(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const p=new A(t,es(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const d=new A(t,es(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new A(t,es(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function es(i){return new kf({color:0,emissive:16777215,emissiveIntensity:i})}const $o={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ws{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hx=new Sl(-1,1,1,-1,0,1);class ux extends Me{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const dx=new ux;class El{constructor(t){this._mesh=new A(dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fx extends ws{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof rn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=js.clone(t.uniforms),this.material=new rn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new El(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uh extends ws{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class px extends ws{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fx($o),this.copyPass.material.blending=Pi,this.timer=new qf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}uh!==void 0&&(r instanceof uh?n=!0:r instanceof px&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gx extends ws{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new vt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const _x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class _s extends ws{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(o,r,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const p=new dn(o,r,{type:un,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const d=new dn(o,r,{type:un,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=_x;this.highPassUniforms=js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new gt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=js.clone($o.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader,premultipliedAlpha:!0,blending:cs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new vt,this._oldClearAlpha=1,this._basic=new ve,this._fsQuad=new El(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,c=a+l;s.push((r*a+(r+1)*l)/c),o.push(c)}return new rn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new rn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}_s.BlurDirectionX=new gt(1,0);_s.BlurDirectionY=new gt(0,1);const zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class xx extends ws{constructor(){super(),this.isOutputPass=!0,this.uniforms=js.clone(zo.uniforms),this.material=new eu({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new El(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ja?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Q={halfW:34,halfD:28,plinthBottomY:-5.2,cutawayBottomY:-3.2,riverbedY:-3.05,waterY:-.78,roadY:0,sidewalkY:.24,squareY:.26,moonwalkY:.68,pierY:-.05};function ge(i){return 16.6-.0022*i*i}function Mu(i){return 22.4-.002*i*i}function vx(i){return-.004*i}function Tl({minX:i,maxX:t,minZ:e,maxZ:n,radius:s}){const o=Math.min(s,(t-i)/2,(n-e)/2),r=t-i-2*o,a=n-e-2*o,l=.5*Math.PI*o,c=[{type:"line",len:r,x0:i+o,z0:n,dx:1,dz:0},{type:"arc",len:l,cx:t-o,cz:n-o,r:o,a0:Math.PI/2,da:-Math.PI/2},{type:"line",len:a,x0:t,z0:n-o,dx:0,dz:-1},{type:"arc",len:l,cx:t-o,cz:e+o,r:o,a0:0,da:-Math.PI/2},{type:"line",len:r,x0:t-o,z0:e,dx:-1,dz:0},{type:"arc",len:l,cx:i+o,cz:e+o,r:o,a0:-Math.PI/2,da:-Math.PI/2},{type:"line",len:a,x0:i,z0:e+o,dx:0,dz:1},{type:"arc",len:l,cx:i+o,cz:n-o,r:o,a0:Math.PI,da:-Math.PI/2}],h=c.reduce((f,_)=>f+_.len,0);function p(f,_=0){let y=(f%1+1)%1*h;for(let g=0;g<c.length;g++){const m=c[g];if(y<=m.len||g===c.length-1){const w=Math.min(1,Math.max(0,y/m.len));if(m.type==="line"){const E=m.dx,x=m.dz,b=-x,M=E;return{x:m.x0+m.dx*m.len*w+b*_,z:m.z0+m.dz*m.len*w+M*_,tx:E,tz:x,nx:b,nz:M,angle:Math.atan2(E,x)}}else{const E=m.a0+m.da*w,x=m.r+_,b=Math.cos(E),M=Math.sin(E),u=Math.sin(E),v=-Math.cos(E);return{x:m.cx+b*x,z:m.cz+M*x,tx:u,tz:v,nx:b,nz:M,angle:Math.atan2(u,v)}}}y-=m.len}return{x:0,z:0,tx:1,tz:0,nx:0,nz:1,angle:Math.PI/2}}function d(f=160,_=0){const y=[];for(let g=0;g<=f;g++)y.push(p(g/f,_));return y}return{totalLength:h,sample:p,getPoints:d,minX:i,maxX:t,minZ:e,maxZ:n,radius:o}}const ss=Tl({minX:-29,maxX:29,minZ:-24.2,maxZ:10.6,radius:4.2}),Ti=Tl({minX:-25.8,maxX:25.8,minZ:-21,maxZ:7.2,radius:3.1}),Ei=1.6,Mx=.72,Su=Tl({minX:-8.65,maxX:8.65,minZ:-9.15,maxZ:3.35,radius:1.5}),ue={cathedralCream:15129025,cathedralTrim:14272422,slateRoof:3489352,slateBlue:4016988,copperPatina:5016183,brassGold:13608533,streetcarRed:10362659,streetcarRoof:13812647,steamboatWhite:15524818,steamboatRed:11019561,mossGreen:6781014,mardiPurple:8078008,mardiGreen:2072160,mardiGold:14856754,stuccoBlush:14395029,stuccoButter:14928265,stuccoOchre:13735506,stuccoSage:9809035,stuccoCoral:13595224,stuccoLavender:11048885,stuccoAqua:7579811,stuccoCerulean:7114920,shutterGreen:2311990,shutterBurgundy:5710891,shutterNavy:2241608,shutterSlate:4084316};function gi(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Le(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function Re(i,{repeatX:t=1,repeatY:e=1,srgb:n=!0,clamp:s=!1,mipmaps:o=!0}={}){const r=new sf(i);return r.wrapS=s?In:Xs,r.wrapT=s?In:Xs,r.repeat.set(t,e),r.colorSpace=n?mn:$n,r.anisotropy=8,r.generateMipmaps=o,r.needsUpdate=!0,r}function Sx(){const i=gi(1718),t={};{const{canvas:n,ctx:s}=Le(512,256);s.clearRect(0,0,512,256);const o="#1b1f24";s.strokeStyle=o,s.fillStyle=o,s.fillRect(0,8,512,14),s.fillRect(0,32,512,6),s.fillRect(0,224,512,10),s.fillRect(0,240,512,14);const r=4,a=512/r;for(let l=0;l<r;l++){const c=l*a+a*.5;s.fillRect(l*a-4,10,8,240),s.fillRect(l*a+a-4,10,8,240),s.lineWidth=7,s.beginPath(),s.moveTo(l*a+14,226),s.bezierCurveTo(l*a+10,120,c-10,62,c,42),s.bezierCurveTo(c+10,62,l*a+a-10,120,l*a+a-14,226),s.stroke(),s.lineWidth=5;for(const h of[-1,1])s.beginPath(),s.moveTo(c,220),s.bezierCurveTo(c+h*42,200,c+h*46,132,c+h*16,114),s.bezierCurveTo(c+h*4,106,c+h*22,74,c+h*38,86),s.stroke(),s.beginPath(),s.arc(c+h*38,194,16,0,Math.PI*1.6),s.stroke(),s.beginPath(),s.arc(c+h*36,62,12,0,Math.PI*1.7),s.stroke();s.beginPath(),s.arc(c,138,20,0,Math.PI*2),s.lineWidth=6,s.stroke(),s.beginPath(),s.moveTo(c,104),s.quadraticCurveTo(c-10,126,c,158),s.quadraticCurveTo(c+10,126,c,104),s.fill();for(const h of[-1,1])s.beginPath(),s.moveTo(c,146),s.quadraticCurveTo(c+h*24,140,c+h*18,118),s.quadraticCurveTo(c+h*8,132,c,140),s.fill();s.lineWidth=4,s.beginPath(),s.arc(c,24,8,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(c-32,24,7,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(c+32,24,7,0,Math.PI*2),s.stroke()}t.ironLace=Re(n,{repeatX:2,repeatY:1})}{const{canvas:n,ctx:s}=Le(256,256);s.clearRect(0,0,256,256),s.fillStyle="#1b1f24",s.fillRect(0,224,256,12),s.fillRect(0,186,256,8),s.fillRect(0,62,256,9);const o=8,r=256/o;for(let a=0;a<o;a++){const l=a*r+r*.5;s.fillRect(l-3,38,6,200),s.fillStyle="#d4ae62",s.beginPath(),s.moveTo(l,12),s.lineTo(l+6.5,36),s.lineTo(l,46),s.lineTo(l-6.5,36),s.closePath(),s.fill(),s.fillStyle="#1b1f24",s.strokeStyle="#1b1f24",s.lineWidth=4,s.beginPath(),s.arc(l+r*.5,48,7,0,Math.PI*2),s.stroke()}t.ironFence=Re(n,{repeatX:1,repeatY:1})}{const{canvas:n,ctx:s}=Le(512,512);s.fillStyle="#e5e0d8",s.fillRect(0,0,512,512);for(let r=0;r<6500;r++){const a=i()*512,l=i()*512,c=1+i()*4.5,h=195+Math.floor(i()*55);s.fillStyle=`rgba(${h},${h-2},${h-6},${.06+i()*.08})`,s.fillRect(a,l,c,c)}for(let r=0;r<50;r++){const a=i()*512,l=i()*512,c=18+i()*48,h=s.createRadialGradient(a,l,2,a,l,c),p=i()>.5?160:245;h.addColorStop(0,`rgba(${p},${p-4},${p-8},0.08)`),h.addColorStop(1,"rgba(220,215,205,0)"),s.fillStyle=h,s.beginPath(),s.arc(a,l,c,0,Math.PI*2),s.fill()}const o=s.createLinearGradient(0,340,0,512);o.addColorStop(0,"rgba(85,78,66,0)"),o.addColorStop(1,"rgba(72,66,54,0.22)"),s.fillStyle=o,s.fillRect(0,340,512,172),t.stucco=Re(n,{repeatX:1,repeatY:1}),t.stuccoBump=Re(n,{repeatX:1,repeatY:1,srgb:!1})}{const{canvas:n,ctx:s}=Le(512,512);s.fillStyle="#c8baa8",s.fillRect(0,0,512,512);const o=24,r=8,a=512/o,l=512/r;for(let c=0;c<o;c++){const h=c%2===0?0:l*.5;for(let p=-1;p<=r;p++){const d=i(),f=Math.floor(148+(d-.5)*44),_=Math.floor(82+(d-.5)*28),y=Math.floor(64+(d-.5)*22);s.fillStyle=`rgb(${f},${_},${y})`,s.fillRect(p*l+h+2,c*a+2,l-4,a-4)}}t.brick=Re(n,{repeatX:2,repeatY:2})}{const{canvas:n,ctx:s}=Le(512,512);s.fillStyle="#3b3733",s.fillRect(0,0,512,512);const o=20,r=12,a=512/o,l=512/r;for(let c=0;c<o;c++){const h=c%2===0?0:l*.5;for(let p=-1;p<=r;p++){const d=74+Math.floor(i()*38),f=Math.floor(i()*14);s.fillStyle=`rgb(${d+f},${d+Math.floor(f*.5)},${d})`;const _=p*l+h+2.5,y=c*a+2.5;s.beginPath(),s.roundRect(_,y,l-5,a-5,5),s.fill()}}t.cobble=Re(n,{repeatX:1,repeatY:1}),t.cobbleBump=Re(n,{repeatX:1,repeatY:1,srgb:!1})}{const{canvas:n,ctx:s}=Le(512,512);s.fillStyle="#8b8378",s.fillRect(0,0,512,512);const o=4,r=512/o;for(let a=0;a<o;a++)for(let l=0;l<o;l++){const c=162+Math.floor(i()*30);s.fillStyle=`rgb(${c},${c-5},${c-14})`,s.fillRect(l*r+3,a*r+3,r-6,r-6);for(let h=0;h<20;h++)s.fillStyle=`rgba(90,82,70,${i()*.08})`,s.fillRect(l*r+i()*r,a*r+i()*r,6+i()*14,3+i()*8)}t.flagstone=Re(n,{repeatX:3,repeatY:3})}{const{canvas:n,ctx:s}=Le(512,512);s.fillStyle="#5c4330",s.fillRect(0,0,512,512);const o=14,r=512/o;for(let a=0;a<o;a++){const l=(i()-.5)*32;s.fillStyle=`rgb(${Math.floor(136+l)},${Math.floor(104+l*.78)},${Math.floor(76+l*.58)})`,s.fillRect(0,a*r+2,512,r-3);for(let h=0;h<16;h++)s.fillStyle=`rgba(55,36,22,${.06+i()*.1})`,s.fillRect(0,a*r+3+i()*(r-5),512,1.5);const c=80+i()*340;s.fillStyle="rgba(42,28,18,0.6)",s.fillRect(c,a*r+2,2,r-3)}t.boardwalk=Re(n,{repeatX:8,repeatY:1})}{const{canvas:n,ctx:s}=Le(512,512);s.fillStyle="#2d343d",s.fillRect(0,0,512,512);const o=18,r=12,a=512/o,l=512/r;for(let c=0;c<o;c++){const h=c%2===0?0:l*.5;for(let p=-1;p<=r;p++){const d=58+Math.floor(i()*28),f=Math.floor(i()*14);s.fillStyle=`rgb(${d},${d+5},${d+12+f})`,s.fillRect(p*l+h+1.5,c*a+1.5,l-3,a-2.5)}}t.slateRoof=Re(n,{repeatX:2,repeatY:2})}{const{canvas:n,ctx:s}=Le(256,256),o=8,r=256/o;for(let a=0;a<o;a++)for(let l=0;l<o;l++)s.fillStyle=(a+l)%2===0?"#ebe4d2":"#26332c",s.fillRect(l*r,a*r,r,r);t.checkerTile=Re(n,{repeatX:3,repeatY:2})}function e(n,s,o=!0){const{canvas:r,ctx:a}=Le(256,128),l=8,c=256/l;for(let p=0;p<l;p++)a.fillStyle=p%2===0?n:s,a.fillRect(p*c,0,c,118),o&&(a.beginPath(),a.arc(p*c+c*.5,110,c*.5,0,Math.PI),a.fill());const h=a.createLinearGradient(0,0,0,128);return h.addColorStop(0,"rgba(0,0,0,0.12)"),h.addColorStop(.7,"rgba(255,255,255,0.04)"),h.addColorStop(1,"rgba(0,0,0,0.18)"),a.fillStyle=h,a.fillRect(0,0,256,128),Re(r,{repeatX:1,repeatY:1})}t.awningCafe=e("#1d6a45","#f3ede0"),t.awningCoral=e("#b94e42","#f4ebd8"),t.awningGold=e("#c9922c","#f4ebd8"),t.awningNavy=e("#233a54","#f1e7d5"),t.awningBurgundy=e("#6b2832","#f1e7d5");{const{canvas:n,ctx:s}=Le(128,256);s.fillStyle="#cfcfcf",s.fillRect(0,0,128,256),s.fillStyle="#f2f2f2",s.fillRect(0,0,128,16),s.fillRect(0,118,128,18),s.fillRect(0,240,128,16),s.fillRect(0,0,16,256),s.fillRect(112,0,16,256);for(let o=24;o<114;o+=9)s.fillStyle="#8e8e8e",s.fillRect(18,o,92,4),s.fillStyle="#e8e8e8",s.fillRect(18,o+4,92,3);for(let o=142;o<236;o+=9)s.fillStyle="#8e8e8e",s.fillRect(18,o,92,4),s.fillStyle="#e8e8e8",s.fillRect(18,o+4,92,3);t.shutter=Re(n,{clamp:!0})}{const{canvas:n,ctx:s}=Le(512,256);s.fillStyle="#382218",s.fillRect(0,0,512,256);for(let o=0;o<256;o+=2){const r=Math.sin(o*.08)*8+Math.sin(o*.21)*4,a=Math.floor(14+r+i()*14);s.fillStyle=`rgb(${48+a},${29+Math.floor(a*.65)},${19+Math.floor(a*.45)})`,s.fillRect(0,o,512,2.5)}for(let o=0;o<40;o++){s.strokeStyle=`rgba(22,12,8,${.12+i()*.16})`,s.lineWidth=1+i()*2;const r=i()*256;s.beginPath();for(let a=0;a<=512;a+=24){const l=r+Math.sin(a*.015+o)*7;a===0?s.moveTo(a,l):s.lineTo(a,l)}s.stroke()}t.walnut=Re(n,{repeatX:2,repeatY:1})}{const{canvas:n,ctx:s}=Le(512,256),o=s.createLinearGradient(0,0,0,256);o.addColorStop(0,"#4f4638"),o.addColorStop(.18,"#66543f"),o.addColorStop(.45,"#594734"),o.addColorStop(.72,"#3d362d"),o.addColorStop(1,"#2a2723"),s.fillStyle=o,s.fillRect(0,0,512,256);for(let r=0;r<14;r++){const a=18+r*17;s.fillStyle=r%2===0?"rgba(130,104,76,0.22)":"rgba(34,28,22,0.25)",s.beginPath(),s.moveTo(0,a);for(let l=0;l<=512;l+=32)s.lineTo(l,a+Math.sin(l*.02+r*1.4)*5);s.lineTo(512,a+10),s.lineTo(0,a+10),s.closePath(),s.fill()}for(let r=0;r<240;r++)s.fillStyle=i()>.35?"rgba(155,140,122,0.35)":"rgba(215,205,185,0.28)",s.beginPath(),s.ellipse(i()*512,i()*256,2+i()*5,1.5+i()*3,i()*Math.PI,0,Math.PI*2),s.fill();t.strata=Re(n,{repeatX:3,repeatY:1})}{const{canvas:n,ctx:s}=Le(1024,192),o=s.createLinearGradient(0,0,1024,192);o.addColorStop(0,"#c89e52"),o.addColorStop(.25,"#e8cb86"),o.addColorStop(.55,"#c2974b"),o.addColorStop(.85,"#e6c67c"),o.addColorStop(1,"#aa803b"),s.fillStyle=o,s.fillRect(0,0,1024,192);for(let r=0;r<192;r+=2)s.fillStyle=i()>.5?"rgba(255,248,220,0.06)":"rgba(40,26,8,0.06)",s.fillRect(0,r,1024,1);s.strokeStyle="#3b260d",s.lineWidth=6,s.strokeRect(18,16,988,160),s.lineWidth=2,s.strokeRect(28,26,968,140);for(const[r,a]of[[48,46],[976,46],[48,146],[976,146]])s.fillStyle="#4c3214",s.beginPath(),s.arc(r,a,7,0,Math.PI*2),s.fill(),s.fillStyle="#f2d99d",s.beginPath(),s.arc(r-2,a-2,2.5,0,Math.PI*2),s.fill();s.textAlign="center",s.textBaseline="middle",s.fillStyle="#2d1c09",s.font="bold 62px Georgia, serif",s.fillText("⚜   NEW ORLEANS   ⚜",512,82),s.font='600 24px "Segoe UI", Helvetica, Arial, sans-serif',s.fillStyle="#3e2910",s.fillText("FRENCH QUARTER  ·  LOUISIANA  ·  EST. 1718",512,134),t.brassPlaque=Re(n,{clamp:!0})}{const{canvas:n,ctx:s}=Le(256,256);s.fillStyle="#f5eedc",s.beginPath(),s.arc(128,128,124,0,Math.PI*2),s.fill(),s.strokeStyle="#2a241c",s.lineWidth=10,s.stroke(),s.strokeStyle="#c89e52",s.lineWidth=5,s.beginPath(),s.arc(128,128,110,0,Math.PI*2),s.stroke();const o=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];s.fillStyle="#1f1b16",s.font="bold 26px Georgia, serif",s.textAlign="center",s.textBaseline="middle";for(let r=0;r<12;r++){const a=r/12*Math.PI*2-Math.PI/2;s.fillText(o[r],128+Math.cos(a)*86,128+Math.sin(a)*86)}t.clockFace=Re(n,{clamp:!0})}{const{canvas:n,ctx:s}=Le(256,256),o=s.createRadialGradient(128,128,8,128,128,120);o.addColorStop(0,"#ffe89c"),o.addColorStop(.4,"#e07b48"),o.addColorStop(.75,"#476ba8"),o.addColorStop(1,"#261f32"),s.fillStyle=o,s.beginPath(),s.arc(128,128,122,0,Math.PI*2),s.fill(),s.strokeStyle="#1f1b18",s.lineWidth=7;for(let r=0;r<12;r++){const a=r/12*Math.PI*2;s.beginPath(),s.moveTo(128,128),s.lineTo(128+Math.cos(a)*122,128+Math.sin(a)*122),s.stroke()}s.beginPath(),s.arc(128,128,48,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(128,128,92,0,Math.PI*2),s.stroke(),t.roseWindow=Re(n,{clamp:!0})}{const{canvas:n,ctx:s}=Le(128,128),o=s.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,244,210,1)"),o.addColorStop(.25,"rgba(255,205,120,0.65)"),o.addColorStop(.6,"rgba(255,165,70,0.18)"),o.addColorStop(1,"rgba(255,140,40,0)"),s.fillStyle=o,s.fillRect(0,0,128,128),t.glowSprite=Re(n,{clamp:!0})}{const{canvas:n,ctx:s}=Le(128,128),o=s.createRadialGradient(64,64,6,64,64,60);o.addColorStop(0,"rgba(255,252,246,0.92)"),o.addColorStop(.5,"rgba(242,238,232,0.52)"),o.addColorStop(1,"rgba(235,232,226,0)"),s.fillStyle=o,s.fillRect(0,0,128,128),t.puffSprite=Re(n,{clamp:!0})}t.createSignTexture=function({text:n,subtext:s="",bg:o="#1b1d22",fg:r="#f6e7c2",border:a="#d4ae62",glow:l=null,w:c=384,h=128,font:p="bold 52px Georgia, serif"}){const{canvas:d,ctx:f}=Le(c,h);return f.fillStyle=o,f.fillRect(0,0,c,h),a&&(f.strokeStyle=a,f.lineWidth=6,f.strokeRect(8,8,c-16,h-16)),f.textAlign="center",f.textBaseline="middle",l&&(f.shadowColor=l,f.shadowBlur=18),f.fillStyle=r,f.font=p,f.fillText(n,c/2,s?h*.42:h*.52),s&&(f.shadowBlur=l?8:0,f.font='600 20px "Segoe UI", Arial, sans-serif',f.fillStyle=a||r,f.fillText(s,c/2,h*.76)),Re(d,{clamp:!0})},t.signCafeDuMonde=t.createSignTexture({text:"CAFÉ DU MONDE",subtext:"BEIGNETS & CAFÉ AU LAIT · EST. 1862",bg:"#1b5f3d",fg:"#faf2dc",border:"#d6b26e",w:512,h:128,font:"bold 46px Georgia, serif"}),t.signFrenchMarket=t.createSignTexture({text:"FRENCH MARKET",subtext:"PUBLIC MARKET · DECATUR ST",bg:"#5d2724",fg:"#f7e6c0",border:"#d6b26e",w:512,h:128,font:"bold 44px Georgia, serif"}),t.signNatchez=t.createSignTexture({text:"STEAMBOAT NATCHEZ",bg:"#a82228",fg:"#fff7e6",border:"#e8c77b",w:512,h:96,font:"bold 38px Georgia, serif"}),t.signNeonJazz=t.createSignTexture({text:"LIVE JAZZ",subtext:"NIGHTLY",bg:"#180d1e",fg:"#ff7fb0",border:"#5ce6ff",glow:"#ff428e",w:320,h:140,font:'bold 54px "Segoe UI", sans-serif'}),t.signNeonBlues=t.createSignTexture({text:"BLUES",subtext:"CLUB",bg:"#0c1222",fg:"#7ce8ff",border:"#ffbb55",glow:"#2cc8ff",w:256,h:140,font:'bold 60px "Segoe UI", sans-serif'}),t.signNeonBourbon=t.createSignTexture({text:"BOURBON ST",subtext:"LOUNGE",bg:"#1d1018",fg:"#ffd56a",border:"#ff5d78",glow:"#ffaa22",w:320,h:130,font:"bold 42px Georgia, serif"}),t.signPreservation=t.createSignTexture({text:"JAZZ HALL",subtext:"ACOUSTIC NEW ORLEANS",bg:"#2b1e16",fg:"#f6d88e",border:"#c79c52",glow:"#d49d3a",w:384,h:128,font:"bold 48px Georgia, serif"}),t.signRoyal=t.createSignTexture({text:"ROYAL ST",subtext:"ANTIQUES · ART",bg:"#1a2f46",fg:"#f5efe1",border:"#d6b26e",w:320,h:120,font:"bold 44px Georgia, serif"}),t.signPoBoys=t.createSignTexture({text:"PO-BOYS",subtext:"& GUMBO",bg:"#17382c",fg:"#ffe18f",border:"#e57b5b",glow:"#ffbe55",w:280,h:130,font:"bold 50px Georgia, serif"}),t.signOysters=t.createSignTexture({text:"OYSTERS",subtext:"CHARGRILLED",bg:"#24151c",fg:"#ff966e",border:"#5ce6cf",glow:"#ff6d3d",w:280,h:130,font:'bold 46px "Segoe UI", sans-serif'}),t.createStreetTile=n=>t.createSignTexture({text:n,bg:"#f4f0e6",fg:"#1b3e73",border:"#1b3e73",w:256,h:72,font:"bold 30px Georgia, serif"}),t.easelPaintings=[["#f2b26b","#4d658a","#f7e6c4","#2e4a38"],["#294a70","#6da1b8","#f0c478","#b8423e"],["#362145","#d99e30","#41a178","#f5e4b8"],["#6c947d","#c7dbbd","#d98477","#f0ece1"]].map((n,s)=>{const{canvas:o,ctx:r}=Le(128,160),a=r.createLinearGradient(0,0,0,160);return a.addColorStop(0,n[0]),a.addColorStop(.55,n[1]),a.addColorStop(1,n[3]),r.fillStyle=a,r.fillRect(0,0,128,160),r.fillStyle=n[2],s===0?(r.beginPath(),r.arc(64,54,24,0,Math.PI*2),r.fill(),r.fillStyle="#252024",r.fillRect(36,76,56,84),r.beginPath(),r.moveTo(64,22),r.lineTo(74,78),r.lineTo(54,78),r.fill()):s===1?(r.fillRect(22,82,84,34),r.fillStyle="#fff5e0",r.fillRect(30,62,68,22),r.fillStyle=n[3],r.beginPath(),r.arc(24,102,16,0,Math.PI*2),r.fill()):s===2?(r.fillStyle="#f2cc55",r.fillRect(42,40,44,92),r.beginPath(),r.arc(64,36,18,0,Math.PI*2),r.fill()):(r.fillStyle="#f5ebe0",r.fillRect(24,42,80,96),r.fillStyle="#2c593e",r.beginPath(),r.arc(64,62,34,0,Math.PI*2),r.fill()),r.strokeStyle="#c89e52",r.lineWidth=8,r.strokeRect(4,4,120,152),Re(o,{clamp:!0})});{const{canvas:n,ctx:s}=Le(256,256);s.fillStyle="#486a3a",s.fillRect(0,0,256,256);for(let o=0;o<4e3;o++){const r=i()*256,a=i()*256;s.fillStyle=i()>.5?"rgba(98,136,68,0.28)":"rgba(42,64,34,0.25)",s.fillRect(r,a,2,4)}t.grass=Re(n,{repeatX:4,repeatY:4})}{const{canvas:n,ctx:s}=Le(256,128);s.clearRect(0,0,256,128);for(const[o,r,a,l,c]of[[128,70,86,36,.72],[82,74,58,30,.65],[174,76,56,28,.6],[112,52,48,30,.58],[152,56,44,26,.55]]){const h=s.createRadialGradient(o,r,4,o,r,a);h.addColorStop(0,`rgba(255,250,240,${c})`),h.addColorStop(1,"rgba(255,248,236,0)"),s.save(),s.translate(o,r),s.scale(1,l/a),s.fillStyle=h,s.beginPath(),s.arc(0,0,a,0,Math.PI*2),s.fill(),s.restore()}t.cloud=Re(n,{clamp:!0})}{const{canvas:n,ctx:s}=Le(512,512),o=s.createRadialGradient(256,256,40,256,256,256);o.addColorStop(0,"rgba(24,20,18,0.0)"),o.addColorStop(.58,"rgba(24,20,18,0.35)"),o.addColorStop(1,"rgba(10,9,13,0.92)"),s.fillStyle=o,s.fillRect(0,0,512,512),t.studioVignette=Re(n,{clamp:!0})}return t}const Us=new U;function Mn(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Us.copy(t),Us[n]=0,Us.normalize();const c=.5*r/(r+a),h=1-Us.angleTo(i)/l;return Math.sign(Us[e])===1?h*c:a/(r+a)+c+c*(1-h)}class rs extends it{constructor(t=1,e=1,n=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(o),p=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=p.length/6,y=new U,g=.5/r;for(let m=0,w=0;m<p.length;m+=3,w+=2)switch(l.fromArray(p,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),p[m+0]=h.x*Math.sign(l.x)+c.x*o,p[m+1]=h.y*Math.sign(l.y)+c.y*o,p[m+2]=h.z*Math.sign(l.z)+c.z*o,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/_)){case 0:y.set(1,0,0),f[w+0]=Mn(y,c,"z","y",o,n),f[w+1]=1-Mn(y,c,"y","z",o,e);break;case 1:y.set(-1,0,0),f[w+0]=1-Mn(y,c,"z","y",o,n),f[w+1]=1-Mn(y,c,"y","z",o,e);break;case 2:y.set(0,1,0),f[w+0]=1-Mn(y,c,"x","z",o,t),f[w+1]=Mn(y,c,"z","x",o,n);break;case 3:y.set(0,-1,0),f[w+0]=1-Mn(y,c,"x","z",o,t),f[w+1]=1-Mn(y,c,"z","x",o,n);break;case 4:y.set(0,0,1),f[w+0]=1-Mn(y,c,"x","y",o,t),f[w+1]=1-Mn(y,c,"y","x",o,e);break;case 5:y.set(0,0,-1),f[w+0]=Mn(y,c,"x","y",o,t),f[w+1]=1-Mn(y,c,"y","x",o,e);break}}static fromJSON(t){return new rs(t.width,t.height,t.depth,t.segments,t.radius)}}function wx(i,t){const e=new qt,n=Q.halfW*2,s=Q.halfD*2,o=new Z({map:t.walnut,roughness:.42,metalness:.08}),r=new Z({color:2759186,roughness:.36,metalness:.14}),a=new Z({color:14201960,roughness:.28,metalness:.88}),l=new A(new rs(n+3.2,1.5,s+3.2,4,.28),r);l.position.y=Q.plinthBottomY+.75,l.receiveShadow=!0,l.castShadow=!0,e.add(l);const c=new A(new rs(n+1.8,1.9,s+1.8,4,.2),o);c.position.y=Q.plinthBottomY+2.25,c.receiveShadow=!0,c.castShadow=!0,e.add(c);const h=new A(new rs(n+1.98,.16,s+1.98,2,.06),a);h.position.y=Q.plinthBottomY+3.16,e.add(h);const p=new A(new rs(n+1,.55,s+1,3,.12),r);p.position.y=Q.cutawayBottomY-.18,p.receiveShadow=!0,e.add(p);const d=new Ct(.42,.48,.18,16);for(const q of[-1,1])for(const pt of[-1,1]){const wt=new A(d,a);wt.position.set(q*(Q.halfW+.55),Q.plinthBottomY+2.2,pt*(Q.halfD+.55)),wt.rotation.x=Math.PI/2,wt.rotation.z=q*pt*Math.PI*.25,e.add(wt)}const f=new qt;f.position.set(0,Q.plinthBottomY+2.22,Q.halfD+1.02),f.rotation.x=-.14;const _=new A(new it(17.8,3.2,.22),r),y=new A(new it(17.3,2.75,.26),a);y.position.z=.04;const g=new A(new ye(16.7,2.38),new Z({map:t.brassPlaque,roughness:.34,metalness:.72}));g.position.z=.18,f.add(_,y,g),e.add(f);const m=g.clone();m.rotation.y=Math.PI,m.position.set(0,Q.plinthBottomY+2.22,-29.02);const w=y.clone();w.position.set(0,Q.plinthBottomY+2.22,-28.88),e.add(w,m);const E=new Z({map:t.strata,roughness:.94,metalness:.02}),x=Q.roadY-Q.cutawayBottomY+.12,b=new A(new it(n,x,.4),E);b.position.set(0,Q.cutawayBottomY+x*.5,-28+.2),b.receiveShadow=!0,e.add(b);const u=ge(Q.halfW)- -28;for(const q of[-1,1]){const pt=new A(new it(.4,x,u),E);pt.position.set(q*(Q.halfW-.2),Q.cutawayBottomY+x*.5,-28+u*.5),pt.receiveShadow=!0,e.add(pt);const wt=new A(new it(.16,.12,u),a);wt.position.set(q*(Q.halfW+.06),Q.cutawayBottomY+.08,-28+u*.5),e.add(wt)}const v=new A(new it(n-.1,x-.18,u-.1),new Z({color:3024158,roughness:.95}));v.position.set(0,Q.cutawayBottomY+(x-.18)*.5,-28+(u-.1)*.5),e.add(v);const R=new Z({color:2366490,roughness:.92,metalness:.04}),S=new A(new us(210,72),R);S.rotation.x=-Math.PI/2,S.position.y=Q.plinthBottomY-.04,S.receiveShadow=!0,e.add(S);const P=new A(new mr(46.5,47,96),new ve({color:13938274,transparent:!0,opacity:.14,side:Pe}));P.rotation.x=-Math.PI/2,P.position.y=Q.plinthBottomY-.01,e.add(P),i.add(e);const I={uTopColor:{value:new vt("#2d4d7c")},uHorizonColor:{value:new vt("#f4ae6f")},uBottomColor:{value:new vt("#1c181d")},uSunDir:{value:new U(.6,.25,-.5).normalize()},uSunColor:{value:new vt("#ffd38a")},uSunGlow:{value:.7}},N=new A(new Be(220,40,28),new rn({side:Qe,depthWrite:!1,uniforms:I,vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uBottomColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunGlow;
        varying vec3 vWorldPos;
        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = dir.y;
          vec3 col = mix(uHorizonColor, uTopColor, smoothstep(-0.02, 0.58, h));
          col = mix(uBottomColor, col, smoothstep(-0.36, 0.02, h));
          float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunAmt, 10.0) * 0.45 * uSunGlow;
          col += uSunColor * pow(sunAmt, 96.0) * 0.9 * uSunGlow;
          gl_FragColor = vec4(col, 1.0);
        }
      `}));i.add(N);const z=gi(2026),G=520,j=new Float32Array(G*3);for(let q=0;q<G;q++){const pt=z()*Math.PI*2,wt=Math.acos(.18+z()*.82),At=175+z()*25;j[q*3]=At*Math.sin(wt)*Math.cos(pt),j[q*3+1]=At*Math.cos(wt),j[q*3+2]=At*Math.sin(wt)*Math.sin(pt)}const B=new Me;B.setAttribute("position",new Un(j,3));const st=new ml({color:16774104,size:1.5,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0}),J=new Gh(B,st);i.add(J);const W=new qt,ct=[],ut=new ve({map:t.cloud,transparent:!0,depthWrite:!1,opacity:.42,color:16771538});for(let q=0;q<12;q++){const pt=ut.clone(),wt=14+z()*14,At=new A(new ye(wt*2.1,wt),pt),yt=q/12*Math.PI*2+z()*.4,Lt=46+z()*28,Mt=23+z()*14;At.position.set(Math.cos(yt)*Lt,Mt,Math.sin(yt)*Lt*.72-8),W.add(At),ct.push({mesh:At,mat:pt,speed:.55+z()*.65,baseY:Mt,phase:z()*Math.PI*2,baseOpacity:.25+z()*.25})}i.add(W);function Ft(q,pt,wt,At){I.uTopColor.value.copy(At.skyTop),I.uHorizonColor.value.copy(At.skyHorizon),I.uBottomColor.value.copy(At.skyBottom),I.uSunColor.value.copy(At.sunColor),I.uSunGlow.value=At.sunGlow,I.uSunDir.value.copy(At.sunDir),R.color.copy(At.tableColor),st.opacity=At.starOpacity*(.88+.12*Math.sin(pt*2.1));for(const yt of ct)yt.mesh.position.x+=yt.speed*q,yt.mesh.position.x>85&&(yt.mesh.position.x=-85),yt.mesh.position.y=yt.baseY+Math.sin(pt*.35+yt.phase)*.6,yt.mesh.quaternion.copy(wt.quaternion),yt.mat.color.copy(At.cloudTint),yt.mat.opacity=yt.baseOpacity*At.cloudOpacity}return{group:e,skyUniforms:I,update:Ft}}function yx(i){const t=gi(8802),e=new qt,n=Q.halfW,s=Q.halfD,o=Q.waterY,r=Q.riverbedY,a=64,l=22,c=new Me,h=[],p=[],d=[],f=[],_=new vt("#6f5b41"),y=new vt("#272b24"),g=new vt;for(let V=0;V<=l;V++){const St=V/l;for(let Rt=0;Rt<=a;Rt++){const F=Rt/a,Kt=-n+F*n*2,Vt=ge(Kt)-.6,ae=Vt+St*(s-Vt),Pt=Math.min(1,Math.pow(St,.55)*1.15),Se=Math.sin(Kt*.21+St*2.2)*.14+Math.cos(Kt*.09-St*1.5)*.1,Qt=hn.lerp(o+.12,r,Pt)+Se*(.2+.8*St);h.push(Kt,Qt,ae),p.push(F*6,St*2),g.lerpColors(_,y,Pt),d.push(g.r,g.g,g.b)}}for(let V=0;V<l;V++)for(let St=0;St<a;St++){const Rt=V*(a+1)+St,F=Rt+1,Kt=Rt+(a+1),Vt=Kt+1;f.push(Rt,Kt,F,F,Kt,Vt)}c.setAttribute("position",new $t(h,3)),c.setAttribute("uv",new $t(p,2)),c.setAttribute("color",new $t(d,3)),c.setIndex(f),c.computeVertexNormals();const m=new A(c,new Z({vertexColors:!0,roughness:.96,metalness:.02}));m.receiveShadow=!0,e.add(m);const w=new Z({color:6445646,roughness:.92}),E=new Ln(.45,0);for(let V=0;V<65;V++){const St=-n+1+t()*(n*2-2),Rt=ge(St),F=Rt+t()*3.4,Kt=new A(E,w),Vt=.5+t()*1.1;Kt.scale.set(Vt*(.9+t()*.5),Vt*(.45+t()*.4),Vt),Kt.position.set(St,o-.15-(F-Rt)*.45+(t()-.5)*.15,F),Kt.rotation.set(t()*3,t()*3,t()*3),e.add(Kt)}const x=new Z({color:4535590,roughness:.95}),b=new Z({color:7034433,roughness:.85}),M=new Z({color:12164462,roughness:.9}),u=[-22,-16.5,-1.5,6.2,13.5,21.5];for(const V of u){const St=ge(V)+1.55;for(let F=0;F<3;F++){const Kt=F/3*Math.PI*2+V*.1,Vt=new A(new Ct(.14,.17,3,8),x);Vt.position.set(V+Math.cos(Kt)*.22,o-.65,St+Math.sin(Kt)*.22),Vt.rotation.z=Math.cos(Kt)*.06,Vt.rotation.x=Math.sin(Kt)*.06,Vt.castShadow=!0,e.add(Vt);const ae=new A(new Ct(.15,.15,.08,8),b);ae.position.set(V+Math.cos(Kt)*.22,o+.86,St+Math.sin(Kt)*.22),e.add(ae)}const Rt=new A(new _n(.32,.045,6,16),M);Rt.rotation.x=Math.PI/2,Rt.position.set(V,o+.56,St),e.add(Rt)}const v=new qt,R=new Z({color:3883580,roughness:.65,metalness:.6});v.add(new A(new Ct(.06,.06,1,8),R));const S=new A(new Ct(.04,.04,.6,8),R);S.position.y=.38,S.rotation.z=Math.PI/2;const P=new A(new _n(.34,.055,6,16,Math.PI),R);P.position.y=-.22,P.rotation.z=Math.PI,v.add(S,P),v.position.set(10.5,r+.45,s-2.6),v.rotation.set(.95,.4,.5),e.add(v);const I=new Me,N=[],z=[],G=[],j=[];for(let V=0;V<=l;V++){const St=V/l;for(let Rt=0;Rt<=a;Rt++){const F=Rt/a,Kt=-n+F*n*2,Vt=ge(Kt)-.12,ae=Vt+St*(s-Vt);N.push(Kt,o,ae),z.push(Kt,ae),G.push(St)}}for(let V=0;V<l;V++)for(let St=0;St<a;St++){const Rt=V*(a+1)+St,F=Rt+1,Kt=Rt+(a+1),Vt=Kt+1;j.push(Rt,Kt,F,F,Kt,Vt)}I.setAttribute("position",new $t(N,3)),I.setAttribute("uv",new $t(z,2)),I.setAttribute("aShore",new $t(G,1)),I.setIndex(j),I.computeVertexNormals();const B={uTime:{value:0},uShallowColor:{value:new vt("#4d6b5b")},uDeepColor:{value:new vt("#1f3b3c")},uSkyColor:{value:new vt("#f0ae72")},uSunDir:{value:new U(.55,.3,-.5).normalize()},uSunColor:{value:new vt("#ffd38a")},uNightGlow:{value:.35},uBoatX:{value:-4},uBoatZ:{value:Mu(-4)}},st=new rn({transparent:!0,uniforms:B,vertexShader:`
      attribute float aShore;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vShore;
      varying vec2 vXZ;
      varying float vWaveH;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.65 - uTime * 1.45 + p.z * 0.9) * 0.045;
        float w2 = cos(p.x * 1.25 - uTime * 2.1 - p.z * 1.35) * 0.025;
        float w3 = sin((p.x + p.z) * 2.1 - uTime * 2.8) * 0.012;
        float h = (w1 + w2 + w3) * (0.45 + 0.55 * aShore);
        p.y += h;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vShore = aShore;
        vXZ = p.xz;
        vWaveH = h;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform vec3 uSkyColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uNightGlow;
      uniform float uBoatX;
      uniform float uBoatZ;
      varying vec3 vWorldPos;
      varying float vShore;
      varying vec2 vXZ;
      varying float vWaveH;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        // Compute animated normal for crisp ripples
        vec2 uvFlow = vec2(vXZ.x * 0.45 - uTime * 0.48, vXZ.y * 0.55);
        float n1 = noise(uvFlow * 2.2);
        float n2 = noise(uvFlow * 4.7 + vec2(-uTime * 0.32, 3.7));
        float nx = (n1 - 0.5) * 0.14 + (n2 - 0.5) * 0.09 + cos(vXZ.x * 0.65 - uTime * 1.45) * 0.06;
        float nz = (n2 - 0.5) * 0.14 + sin(vXZ.y * 1.15 - uTime * 1.9) * 0.06;
        vec3 N = normalize(vec3(nx, 1.0, nz));
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);

        // Fresnel
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
        vec3 waterCol = mix(uShallowColor, uDeepColor, smoothstep(0.04, 0.65, vShore));
        // Subtle current sediment ribbons flowing downstream
        float ribbon = smoothstep(0.45, 0.85, noise(vec2(vXZ.x * 0.18 - uTime * 0.25, vXZ.y * 0.72)));
        waterCol += vec3(0.05, 0.04, 0.015) * ribbon;

        // Sky reflection
        waterCol = mix(waterCol, uSkyColor, fresnel * 0.62);

        // Sun / Moon specular shimmer
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 96.0);
        float softSpec = pow(max(dot(N, H), 0.0), 18.0);
        waterCol += uSunColor * (spec * 1.35 + softSpec * 0.22);

        // Warm reflections of riverfront street lamps & French Quarter glow!
        float bankBand = exp(-vShore * 4.2);
        float lampGlitter = pow(max(0.0, sin(vXZ.x * 0.85 + nx * 12.0)), 6.0);
        waterCol += vec3(1.0, 0.66, 0.28) * bankBand * (0.16 + 0.34 * lampGlitter) * uNightGlow;

        // Steamboat Natchez trailing V-wake foam & warm deck reflection
        float dx = vXZ.x - uBoatX;
        float dz = vXZ.y - uBoatZ;
        if (dx < 5.5 && dx > -16.0) {
          float distBack = max(0.0, 4.8 - dx);
          float wakeHalfW = 1.0 + distBack * 0.28;
          float wakeEdge = abs(abs(dz) - wakeHalfW);
          float wakeLine = smoothstep(0.62, 0.0, wakeEdge) * smoothstep(16.0, 0.0, distBack);
          float churn = smoothstep(1.3, 0.0, abs(dz)) * smoothstep(6.2, 0.0, max(0.0, -dx - 4.0)) * (0.5 + 0.5 * n2);
          float wakeAmt = clamp(wakeLine * 0.55 + churn * 0.55, 0.0, 0.85);
          waterCol = mix(waterCol, vec3(0.92, 0.94, 0.92), wakeAmt * 0.58);
        }
        // Boat warm glow pooling on water
        float boatDist = length(vec2((dx) * 0.45, dz));
        waterCol += vec3(1.0, 0.72, 0.36) * exp(-boatDist * 0.42) * 0.32 * uNightGlow;

        // Lacy shoreline foam lapping the levee riprap
        float foamWave = sin(vXZ.x * 1.6 - uTime * 1.8) * 0.015;
        float foam = smoothstep(0.075 + foamWave, 0.008, vShore) * (0.55 + 0.45 * n2);
        waterCol = mix(waterCol, vec3(0.92, 0.9, 0.84), foam * 0.52);

        float alpha = mix(0.62, 0.86, smoothstep(0.0, 0.22, vShore));
        alpha = clamp(alpha + foam * 0.22 + spec * 0.3, 0.55, 0.95);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `}),J=new A(I,st);J.renderOrder=2,e.add(J);const W=new nu({color:2906714,roughness:.08,metalness:.02,transmission:0,transparent:!0,opacity:.44,depthWrite:!1,side:Pe}),ct=new Me,ut=[],Ft=[];for(let V=0;V<=a;V++){const St=-n+V/a*n*2;ut.push(St,Q.cutawayBottomY,s),ut.push(St,o,s)}for(let V=0;V<a;V++){const St=V*2;Ft.push(St,St+2,St+1,St+1,St+2,St+3)}ct.setAttribute("position",new $t(ut,3)),ct.setIndex(Ft),ct.computeVertexNormals();const q=new A(ct,W);q.renderOrder=3,e.add(q);const pt=new A(new it(n*2,.06,.08),new ve({color:13231324,transparent:!0,opacity:.55}));pt.position.set(0,o-.01,s-.02),e.add(pt);for(const V of[-1,1]){const St=V*n,Rt=ge(St),F=s-Rt,Kt=o-Q.cutawayBottomY,Vt=new A(new ye(F,Kt),W);Vt.position.set(St,Q.cutawayBottomY+Kt*.5,Rt+F*.5),Vt.rotation.y=V>0?Math.PI/2:-Math.PI/2,Vt.renderOrder=3,e.add(Vt)}const wt=new qt,At=new A(new Ct(.42,.48,.36,12),new Z({color:11939374,roughness:.45,metalness:.25}));At.position.y=.1;const yt=new A(new Ct(.14,.36,.95,6,1,!0),new Z({color:14236724,wireframe:!0}));yt.position.y=.72;const Lt=new A(new Ct(.16,.16,.14,8),new Z({color:2500910,roughness:.5}));Lt.position.y=1.24;const Mt=new ve({color:16734794}),at=new A(new Be(.11,10,8),Mt);at.position.y=1.38,wt.add(At,yt,Lt,at),wt.position.set(17.5,o,s-2.3),e.add(wt);const X=new qt,lt=new Fi;lt.moveTo(-1.15,0),lt.quadraticCurveTo(-.55,.42,.85,.38),lt.lineTo(1.05,0),lt.lineTo(.85,-.38),lt.quadraticCurveTo(-.55,-.42,-1.15,0);const H=new vs(lt,{depth:.34,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});H.rotateX(Math.PI/2);const nt=new A(H,new Z({color:15591125,roughness:.65}));nt.position.y=.18,nt.castShadow=!0;const ot=new A(new it(1.7,.07,.66),new Z({color:2514768,roughness:.55}));ot.position.y=.14;const _t=new A(new Ct(.025,.025,1.35,6),new Z({color:10186047,roughness:.7}));_t.rotation.z=Math.PI/2,_t.rotation.y=.25,_t.position.set(-.05,.21,.18);const ht=new A(new Ct(.02,.02,.45,5),x);ht.position.set(.82,.38,0);const Wt=new A(new Be(.06,8,6),new ve({color:16765562}));Wt.position.set(.82,.62,0),X.add(nt,ot,_t,ht,Wt),X.position.set(-5.6,o+.02,ge(-5.6)+2.55),X.rotation.y=.28,e.add(X),i.add(e);function Gt(V,St,Rt){B.uTime.value=V,B.uShallowColor.value.copy(Rt.waterShallow),B.uDeepColor.value.copy(Rt.waterDeep),B.uSkyColor.value.copy(Rt.skyHorizon),B.uSunColor.value.copy(Rt.sunColor),B.uSunDir.value.copy(Rt.sunDir),B.uNightGlow.value=Rt.lampIntensity,St&&(B.uBoatX.value=St.x,B.uBoatZ.value=St.z),W.color.copy(Rt.waterDeep),wt.position.y=o+Math.sin(V*1.9+.8)*.06,wt.rotation.z=Math.sin(V*1.45)*.09,wt.rotation.x=Math.cos(V*1.2)*.07;const F=Math.sin(V*3.8)>.35?1:.15;Mt.color.setRGB(1*F,.22*F,.15*F),X.position.y=o+.02+Math.sin(V*1.65)*.045,X.rotation.z=Math.sin(V*1.35+1)*.045,X.rotation.x=Math.cos(V*1.1)*.03}return{group:e,waterUniforms:B,update:Gt}}function ko(i,{innerOffset:t,outerOffset:e,y:n,samples:s=180,uvScaleU:o=1.6,uvScaleV:r=1}){const a=new Me,l=[],c=[],h=[],p=i.totalLength;for(let d=0;d<=s;d++){const f=d/s,_=i.sample(f,t),y=i.sample(f,e);l.push(_.x,n,_.z),l.push(y.x,n,y.z),c.push(f*p/o,0),c.push(f*p/o,r)}for(let d=0;d<s;d++){const f=d*2,_=f+1,y=f+2,g=f+3;h.push(f,_,y,_,g,y)}return a.setAttribute("position",new $t(l,3)),a.setAttribute("uv",new $t(c,2)),a.setIndex(h),a.computeVertexNormals(),a}function dh(i,t,e,n,s=180,o=!0){const r=new Me,a=[],l=[];for(let c=0;c<=s;c++){const h=i.sample(c/s,t);a.push(h.x,e,h.z),a.push(h.x,n,h.z)}for(let c=0;c<s;c++){const h=c*2;o?l.push(h,h+2,h+1,h+1,h+2,h+3):l.push(h,h+1,h+2,h+1,h+3,h+2)}return r.setAttribute("position",new $t(a,3)),r.setIndex(l),r.computeVertexNormals(),r}function bx(i,t){const e=gi(31415),n=new qt,s=Q.halfW,o=-28,r=64,a=new Me,l=[],c=[],h=[];for(let O=0;O<=1;O++)for(let Y=0;Y<=r;Y++){const dt=Y/r,D=-s+dt*s*2,$=O===0?o:ge(D);l.push(D,Q.roadY-.04,$),c.push(dt*8,O*6)}for(let O=0;O<r;O++){const Y=O,dt=O+1,D=O+r+1,$=D+1;h.push(Y,D,dt,dt,D,$)}a.setAttribute("position",new $t(l,3)),a.setAttribute("uv",new $t(c,2)),a.setIndex(h),a.computeVertexNormals();const p=new Z({map:t.grass,roughness:.94,metalness:0,color:10269580}),d=new A(a,p);d.receiveShadow=!0,n.add(d);const f=new Me,_=[],y=[],g=[];for(let O=0;O<=2;O++)for(let Y=0;Y<=r;Y++){const dt=Y/r,D=-s+dt*s*2,$=ge(D);let xt,Tt;O===0?(xt=$-.8,Tt=Q.moonwalkY):O===1?(xt=$+.05,Tt=Q.waterY+.08):(xt=$+1.4,Tt=Q.waterY-.85),_.push(D,Tt,xt),y.push(dt*14,O)}for(let O=0;O<2;O++)for(let Y=0;Y<r;Y++){const dt=O*(r+1)+Y,D=dt+1,$=dt+r+1,xt=$+1;g.push(dt,$,D,D,$,xt)}f.setAttribute("position",new $t(_,3)),f.setAttribute("uv",new $t(y,2)),f.setIndex(g),f.computeVertexNormals();const m=new Z({map:t.cobble,bumpMap:t.cobbleBump,bumpScale:.14,color:10787726,roughness:.9}),w=new A(f,m);w.receiveShadow=!0,n.add(w);const E=new Me,x=[],b=[],M=[];for(let O=0;O<=1;O++)for(let Y=0;Y<=r;Y++){const dt=Y/r,D=-27.5+dt*55,$=ge(D),xt=O===0?Math.max(11.65,$-3.65):$-.72;x.push(D,Q.moonwalkY,xt),b.push(dt,O)}for(let O=0;O<r;O++){const Y=O,dt=O+1,D=O+r+1,$=D+1;M.push(Y,D,dt,dt,D,$)}E.setAttribute("position",new $t(x,3)),E.setAttribute("uv",new $t(b,2)),E.setIndex(M),E.computeVertexNormals();const u=new Z({map:t.boardwalk,roughness:.84,metalness:.04}),v=new A(E,u);v.receiveShadow=!0,n.add(v);const R=new Me,S=[],P=[];for(let O=0;O<=r;O++){const Y=-27.5+O/r*55,dt=Math.max(11.65,ge(Y)-3.65);S.push(Y,Q.roadY-.02,dt),S.push(Y,Q.moonwalkY,dt)}for(let O=0;O<r;O++){const Y=O*2;P.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}R.setAttribute("position",new $t(S,3)),R.setIndex(P),R.computeVertexNormals();const I=new Z({color:6047542,roughness:.92});n.add(new A(R,I));const N=new Z({color:2106666,roughness:.48,metalness:.72}),z=new Ct(.11,.13,.56,8);for(let O=-26.5;O<=26.5;O+=2.65){const Y=ge(O)-.86;if(O>-9.2&&O<-4.8)continue;const dt=new A(new it(.08,.62,.08),N);if(dt.position.set(O,Q.moonwalkY+.31,Y),dt.castShadow=!0,n.add(dt),Math.abs(O)<22&&Math.round(O)%5===0){const D=new A(z,N);D.position.set(O+.7,Q.moonwalkY+.28,Y+.12),D.castShadow=!0,n.add(D)}}for(const[O,Y]of[[-26.5,-9.2],[-4.8,26.5]]){const dt=[];for(let It=O;It<=Y;It+=.8)dt.push(new U(It,Q.moonwalkY+.58,ge(It)-.86));const D=new Ri(dt),$=new A(new hi(D,36,.045,6,!1),N);n.add($);const xt=dt.map(It=>new U(It.x,It.y-.25,It.z)),Tt=new A(new hi(new Ri(xt),36,.025,5,!1),N);n.add(Tt)}const G=new qt,j=-7,B=ge(j)-.72;for(let O=0;O<6;O++){const Y=O/5,dt=new A(new it(2.6,.14,.42),I);dt.position.set(j,hn.lerp(Q.moonwalkY-.06,Q.pierY+.04,Y),B+Y*1.9),dt.receiveShadow=!0,dt.castShadow=!0,G.add(dt)}const st=new A(new it(4.2,.16,2.5),u);st.position.set(j,Q.pierY,B+3),st.receiveShadow=!0,st.castShadow=!0,G.add(st);const J=new Z({color:4141091,roughness:.94});for(const O of[-1.85,1.85])for(const Y of[2.1,4.05]){const dt=new A(new Ct(.12,.14,3.6,8),J);dt.position.set(j+O,Q.pierY-1.25,B+Y),dt.castShadow=!0,G.add(dt);const D=new A(new Ct(.13,.13,.24,8),J);D.position.set(j+O,Q.pierY+.56,B+Y),G.add(D)}n.add(G);const W=new Z({color:7030573,roughness:.78});for(const O of[-18.5,-12.5,-1.5,4.5,11.2,18]){const Y=ge(O)-2.35,dt=new qt,D=new A(new it(1.4,.08,.42),W);D.position.y=.28;const $=new A(new it(1.4,.28,.07),W);$.position.set(0,.48,-.18),$.rotation.x=-.16;for(const xt of[-.58,.58]){const Tt=new A(new it(.08,.28,.36),N);Tt.position.set(xt,.14,0),dt.add(Tt)}dt.add(D,$),dt.position.set(O,Q.moonwalkY,Y),dt.castShadow=!0,n.add(dt)}for(let O=0;O<4;O++){const Y=O/3,dt=new A(new it(4.6,.18,.44),new Z({color:10195588,roughness:.88}));dt.position.set(0,hn.lerp(.1,Q.moonwalkY-.04,Y),11.8+Y*1.15),dt.receiveShadow=!0,n.add(dt)}const ct=new Z({color:6052691,roughness:.96}),ut=new A(ko(ss,{innerOffset:-.92,outerOffset:.92,y:Q.roadY+.015,samples:200,uvScaleU:2}),ct);ut.receiveShadow=!0,n.add(ut);const Ft=new Z({color:12172994,roughness:.32,metalness:.88});for(const O of[-.42,.42]){const Y=ss.getPoints(180,O).map($=>new U($.x,Q.roadY+.075,$.z));Y.pop();const dt=new Ri(Y,!0),D=new A(new hi(dt,220,.036,4,!0),Ft);n.add(D)}const q=260,pt=new Ga(new it(1.18,.045,.14),new Z({color:4535076,roughness:.95}),q),wt=new qe;for(let O=0;O<q;O++){const Y=ss.sample(O/q,0);wt.position.set(Y.x,Q.roadY+.035,Y.z),wt.rotation.set(0,Y.angle,0),wt.updateMatrix(),pt.setMatrixAt(O,wt.matrix)}pt.receiveShadow=!0,n.add(pt);const At=new Z({color:2506549,roughness:.48,metalness:.65}),yt=ss.getPoints(140,0).map(O=>new U(O.x,3.05,O.z));yt.pop();const Lt=new Ri(yt,!0),Mt=new A(new hi(Lt,160,.015,4,!0),new Z({color:1776928,roughness:.6,metalness:.7}));n.add(Mt);for(let O=0;O<20;O++){const Y=ss.sample(O/20,1.05),dt=new A(new Ct(.055,.085,3.25,8),At);dt.position.set(Y.x,1.62,Y.z),dt.castShadow=!0,n.add(dt);const D=new A(new it(.05,.05,1.15),At);D.position.set(Y.x-Y.nx*.52,3.08,Y.z-Y.nz*.52),D.rotation.y=Math.atan2(Y.nx,Y.nz),n.add(D);const $=new A(new Be(.08,6,6),At);$.position.set(Y.x,3.28,Y.z),n.add($)}const at=new qt,X=new A(new it(3.4,.14,1.15),new Z({color:2116922,roughness:.55,metalness:.35}));X.position.y=1.65,X.castShadow=!0;const lt=new A(new it(3.5,.12,1.1),new Z({color:10195588,roughness:.88}));lt.position.y=.06,lt.receiveShadow=!0;for(const O of[-1.45,1.45])for(const Y of[-.38,.38]){const dt=new A(new Ct(.045,.055,1.6,6),At);dt.position.set(O,.86,Y),dt.castShadow=!0,at.add(dt)}const H=new A(new it(1.5,.32,.06),new Z({map:t.createSignTexture({text:"STREETCAR STOP",bg:"#a72226",fg:"#f6e7c2",border:"#e8c77b",w:280,h:64,font:"bold 28px Georgia, serif"})}));H.position.set(0,1.82,.52),at.add(X,lt,H),at.position.set(5.4,0,9.35),n.add(at);const nt=new Z({map:t.cobble,bumpMap:t.cobbleBump,bumpScale:.08,color:7301474,roughness:.86,metalness:.05}),ot=new A(ko(Ti,{innerOffset:-Ei,outerOffset:Ei,y:Q.roadY+.025,samples:200,uvScaleU:2.2,uvScaleV:1.5}),nt);ot.receiveShadow=!0,n.add(ot);const _t=new ve({color:13545579,transparent:!0,opacity:.72}),ht=72,Wt=new Ga(new it(.11,.02,.72),_t,ht);for(let O=0;O<ht;O++){const Y=Ti.sample(O/ht,0);wt.position.set(Y.x,Q.roadY+.032,Y.z),wt.rotation.set(0,Y.angle,0),wt.updateMatrix(),Wt.setMatrixAt(O,wt.matrix)}n.add(Wt);const Gt=new ve({color:15196112,transparent:!0,opacity:.78});for(const O of[-7.5,0,10.6])for(let Y=-2;Y<=2;Y++){const dt=new A(new it(.28,.02,2.7),Gt);dt.position.set(O+Y*.44,Q.roadY+.033,7.2),n.add(dt)}const V=new Z({color:10787983,roughness:.85}),St=new Z({map:t.flagstone,color:13682357,roughness:.86});n.add(new A(dh(Ti,-Ei,Q.roadY,Q.sidewalkY,180,!1),V)),n.add(new A(dh(Ti,Ei,Q.roadY,Q.roadY+.14,180,!0),V));const Rt=new A(ko(Ti,{innerOffset:Ei,outerOffset:Ei+.48,y:Q.roadY+.14,samples:180,uvScaleU:2.2,uvScaleV:.4}),St);Rt.receiveShadow=!0,n.add(Rt);const F=new Fi,Kt=Ti.getPoints(140,-Ei);F.moveTo(Kt[0].x,Kt[0].z);for(let O=1;O<Kt.length;O++)F.lineTo(Kt[O].x,Kt[O].z);const Vt=new vl(F,1),ae=Vt.attributes.position,Pt=[];for(let O=0;O<ae.count;O++){const Y=ae.getX(O),dt=ae.getY(O);ae.setXYZ(O,Y,Q.sidewalkY,dt),Pt.push(Y*.22,dt*.22)}Vt.setAttribute("uv",new $t(Pt,2));const Se=Vt.index.array;for(let O=0;O<Se.length;O+=3){const Y=Se[O+1];Se[O+1]=Se[O+2],Se[O+2]=Y}Vt.computeVertexNormals();const Qt=new A(Vt,St);Qt.receiveShadow=!0,n.add(Qt);const te=new Z({map:t.cobble,bumpMap:t.cobbleBump,bumpScale:.06,color:9142389,roughness:.88}),L=new A(ko(Su,{innerOffset:-.78,outerOffset:.78,y:Q.sidewalkY+.012,samples:120,uvScaleU:1.5,uvScaleV:1}),te);L.receiveShadow=!0,n.add(L);const T=new Z({map:t.cobble,color:8024166,roughness:.9}),K=new A(new ye(12.2,2.2),T);K.rotation.x=-Math.PI/2,K.position.set(-16.6,Q.sidewalkY+.01,-6.1),K.receiveShadow=!0,n.add(K);const bt=new A(new ye(12,2),T);bt.rotation.x=-Math.PI/2,bt.position.set(17.2,Q.sidewalkY+.01,-8.3),bt.receiveShadow=!0,n.add(bt);const mt=[["DECATUR ST",-10.8,5.1,0],["CHARTRES ST",10.2,-9.9,0],["ROYAL ST",-11.4,-5.2,Math.PI/2],["ST. PETER ST",-10.2,1.5,Math.PI/2],["ST. ANN ST",10.4,2.2,-Math.PI/2],["BOURBON ST",12.2,-9.1,0]];for(const[O,Y,dt,D]of mt){const $=new A(new ye(1.5,.42),new Z({map:t.createStreetTile(O),roughness:.4}));$.rotation.x=-Math.PI/2,$.rotation.z=D,$.position.set(Y,Q.sidewalkY+.018,dt),n.add($)}const Dt=new Z({color:2764080,roughness:.65,metalness:.6});for(const O of[-18,-6,6,18]){const Y=new A(new it(.65,.02,.34),Dt);Y.position.set(O,Q.roadY+.033,5.78),n.add(Y)}const Nt=[new Z({color:4546102,roughness:.94}),new Z({color:5664317,roughness:.92})],ft=new Ln(.22,0);for(let O=0;O<36;O++){const Y=-28+e()*56,dt=ge(Y)-.15+e()*.55;if(Y>-9.5&&Y<-4.5)continue;const D=new A(ft,Nt[O%2]);D.scale.set(1.2+e()*.6,.45+e()*.35,.9+e()*.5),D.position.set(Y,Q.waterY+.35+e()*.28,dt),D.rotation.set(0,e()*Math.PI,0),n.add(D)}return i.add(n),{group:n}}function wu(i,t=16765564){const e=new Z({color:2962493,emissive:new vt(t),emissiveIntensity:.32,roughness:.28,metalness:.2});return i(e,.78),e}function Ex(i,t){const e=new qt,n=Q.sidewalkY,s=new Z({color:ue.cathedralCream,map:i.stucco,bumpMap:i.stuccoBump,bumpScale:.04,roughness:.8}),o=new Z({color:ue.cathedralTrim,roughness:.72}),r=new Z({color:ue.slateBlue,map:i.slateRoof,roughness:.62,metalness:.15}),a=new Z({color:ue.brassGold,roughness:.26,metalness:.88}),l=new Z({color:ue.copperPatina,roughness:.45,metalness:.42}),c=new Z({color:4927776,roughness:.72}),h=wu(t,16764016),p=new A(new it(9.6,.28,7.2),o);p.position.set(0,n+.14,0),p.receiveShadow=!0,p.castShadow=!0,e.add(p);const d=new A(new it(4.8,.16,.55),o);d.position.set(0,n+.08,3.72),d.receiveShadow=!0,e.add(d);const f=5.4,_=new A(new it(8.6,f,6.2),s);_.position.set(0,n+.28+f*.5,-.2),_.castShadow=!0,_.receiveShadow=!0,e.add(_);const y=new A(new it(8.75,.35,6.45),o);y.position.set(0,n+.28+f+.14,-.2),y.castShadow=!0,e.add(y);const g=new De(4.5,2.4,4);g.rotateY(Math.PI/4);const m=new A(g,r);m.scale.set(1.3,1,.96),m.position.set(0,n+.28+f+1.45,-1),m.castShadow=!0,e.add(m);const w=new A(new Ct(2.15,2.25,4.9,12,1,!1,Math.PI*.5,Math.PI),s);w.position.set(0,n+.28+2.45,-3.28),w.rotation.y=Math.PI*.5,w.castShadow=!0,w.receiveShadow=!0,e.add(w);const E=new A(new De(2.25,1.5,12),r);E.position.set(0,n+.28+5.65,-3.28),e.add(E);const x=2.95,b=[-3.65,-2.15,-1.05,1.05,2.15,3.65];for(const Mt of b){const at=new A(new Ct(.18,.21,5.1,10),o);at.position.set(Mt,n+.28+2.55,x+.22),at.castShadow=!0,e.add(at);const X=new A(new it(.5,.2,.5),o);X.position.set(Mt,n+.28+5.18,x+.22),e.add(X);const lt=new A(new it(.52,.4,.52),o);lt.position.set(Mt,n+.48,x+.22),e.add(lt)}for(const[Mt,at,X]of[[0,1.35,2.35],[-2.85,.85,1.85],[2.85,.85,1.85]]){const lt=new A(new it(at+.22,X,.16),o);lt.position.set(Mt,n+.28+X*.5,x-.02);const H=new A(new it(at,X-.12,.14),c);H.position.set(Mt,n+.28+(X-.12)*.5,x+.06);const nt=new A(new Ct(at*.5,at*.5,.16,12,1,!1,0,Math.PI),h);nt.rotation.z=Math.PI/2,nt.rotation.y=Math.PI/2,nt.position.set(Mt,n+.28+X-.06,x+.06),e.add(lt,H,nt)}for(const Mt of[-4.32,4.32])for(const at of[-2.2,-.4,1.4]){const X=new A(new it(.08,1.9,.72),h);X.position.set(Mt,n+3.4,at),e.add(X);const lt=new A(new Ct(.36,.36,.08,10,1,!1,0,Math.PI),h);lt.rotation.z=Math.PI/2,lt.position.set(Mt,n+4.35,at),e.add(lt)}const M=new Fi;M.moveTo(-2.35,0),M.lineTo(0,1.35),M.lineTo(2.35,0),M.closePath();const u=new vs(M,{depth:.45,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05}),v=new A(u,o);v.position.set(0,n+.28+f+.28,x-.08),v.castShadow=!0,e.add(v);const R=new Z({map:i.roseWindow,emissiveMap:i.roseWindow,emissive:new vt(16763256),emissiveIntensity:.45,roughness:.28});t(R,.68);const S=new A(new _n(.68,.09,8,24),o);S.position.set(0,n+4.1,x+.08);const P=new A(new us(.66,24),R);P.position.set(0,n+4.1,x+.1),e.add(S,P);const I=n+.28+f+.2,N=new A(new it(2.9,3.6,2.7),s);N.position.set(0,I+1.8,1.9),N.castShadow=!0,e.add(N);const z=new A(new it(3.25,.28,3.05),o);z.position.set(0,I+3.68,1.9),e.add(z);const G=new A(new us(.84,24),new Z({map:i.clockFace,emissiveMap:i.clockFace,emissive:new vt(16773320),emissiveIntensity:.14,roughness:.55}));t(G.material,.34),G.position.set(0,I+1.95,3.28);const j=new A(new _n(.86,.08,8,24),a);j.position.set(0,I+1.95,3.28),e.add(G,j);const B=new ve({color:1972498}),st=new qt;st.position.set(0,I+1.95,3.31);const J=new A(new it(.06,.45,.02),B);J.position.y=.18,st.add(J);const W=new qt;W.position.set(0,I+1.95,3.32);const ct=new A(new it(.04,.65,.02),B);ct.position.y=.26,W.add(ct),e.add(st,W);const ut=new A(new Ct(1.18,1.28,2.1,8),s);ut.position.set(0,I+4.85,1.9),ut.castShadow=!0,e.add(ut);for(let Mt=0;Mt<8;Mt++){const at=Mt/8*Math.PI*2,X=new A(new it(.38,1.05,.12),h);X.position.set(Math.sin(at)*1.15,I+4.85,1.9+Math.cos(at)*1.15),X.rotation.y=at,e.add(X)}const Ft=new A(new Ct(1.38,1.28,.26,8),l);Ft.position.set(0,I+5.95,1.9),e.add(Ft);const q=new A(new De(1.18,6.2,8),r);q.position.set(0,I+9.15,1.9),q.castShadow=!0,e.add(q);const pt=new A(new Be(.18,10,8),a);pt.position.set(0,I+12.25,1.9);const wt=new A(new it(.08,.85,.08),a);wt.position.set(0,I+12.75,1.9);const At=new A(new it(.46,.08,.08),a);At.position.set(0,I+12.88,1.9),e.add(pt,wt,At);for(const Mt of[-1,1]){const at=Mt*3.15,X=1.95,lt=new A(new it(2.05,2.35,2.05),s);lt.position.set(at,I+1.18,X),lt.castShadow=!0;const H=new A(new it(2.28,.22,2.28),o);H.position.set(at,I+2.42,X);const nt=new A(new Ct(.84,.92,1.7,6),s);nt.position.set(at,I+3.38,X),nt.castShadow=!0;const ot=new A(new Ct(.98,.9,.22,6),l);ot.position.set(at,I+4.26,X);const _t=new A(new De(.85,4.4,6),r);_t.position.set(at,I+6.52,X),_t.castShadow=!0;const ht=new A(new Be(.13,8,6),a);ht.position.set(at,I+8.78,X);const Wt=new A(new it(.06,.56,.06),a);Wt.position.set(at,I+9.1,X);const Gt=new A(new it(.32,.06,.06),a);Gt.position.set(at,I+9.18,X),e.add(lt,H,nt,ot,_t,ht,Wt,Gt);for(let V=0;V<6;V++){const St=V/6*Math.PI*2,Rt=new A(new it(.28,.78,.1),h);Rt.position.set(at+Math.sin(St)*.82,I+3.38,X+Math.cos(St)*.82),Rt.rotation.y=St,e.add(Rt)}}const yt=new Z({color:2500909,roughness:.4,metalness:.8}),Lt=new ve({color:16770726});for(const Mt of[-3.15,0,3.15]){const at=new A(new Ct(.14,.18,.22,8),yt);at.position.set(Mt,n+.36,3.4);const X=new A(new us(.1,8),Lt);X.rotation.x=-Math.PI/2,X.position.set(Mt,n+.48,3.4),e.add(at,X)}return e.position.set(0,0,-14.7),{group:e,hourHandPivot:st,minHandPivot:W}}function fh(i,t,e){const n=new qt,s=Q.sidewalkY,o=5.4,r=5,a=4.2,l=new Z({color:e,map:i.stucco,bumpMap:i.stuccoBump,bumpScale:.03,roughness:.82}),c=new Z({color:15590091,roughness:.72}),h=new Z({color:ue.slateRoof,map:i.slateRoof,roughness:.65}),p=new Z({map:i.ironLace,alphaTest:.35,side:Pe,roughness:.5,metalness:.7}),d=wu(t,16766340),f=new Z({color:ue.shutterGreen,map:i.shutter,roughness:.72}),_=new A(new it(o,a,r),l);_.position.y=s+a*.5,_.castShadow=!0,_.receiveShadow=!0,n.add(_);const y=new Z({color:2498846,roughness:.9});for(const b of[1,-1]){const M=b*(r*.5+.02);for(let R=-2;R<=2;R++){const S=R*.98,P=new A(new it(.62,1.32,.08),y);P.position.set(S,s+.7,M);const I=new A(new Ct(.31,.31,.08,10,1,!1,0,Math.PI),y);I.rotation.z=Math.PI/2,I.rotation.y=Math.PI/2,I.position.set(S,s+1.36,M),n.add(P,I);const N=new A(new it(.56,1.25,.08),d);N.position.set(S,s+2.85,M),n.add(N);for(const z of[-1,1]){const G=new A(new it(.2,1.22,.05),f);G.position.set(S+z*.38,s+2.85,M+b*.03),n.add(G)}}const u=new A(new it(o+.16,.12,.58),c);u.position.set(0,s+1.98,b*(r*.5+.25)),u.castShadow=!0;const v=new A(new ye(o+.14,.68),p);v.position.set(0,s+2.38,b*(r*.5+.52)),n.add(u,v)}const g=new A(new it(o+.36,.24,r+.36),c);g.position.y=s+a+.1,n.add(g);const m=new A(new Ct(3,3.85,1.7,4),h);m.rotation.y=Math.PI/4,m.scale.set(1.06,1,.98),m.position.y=s+a+1.02,m.castShadow=!0,n.add(m);for(const b of[1,-1])for(const M of[-1.6,0,1.6]){const u=new A(new it(.75,.85,.7),c);u.position.set(M,s+a+.95,b*2.15);const v=new A(new it(.45,.52,.06),d);v.position.set(M,s+a+.92,b*2.52);const R=new A(new De(.56,.38,4),h);R.rotation.y=Math.PI/4,R.position.set(M,s+a+1.54,b*2.15),n.add(u,v,R)}const w=new A(new it(1.1,.9,1.1),c);w.position.y=s+a+2.15;const E=new A(new De(.85,1,8),h);E.position.y=s+a+3.05;const x=new A(new Be(.11,8,6),new Z({color:ue.brassGold,metalness:.85,roughness:.3}));return x.position.y=s+a+3.6,n.add(w,E,x),n}function Tx(i){const t=new qt,e=Q.squareY,n=13.8,s=9.8,o=new A(new it(n,.08,s),new Z({map:i.grass,roughness:.94,color:9351292}));o.position.set(0,e-.02,0),o.receiveShadow=!0,t.add(o);const r=new Z({map:i.flagstone,color:14274496,roughness:.86}),a=new A(new it(n,.09,1.25),r);a.position.set(0,e-.005,0),a.receiveShadow=!0;const l=new A(new it(1.25,.09,s),r);l.position.set(0,e-.005,0),l.receiveShadow=!0;const c=new A(new Ct(2.55,2.6,.1,32),r);c.position.set(0,e-.002,0),c.receiveShadow=!0,t.add(a,l,c);for(const Lt of[Math.atan2(s,n),-Math.atan2(s,n)]){const Mt=new A(new it(14.8,.088,.72),r);Mt.position.set(0,e-.008,0),Mt.rotation.y=Lt,Mt.receiveShadow=!0,t.add(Mt)}const h=new Z({color:10261897,roughness:.72}),p=new Z({color:3885375,roughness:.36,metalness:.78}),d=new A(new Ct(1.25,1.38,.25,16),h);d.position.set(0,e+.15,0);const f=new A(new it(1.15,1.35,1.75),h);f.position.set(0,e+.92,0),f.castShadow=!0;const _=new A(new it(1.38,.2,1.98),h);_.position.set(0,e+1.66,0),t.add(d,f,_);const y=new qt;y.position.set(0,e+1.82,0),y.rotation.y=Math.PI*.08;const g=new A(new Li(.24,.76,6,10),p);g.rotation.x=Math.PI*.34,g.position.set(0,.52,0),g.castShadow=!0;const m=new A(new Li(.14,.44,5,8),p);m.rotation.x=-.35,m.position.set(0,.98,.44);const w=new A(new it(.2,.24,.42),p);w.rotation.x=.52,w.position.set(0,1.18,.62);for(const Lt of[-.14,.14]){const Mt=new A(new Ct(.06,.05,.62,6),p);Mt.position.set(Lt,.24,-.36),Mt.rotation.x=.12;const at=new A(new Ct(.055,.045,.55,6),p);at.position.set(Lt,.72,.54),at.rotation.x=-.85,y.add(Mt,at)}const E=new A(new De(.11,.55,6),p);E.position.set(0,.28,-.62),E.rotation.x=.35;const x=new A(new Li(.14,.42,5,8),p);x.position.set(0,1.05,.02);const b=new A(new Be(.11,8,6),p);b.position.set(0,1.44,.04);const M=new A(new Ct(.035,.035,.42,6),p);M.position.set(.2,1.38,.16),M.rotation.z=-.8;const u=new A(new Ct(.09,.12,.09,8),p);u.position.set(.35,1.54,.18),y.add(g,m,w,E,x,b,M,u),t.add(y);const v=[[0,-2.95],[0,2.95]],R=new nu({color:3900552,roughness:.1,metalness:.1,transparent:!0,opacity:.85}),S=new Z({color:2504756,roughness:.45,metalness:.65}),P=[];for(const[Lt,Mt]of v){const at=new qt,X=new A(new _n(.86,.11,8,24),h);X.rotation.x=Math.PI/2,X.position.y=.18;const lt=new A(new Ct(.84,.84,.14,24),R);lt.position.y=.13;const H=new A(new Ct(.1,.18,.88,10),S);H.position.y=.56;const nt=new A(new Ct(.45,.12,.2,16),S);nt.position.y=.92;const ot=new A(new De(.1,.24,8),S);ot.position.y=1.12,at.add(X,lt,H,nt,ot),at.position.set(Lt,e+.04,Mt),t.add(at),P.push(new U(Lt,e+1.24,Mt-2.9))}const I=[14245766,15251772,10184388,14908251],N=new Ln(.19,0);for(const Lt of[-1,1])for(const Mt of[-1,1]){const at=Lt*3.1,X=Mt*2.3,lt=new A(new it(2.8,.26,.26),new Z({color:3299372,roughness:.92}));lt.position.set(at,e+.14,X+Mt*1.15),lt.castShadow=!0,t.add(lt);for(let H=0;H<10;H++){const nt=new A(N,new Z({color:I[(H+(Lt>0?1:0))%4],roughness:.85}));nt.position.set(at-1.1+H*.24,e+.22,X+Mt*.78+H%2*.18),t.add(nt)}}const z=new Z({color:10643026,map:i.brick,roughness:.88}),G=new Z({map:i.ironFence,alphaTest:.4,side:Pe,roughness:.45,metalness:.65}),j=new it(.42,1.38,.42),B=new it(.52,.12,.52);function st(Lt,Mt,at,X,lt){for(let H=0;H<=lt;H++){const nt=H/lt,ot=hn.lerp(Lt,at,nt),_t=hn.lerp(Mt,X,nt),ht=new A(j,z);ht.position.set(ot,e+.65,_t),ht.castShadow=!0;const Wt=new A(B,h);if(Wt.position.set(ot,e+1.38,_t),t.add(ht,Wt),H<lt){const Gt=hn.lerp(Lt,at,(H+.5)/lt),V=hn.lerp(Mt,X,(H+.5)/lt),St=Math.hypot(at-Lt,X-Mt)/lt-.36,Rt=new A(new ye(St,1.24),G);Rt.position.set(Gt,e+.64,V),Rt.rotation.y=Math.atan2(at-Lt,X-Mt)+Math.PI/2,t.add(Rt)}}}const J=n*.5,W=s*.5;st(-J,-W,-1.2,-W,3),st(1.2,-W,J,-W,3),st(-J,W,-1.2,W,3),st(1.2,W,J,W,3),st(-J,-W,-J,-1.1,2),st(-J,1.1,-J,W,2),st(J,-W,J,-1.1,2),st(J,1.1,J,W,2);const ct=new Z({color:6044708,roughness:.78}),ut=new Z({color:1974822,roughness:.5,metalness:.7});for(const[Lt,Mt,at]of[[-2.4,-1.5,Math.PI*.25],[2.4,-1.5,-Math.PI*.25],[-2.4,1.5,Math.PI*.75],[2.4,1.5,-Math.PI*.75]]){const X=new qt,lt=new A(new it(1.1,.06,.34),ct);lt.position.y=.24;const H=new A(new it(1.1,.24,.05),ct);H.position.set(0,.4,-.14);for(const nt of[-.45,.45]){const ot=new A(new it(.06,.24,.3),ut);ot.position.set(nt,.12,0),X.add(ot)}X.add(lt,H),X.position.set(Lt,e+.05,Mt),X.rotation.y=at,X.castShadow=!0,t.add(X)}const Ft=new Z({color:8805171,roughness:.8});[[-4.8,-W-.34,Math.PI],[-2.6,-W-.34,Math.PI],[2.6,-W-.34,Math.PI],[4.8,-W-.34,Math.PI],[-4.6,W+.34,0],[4.6,W+.34,0]].forEach(([Lt,Mt,at],X)=>{const lt=new qt,H=new A(new it(.05,.95,.05),Ft);H.position.set(0,.44,-.18),H.rotation.x=.28;for(const ot of[-.22,.22]){const _t=new A(new it(.05,1,.05),Ft);_t.position.set(ot,.46,.06),_t.rotation.x=-.14,lt.add(_t)}const nt=new A(new ye(.56,.72),new Z({map:i.easelPaintings[X%i.easelPaintings.length],roughness:.65}));nt.position.set(0,.66,.14),nt.rotation.x=-.14,lt.add(H,nt),lt.position.set(Lt,Q.sidewalkY,Mt),lt.rotation.y=at,t.add(lt)});const pt=new qt,wt=new A(new Ct(.46,.48,.08,12),new Z({color:6041218,roughness:.86}));wt.position.y=.48;const At=new A(new Ct(.46,.56,.44,12),new Z({color:4924523,roughness:.92}));At.position.y=.24;const yt=new A(new Be(.085,10,8),new ve({color:11465983}));return yt.position.y=.6,pt.add(At,wt,yt),pt.position.set(-4.6,Q.sidewalkY,-7.85),t.add(pt),t.position.set(0,0,-2.9),{group:t,fountainJets:P}}function Ax(i,t,e){const n=Ex(t,e);i.add(n.group);const s=fh(t,e,15260094);s.position.set(-7.9,0,-14.8),i.add(s);const o=fh(t,e,14996148);o.position.set(7.9,0,-14.8),i.add(o);const r=Tx(t);i.add(r.group);function a(l){const c=18+l*.12;n.minHandPivot.rotation.z=-(c/60)*Math.PI*2,n.hourHandPivot.rotation.z=-((5+c/60)/12)*Math.PI*2}return{fountainJets:r.fountainJets,update:a}}function Ai(i,t,e,{count:n=9,sag:s=.35,color:o=16769692,size:r=.055,registerBulb:a}={}){const l=[];for(let d=0;d<=n;d++){const f=d/n,_=new U().lerpVectors(t,e,f);_.y-=Math.sin(f*Math.PI)*s,l.push(_)}const c=new Ri(l),h=new A(new hi(c,16,.012,4,!1),new ve({color:1776928}));i.add(h);const p=new Be(r,6,5);for(let d=1;d<n;d++){const f=c.getPoint(d/n),_=new ve({color:o}),y=new A(p,_);y.position.copy(f).y-=r*.6,i.add(y),a&&a(_)}}function ph(i,t,e,n,s,o){const r=[ue.mardiPurple,ue.mardiGreen,ue.mardiGold],a=3,l=(e-t)/a;for(let c=0;c<a;c++){const h=new U(t+c*l,n,s),p=new U(t+(c+1)*l,n,s),d=new U().lerpVectors(h,p,.5);d.y-=.14+o()*.12;const f=new Ri([h,d,p]),_=new A(new hi(f,10,.028,4,!1),new Z({color:r[(c+Math.floor(o()*3))%3],roughness:.25,metalness:.55}));i.add(_)}}function ns(i,t,e,n){const{w:s=3.2,d:o=3.4,floors:r=2,wallColor:a=ue.stuccoBlush,shutterColor:l=ue.shutterGreen,useBrick:c=!1,awningTex:h=null,balconyFront:p=!0,balconySide:d=null,mardiBeads:f=!1,roundedCorner:_=!1,roofType:y="hip",signTex:g=null,signSide:m="front",isNeon:w=!1,bladeSign:E=null}=i,x=new qt,b=Q.sidewalkY,M=r===3?1.55:1.72,u=r*M,v=new Z({color:c?16777215:a,map:c?t.brick:t.stucco,bumpMap:t.stuccoBump,bumpScale:.03,roughness:.84}),R=new Z({color:15853782,roughness:.72}),S=new Z({map:t.slateRoof,color:6056053,roughness:.64}),P=new Z({color:l,map:t.shutter,roughness:.72}),I=new Z({color:1909286,roughness:.45,metalness:.75}),N=new Z({map:t.ironLace,alphaTest:.35,side:Pe,roughness:.48,metalness:.72}),z=new Z({color:2501942,emissive:new vt(n()>.3?16765565:16758878),emissiveIntensity:.35,roughness:.28,metalness:.25});e(z,.78);const G=new Z({color:l,roughness:.68}),j=new A(new it(s,u,o),v);j.position.y=b+u*.5,j.castShadow=!0,j.receiveShadow=!0,x.add(j);const B=new A(new it(s+.08,.28,o+.08),R);B.position.y=b+.14,x.add(B);const st=Math.max(2,Math.round(s/1.15)),J=s/st;for(const Mt of[1,-1]){const at=Mt*(o*.5+.02);for(let X=0;X<r;X++){const lt=b+X*M;for(let H=0;H<st;H++){const nt=-s*.5+(H+.5)*J;if(X===0){const ot=H===Math.floor(st/2)&&Mt===1,_t=new A(new it(ot?.56:.62,ot?1.24:1.04,.07),ot?G:z);if(_t.position.set(nt,lt+(ot?.62:.78),at),x.add(_t),ot){const ht=new A(new it(.54,.2,.06),z);ht.position.set(nt,lt+1.36,at),x.add(ht)}}else{const ot=new A(new it(.46,1.06,.07),z);ot.position.set(nt,lt+.62,at),x.add(ot);for(const _t of[-1,1]){const ht=new A(new it(.17,1.04,.04),P);ht.position.set(nt+_t*.32,lt+.62,at+Mt*.025),x.add(ht)}}}}}const W=Math.max(2,Math.round(o/1.35)),ct=o/W;for(const Mt of[-1,1])for(let at=1;at<r;at++)for(let X=0;X<W;X++){const lt=-o*.5+(X+.5)*ct,H=new A(new it(.06,.92,.44),z);H.position.set(Mt*(s*.5+.02),b+at*M+.66,lt),x.add(H)}if(h){const Mt=new A(new ye(s*.92,.92),new Z({map:h,side:Pe,roughness:.8}));Mt.position.set(0,b+1.46,o*.5+.38),Mt.rotation.x=-Math.PI*.3,Mt.castShadow=!0,x.add(Mt)}const ut=.62;if(p){for(let Mt=1;Mt<r;Mt++){const at=b+Mt*M,X=new A(new it(s+.08,.09,ut),R);X.position.set(0,at,o*.5+ut*.5),X.castShadow=!0,X.receiveShadow=!0,x.add(X);const lt=new A(new ye(s+.08,.58),N);lt.position.set(0,at+.32,o*.5+ut),x.add(lt);const H=M,nt=Math.max(3,st+1);for(let ot=0;ot<nt;ot++){const _t=-s*.48+ot/(nt-1)*s*.96,ht=new A(new Ct(.025,.028,H,5),I);ht.position.set(_t,at+H*.5,o*.5+ut-.03),x.add(ht)}if(Mt===r-1){const ot=new Z({color:3894324,roughness:.9});for(const _t of[-s*.28,s*.28]){const ht=new A(new Ln(.16,0),ot);ht.position.set(_t,at+M-.34,o*.5+ut-.14),x.add(ht)}}if(f&&Mt===1&&ph(x,-s*.48,s*.48,at+.52,o*.5+ut+.04,n),Mt===1)for(let ot=0;ot<nt;ot++){const _t=-s*.48+ot/(nt-1)*s*.96,ht=new A(new Ct(.032,.038,M,6),I);ht.position.set(_t,b+M*.5,o*.5+ut-.03),ht.castShadow=!0,x.add(ht)}if(Mt===r-1){const ot=new A(new it(s+.14,.08,ut+.08),I);ot.position.set(0,at+M-.02,o*.5+ut*.5),ot.rotation.x=.08,x.add(ot)}}if(d){const Mt=d==="right"?1:-1;for(let at=1;at<r;at++){const X=b+at*M,lt=new A(new it(ut,.09,o+ut),R);lt.position.set(Mt*(s*.5+ut*.5),X,ut*.5);const H=new A(new ye(o+ut,.58),N);if(H.rotation.y=Math.PI/2,H.position.set(Mt*(s*.5+ut),X+.32,ut*.5),x.add(lt,H),_){const nt=new A(new Ct(ut,ut,.58,12,1,!0,0,Math.PI*.5),N);nt.position.set(Mt*s*.5,X+.32,o*.5),nt.rotation.y=Mt>0?0:-Math.PI/2,x.add(nt)}at===1&&f&&ph(x,0,1.4,X+.52,o*.5+ut+.05,n);for(let nt=0;nt<3;nt++){const ot=-o*.42+nt/2*o*.84,_t=new A(new Ct(.025,.028,M,5),I);if(_t.position.set(Mt*(s*.5+ut-.03),X+M*.5,ot),x.add(_t),at===1){const ht=_t.clone();ht.position.y=b+M*.5,x.add(ht)}}if(at===r-1){const nt=new A(new it(ut+.08,.08,o+ut),I);nt.position.set(Mt*(s*.5+ut*.5),X+M-.02,ut*.5),x.add(nt)}}}}const Ft=new A(new it(s+.24,.16,o+.24),R);Ft.position.y=b+u+.06,x.add(Ft);const q=y==="mansard"?1.25:1.15,pt=new A(new Ct(y==="mansard"?Math.min(s,o)*.42:.02,Math.max(s,o)*.68,q,4),S);pt.rotation.y=Math.PI/4,pt.scale.set(s/Math.max(s,o),1,o/Math.max(s,o)),pt.position.y=b+u+.14+q*.5,pt.castShadow=!0,pt.receiveShadow=!0,x.add(pt);const wt=new A(new it(.62,.62,.58),R);wt.position.set(0,b+u+.6,o*.34);const At=new A(new it(.36,.38,.06),z);At.position.set(0,b+u+.6,o*.34+.3);const yt=new A(new De(.45,.28,4),S);yt.rotation.y=Math.PI/4,yt.position.set(0,b+u+1.05,o*.34),x.add(wt,At,yt);const Lt=new A(new it(.42,1.05,.42),new Z({color:9260350,map:t.brick,roughness:.9}));if(Lt.position.set((n()>.5?1:-1)*s*.32,b+u+1.05,-o*.25),Lt.castShadow=!0,x.add(Lt),g){const Mt=new Z({map:g,emissiveMap:g,emissive:new vt(w?16777215:16770216),emissiveIntensity:w?1.15:.32,roughness:.35});w&&e(Mt,1.45);const at=new A(new it(Math.min(s*.85,2.3),.72,.09),Mt);at.position.set(0,b+1.88,(m==="front"?1:-1)*(o*.5+(p?.68:.14))),x.add(at)}if(E){const Mt=new Z({map:E.tex,emissiveMap:E.tex,emissive:new vt(16777215),emissiveIntensity:1.25,roughness:.25});e(Mt,1.65);const at=new A(new it(.06,.06,.6),I);at.position.set(E.xOff||0,b+2.65,o*.5+.8);const X=new A(new it(.1,.72,1.18),Mt);X.position.set(E.xOff||0,b+2.48,o*.5+1.15),x.add(at,X)}return x}function Rx(i,t,e){const n=new qt,s=Q.sidewalkY,o=7.4,r=5,a=new A(new it(o,.12,r),new Z({map:i.checkerTile,roughness:.52}));a.position.y=s+.06,a.receiveShadow=!0,n.add(a);const l=new Z({color:1985847,roughness:.45,metalness:.55});for(const M of[-3.4,-1.15,1.15,3.4])for(const u of[-2.25,2.25]){const v=new A(new Ct(.06,.075,2.15,8),l);v.position.set(M,s+1.16,u),v.castShadow=!0,n.add(v)}const c=new Z({map:i.awningCafe,roughness:.72,side:Pe}),h=new A(new it(o-.8,.24,r-.8),new Z({color:2251327,roughness:.65}));h.position.y=s+2.55,h.castShadow=!0,n.add(h);for(const M of[1,-1]){const u=new A(new ye(o+.56,1.48),c);u.position.set(0,s+2.24,M*(r*.5-.12)),u.rotation.x=M*-Math.PI*.34,u.castShadow=!0,n.add(u);const v=new A(new ye(o+.56,.34),c);v.position.set(0,s+1.88,M*(r*.5+.48)),n.add(v)}for(const M of[-1,1]){const u=new A(new ye(r+.56,1.48),c);u.position.set(M*(o*.5-.12),s+2.24,0),u.rotation.order="YXZ",u.rotation.y=Math.PI/2,u.rotation.x=M*Math.PI*.34,u.castShadow=!0,n.add(u);const v=new A(new ye(r+.56,.34),c);v.position.set(M*(o*.5+.48),s+1.88,0),v.rotation.y=Math.PI/2,n.add(v)}const p=new Z({map:i.signCafeDuMonde,emissiveMap:i.signCafeDuMonde,emissive:new vt(16771512),emissiveIntensity:.25,roughness:.42});t(p,.48);const d=new A(new it(3.8,.88,.14),p);d.position.set(0,s+2.75,r*.5+.08);const f=new A(new it(.14,.78,3),p);f.position.set(-o*.5-.06,s+2.72,0),n.add(d,f);const _=new A(new it(2.5,1.85,1.8),new Z({color:16052196,roughness:.6}));_.position.set(1.6,s+1,-.5),_.castShadow=!0;const y=new A(new Ct(.16,.22,.65,8),new Z({color:8160648,metalness:.7,roughness:.35}));y.position.set(1.6,s+2.86,-.5),n.add(_,y);const g=new Z({color:16118507,roughness:.28}),m=new Z({color:16777215,roughness:.3}),w=new Z({color:16775920,roughness:.9}),E=new Z({color:14271387,roughness:.45}),x=[[-2.5,1.2],[-1.1,1.3],[.3,1.3],[1.8,1.3],[-2.4,-.8],[-.9,-.7]];for(const[M,u]of x){const v=new A(new Ct(.04,.08,.45,6),l);v.position.set(M,s+.34,u);const R=new A(new Ct(.34,.34,.05,12),g);R.position.set(M,s+.58,u);const S=new A(new Ct(.12,.1,.025,10),m);S.position.set(M-.08,s+.62,u);const P=new A(new it(.1,.05,.08),w);P.position.set(M-.08,s+.65,u);const I=new A(new Ct(.04,.032,.07,8),E);I.position.set(M+.12,s+.64,u+.05),n.add(v,R,S,P,I)}const b=[];for(const M of[-2,.4]){const u=new qt;u.position.set(M,s+2.02,.5);const v=new A(new Ct(.08,.08,.1,8),l);u.add(v);for(let R=0;R<4;R++){const S=new A(new it(.85,.02,.12),new Z({color:6044706}));S.rotation.y=R/4*Math.PI*2,S.position.x=Math.cos(R/4*Math.PI*2)*.42,S.position.z=-Math.sin(R/4*Math.PI*2)*.42,u.add(S)}n.add(u),b.push(u)}return Ai(n,new U(-3.6,s+1.85,2.65),new U(3.6,s+1.85,2.65),{count:11,sag:.08,size:.05,registerBulb:e}),n.position.set(14.8,0,1.3),{group:n,fans:b,steamOrigin:new U(14.8+1.6,s+3.25,1.3-.5)}}function Cx(i,t,e){const n=new qt,s=Q.sidewalkY,o=3.2,r=10.6,a=new Z({color:15127733,map:i.stucco,roughness:.85}),l=new Z({color:10770238,roughness:.72}),c=new Z({color:5389872,roughness:.8}),h=new A(new it(o,.14,r),new Z({map:i.flagstone,roughness:.86}));h.position.y=s+.07,h.receiveShadow=!0,n.add(h);for(let b=0;b<=5;b++){const M=-r*.45+b/5*r*.9;for(const u of[-1,1]){const v=new A(new it(.26,2,.26),a);v.position.set(u*(o*.44),s+1.14,M),v.castShadow=!0,n.add(v)}}const p=new Z({color:9061936,roughness:.78}),d=new Z({color:2380349,roughness:.6}),f=new A(new it(o+.35,.16,r+.35),d);f.position.y=s+2.16,n.add(f);const _=new De(2.55,1.22,4);_.rotateY(Math.PI/4);const y=new A(_,l);y.scale.set(1.06,1,r/3.4),y.position.y=s+2.78,y.castShadow=!0,n.add(y);const g=new A(new it(.38,.24,r*.72),d);g.position.y=s+3.24,g.castShadow=!0;const m=new A(new it(.62,.09,r*.76),p);m.position.y=s+3.4,n.add(g,m);const w=new A(new it(3.1,.72,.14),new Z({map:i.signFrenchMarket,emissiveMap:i.signFrenchMarket,emissive:new vt(16769446),emissiveIntensity:.22,roughness:.45}));t(w.material,.48),w.position.set(0,s+2.4,r*.5+.05),n.add(w);const E=[i.awningCoral,i.awningGold,i.awningNavy],x=[15239726,13908795,4954436,14642338,15255359];for(let b=0;b<4;b++){const M=-r*.34+b*2.4,u=new A(new it(1.7,.48,.95),c);u.position.set(0,s+.38,M),u.castShadow=!0,n.add(u);const v=new A(new ye(2.05,.72),new Z({map:E[b%3],side:Pe}));v.position.set(-o*.46,s+1.68,M),v.rotation.y=Math.PI/2,v.rotation.x=.45,n.add(v);for(let R=0;R<4;R++){const S=new A(new it(.32,.18,.32),new Z({color:x[(b+R+Math.floor(e()*3))%x.length],roughness:.75}));S.position.set(-.55+R*.38,s+.7,M+(R%2===0?-.18:.18)),n.add(S)}}return n.position.set(21.4,0,-1.6),n}function ta(i,t,e,n,s=!1){const o=new qt,r=Q.sidewalkY,a=2.05,l=4.6,c=1.9,h=new A(new it(a,c,l),new Z({color:e,roughness:.78}));h.position.y=r+c*.5+.18,h.castShadow=!0,h.receiveShadow=!0,o.add(h);const p=new A(new it(a-.1,.2,l-.1),new Z({color:7291704,roughness:.9}));p.position.y=r+.1,o.add(p);const d=new Fi;d.moveTo(-a*.58,0),d.lineTo(0,1.05),d.lineTo(a*.58,0),d.closePath();const f=new A(new vs(d,{depth:l+.65,bevelEnabled:!1}),new Z({color:4542553,roughness:.52,metalness:.35}));f.position.set(0,r+c+.16,-5.25*.5+.3),f.castShadow=!0,o.add(f);const _=new A(new it(a,.2,.85),new Z({color:7558721,roughness:.8}));_.position.set(0,r+.14,l*.5+.35),o.add(_);const y=new Z({color:n,roughness:.6});for(const b of[-a*.44,a*.44]){const M=new A(new it(.08,1.75,.08),y);M.position.set(b,r+1.05,l*.5+.72),o.add(M)}const g=new A(new it(.55,1.25,.06),new Z({color:n,roughness:.65}));g.position.set(-.35,r+.84,l*.5+.02),o.add(g);const m=new Z({color:3885138,emissive:16765058,emissiveIntensity:.3,roughness:.3}),w=new A(new it(.62,.72,.06),m);w.position.set(.32,r+1.12,-l*.5-.02);const E=new A(new it(.52,1.2,.06),new Z({color:n,roughness:.65}));E.position.set(-.38,r+.82,-l*.5-.02),o.add(w,E);for(const b of[-1,1])for(const M of[-1,.9]){const u=new A(new it(.06,.72,.52),m);u.position.set(b*(a*.5+.02),r+1.12,M),o.add(u)}let x=null;if(s){x=new qt,x.position.set(.42,r+1.75,l*.5+.42);const b=new ve({color:4930349});for(const v of[-.26,.26]){const R=new A(new Ct(.01,.01,1,4),b);R.position.set(v,-.5,0),x.add(R)}const M=new A(new it(.62,.07,.28),new Z({color:15788248,roughness:.7}));M.position.set(0,-1,0);const u=new A(new it(.62,.26,.06),new Z({color:15788248,roughness:.7}));u.position.set(0,-.88,-.11),x.add(M,u),o.add(x)}return o.position.set(i,0,t),{group:o,swingPivot:x}}function Px(i,t,e){const n=gi(1862),s=new qt,o=[],r=R=>o.push(R),a=Rx(t,e,r);s.add(a.group);const l=Cx(t,e,n);s.add(l);const c=ns({w:3.6,d:3.8,floors:3,useBrick:!0,shutterColor:ue.shutterGreen,awningTex:t.awningBurgundy,balconyFront:!0,balconySide:"right",roundedCorner:!0,mardiBeads:!0,roofType:"mansard",signTex:t.signRoyal},t,e,n);c.position.set(-12.8,0,1.5),s.add(c);const h=[{x:-16.6,z:1.5,w:3.5,d:3.6,floors:3,wallColor:ue.stuccoBlush,shutterColor:ue.shutterNavy,awningTex:t.awningNavy,mardiBeads:!0,signTex:t.signPoBoys,isNeon:!0},{x:-20.5,z:1.4,w:3.6,d:3.7,floors:2,wallColor:ue.stuccoButter,shutterColor:ue.shutterGreen,awningTex:t.awningGold,mardiBeads:!1,bladeSign:{tex:t.signNeonJazz,xOff:.9}}];for(const R of h){const S=ns(R,t,e,n);S.position.set(R.x,0,R.z),s.add(S)}const p=ns({w:4,d:3.4,floors:2,wallColor:12759707,shutterColor:3877925,balconyFront:!0,mardiBeads:!0,signTex:t.signPreservation,isNeon:!0},t,e,n);p.position.set(-14,0,-9.2),s.add(p);const d=ns({w:3.6,d:3.3,floors:3,wallColor:ue.stuccoLavender,shutterColor:ue.shutterSlate,balconyFront:!0,roofType:"mansard",awningTex:t.awningCoral},t,e,n);d.position.set(-20.6,0,-3.2),d.rotation.y=Math.PI/2,s.add(d);const f=new A(new Ct(.65,.72,.25,16),new Z({color:10261640,roughness:.8}));f.position.set(-18.2,Q.sidewalkY+.12,-9.8);const _=new A(new Ct(.54,.54,.14,16),new ve({color:4954784}));_.position.set(-18.2,Q.sidewalkY+.21,-9.8),s.add(f,_);const y=ta(-21.2,-15.3,ue.stuccoAqua,16183266,!0),g=ta(-18.4,-15.3,ue.stuccoCoral,16445656,!1),m=ta(-15.6,-15.3,15254624,2510139,!1);s.add(y.group,g.group,m.group);const w=[{x:13.8,z:-13.6,w:3.4,d:3.8,floors:3,wallColor:ue.stuccoOchre,shutterColor:ue.shutterGreen,awningTex:t.awningBurgundy,mardiBeads:!0,signTex:t.signNeonBourbon,isNeon:!0,bladeSign:{tex:t.signNeonBlues,xOff:-.9}},{x:17.5,z:-13.6,w:3.5,d:3.6,floors:2,wallColor:ue.stuccoSage,shutterColor:ue.shutterBurgundy,awningTex:t.awningGold,mardiBeads:!0,signTex:t.signNeonJazz,isNeon:!0},{x:21.1,z:-13.6,w:3.3,d:3.8,floors:3,useBrick:!0,shutterColor:ue.shutterNavy,roofType:"mansard",mardiBeads:!0,signTex:t.signOysters,isNeon:!0}];for(const R of w){const S=ns(R,t,e,n);S.position.set(R.x,0,R.z),s.add(S)}const E=new qt;E.position.set(21.1,Q.sidewalkY+5.7,-14.1);const x=new Z({color:2827811,roughness:.7});for(const R of[-.36,.36])for(const S of[-.36,.36]){const P=new A(new Ct(.035,.045,.9,5),x);P.position.set(R,.45,S),E.add(P)}const b=new A(new Ct(.55,.58,.98,12),new Z({color:7360827,roughness:.88}));b.position.y=1.32;const M=new A(new De(.64,.48,12),new Z({color:4542038,roughness:.65}));M.position.y=2.02,E.add(b,M),s.add(E);const u=ns({w:2.8,d:2.4,floors:2,wallColor:ue.stuccoCerulean,shutterColor:15788246,balconyFront:!0,awningTex:t.awningCoral,signTex:t.signOysters,isNeon:!0},t,e,n);u.position.set(17.8,0,-4.6),u.rotation.y=-Math.PI/2,s.add(u),Ai(s,new U(-11.2,3.3,-12),new U(-11.2,3.3,-16.8),{count:8,sag:.35,registerBulb:r}),Ai(s,new U(11.2,3.3,-12),new U(11.2,3.3,-16.8),{count:8,sag:.35,registerBulb:r});for(const R of[-13.5,-16.2,-18.8])Ai(s,new U(R,3.15,-.6),new U(R,3.15,-7.2),{count:9,sag:.45,color:16766850,registerBulb:r});Ai(s,new U(-4.5,3.4,-12.2),new U(-5.1,3.4,-16.4),{count:7,sag:.25,color:16768660,registerBulb:r}),Ai(s,new U(4.5,3.4,-12.2),new U(5.1,3.4,-16.4),{count:7,sag:.25,color:16768660,registerBulb:r});for(const R of[13.5,16.5,19.6])Ai(s,new U(R,3,-7.2),new U(R,3,-11.5),{count:7,sag:.38,color:16762749,registerBulb:r});i.add(s);function v(R,S){for(const I of a.fans)I.rotation.y=R*2.8;y.swingPivot&&(y.swingPivot.rotation.x=Math.sin(R*1.4)*.14);const P=.55+.45*S.lampIntensity;for(const I of o)I.color.setRGB(1*P,.85*P,.56*P)}return{group:s,cafeSteamOrigin:a.steamOrigin,update:v}}function Lx(i){const t=gi(504),e=new qt,n=[],s=[],o=new Z({color:4930351,roughness:.96}),r=new Z({color:5719610,roughness:.96}),a=new Z({color:ue.mossGreen,roughness:.95,side:Pe,transparent:!0,opacity:.88}),l=[new Z({color:3889456,roughness:.88}),new Z({color:5075003,roughness:.86}),new Z({color:6193733,roughness:.85})],c=new Z({color:5862212,roughness:.88}),h=[new Z({color:14248847,roughness:.82}),new Z({color:15107236,roughness:.8})],p=new Z({color:2903857,roughness:.72}),d=new Z({color:16774367,roughness:.65}),f=new Z({color:4880440,roughness:.78,side:Pe});function _(x,b,M,u=1){const v=new qt;v.position.set(x,b,M);const R=new A(new Ct(.22*u,.42*u,1.85*u,8),o);R.position.y=.9*u,R.rotation.z=(t()-.5)*.14,R.castShadow=!0,v.add(R);for(let I=0;I<4;I++){const N=I/4*Math.PI*2+t()*.6,z=new A(new Ct(.08*u,.16*u,1.65*u,6),o);z.position.set(Math.cos(N)*.65*u,1.8*u,Math.sin(N)*.65*u),z.rotation.z=-Math.cos(N)*.95,z.rotation.x=Math.sin(N)*.95,z.castShadow=!0,v.add(z)}const S=new qt;S.position.y=2.3*u,[[0,.45,0,1.25],[.95,.08,.3,.92],[-.9,.05,.35,.95],[.2,.15,-.95,.92],[-.25,.12,.9,.88],[.75,-.05,-.65,.78]].forEach(([I,N,z,G],j)=>{const B=new A(new Ln(G*u,1),l[(j+Math.floor(t()*3))%l.length]);B.scale.set(1.15,.68,1.12),B.position.set(I*u,N*u,z*u),B.rotation.set(t()*2,t()*2,t()*2),B.castShadow=!0,B.receiveShadow=!0,S.add(B)});for(let I=0;I<11;I++){const N=I/11*Math.PI*2+t()*.35,z=(.72+t()*.85)*u,G=(.85+t()*.75)*u,j=new A(new De(.11*u,G,5),a);j.rotation.x=Math.PI;const B=new qt;B.position.set(Math.cos(N)*z,0*u,Math.sin(N)*z),j.position.y=-G*.48,B.add(j),S.add(B),s.push({pivot:B,phase:t()*Math.PI*2,amp:.09+t()*.08})}v.add(S),n.push({obj:S,phase:t()*Math.PI*2,amp:.025}),e.add(v)}function y(x,b,M,u=1){const v=new qt;v.position.set(x,b,M);const R=new A(new Ct(.2*u,.62*u,2.2*u,8),r);R.position.y=.9*u,R.castShadow=!0;const S=new A(new Ct(.14*u,.22*u,3*u,7),r);S.position.y=3.1*u,S.castShadow=!0,v.add(R,S);const P=new qt;P.position.y=3.6*u,[[0,.45,0,1.38,.72],[.85,.15,.42,.95,.62],[-.82,.2,-.35,.98,.62],[.25,.25,-.88,.85,.58],[-.25,.18,.82,.88,.58],[.12,1.25,.08,1.05,.65],[-.58,1.05,.32,.75,.55],[.52,1.12,-.36,.72,.55],[0,1.95,0,.76,.62]].forEach(([N,z,G,j,B],st)=>{const J=st%2===0?c:l[0],W=new A(new Ln(j*u,1),J);W.scale.set(1.12,B,1.08),W.position.set(N*u,z*u,G*u),W.rotation.set(t()*3,t()*3,t()*3),W.castShadow=!0,P.add(W)});for(let N=0;N<12;N++){const z=N/12*Math.PI*2+t()*.4,G=(1.2+t()*1.15)*u,j=new qt;j.position.set(Math.cos(z)*(.95+t()*.55)*u,.25*u,Math.sin(z)*(.95+t()*.55)*u);const B=new A(new De(.11*u,G,5),a);B.rotation.x=Math.PI,B.position.y=-G*.5,j.add(B),P.add(j),s.push({pivot:j,phase:t()*Math.PI*2,amp:.1+t()*.08})}v.add(P),n.push({obj:P,phase:t()*Math.PI*2,amp:.032}),e.add(v)}function g(x,b,M,u=1){const v=new qt;v.position.set(x,b,M);for(let P=0;P<3;P++){const I=P/3*Math.PI*2,N=new A(new Ct(.05*u,.08*u,1.4*u,5),o);N.position.set(Math.cos(I)*.14*u,.7*u,Math.sin(I)*.14*u),N.rotation.z=-Math.cos(I)*.18,N.rotation.x=Math.sin(I)*.18,v.add(N)}const R=new qt;R.position.y=1.65*u;for(let P=0;P<6;P++){const I=P/6*Math.PI*2,N=P%3===0?l[2]:h[P%2],z=new A(new Ln((.36+t()*.18)*u,0),N);z.scale.set(1.1,.72,1.05),z.position.set(Math.cos(I)*.34*u,t()*.38*u,Math.sin(I)*.34*u),z.castShadow=!0,R.add(z)}const S=new A(new Ln(.42*u,0),h[0]);S.position.y=.36*u,S.scale.set(1.15,.7,1.05),R.add(S),v.add(R),n.push({obj:R,phase:t()*Math.PI*2,amp:.04}),e.add(v)}function m(x,b,M,u=1){const v=new qt;v.position.set(x,b,M);const R=new A(new Ct(.14*u,.22*u,1.4*u,7),o);R.position.y=.7*u,v.add(R);const S=new qt;S.position.y=1.9*u;const P=new A(new Ln(.95*u,1),p);P.scale.set(1,1.15,1),P.castShadow=!0,S.add(P);for(let I=0;I<6;I++){const N=t()*Math.PI*2,z=new A(new Be(.12*u,6,5),d);z.position.set(Math.cos(N)*.85*u,(t()-.2)*.7*u,Math.sin(N)*.85*u),S.add(z)}v.add(S),n.push({obj:S,phase:t()*Math.PI*2,amp:.028}),e.add(v)}function w(x,b,M,u=1){const v=new qt;v.position.set(x,b,M);const R=new A(new Ct(.08*u,.14*u,1.9*u,6),o);R.position.y=.95*u,R.rotation.z=(t()-.5)*.12,v.add(R);const S=new qt;S.position.y=1.9*u;for(let P=0;P<7;P++){const I=P/7*Math.PI*2,N=new A(new ye(.32*u,1.3*u),f);N.geometry.translate(0,.58*u,0),N.rotation.x=1.12,N.rotation.order="YXZ",N.rotation.y=I,N.castShadow=!0,S.add(N)}v.add(S),n.push({obj:S,phase:t()*Math.PI*2,amp:.065}),e.add(v)}_(-4.8,Q.squareY,-5.8,.95),_(4.8,Q.squareY,-5.8,.92),_(-4.8,Q.squareY,.2,.88),_(4.8,Q.squareY,.2,.92),_(15.2,Q.sidewalkY,-4.6,1.1),_(-11.4,Q.sidewalkY,-16.2,.82),_(11.4,Q.sidewalkY,-16.2,.78),_(-24.5,Q.roadY,13,.95),_(23.8,Q.roadY,12.8,.95),_(-22,Q.roadY,-26,.95),_(0,Q.roadY,-26.4,1.05),_(21.5,Q.roadY,-26,.92);for(const x of[-1,1]){const b=[[x*31.2,ge(x*31.2)-.6,1.35],[x*32.3,ge(x*32.3)+1.5,1.55],[x*30,ge(x*30)+1.8,1.15],[x*32.4,ge(x*32.4)+10.6,1.45],[x*31.4,ge(x*31.4)+11.4,1.2],[x*31.8,-10,1.25],[x*32,1,1.18]];for(const[M,u,v]of b){const R=u>ge(M)+.3?Q.waterY-.15:Q.roadY;y(M,R,u,v)}}g(-2.4,Q.squareY,-5.2,.85),g(2.4,Q.squareY,-.6,.82),g(-12.2,Q.roadY,12.6,.92),g(11.8,Q.roadY,12.6,.92),g(-26.8,Q.roadY,-14.5,.85),g(27,Q.roadY,-14,.85),m(-11.4,Q.sidewalkY,-11.4,.78),m(11.4,Q.sidewalkY,-11.4,.78),m(-16,Q.roadY,12.5,.82),m(16,Q.roadY,12.5,.82),m(-11,Q.roadY,-25.8,.9),m(11,Q.roadY,-25.8,.9),w(-15.5,Q.sidewalkY,-9.8,.92),w(-19.8,Q.sidewalkY,-9.5,.85),w(17.5,Q.sidewalkY,-5.8,.9),w(13.2,Q.sidewalkY,-3.5,.82),w(-22.2,Q.sidewalkY,-11.2,.8),i.add(e);function E(x){for(const b of n)b.obj.rotation.z=Math.sin(x*.9+b.phase)*b.amp,b.obj.rotation.x=Math.cos(x*.75+b.phase)*b.amp*.7;for(const b of s)b.pivot.rotation.z=Math.sin(x*1.4+b.phase)*b.amp,b.pivot.rotation.x=Math.cos(x*1.1+b.phase*1.3)*b.amp*.6}return{group:e,update:E}}function Ix(i,t,e){const n=new qt,s=W=>new Z({...W,clippingPlanes:t}),o=s({color:ue.steamboatWhite,roughness:.52}),r=s({color:ue.steamboatRed,roughness:.48}),a=s({color:1974566,roughness:.42,metalness:.65}),l=s({color:ue.brassGold,roughness:.25,metalness:.88}),c=s({color:10189400,roughness:.78}),h=s({color:2500912,emissive:new vt(16763499),emissiveIntensity:.45,roughness:.25});e(h,.92);const p=new Fi;p.moveTo(-5.8,-1.52),p.lineTo(4,-1.52),p.quadraticCurveTo(6.1,-1.1,6.7,0),p.quadraticCurveTo(6.1,1.1,4,1.52),p.lineTo(-5.8,1.52),p.closePath();const d=new vs(p,{depth:.72,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05});d.rotateX(Math.PI/2);const f=new A(d,o);f.position.y=.52,f.castShadow=!0,f.receiveShadow=!0,n.add(f);const _=new A(new it(9.6,.22,3.12),r);_.position.set(-.9,.08,0),n.add(_);const y=new A(new it(9.4,1.15,2.55),o);y.position.set(-.3,1.12,0),y.castShadow=!0,n.add(y);for(const W of[-1.29,1.29])for(let ct=-4;ct<=4;ct++){const ut=new A(new it(.56,.5,.05),h);ut.position.set(ct*.95-.3,1.18,W),n.add(ut)}const g=new A(new it(10.6,.14,3),c);g.position.set(-.1,1.72,0);const m=new A(new it(10.58,.14,3.02),r);m.position.set(-.1,1.78,0);const w=new A(new it(8.2,1.08,2.25),o);w.position.set(-.4,2.28,0),w.castShadow=!0,n.add(g,m,w);for(const W of[-1.42,1.42]){const ct=new A(new it(10.5,.055,.055),o);ct.position.set(-.1,2.26,W),n.add(ct);for(let Ft=-5.1;Ft<=4.9;Ft+=.9){const q=new A(new Ct(.025,.025,.56,5),o);q.position.set(Ft,2,W),n.add(q)}const ut=new A(new _n(.16,.045,6,12),r);ut.position.set(2.4,1.98,W+(W>0?.08:-.08)),n.add(ut)}for(const W of[-1.18,1.18]){const ct=new A(new it(8.4,.05,.05),r);ct.position.set(-.2,3.24,W),n.add(ct);for(let ut=-4.2;ut<=3.8;ut+=1){const Ft=new A(new Ct(.022,.022,.38,4),o);Ft.position.set(ut,3.05,W),n.add(Ft)}}const E=s({map:i.signNatchez,emissiveMap:i.signNatchez,emissive:new vt(16770744),emissiveIntensity:.18,roughness:.45});e(E,.45);for(const W of[-1.54,1.54]){const ct=new A(new ye(3.8,.62),E);ct.position.set(-.3,1.96,W),W<0&&(ct.rotation.y=Math.PI),n.add(ct)}for(const W of[-1.14,1.14])for(let ct=-3;ct<=3;ct++){const ut=new A(new it(.54,.46,.05),h);ut.position.set(ct*1.05-.4,2.34,W),n.add(ut)}const x=new A(new it(8.6,.14,2.48),c);x.position.set(-.2,2.86,0);const b=new A(new it(5.8,.86,1.72),o);b.position.set(-.4,3.36,0),b.castShadow=!0,n.add(x,b);const M=new A(new it(2,1.05,1.38),o);M.position.set(.65,4.3,0),M.castShadow=!0;const u=new A(new it(2.04,.46,1.42),h);u.position.set(.65,4.42,0);const v=new A(new De(1.45,.72,4),r);v.rotation.y=Math.PI/4,v.scale.set(1.1,1,.76),v.position.set(.65,5.14,0);const R=new A(new Be(.14,8,6),l);R.position.set(.65,5.56,0),n.add(M,u,v,R);const S=[];for(const W of[-.95,.95]){const ct=new A(new Ct(.24,.27,4.05,12),a);ct.position.set(3.25,4.15,W),ct.castShadow=!0;const ut=new A(new Ct(.29,.29,.2,12),l);ut.position.set(3.25,5.65,W);const Ft=new A(new Ct(.38,.25,.34,10),r);Ft.position.set(3.25,6.26,W),n.add(ct,ut,Ft),S.push(new U(3.25,6.45,W))}const P=new A(new Ct(.05,.05,1.9,6),a);P.rotation.x=Math.PI/2,P.position.set(3.25,5.05,0),n.add(P);const I=new A(new Ct(.07,.08,.65,8),l);I.position.set(1.9,3.25,0),n.add(I);const N=new qt;N.position.set(-6.15,.95,0);const z=new A(new Ct(.14,.14,2.8,8),a);z.rotation.x=Math.PI/2,N.add(z);for(const W of[-1.1,0,1.1]){const ct=new A(new _n(1.18,.075,6,20),r);ct.position.z=W,N.add(ct)}const G=12;for(let W=0;W<G;W++){const ct=W/G*Math.PI*2,ut=new A(new it(.08,.32,2.48),r);if(ut.position.set(Math.cos(ct)*1.18,Math.sin(ct)*1.18,0),ut.rotation.z=ct,N.add(ut),W%2===0){const Ft=new A(new it(2.36,.06,.08),r);Ft.rotation.z=ct,Ft.position.z=1.05;const q=Ft.clone();q.position.z=-1.05,N.add(Ft,q)}}n.add(N);const j=new A(new Ct(.035,.045,2.1,6),o);j.position.set(6.1,1.65,0);const B=new A(new ye(.95,.42),new ve({color:3894453,side:Pe,clippingPlanes:t}));B.position.set(5.6,2.45,0),n.add(j,B);const st=new ve({color:16769170,clippingPlanes:t}),J=new Be(.075,6,5);for(const W of[-1.45,1.45])for(let ct=-4.5;ct<=4.5;ct+=.9){const ut=new A(J,st);ut.position.set(ct,2.86,W),n.add(ut)}return{group:n,wheelPivot:N,flag:B,stackOffsets:S,whistleLocalPos:new U(1.9,3.6,0)}}function Dx(i){const t=new qt,e=new Z({color:ue.streetcarRed,roughness:.42,metalness:.22}),n=new Z({color:ue.streetcarRoof,roughness:.62}),s=new Z({color:ue.brassGold,roughness:.28,metalness:.85}),o=new Z({color:1974822,roughness:.6,metalness:.5}),r=new Z({color:2500912,emissive:new vt(16766850),emissiveIntensity:.85,roughness:.2});i(r,1.25);const a=new A(new it(1.06,.26,3.35),o);a.position.y=.24,t.add(a);const l=new A(new it(1.26,.66,4.35),e);l.position.y=.72,l.castShadow=!0,t.add(l);const c=new A(new it(1.22,.64,4.25),r);c.position.y=1.32,t.add(c);for(const y of[-.62,.62])for(let g=-1.9;g<=1.9;g+=.63){const m=new A(new it(.05,.66,.1),e);m.position.set(y,1.32,g),t.add(m)}const h=new A(new it(1.3,.22,4.42),n);h.position.y=1.72,h.castShadow=!0;const p=new A(new it(.84,.22,3.4),n);p.position.y=1.94,t.add(h,p);const d=new A(new Ct(.02,.025,1.65,5),o);d.position.set(0,2.52,-.75),d.rotation.x=-.82,t.add(d);const f=new ve({color:16773314});for(const y of[1,-1]){const g=new A(new it(1.22,.12,.12),s);g.position.set(0,.36,y*2.2);const m=new A(new Ct(.11,.11,.08,10),f);m.rotation.x=Math.PI/2,m.position.set(0,.62,y*2.21),t.add(g,m)}const _=new Ct(.18,.18,.1,10);_.rotateZ(Math.PI/2);for(const y of[-1.25,-.7,.7,1.25])for(const g of[-.46,.46]){const m=new A(_,o);m.position.set(g,.2,y),t.add(m)}return t}function Nx({color:i,roofColor:t=16051936,isVan:e=!1,isTaxi:n=!1},s,o){const r=new qt,a=new Z({color:i,roughness:.34,metalness:.38}),l=new Z({color:t,roughness:.4,metalness:.22}),c=new Z({color:2503230,roughness:.15,metalness:.75}),h=new Z({color:14212320,roughness:.2,metalness:.9}),p=new Z({color:1974050,roughness:.85}),d=e?2.15:1.95,f=new A(new it(.92,e?.62:.42,d),a);if(f.position.y=e?.48:.36,f.castShadow=!0,r.add(f),e){const x=new A(new it(.88,.42,d-.18),l);x.position.set(0,.92,-.05),x.castShadow=!0;const b=new A(new it(.8,.3,.08),c);b.position.set(0,.9,d*.44),r.add(x,b)}else{const x=new A(new it(.78,.36,1.05),l);x.position.set(0,.72,-.06),x.castShadow=!0;const b=new A(new it(.8,.28,.92),c);if(b.position.set(0,.69,-.06),r.add(x,b),n){const M=new A(new it(.28,.12,.16),new ve({color:16770180}));M.position.set(0,.94,.06),r.add(M)}}for(const x of[1,-1]){const b=new A(new it(.96,.1,.1),h);b.position.set(0,.24,x*(d*.5+.02)),r.add(b)}const _=new ve({color:16774088});s.push(_);const y=new ve({color:16726832});for(const x of[-.3,.3]){const b=new A(new Be(.065,6,5),_);b.position.set(x,.38,d*.5+.02);const M=new A(new it(.14,.08,.05),y);M.position.set(x,.38,-d*.5-.02),r.add(b,M)}const g=new ve({color:16769692,transparent:!0,opacity:0,depthWrite:!1});o.push(g);const m=new A(new ye(1.1,2.2),g);m.rotation.x=-Math.PI/2,m.position.set(0,.05,d*.5+1.15),r.add(m);const w=[],E=new Ct(.17,.17,.12,10);E.rotateZ(Math.PI/2);for(const x of[-d*.31,d*.31])for(const b of[-.46,.46]){const M=new A(E,p);M.position.set(b,.17,x),r.add(M),w.push(M)}return{group:r,wheels:w}}function Ux(){const i=new qt,t=new Z({color:2891546,roughness:.55}),e=new Z({color:7022642,roughness:.72}),n=new Z({color:14201960,roughness:.3,metalness:.85}),s=new Z({color:7030319,roughness:.78}),o=new Z({color:2694420,roughness:.88}),r=new A(new it(.95,.42,1.55),t);r.position.set(0,.58,-.8),r.castShadow=!0,i.add(r);const a=new A(new it(1.02,.1,1.3),e);a.position.set(0,1.48,-.92),a.castShadow=!0,i.add(a);for(const R of[-.45,.45])for(const S of[-1.45,-.35]){const P=new A(new Ct(.02,.02,.75,5),n);P.position.set(R,1.12,S),i.add(P)}const l=new Z({color:2305339,roughness:.8}),c=new Z({color:14192544,roughness:.8}),h=new Z({color:14923926,roughness:.75}),p=new A(new Ct(.11,.14,.38,6),l);p.position.set(0,.96,-.22);const d=new A(new Be(.1,7,6),h);d.position.set(0,1.24,-.22);const f=new A(new Ct(.1,.12,.35,6),c);f.position.set(-.18,.95,-.95);const _=new A(new Be(.09,6,5),h);_.position.set(-.18,1.2,-.95),i.add(p,d,f,_);for(const R of[-.5,.5]){const S=new A(new Be(.06,6,5),new ve({color:16769174}));S.position.set(R,1,-.05),i.add(S)}const y=[],g=new _n(.32,.04,6,14);for(const R of[-.54,.54]){const S=new A(g,n);S.rotation.y=Math.PI/2,S.position.set(R,.35,-.82),i.add(S),y.push(S)}for(const R of[-.28,.28]){const S=new A(new Ct(.025,.025,1.1,5),t);S.rotation.x=Math.PI/2,S.position.set(R,.65,.45),i.add(S)}const m=new qt;m.position.set(0,.72,1.05);const w=new A(new Li(.22,.68,6,10),s);w.rotation.x=Math.PI/2,w.castShadow=!0;const E=new qt;E.position.set(0,.14,.42);const x=new A(new Li(.11,.36,5,8),s);x.position.set(0,.18,.12),x.rotation.x=-.45;const b=new A(new it(.17,.19,.36),s);b.position.set(0,.34,.28),b.rotation.x=.38,E.add(x,b);const M=new A(new De(.08,.42,6),o);M.position.set(0,-.1,-.56),M.rotation.x=.3,m.add(w,E,M);const u=[],v=new Ct(.045,.036,.56,6);v.translate(0,-.28,0);for(const[R,S]of[[-.14,.34],[.14,.34],[-.14,-.34],[.14,-.34]]){const P=new A(v,s);P.position.set(R,-.14,S),m.add(P),u.push(P)}return i.add(m),{group:i,wheels:y,legs:u,neckPivot:E,tail:M}}function Ox(i,t,e,n){const s=new qt,o=Ix(t,e,n);s.add(o.group);let r=-4.5;const a=[.06,.56].map(w=>{const E=Dx(n);return s.add(E),{mesh:E,u:w,speed:.022,pauseTimer:0}}),l=[],c=[],p=[{lane:1,u:.04,speed:.042,color:7780528,roofColor:16052195},{lane:1,u:.29,speed:.039,color:15254597,roofColor:15254597,isTaxi:!0},{lane:1,u:.56,speed:.044,color:13197136,roofColor:16052195},{lane:1,u:.81,speed:.04,color:3889272,roofColor:15460059},{lane:-1,u:.14,speed:.037,color:8893388,roofColor:16052195},{lane:-1,u:.4,speed:.036,color:15919831,roofColor:2911055,isVan:!0},{lane:-1,u:.68,speed:.041,color:7613751,roofColor:15260094},{lane:-1,u:.91,speed:.039,color:7904370,roofColor:16052195}].map(w=>{const E=Nx(w,l,c);return s.add(E.group),{...w,...E}}),d=Ux();s.add(d.group);let f=.1;i.add(s);const _=new U,y=[new U,new U],g=new U;function m(w,E,x){r+=1.65*w,r>39.5&&(r=-39.5);const b=Mu(r),M=vx(r),u=-Math.atan(M);o.group.position.set(r,Q.waterY-.12+Math.sin(E*1.45)*.04,b),o.group.rotation.set(Math.sin(E*1.2)*.015,u,Math.cos(E*1.1)*.015),o.wheelPivot.rotation.z+=w*3.1,o.flag.rotation.y=Math.sin(E*5.2)*.22,_.set(r,Q.waterY,b),o.group.updateMatrixWorld(!0),o.stackOffsets.forEach((P,I)=>{y[I].copy(P).applyMatrix4(o.group.matrixWorld)}),g.copy(o.whistleLocalPos).applyMatrix4(o.group.matrixWorld);for(const P of a){if(P.pauseTimer>0)P.pauseTimer-=w;else{const N=P.u;P.u=(P.u+P.speed*w)%1,N<.14&&P.u>=.14&&(P.pauseTimer=3.2)}const I=ss.sample(P.u,0);P.mesh.position.set(I.x,Q.roadY+.05,I.z),P.mesh.rotation.y=I.angle,P.mesh.rotation.z=P.pauseTimer>0?0:Math.sin(E*7.5+P.u*10)*.012}for(const P of p){const I=P.lane;P.u=(P.u+I*P.speed*w+1)%1;const N=Ti.sample(P.u,I*Mx);P.group.position.set(N.x,Q.roadY+.025,N.z),P.group.rotation.y=I>0?N.angle:N.angle+Math.PI;for(const z of P.wheels)z.rotation.x+=w*10.5}const v=hn.clamp((x.lampIntensity-.15)*.32,0,.28);for(const P of c)P.opacity=v;f=(f+.026*w)%1;const R=Su.sample(f,0);d.group.position.set(R.x,Q.sidewalkY+.015,R.z),d.group.rotation.y=R.angle;for(const P of d.wheels)P.rotation.x+=w*3.8;const S=E*8.2;d.legs[0].rotation.x=Math.sin(S)*.42,d.legs[1].rotation.x=Math.sin(S+Math.PI)*.42,d.legs[2].rotation.x=Math.sin(S+Math.PI)*.42,d.legs[3].rotation.x=Math.sin(S)*.42,d.neckPivot.rotation.x=Math.sin(S*.5)*.08,d.tail.rotation.z=Math.sin(E*4.1)*.18}return{group:s,getBoatPos:()=>_,getStackPositions:()=>y,getWhistlePos:()=>g,getStreetcarPos:()=>a[0].mesh.position,update:m}}function Go({shirtColor:i=3894924,pantsColor:t=2830392,skinColor:e=14265739,hatColor:n=null,isDress:s=!1,scale:o=1}){const r=new qt,a=new Z({color:e,roughness:.72}),l=new Z({color:i,roughness:.82}),c=new Z({color:t,roughness:.88}),h=new it(.085,.28,.085);h.translate(0,-.14,0);const p=new A(h,c);p.position.set(-.055,.28,0);const d=new A(h,c);d.position.set(.055,.28,0),r.add(p,d);const f=s?new A(new De(.16,.42,7),l):new A(new it(.22,.29,.14),l);f.position.y=s?.36:.42,f.castShadow=!0,r.add(f);const _=new it(.06,.24,.06);_.translate(0,-.11,0);const y=new A(_,l);y.position.set(-.14,.54,0);const g=new A(_,l);g.position.set(.14,.54,0),r.add(y,g);const m=new A(new Be(.105,8,7),a);if(m.position.y=.67,m.castShadow=!0,r.add(m),n!==null){const w=new A(new Ct(.15,.15,.025,10),new Z({color:n,roughness:.8}));w.position.y=.74;const E=new A(new Ct(.085,.1,.09,10),new Z({color:n,roughness:.8}));E.position.y=.79,r.add(w,E)}return r.scale.setScalar(o),{group:r,legL:p,legR:d,armL:y,armR:g,head:m}}function Fx(i){const t=gi(9006),e=new qt,n=[9198140,12881512,14923926,15780784,7226412],s=[13193037,3894949,14723646,4557671,9264808,14252882,15787730,3033689],o=M=>M[Math.floor(t()*M.length)],r=new qt;r.position.set(0,Q.sidewalkY,-10.55);const a=new Z({color:15122019,roughness:.22,metalness:.9}),l=[];[{x:-1.35,z:0,inst:"sousaphone",skin:7226412,shirt:16052196,hat:2040616},{x:-.68,z:.22,inst:"trumpet",skin:9198140,shirt:16052196,hat:2040616},{x:0,z:.3,inst:"trombone",skin:12881512,shirt:16052196,hat:2040616},{x:.68,z:.22,inst:"clarinet",skin:9198140,shirt:16052196,hat:2040616},{x:1.32,z:-.05,inst:"drum",skin:7226412,shirt:16052196,hat:2040616}].forEach((M,u)=>{const v=Go({shirtColor:M.shirt,pantsColor:1974822,skinColor:M.skin,hatColor:M.hat,scale:1.15});if(v.group.position.set(M.x,0,M.z),M.inst==="sousaphone"){const R=new A(new _n(.22,.055,6,14),a);R.position.set(0,.5,.05);const S=new A(new De(.22,.3,10,1,!0),a);S.position.set(.14,.88,.2),S.rotation.x=Math.PI*.42,v.group.add(R,S)}else if(M.inst==="trumpet"){const R=new A(new De(.08,.38,8),a);R.rotation.x=-Math.PI*.48,R.position.set(0,.62,.28),v.group.add(R)}else if(M.inst==="trombone"){const R=new A(new Ct(.025,.055,.58,6),a);R.rotation.x=Math.PI/2,R.position.set(.06,.58,.38),v.group.add(R)}else if(M.inst==="clarinet"){const R=new A(new Ct(.02,.032,.38,6),new Z({color:1710621}));R.rotation.x=Math.PI*.35,R.position.set(0,.55,.22),v.group.add(R)}else if(M.inst==="drum"){const R=new A(new Ct(.22,.22,.26,12),new Z({color:16051936}));R.position.set(0,.42,.24);const S=new A(new _n(.22,.025,5,14),new Z({color:11018790}));S.rotation.x=Math.PI/2,S.position.set(0,.55,.24),v.group.add(R,S)}r.add(v.group),l.push({...v,phase:u*1.15,baseY:0})});const h=Go({shirtColor:9330372,isDress:!0,skinColor:9198140,hatColor:15911244,scale:1.15});h.group.position.set(2.2,0,.25);const p=new qt;p.position.set(.16,.92,.04);const d=new A(new Ct(.015,.015,.55,5),new ve({color:2236962}));d.position.y=-.2;const f=new A(new De(.32,.14,8),new Z({color:2532974,roughness:.6,side:Pe})),_=new A(new _n(.32,.025,5,12),a);_.rotation.x=Math.PI/2,_.position.y=-.06,p.add(d,f,_),h.group.add(p),r.add(h.group),e.add(r);const y=[],g=[{a:[-19,13.6],b:[19,13.6],y:Q.moonwalkY,followShore:!0,count:6,speed:.06},{a:[-7.8,-10.35],b:[7.8,-10.35],y:Q.sidewalkY,count:4,speed:.085},{a:[-18,4.9],b:[18,4.9],y:Q.sidewalkY,count:6,speed:.075},{a:[-5.8,-2.9],b:[5.8,-2.9],y:Q.squareY,count:3,speed:.085},{a:[-20.5,-6.1],b:[-11.5,-6.1],y:Q.sidewalkY,count:3,speed:.09},{a:[19.4,-5.5],b:[19.4,3.2],y:Q.sidewalkY,count:3,speed:.1}];for(const M of g)for(let u=0;u<M.count;u++){const v=Go({shirtColor:o(s),pantsColor:t()>.5?2962494:6115910,skinColor:o(n),hatColor:t()>.55?o([15458501,2761760,13193810]):null,isDress:t()>.6,scale:.96+t()*.18});e.add(v.group),y.push({...v,a:M.a,b:M.b,y:M.y,followShore:!!M.followShore,t:t(),dir:t()>.5?1:-1,speed:M.speed*(.75+t()*.55),phase:t()*Math.PI*2})}const m=[];[[12.3,Q.sidewalkY+.08,2.8,.2],[13.7,Q.sidewalkY+.08,2.85,-.3],[15.1,Q.sidewalkY+.08,2.85,.4],[16.6,Q.sidewalkY+.08,2.8,-.2],[12.4,Q.sidewalkY+.08,.85,.5],[-4.8,Q.squareY,-7.25,Math.PI],[-2.6,Q.squareY,-7.25,Math.PI],[2.6,Q.squareY,-7.25,Math.PI],[4.8,Q.squareY,-7.25,Math.PI],[-4.6,Q.sidewalkY,-11.35,0],[-4.6,Q.sidewalkY,-10.1,Math.PI],[-1.2,Q.moonwalkY,ge(-1.2)-1.25,0],[-.5,Q.moonwalkY,ge(-.5)-1.25,0],[9.4,Q.moonwalkY,ge(9.4)-1.25,0],[10,Q.moonwalkY,ge(10)-1.25,0],[4.8,.14,9.25,Math.PI],[6.1,.14,9.25,Math.PI]].forEach(([M,u,v,R],S)=>{const P=Go({shirtColor:o(s),pantsColor:2830392,skinColor:o(n),hatColor:t()>.65?o([15458501,6041218]):null,isDress:t()>.58,scale:.98+t()*.12});P.group.position.set(M,u,v),P.group.rotation.y=R,e.add(P.group),m.push({...P,phase:S*.9})});const E=[],x=new ve({color:16447212,side:Pe});for(let M=0;M<6;M++){const u=new qt,v=new A(new De(.08,.42,5),x);v.rotation.x=Math.PI/2;const R=new ye(.55,.18),S=new A(R,x);S.geometry.translate(-.27,0,0),S.rotation.x=-Math.PI/2;const P=new A(new ye(.55,.18),x);P.geometry.translate(.27,0,0),P.rotation.x=-Math.PI/2,u.add(v,S,P),e.add(u),E.push({group:u,wingL:S,wingR:P,angle:M/6*Math.PI*2,radX:16+t()*7,radZ:6.5+t()*2.5,y:9.5+t()*4.2,speed:.24+t()*.1,flapSpeed:4.5+t()*1.5,phase:t()*Math.PI*2})}i.add(e);function b(M,u,v=1){const R=4.6*v;for(const S of l)S.group.position.y=S.baseY+Math.abs(Math.sin(u*R+S.phase))*.06*v,S.group.rotation.z=Math.sin(u*R*.5+S.phase)*.08*v,S.armR.rotation.x=-.8+Math.sin(u*R+S.phase)*.25,S.armL.rotation.x=-.7;h.group.position.y=Math.abs(Math.sin(u*R))*.12*v,h.group.rotation.y=Math.sin(u*R*.5)*.45,p.rotation.y+=M*(2.6*v);for(const S of y){S.t+=S.dir*S.speed*M,S.t>1?(S.t=1,S.dir=-1):S.t<0&&(S.t=0,S.dir=1);const P=hn.lerp(S.a[0],S.b[0],S.t);let I=hn.lerp(S.a[1],S.b[1],S.t);S.followShore&&(I=ge(P)-1.9),S.group.position.set(P,S.y+Math.abs(Math.sin(u*8.5+S.phase))*.03,I);const N=(S.b[0]-S.a[0])*S.dir,z=(S.b[1]-S.a[1])*S.dir;S.group.rotation.y=Math.atan2(N,z);const G=Math.sin(u*8.5+S.phase)*.45;S.legL.rotation.x=G,S.legR.rotation.x=-G,S.armL.rotation.x=-G*.7,S.armR.rotation.x=G*.7}for(const S of m)S.armR.rotation.x=-.35+Math.sin(u*2.1+S.phase)*.28,S.head.rotation.y=Math.sin(u*.9+S.phase)*.22;for(const S of E){S.angle+=S.speed*M;const P=Math.cos(S.angle)*S.radX,I=17.5+Math.sin(S.angle)*S.radZ;S.group.position.set(P,S.y+Math.sin(u*1.4+S.phase)*.45,I),S.group.rotation.y=Math.atan2(-Math.sin(S.angle)*S.radX,Math.cos(S.angle)*S.radZ);const N=Math.sin(u*S.flapSpeed+S.phase)*.55;S.wingL.rotation.z=N,S.wingR.rotation.z=-N}}return{group:e,bandWorldPos:new U(0,Q.sidewalkY+1,-10.5),update:b}}function Bx(i,t,{fountainJets:e,cafeSteamOrigin:n,bandWorldPos:s}){const o=gi(4321),r=new qt,a=new Z({color:1843748,roughness:.45,metalness:.78}),l=new ve({color:16769180}),c=[],h=[],p=[[-7.4,Q.sidewalkY,-8.1],[7.4,Q.sidewalkY,-8.1],[-7.4,Q.sidewalkY,2.3],[7.4,Q.sidewalkY,2.3],[-1.4,Q.sidewalkY,-8.1],[1.4,Q.sidewalkY,-8.1],[-4.3,Q.sidewalkY,-10.8],[4.3,Q.sidewalkY,-10.8],[-11.2,Q.sidewalkY,-6.1],[-16.4,Q.sidewalkY,-6.1],[11.4,Q.sidewalkY,-8.2],[16.8,Q.sidewalkY,-8.2],[-18,Q.moonwalkY,ge(-18)-1.3],[-10.5,Q.moonwalkY,ge(-10.5)-1.3],[-3,Q.moonwalkY,ge(-3)-1.3],[4.5,Q.moonwalkY,ge(4.5)-1.3],[12,Q.moonwalkY,ge(12)-1.3],[19.5,Q.moonwalkY,ge(19.5)-1.3],[-12,Q.sidewalkY,4.9],[12,Q.sidewalkY,4.9],[-10,Q.roadY,-22.2],[10,Q.roadY,-22.2]],d=new Jo({map:t.glowSprite,color:16760422,transparent:!0,opacity:.45,blending:cs,depthWrite:!1});p.forEach(([X,lt,H],nt)=>{const ot=new qt,_t=new A(new Ct(.08,.14,.45,7),a);_t.position.y=.22;const ht=new A(new Ct(.036,.055,1.85,6),a);ht.position.y=1.25,ht.castShadow=!0;const Wt=new A(new Ct(.16,.11,.34,6),l);Wt.position.y=2.28;const Gt=new A(new De(.22,.18,6),a);Gt.position.y=2.52,ot.add(_t,ht,Wt,Gt),ot.position.set(X,lt,H),r.add(ot);const V=d.clone(),St=new Wr(V);St.position.set(X,lt+2.28,H),St.scale.setScalar(1.85),r.add(St),c.push({sprite:St,mat:V,phase:nt*.77})});const f=[[0,5.2,-10,16765064,18,1.8],[-14.5,4,-5.2,16758890,15,1.6],[15,3.8,1,16766092,15,1.5],[16.5,4.2,-11.5,16748198,14,1.4],[0,3.6,14.5,16762746,18,1.5],[0,4.2,-2.9,16766617,14,1.2]];for(const[X,lt,H,nt,ot,_t]of f){const ht=new ou(nt,_t,ot,1.8);ht.position.set(X,lt,H),r.add(ht),h.push({light:ht,baseInt:_t})}const _=[],y=58;for(let X=0;X<y;X++){const lt=new Jo({map:t.puffSprite,color:16249577,transparent:!0,opacity:0,depthWrite:!1}),H=new Wr(lt);r.add(H),_.push({sprite:H,mat:lt,life:0,maxLife:1,vx:0,vy:0,vz:0,size0:.4,size1:2,alphaMax:.5})}let g=0;function m(X,{vx:lt=-.3,vy:H=1.1,vz:nt=0,size0:ot=.4,size1:_t=2,maxLife:ht=2.4,alphaMax:Wt=.45,color:Gt=16249577}={}){const V=_[g];g=(g+1)%_.length,V.sprite.position.copy(X),V.vx=lt,V.vy=H,V.vz=nt,V.size0=ot,V.size1=_t,V.life=ht,V.maxLife=ht,V.alphaMax=Wt,V.mat.color.setHex(Gt)}const w=new ve({color:16770726,transparent:!0,opacity:0,side:Pe,depthWrite:!1}),E=new A(new mr(.55,.64,48),w);E.rotation.x=-Math.PI/2,r.add(E);let x=0;const b=new Be(.055,5,4),M=new ve({color:14677493,transparent:!0,opacity:.8}),u=[];for(const X of e)for(let lt=0;lt<14;lt++){const H=new A(b,M);r.add(H),u.push({mesh:H,origin:X.clone(),angle:lt/14*Math.PI*2,phase:o(),speed:.9+o()*.4})}const v=64,R=new Float32Array(v*3),S=[];for(let X=0;X<v;X++){const lt=-22+o()*44,H=-18+o()*32,nt=.8+o()*4.5;R[X*3]=lt,R[X*3+1]=nt,R[X*3+2]=H,S.push({bx:lt,by:nt,bz:H,phase:o()*Math.PI*2,spd:.7+o()*.9})}const P=new Me;P.setAttribute("position",new Un(R,3));const I=new ml({color:16770155,map:t.glowSprite,size:.52,transparent:!0,opacity:0,blending:cs,depthWrite:!1}),N=new Gh(P,I);r.add(N);const z=12,G=[],j=new Jo({map:t.glowSprite,color:16766314,transparent:!0,opacity:.75,blending:cs,depthWrite:!1});for(let X=0;X<z;X++){const lt=j.clone(),H=new Wr(lt);r.add(H),G.push({sprite:H,mat:lt,phase:X/z*Math.PI*2,ox:(o()-.5)*3.2,oz:(o()-.5)*.8,speed:.4+o()*.25})}const B=new qt,st=[],J=new ve({map:t.puffSprite,color:15130840,transparent:!0,opacity:.22,depthWrite:!1});for(const X of[-1,1])for(let lt=0;lt<6;lt++){const H=J.clone(),nt=9+o()*5,ot=new A(new ye(nt,nt*.7),H),_t=X*(31+(o()-.3)*3.2),ht=1.6+o()*3.8,Wt=18+o()*9.5;ot.position.set(_t,ht,Wt),B.add(ot),st.push({mesh:ot,mat:H,baseX:_t,baseY:ht,phase:o()*Math.PI*2,op:.3+o()*.22,isEdge:!0})}for(let X=0;X<10;X++){const lt=J.clone(),H=7+o()*6,nt=new A(new ye(H*1.5,H*.55),lt),ot=-26+o()*52,_t=Q.waterY+1+o()*1.2,ht=16.5+o()*9.5;nt.position.set(ot,_t,ht),B.add(nt),st.push({mesh:nt,mat:lt,baseX:ot,baseY:_t,phase:o()*Math.PI*2,op:.14+o()*.12,isEdge:!1})}r.add(B);const W=240,ct=new ye(.18,.11),ut=[ue.mardiPurple,ue.mardiGreen,ue.mardiGold],Ft=[];for(let X=0;X<W;X++){const lt=new ve({color:ut[X%3],side:Pe}),H=new A(ct,lt);H.visible=!1,r.add(H),Ft.push({mesh:H,vx:0,vy:0,vz:0,rx:0,ry:0,life:0})}let q=!0,pt=0,wt=0,At=0;function yt(X){x=1.6,E.position.copy(X);for(let lt=0;lt<8;lt++)m(X,{vx:-.4+(o()-.5)*.8,vy:2.2+o()*1.4,vz:(o()-.5)*.8,size0:.55,size1:3.4,maxLife:2.8,alphaMax:.78})}function Lt(){pt=6;for(const X of Ft)X.mesh.visible=!0,X.mesh.position.set((o()-.5)*26,7.5+o()*7,-11+o()*19),X.vx=(o()-.5)*2.2,X.vy=-1.6-o()*1.6,X.vz=(o()-.5)*2.2,X.rx=o()*6,X.ry=o()*6,X.life=4.5+o()*2.5}function Mt(X){q=X}function at(X,lt,H,nt,ot,_t){const ht=nt.lampIntensity;for(const V of c){const St=.88+.12*Math.sin(lt*7.2+V.phase);V.mat.opacity=Math.max(.06,ht*.62*St),V.sprite.scale.setScalar(1.25+ht*1.1*St)}for(const V of h)V.light.intensity=V.baseInt*(.15+ht*2.4);if(wt+=X,wt>.22&&ot){wt=0;for(const V of ot)Math.abs(V.x)<32.5&&m(V,{vx:-.95+(o()-.5)*.25,vy:.95+o()*.35,vz:(o()-.5)*.2,size0:.45,size1:2.35,maxLife:2.8,alphaMax:.44})}At+=X,At>.55&&(At=0,m(n,{vx:.18+(o()-.5)*.12,vy:.55+o()*.2,vz:(o()-.5)*.12,size0:.22,size1:.95,maxLife:2,alphaMax:.26}));for(const V of _)if(V.life>0){V.life-=X;const St=1-Math.max(0,V.life/V.maxLife);V.sprite.position.x+=V.vx*X,V.sprite.position.y+=V.vy*X,V.sprite.position.z+=V.vz*X;const Rt=hn.lerp(V.size0,V.size1,St);V.sprite.scale.setScalar(Rt),V.mat.opacity=V.alphaMax*Math.sin(St*Math.PI)*(1-St*.45)}else V.mat.opacity=0;if(x>0){x-=X;const V=1-Math.max(0,x/1.6);E.scale.setScalar(1+V*7.5),w.opacity=(1-V)*(1-V)*.58,_t&&E.position.set(_t.x+1.5,_t.y+3.2,_t.z)}else w.opacity=0;for(const V of u){const St=(lt*V.speed+V.phase)%1,Rt=St*.62,F=St*1.1-St*St*1.85;V.mesh.position.set(V.origin.x+Math.cos(V.angle)*Rt,V.origin.y+F,V.origin.z+Math.sin(V.angle)*Rt)}const Wt=hn.clamp((ht-.32)*1.4,0,.9);if(I.opacity=Wt,Wt>.01){const V=P.attributes.position;for(let St=0;St<v;St++){const Rt=S[St];V.setXYZ(St,Rt.bx+Math.sin(lt*Rt.spd+Rt.phase)*.85,Rt.by+Math.cos(lt*Rt.spd*1.3+Rt.phase)*.45,Rt.bz+Math.cos(lt*Rt.spd*.8+Rt.phase)*.75)}V.needsUpdate=!0}const Gt=pt>0?1.55:1;for(const V of G){const St=(lt*V.speed*Gt+V.phase)%1;V.sprite.position.set(s.x+V.ox+Math.sin(lt*2+V.phase)*.25,s.y+St*2.4,s.z+V.oz),V.sprite.scale.setScalar(.24+(pt>0?.14:0)),V.mat.opacity=Math.sin(St*Math.PI)*(.28+ht*.45+(pt>0?.3:0))}for(const V of st)V.mesh.quaternion.copy(H.quaternion),V.mat.color.copy(nt.cloudTint),V.isEdge?(V.mat.opacity=V.op*(q?.88:.42),V.mesh.position.x=V.baseX+Math.sin(lt*.28+V.phase)*.9):(V.mat.opacity=q?V.op*nt.mistOpacity:0,V.mesh.position.x+=X*.9,V.mesh.position.x>30&&(V.mesh.position.x=-30));pt>0&&(pt=Math.max(0,pt-X));for(const V of Ft)V.life>0&&(V.life-=X,V.mesh.position.x+=(V.vx+Math.sin(lt*3.5+V.rx)*.85)*X,V.mesh.position.y+=V.vy*X,V.mesh.position.z+=(V.vz+Math.cos(lt*2.8+V.ry)*.6)*X,V.mesh.rotation.x+=X*4.5,V.mesh.rotation.y+=X*3.2,V.mesh.position.y<Q.sidewalkY+.05&&(V.mesh.position.y=Q.sidewalkY+.05,V.vy=0,V.vx*=.9,V.vz*=.9),V.life<=0&&(V.mesh.visible=!1))}return i.add(r),{group:r,triggerWhistle:yt,triggerMardiGras:Lt,setMistEnabled:Mt,getJazzBoost:()=>pt>0?1.55:1,update:at}}function zx(){let i=null,t=!1,e=null;function n(){if(!i){const a=window.AudioContext||window.webkitAudioContext;if(!a)return null;i=new a;const l=i.sampleRate*2,c=i.createBuffer(1,l,i.sampleRate),h=c.getChannelData(0);let p=0;for(let _=0;_<l;_++){const y=Math.random()*2-1;h[_]=(p+.02*y)/1.02,p=h[_],h[_]*=2.4}const d=i.createBufferSource();d.buffer=c,d.loop=!0;const f=i.createBiquadFilter();f.type="lowpass",f.frequency.value=340,e=i.createGain(),e.gain.value=0,d.connect(f).connect(e).connect(i.destination),d.start()}return i.state==="suspended"&&i.resume(),i}function s(a){if(t=a,a){const l=n();l&&e&&(e.gain.cancelScheduledValues(l.currentTime),e.gain.setTargetAtTime(.08,l.currentTime,.35))}else i&&e&&(e.gain.cancelScheduledValues(i.currentTime),e.gain.setTargetAtTime(0,i.currentTime,.25))}function o(){if(!t)return;const a=n();if(!a)return;const l=a.currentTime;[220,277.18,329.63].forEach((h,p)=>{const d=a.createOscillator();d.type="triangle",d.frequency.setValueAtTime(h*.985,l),d.frequency.linearRampToValueAtTime(h,l+.14),d.frequency.linearRampToValueAtTime(h*.98,l+1.45);const f=a.createGain();f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(p===0?.075:.05,l+.15),f.gain.exponentialRampToValueAtTime(1e-4,l+1.55);const _=a.createBiquadFilter();_.type="lowpass",_.frequency.value=980,d.connect(_).connect(f).connect(a.destination),d.start(l),d.stop(l+1.65)})}function r(){if(!t)return;const a=n();if(!a)return;const l=a.currentTime;[261.63,329.63,392,466.16,587.33].forEach((h,p)=>{const d=a.createOscillator();d.type="sawtooth",d.frequency.value=h;const f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=1100;const _=a.createGain(),y=l+p*.06;_.gain.setValueAtTime(1e-4,y),_.gain.exponentialRampToValueAtTime(.028,y+.08),_.gain.exponentialRampToValueAtTime(1e-4,y+1.2),d.connect(f).connect(_).connect(a.destination),d.start(y),d.stop(y+1.25)})}return{setEnabled:s,isEnabled:()=>t,playWhistle:o,playJazzFlourish:r}}const tn={morning:{label:"Bayou Morning",skyTop:new vt("#5a98cc"),skyHorizon:new vt("#ecdcc8"),skyBottom:new vt("#3a3533"),sunColor:new vt("#fff0cf"),sunDir:new U(.55,.72,.42).normalize(),sunInt:2.05,sunGlow:.35,hemiSky:new vt("#b6d8f2"),hemiGround:new vt("#6b5e4d"),hemiInt:.92,rimColor:new vt("#ffe6bc"),rimInt:.42,tableColor:new vt("#3b3634"),waterShallow:new vt("#47786e"),waterDeep:new vt("#1d4446"),cloudTint:new vt("#fff4e6"),cloudOpacity:.7,mistOpacity:.65,lampIntensity:.08,windowEmissive:.06,starOpacity:0,exposure:.92,bloomStrength:.06,fogDensity:.0068},golden:{label:"Golden Hour",skyTop:new vt("#2c4670"),skyHorizon:new vt("#e39c5f"),skyBottom:new vt("#1e1718"),sunColor:new vt("#ffbe70"),sunDir:new U(-.68,.36,.62).normalize(),sunInt:2.35,sunGlow:.75,hemiSky:new vt("#b69790"),hemiGround:new vt("#4a352c"),hemiInt:.74,rimColor:new vt("#ff9a59"),rimInt:.65,tableColor:new vt("#241c1a"),waterShallow:new vt("#476359"),waterDeep:new vt("#1b3336"),cloudTint:new vt("#ffc994"),cloudOpacity:.72,mistOpacity:.42,lampIntensity:.58,windowEmissive:.68,starOpacity:.08,exposure:.94,bloomStrength:.16,fogDensity:.0074},twilight:{label:"Blue Hour Twilight",skyTop:new vt("#16203d"),skyHorizon:new vt("#8c516b"),skyBottom:new vt("#100e17"),sunColor:new vt("#ff9470"),sunDir:new U(-.8,.16,-.35).normalize(),sunInt:1.05,sunGlow:.62,hemiSky:new vt("#53618c"),hemiGround:new vt("#281f2c"),hemiInt:.58,rimColor:new vt("#7ca3e6"),rimInt:.62,tableColor:new vt("#191520"),waterShallow:new vt("#283f47"),waterDeep:new vt("#122029"),cloudTint:new vt("#a87c96"),cloudOpacity:.48,mistOpacity:.52,lampIntensity:.95,windowEmissive:1.25,starOpacity:.68,exposure:.98,bloomStrength:.28,fogDensity:.0076},night:{label:"Lantern Jazz Night",skyTop:new vt("#070c1a"),skyHorizon:new vt("#1c2440"),skyBottom:new vt("#06070c"),sunColor:new vt("#8fb2e8"),sunDir:new U(.45,.68,-.58).normalize(),sunInt:.65,sunGlow:.28,hemiSky:new vt("#283654"),hemiGround:new vt("#1c1613"),hemiInt:.36,rimColor:new vt("#5c7dbf"),rimInt:.46,tableColor:new vt("#0f111b"),waterShallow:new vt("#162830"),waterDeep:new vt("#0a141c"),cloudTint:new vt("#343f60"),cloudOpacity:.28,mistOpacity:.58,lampIntensity:1.22,windowEmissive:1.55,starOpacity:1,exposure:1.02,bloomStrength:.36,fogDensity:.0076}};function yu(i){return{skyTop:i.skyTop.clone(),skyHorizon:i.skyHorizon.clone(),skyBottom:i.skyBottom.clone(),sunColor:i.sunColor.clone(),sunDir:i.sunDir.clone(),sunInt:i.sunInt,sunGlow:i.sunGlow,hemiSky:i.hemiSky.clone(),hemiGround:i.hemiGround.clone(),hemiInt:i.hemiInt,rimColor:i.rimColor.clone(),rimInt:i.rimInt,tableColor:i.tableColor.clone(),waterShallow:i.waterShallow.clone(),waterDeep:i.waterDeep.clone(),cloudTint:i.cloudTint.clone(),cloudOpacity:i.cloudOpacity,mistOpacity:i.mistOpacity,lampIntensity:i.lampIntensity,windowEmissive:i.windowEmissive,starOpacity:i.starOpacity,exposure:i.exposure,bloomStrength:i.bloomStrength,fogDensity:i.fogDensity}}function kx(i,t,e){i.skyTop.lerp(t.skyTop,e),i.skyHorizon.lerp(t.skyHorizon,e),i.skyBottom.lerp(t.skyBottom,e),i.sunColor.lerp(t.sunColor,e),i.sunDir.lerp(t.sunDir,e).normalize(),i.hemiSky.lerp(t.hemiSky,e),i.hemiGround.lerp(t.hemiGround,e),i.rimColor.lerp(t.rimColor,e),i.tableColor.lerp(t.tableColor,e),i.waterShallow.lerp(t.waterShallow,e),i.waterDeep.lerp(t.waterDeep,e),i.cloudTint.lerp(t.cloudTint,e);for(const n of["sunInt","sunGlow","hemiInt","rimInt","cloudOpacity","mistOpacity","lampIntensity","windowEmissive","starOpacity","exposure","bloomStrength","fogDensity"])i[n]=hn.lerp(i[n],t[n],e)}const Al={overview:{pos:new U(16,30,74),target:new U(0,0,.5)},cathedral:{pos:new U(6.2,10.2,4.8),target:new U(0,4.8,-13.5)},steamboat:{pos:new U(10.5,7.2,36.5),target:new U(-2.5,1.8,22)},cafe:{pos:new U(9,5.8,10.8),target:new U(15.2,1.5,.8)},royal:{pos:new U(-8.2,6.8,-.5),target:new U(-16.5,2.2,-7.2)},streetcar:{pos:new U(14,5.2,18.8),target:new U(2.5,1.2,10.2)}},Gx=document.getElementById("canvas-root"),xn=new Z_({antialias:!0,powerPreference:"high-performance"});xn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));xn.setSize(window.innerWidth,window.innerHeight);xn.shadowMap.enabled=!0;xn.shadowMap.type=xh;xn.toneMapping=fr;xn.toneMappingExposure=tn.golden.exposure;xn.localClippingEnabled=!0;Gx.appendChild(xn.domElement);const Xe=new Oh;Xe.background=new vt("#181318");Xe.fog=new dl("#352a2c",tn.golden.fogDensity);const Hx=new to(xn),Vx=Hx.fromScene(new cx,.04);Xe.environment=Vx.texture;Xe.environmentIntensity=.28;const yn=new Sn(38,window.innerWidth/window.innerHeight,.5,420);yn.position.copy(Al.overview.pos);const Oe=new K_(yn,xn.domElement);Oe.target.copy(Al.overview.target);Oe.enableDamping=!0;Oe.dampingFactor=.065;Oe.minDistance=7;Oe.maxDistance=115;Oe.maxPolarAngle=Math.PI*.485;Oe.minPolarAngle=.14;Oe.autoRotate=!1;Oe.autoRotateSpeed=.65;Oe.update();const fi=new mx(xn);fi.addPass(new gx(Xe,yn));const Rl=new _s(new gt(window.innerWidth,window.innerHeight),tn.golden.bloomStrength,.38,1.06);fi.addPass(Rl);fi.addPass(new xx);const Qo=new Vf(tn.golden.hemiSky,tn.golden.hemiGround,tn.golden.hemiInt);Xe.add(Qo);const an=new ru(tn.golden.sunColor,tn.golden.sunInt);an.position.copy(tn.golden.sunDir).multiplyScalar(55);an.castShadow=!0;an.shadow.mapSize.set(2048,2048);an.shadow.camera.near=8;an.shadow.camera.far=145;an.shadow.camera.left=-46;an.shadow.camera.right=46;an.shadow.camera.top=42;an.shadow.camera.bottom=-42;an.shadow.bias=-5e-4;an.shadow.normalBias=.04;Xe.add(an);const hr=new ru(tn.golden.rimColor,tn.golden.rimInt);hr.position.set(42,24,-44);Xe.add(hr);const Wx=[new Pn(new U(1,0,0),Q.halfW-.1),new Pn(new U(-1,0,0),Q.halfW-.1)],bu=[];function Cl(i,t=1){bu.push({mat:i,boost:t})}const ys=Sx(),Xx=wx(Xe,ys),Yx=yx(Xe);bx(Xe,ys);const Eu=Ax(Xe,ys,Cl),Tu=Px(Xe,ys,Cl),qx=Lx(Xe),Ci=Ox(Xe,ys,Wx,Cl),Au=Fx(Xe),eo=Bx(Xe,ys,{fountainJets:Eu.fountainJets,cafeSteamOrigin:Tu.cafeSteamOrigin,bandWorldPos:Au.bandWorldPos}),ur=zx();let Ru="golden";const Fe=yu(tn.golden);let Ya=tn.golden,on=null;function Cu(i,t=!1){const e=Al[i];if(!e)return;let n=e.pos.clone(),s=e.target.clone();if(i==="steamboat"){const o=Ci.getBoatPos();s.set(o.x,o.y+1.8,o.z),n.set(o.x+11.5,o.y+7.2,o.z+15)}t?(yn.position.copy(n),Oe.target.copy(s),Oe.update(),on=null):on={startPos:yn.position.clone(),startTarget:Oe.target.clone(),endPos:n,endTarget:s,t:0,dur:1.25},document.querySelectorAll("[data-cam]").forEach(o=>o.classList.toggle("active",o.dataset.cam===i))}Oe.addEventListener("start",()=>{on=null});function as(i,t=!1){tn[i]&&(Ru=i,Ya=tn[i],t&&Object.assign(Fe,yu(Ya)),document.querySelectorAll("[data-mood]").forEach(e=>e.classList.toggle("active",e.dataset.mood===i)))}const ea=document.getElementById("toast");let mh=null;function xr(i){ea.textContent=i,ea.classList.add("visible"),clearTimeout(mh),mh=setTimeout(()=>ea.classList.remove("visible"),2400)}function Pl(){eo.triggerWhistle(Ci.getWhistlePos()),ur.playWhistle(),xr("Toot-toot! Steamboat Natchez whistle")}function Ll(){eo.triggerMardiGras(),ur.playJazzFlourish(),xr("Laissez les bons temps rouler!")}document.querySelectorAll("[data-mood]").forEach(i=>{i.addEventListener("click",()=>{as(i.dataset.mood),xr(tn[i.dataset.mood].label)})});document.querySelectorAll("[data-cam]").forEach(i=>{i.addEventListener("click",()=>Cu(i.dataset.cam))});document.getElementById("btn-whistle").addEventListener("click",Pl);document.getElementById("btn-mardi").addEventListener("click",Ll);const na=document.getElementById("btn-mist");na.addEventListener("click",()=>{const i=!na.classList.contains("active");na.classList.toggle("active",i),eo.setMistEnabled(i)});const gh=document.getElementById("btn-orbit");gh.addEventListener("click",()=>{Oe.autoRotate=!Oe.autoRotate,gh.classList.toggle("active",Oe.autoRotate)});const _h=document.getElementById("btn-sound");_h.addEventListener("click",()=>{const i=!ur.isEnabled();ur.setEnabled(i),_h.classList.toggle("active",i),xr(i?"Ambient river sound on":"Ambient sound muted")});const Pu=document.getElementById("btn-show-hud");function Il(){const i=document.body.classList.toggle("hud-hidden");Pu.classList.toggle("hidden",!i)}document.getElementById("btn-hud").addEventListener("click",Il);Pu.addEventListener("click",Il);window.addEventListener("keydown",i=>{i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA"||(i.code==="Space"?(i.preventDefault(),Pl()):i.key==="1"?as("morning"):i.key==="2"?as("golden"):i.key==="3"?as("twilight"):i.key==="4"?as("night"):i.key==="m"||i.key==="M"?Ll():(i.key==="h"||i.key==="H")&&Il())});window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight;yn.aspect=i/t,yn.updateProjectionMatrix(),xn.setSize(i,t),fi.setSize(i,t),Rl.setSize(i,t)});const Zx=new Jf;let Jn=0;function Dl(i){Jn+=i,kx(Fe,Ya,Math.min(1,i*3)),Qo.color.copy(Fe.hemiSky),Qo.groundColor.copy(Fe.hemiGround),Qo.intensity=Fe.hemiInt,an.color.copy(Fe.sunColor),an.intensity=Fe.sunInt,an.position.copy(Fe.sunDir).multiplyScalar(55),hr.color.copy(Fe.rimColor),hr.intensity=Fe.rimInt*.85,xn.toneMappingExposure=Fe.exposure,Rl.strength=Fe.bloomStrength,Xe.fog.density=Fe.fogDensity,Xe.fog.color.copy(Fe.skyHorizon).lerp(Fe.tableColor,.35);for(const t of bu)t.mat.emissiveIntensity=Fe.windowEmissive*t.boost;if(on){on.t=Math.min(1,on.t+i/on.dur);const t=1-Math.pow(1-on.t,3);yn.position.lerpVectors(on.startPos,on.endPos,t),Oe.target.lerpVectors(on.startTarget,on.endTarget,t),on.t>=1&&(on=null)}Oe.update(),Xx.update(i,Jn,yn,Fe),Ci.update(i,Jn,Fe),Yx.update(Jn,Ci.getBoatPos(),Fe),Eu.update(Jn),Tu.update(Jn,Fe),qx.update(Jn),Au.update(i,Jn,eo.getJazzBoost()),eo.update(i,Jn,yn,Fe,Ci.getStackPositions(),Ci.getBoatPos())}function Lu(){requestAnimationFrame(Lu);const i=Math.min(Zx.getDelta(),.05);Dl(i),fi.render()}Dl(.016);fi.render();requestAnimationFrame(()=>{document.getElementById("loader").classList.add("hidden")});Lu();window.__cityApp={setMood:as,flyTo:Cu,blowWhistle:Pl,triggerMardiGras:Ll,setCamera(i,t){on=null,yn.position.set(i[0],i[1],i[2]),Oe.target.set(t[0],t[1],t[2]),Oe.update(),fi.render()},step(i){const t=Math.max(1,Math.round(i/.05));for(let e=0;e<t;e++)Dl(i/t);fi.render()},getState:()=>({mood:Ru,boatPos:Ci.getBoatPos().toArray(),camera:yn.position.toArray(),target:Oe.target.toArray()})};
