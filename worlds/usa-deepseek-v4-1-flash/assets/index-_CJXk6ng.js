(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const xc="180",vs={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bh=0,Yc=1,kh=2,wl=1,Tl=2,Qn=3,Ti=0,Qe=1,Oe=2,si=0,Ms=1,Hn=2,Zc=3,Kc=4,Gh=5,Fi=100,Hh=101,Vh=102,Wh=103,Xh=104,qh=200,Yh=201,Zh=202,Kh=203,_r=204,vr=205,jh=206,Jh=207,$h=208,Qh=209,tu=210,eu=211,nu=212,iu=213,su=214,Mr=0,yr=1,br=2,bs=3,Sr=4,wr=5,Tr=6,Er=7,El=0,au=1,ou=2,wi=0,Al=1,Rl=2,Cl=3,_c=4,Pl=5,Dl=6,Ll=7,Il=300,Ss=301,ws=302,Ar=303,Rr=304,yo=306,lo=1e3,zi=1001,Cr=1002,yn=1003,ru=1004,xa=1005,zn=1006,Co=1007,Bi=1008,Vn=1009,Ul=1010,Nl=1011,Js=1012,vc=1013,Hi=1014,ti=1015,Gn=1016,Mc=1017,yc=1018,$s=1020,Fl=35902,Ol=35899,zl=1021,Bl=1022,In=1023,Qs=1026,ta=1027,kl=1028,bc=1029,Gl=1030,Sc=1031,wc=1033,no=33776,io=33777,so=33778,ao=33779,Pr=35840,Dr=35841,Lr=35842,Ir=35843,Ur=36196,Nr=37492,Fr=37496,Or=37808,zr=37809,Br=37810,kr=37811,Gr=37812,Hr=37813,Vr=37814,Wr=37815,Xr=37816,qr=37817,Yr=37818,Zr=37819,Kr=37820,jr=37821,Jr=36492,$r=36494,Qr=36495,tc=36283,ec=36284,nc=36285,ic=36286,cu=3200,lu=3201,Hl=0,hu=1,yi="",an="srgb",Ts="srgb-linear",ho="linear",de="srgb",Ki=7680,jc=519,uu=512,fu=513,du=514,Vl=515,pu=516,mu=517,gu=518,xu=519,sc=35044,Xs=35048,Jc="300 es",Bn=2e3,uo=2001;class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oo=Math.PI/180,ac=180/Math.PI;function ai(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function _u(n,t){return(n%t+t)%t}function Po(n,t,e){return(1-e)*n+e*t}function Fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const vu={DEG2RAD:oo};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*s+t.x,this.y=a*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,o,r){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=a[o+0],m=a[o+1],p=a[o+2],x=a[o+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(r===1){t[e+0]=f,t[e+1]=m,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==m||h!==p){let g=1-r;const d=c*f+l*m+h*p+u*x,v=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const A=Math.sqrt(M),R=Math.atan2(A,d*v);g=Math.sin(g*R)/A,r=Math.sin(r*R)/A}const y=r*v;if(c=c*g+f*y,l=l*g+m*y,h=h*g+p*y,u=u*g+x*y,g===1-r){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,a,o){const r=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=a[o],f=a[o+1],m=a[o+2],p=a[o+3];return t[e]=r*p+h*u+c*m-l*f,t[e+1]=c*p+h*f+l*u-r*m,t[e+2]=l*p+h*m+r*f-c*u,t[e+3]=h*p-r*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,c=Math.sin,l=r(i/2),h=r(s/2),u=r(a/2),f=c(i/2),m=c(s/2),p=c(a/2);switch(o){case"XYZ":this._x=f*h*u+l*m*p,this._y=l*m*u-f*h*p,this._z=l*h*p+f*m*u,this._w=l*h*u-f*m*p;break;case"YXZ":this._x=f*h*u+l*m*p,this._y=l*m*u-f*h*p,this._z=l*h*p-f*m*u,this._w=l*h*u+f*m*p;break;case"ZXY":this._x=f*h*u-l*m*p,this._y=l*m*u+f*h*p,this._z=l*h*p+f*m*u,this._w=l*h*u-f*m*p;break;case"ZYX":this._x=f*h*u-l*m*p,this._y=l*m*u+f*h*p,this._z=l*h*p-f*m*u,this._w=l*h*u+f*m*p;break;case"YZX":this._x=f*h*u+l*m*p,this._y=l*m*u+f*h*p,this._z=l*h*p-f*m*u,this._w=l*h*u-f*m*p;break;case"XZY":this._x=f*h*u-l*m*p,this._y=l*m*u-f*h*p,this._z=l*h*p+f*m*u,this._w=l*h*u+f*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],o=e[1],r=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+r+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(a-l)*m,this._z=(o-s)*m}else if(i>r&&i>u){const m=2*Math.sqrt(1+i-r-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(a+l)/m}else if(r>u){const m=2*Math.sqrt(1+r-i-u);this._w=(a-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+u-i-r);this._w=(o-s)/m,this._x=(a+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,o=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*r+s*l-a*c,this._y=s*h+o*c+a*r-i*l,this._z=a*h+o*l+i*c-s*r,this._w=o*h-i*r-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+i*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;const c=1-r*r;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,r),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,i=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,o=t.y,r=t.z,c=t.w,l=2*(o*s-r*i),h=2*(r*e-a*s),u=2*(a*i-o*e);return this.x=e+c*l+o*u-r*h,this.y=i+c*h+r*l-a*u,this.z=s+c*u+a*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,o=e.x,r=e.y,c=e.z;return this.x=s*c-a*r,this.y=a*o-i*c,this.z=i*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Do=new z,$c=new hi;class te{constructor(t,e,i,s,a,o,r,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,c,l)}set(t,e,i,s,a,o,r,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],p=i[8],x=s[0],g=s[3],d=s[6],v=s[1],M=s[4],y=s[7],A=s[2],R=s[5],E=s[8];return a[0]=o*x+r*v+c*A,a[3]=o*g+r*M+c*R,a[6]=o*d+r*y+c*E,a[1]=l*x+h*v+u*A,a[4]=l*g+h*M+u*R,a[7]=l*d+h*y+u*E,a[2]=f*x+m*v+p*A,a[5]=f*g+m*M+p*R,a[8]=f*d+m*y+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*r*l-i*a*h+i*r*c+s*a*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],c=t[6],l=t[7],h=t[8],u=h*o-r*l,f=r*c-h*a,m=l*a-o*c,p=e*u+i*f+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(r*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*a-r*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,o,r){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*o+l*r)+o+t,-s*l,s*c,-s*(-l*o+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new te;function Wl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mu(){const n=fo("canvas");return n.style.display="block",n}const Qc={};function ea(n){n in Qc||(Qc[n]=!0,console.warn(n))}function yu(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const t0=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bu(){const n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===de&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:t0,fromXYZ:e0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:de,toXYZ:t0,fromXYZ:e0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const oe=bu();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class Su{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ji===void 0&&(ji=fo("canvas")),ji.width=t.width,ji.height=t.height;const s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=oi(a[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wu=0;class Tc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Io(s[o].image)):a.push(Io(s[o]))}else a=Io(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function Io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Su.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tu=0;const Uo=new z;class tn extends qi{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=zi,s=zi,a=zn,o=Bi,r=In,c=Vn,l=tn.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ai(),this.name="",this.source=new Tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Il;tn.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],p=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,y=(m+1)/2,A=(d+1)/2,R=(h+f)/4,E=(u+x)/4,I=(p+g)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=R/i,a=E/i):y>A?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=R/s,a=I/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=E/a,s=I/a),this.set(i,s,a,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Eu extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:i.depth},a=new tn(s);this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Eu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xl extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Au extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ha{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(a,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),va.subVectors(this.max,Os),Ji.subVectors(t.a,Os),$i.subVectors(t.b,Os),Qi.subVectors(t.c,Os),fi.subVectors($i,Ji),di.subVectors(Qi,$i),Ci.subVectors(Ji,Qi);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Ci.z,Ci.y,fi.z,0,-fi.x,di.z,0,-di.x,Ci.z,0,-Ci.x,-fi.y,fi.x,0,-di.y,di.x,0,-Ci.y,Ci.x,0];return!No(e,Ji,$i,Qi,va)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Ji,$i,Qi,va))?!1:(Ma.crossVectors(fi,di),e=[Ma.x,Ma.y,Ma.z],No(e,Ji,$i,Qi,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new z,new z,new z,new z,new z,new z,new z,new z],En=new z,_a=new ha,Ji=new z,$i=new z,Qi=new z,fi=new z,di=new z,Ci=new z,Os=new z,va=new z,Ma=new z,Pi=new z;function No(n,t,e,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){Pi.fromArray(n,a);const r=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=t.dot(Pi),l=e.dot(Pi),h=i.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const Ru=new ha,zs=new z,Fo=new z;class Ls{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ru.setFromPoints(t).getCenter(i);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Fo)),this.expandByPoint(zs.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new z,Oo=new z,ya=new z,pi=new z,zo=new z,ba=new z,Bo=new z;class bo{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oo.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Oo);const a=t.distanceTo(e)*.5,o=-this.direction.dot(ya),r=pi.dot(this.direction),c=-pi.dot(ya),l=pi.lengthSq(),h=Math.abs(1-o*o);let u,f,m,p;if(h>0)if(u=o*c-r,f=o*r-c,p=a*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,m=u*(u+o*f+2*r)+f*(o*u+f+2*c)+l}else f=a,u=Math.max(0,-(o*f+r)),m=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(o*f+r)),m=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*a+r)),f=u>0?-a:Math.min(Math.max(-a,-c),a),m=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-a,-c),a),m=f*(f+2*c)+l):(u=Math.max(0,-(o*a+r)),f=u>0?a:Math.min(Math.max(-a,-c),a),m=-u*u+f*(f+2*c)+l);else f=o>0?-a:a,u=Math.max(0,-(o*f+r)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oo).addScaledVector(ya,f),m}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=i-o,c=i+o;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,o,r,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),u>=0?(r=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(r=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||r>s)||((r>i||i!==i)&&(i=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,s,a){zo.subVectors(e,t),ba.subVectors(i,t),Bo.crossVectors(zo,ba);let o=this.direction.dot(Bo),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;pi.subVectors(this.origin,t);const c=r*this.direction.dot(ba.crossVectors(pi,ba));if(c<0)return null;const l=r*this.direction.dot(zo.cross(pi));if(l<0||c+l>o)return null;const h=-r*pi.dot(Bo);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,i,s,a,o,r,c,l,h,u,f,m,p,x,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,c,l,h,u,f,m,p,x,g)}set(t,e,i,s,a,o,r,c,l,h,u,f,m,p,x,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=a,d[5]=o,d[9]=r,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=p,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),a=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,o=Math.cos(i),r=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=o*h,m=o*u,p=r*h,x=r*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+p*l,e[5]=f-x*l,e[9]=-r*c,e[2]=x-f*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,m=c*u,p=l*h,x=l*u;e[0]=f+x*r,e[4]=p*r-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-r,e[2]=m*r-p,e[6]=x+f*r,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,m=c*u,p=l*h,x=l*u;e[0]=f-x*r,e[4]=-o*u,e[8]=p+m*r,e[1]=m+p*r,e[5]=o*h,e[9]=x-f*r,e[2]=-o*l,e[6]=r,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,m=o*u,p=r*h,x=r*u;e[0]=c*h,e[4]=p*l-m,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=m*l-p,e[2]=-l,e[6]=r*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*l,p=r*c,x=r*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+m,e[1]=u,e[5]=o*h,e[9]=-r*h,e[2]=-l*h,e[6]=m*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,m=o*l,p=r*c,x=r*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=m*u-p,e[2]=p*u-m,e[6]=r*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Pu)}lookAt(t,e,i){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),mi.crossVectors(i,ln),mi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),mi.crossVectors(i,ln)),mi.normalize(),Sa.crossVectors(ln,mi),s[0]=mi.x,s[4]=Sa.x,s[8]=ln.x,s[1]=mi.y,s[5]=Sa.y,s[9]=ln.y,s[2]=mi.z,s[6]=Sa.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],p=i[2],x=i[6],g=i[10],d=i[14],v=i[3],M=i[7],y=i[11],A=i[15],R=s[0],E=s[4],I=s[8],b=s[12],_=s[1],w=s[5],P=s[9],U=s[13],C=s[2],D=s[6],F=s[10],j=s[14],H=s[3],lt=s[7],ot=s[11],_t=s[15];return a[0]=o*R+r*_+c*C+l*H,a[4]=o*E+r*w+c*D+l*lt,a[8]=o*I+r*P+c*F+l*ot,a[12]=o*b+r*U+c*j+l*_t,a[1]=h*R+u*_+f*C+m*H,a[5]=h*E+u*w+f*D+m*lt,a[9]=h*I+u*P+f*F+m*ot,a[13]=h*b+u*U+f*j+m*_t,a[2]=p*R+x*_+g*C+d*H,a[6]=p*E+x*w+g*D+d*lt,a[10]=p*I+x*P+g*F+d*ot,a[14]=p*b+x*U+g*j+d*_t,a[3]=v*R+M*_+y*C+A*H,a[7]=v*E+M*w+y*D+A*lt,a[11]=v*I+M*P+y*F+A*ot,a[15]=v*b+M*U+y*j+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],o=t[1],r=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],p=t[3],x=t[7],g=t[11],d=t[15];return p*(+a*c*u-s*l*u-a*r*f+i*l*f+s*r*m-i*c*m)+x*(+e*c*m-e*l*f+a*o*f-s*o*m+s*l*h-a*c*h)+g*(+e*l*u-e*r*m-a*o*u+i*o*m+a*r*h-i*l*h)+d*(-s*r*h-e*c*u+e*r*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],p=t[12],x=t[13],g=t[14],d=t[15],v=u*g*l-x*f*l+x*c*m-r*g*m-u*c*d+r*f*d,M=p*f*l-h*g*l-p*c*m+o*g*m+h*c*d-o*f*d,y=h*x*l-p*u*l+p*r*m-o*x*m-h*r*d+o*u*d,A=p*u*c-h*x*c-p*r*f+o*x*f+h*r*g-o*u*g,R=e*v+i*M+s*y+a*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return t[0]=v*E,t[1]=(x*f*a-u*g*a-x*s*m+i*g*m+u*s*d-i*f*d)*E,t[2]=(r*g*a-x*c*a+x*s*l-i*g*l-r*s*d+i*c*d)*E,t[3]=(u*c*a-r*f*a-u*s*l+i*f*l+r*s*m-i*c*m)*E,t[4]=M*E,t[5]=(h*g*a-p*f*a+p*s*m-e*g*m-h*s*d+e*f*d)*E,t[6]=(p*c*a-o*g*a-p*s*l+e*g*l+o*s*d-e*c*d)*E,t[7]=(o*f*a-h*c*a+h*s*l-e*f*l-o*s*m+e*c*m)*E,t[8]=y*E,t[9]=(p*u*a-h*x*a-p*i*m+e*x*m+h*i*d-e*u*d)*E,t[10]=(o*x*a-p*r*a+p*i*l-e*x*l-o*i*d+e*r*d)*E,t[11]=(h*r*a-o*u*a-h*i*l+e*u*l+o*i*m-e*r*m)*E,t[12]=A*E,t[13]=(h*x*s-p*u*s+p*i*f-e*x*f-h*i*g+e*u*g)*E,t[14]=(p*r*s-o*x*s-p*i*c+e*x*c+o*i*g-e*r*g)*E,t[15]=(o*u*s-h*r*s+h*i*c-e*u*c-o*i*f+e*r*f)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,o=t.x,r=t.y,c=t.z,l=a*o,h=a*r;return this.set(l*o+i,l*r-s*c,l*c+s*r,0,l*r+s*c,h*r+i,h*c-s*o,0,l*c-s*r,h*c+s*o,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,o){return this.set(1,i,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,o=e._y,r=e._z,c=e._w,l=a+a,h=o+o,u=r+r,f=a*l,m=a*h,p=a*u,x=o*h,g=o*u,d=r*u,v=c*l,M=c*h,y=c*u,A=i.x,R=i.y,E=i.z;return s[0]=(1-(x+d))*A,s[1]=(m+y)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(m-y)*R,s[5]=(1-(f+d))*R,s[6]=(g+v)*R,s[7]=0,s[8]=(p+M)*E,s[9]=(g-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),r=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);const l=1/a,h=1/o,u=1/r;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),i.x=a,i.y=o,i.z=r,this}makePerspective(t,e,i,s,a,o,r=Bn,c=!1){const l=this.elements,h=2*a/(e-t),u=2*a/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s);let p,x;if(c)p=a/(o-a),x=o*a/(o-a);else if(r===Bn)p=-(o+a)/(o-a),x=-2*o*a/(o-a);else if(r===uo)p=-o/(o-a),x=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,o,r=Bn,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s);let p,x;if(c)p=1/(o-a),x=o/(o-a);else if(r===Bn)p=-2/(o-a),x=-(o+a)/(o-a);else if(r===uo)p=-1/(o-a),x=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ts=new z,An=new pe,Cu=new z(0,0,0),Pu=new z(1,1,1),mi=new z,Sa=new z,ln=new z,n0=new pe,i0=new hi;class Sn{constructor(t=0,e=0,i=0,s=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,m));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return n0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(n0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return i0.setFromEuler(this),this.setFromQuaternion(i0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Du=0;const s0=new z,es=new hi,jn=new pe,wa=new z,Bs=new z,Lu=new z,Iu=new hi,a0=new z(1,0,0),o0=new z(0,1,0),r0=new z(0,0,1),c0={type:"added"},Uu={type:"removed"},ns={type:"childadded",child:null},ko={type:"childremoved",child:null};class ke extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new z,e=new Sn,i=new hi,s=new z(1,1,1);function a(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new te}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(a0,t)}rotateY(t){return this.rotateOnAxis(o0,t)}rotateZ(t){return this.rotateOnAxis(r0,t)}translateOnAxis(t,e){return s0.copy(t).applyQuaternion(this.quaternion),this.position.add(s0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(a0,t)}translateY(t){return this.translateOnAxis(o0,t)}translateZ(t){return this.translateOnAxis(r0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Bs,wa,this.up):jn.lookAt(wa,Bs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(jn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(c0),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uu),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(c0),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(a(t.materials,this.material[c]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(a(t.animations,c))}}if(e){const r=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ke.DEFAULT_UP=new z(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new z,Jn=new z,Go=new z,$n=new z,is=new z,ss=new z,l0=new z,Ho=new z,Vo=new z,Wo=new z,Xo=new _e,qo=new _e,Yo=new _e;class vn{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){Rn.subVectors(s,e),Jn.subVectors(i,e),Go.subVectors(t,e);const o=Rn.dot(Rn),r=Rn.dot(Jn),c=Rn.dot(Go),l=Jn.dot(Jn),h=Jn.dot(Go),u=o*l-r*r;if(u===0)return a.set(0,0,0),null;const f=1/u,m=(l*c-r*h)*f,p=(o*h-r*c)*f;return a.set(1-m-p,p,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,i,s,a,o,r,c){return this.getBarycoord(t,e,i,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(r,$n.z),c)}static getInterpolatedAttribute(t,e,i,s,a,o){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,i),Yo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xo,a.x),o.addScaledVector(qo,a.y),o.addScaledVector(Yo,a.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return vn.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let o,r;is.subVectors(s,i),ss.subVectors(a,i),Ho.subVectors(t,i);const c=is.dot(Ho),l=ss.dot(Ho);if(c<=0&&l<=0)return e.copy(i);Vo.subVectors(t,s);const h=is.dot(Vo),u=ss.dot(Vo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(is,o);Wo.subVectors(t,a);const m=is.dot(Wo),p=ss.dot(Wo);if(p>=0&&m<=p)return e.copy(a);const x=m*l-c*p;if(x<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(i).addScaledVector(ss,r);const g=h*p-m*u;if(g<=0&&u-h>=0&&m-p>=0)return l0.subVectors(a,s),r=(u-h)/(u-h+(m-p)),e.copy(s).addScaledVector(l0,r);const d=1/(g+x+f);return o=x*d,r=f*d,e.copy(i).addScaledVector(is,o).addScaledVector(ss,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Zo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Tt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=_u(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,o=2*i-a;this.r=Zo(o,a,t+1/3),this.g=Zo(o,a,t),this.b=Zo(o,a,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=ql[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return oe.workingToColorSpace(Ye.copy(this),t),Math.round(ne(Ye.r*255,0,255))*65536+Math.round(ne(Ye.g*255,0,255))*256+Math.round(ne(Ye.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ye.copy(this),e);const i=Ye.r,s=Ye.g,a=Ye.b,o=Math.max(i,s,a),r=Math.min(i,s,a);let c,l;const h=(r+o)/2;if(r===o)c=0,l=0;else{const u=o-r;switch(l=h<=.5?u/(o+r):u/(2-o-r),o){case i:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-i)/u+2;break;case a:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=an){oe.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,s=Ye.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ta);const i=Po(gi.h,Ta.h,e),s=Po(gi.s,Ta.s,e),a=Po(gi.l,Ta.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Tt;Tt.NAMES=ql;let Nu=0;class Yi extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Ms,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_r,this.blendDst=vr,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_r&&(i.blendSrc=this.blendSrc),this.blendDst!==vr&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const o=[];for(const r in a){const c=a[r];delete c.metadata,o.push(c)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Le extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new z,Ea=new gt;let Fu=0;class Te{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),a=ge(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}}class Yl extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zl extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ae extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ou=0;const xn=new pe,Ko=new ke,as=new z,hn=new ha,ks=new ha,Ve=new z;class Ae extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?Zl:Yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new te().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];ks.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(hn.min,ks.min),hn.expandByPoint(Ve),Ve.addVectors(hn.max,ks.max),hn.expandByPoint(Ve)):(hn.expandByPoint(ks.min),hn.expandByPoint(ks.max))}hn.getCenter(i);let s=0;for(let a=0,o=t.count;a<o;a++)Ve.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)Ve.fromBufferAttribute(r,l),c&&(as.fromBufferAttribute(t,l),Ve.add(as)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],c=[];for(let I=0;I<i.count;I++)r[I]=new z,c[I]=new z;const l=new z,h=new z,u=new z,f=new gt,m=new gt,p=new gt,x=new z,g=new z;function d(I,b,_){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),f.fromBufferAttribute(a,I),m.fromBufferAttribute(a,b),p.fromBufferAttribute(a,_),h.sub(l),u.sub(l),m.sub(f),p.sub(f);const w=1/(m.x*p.y-p.x*m.y);isFinite(w)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-m.y).multiplyScalar(w),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(w),r[I].add(x),r[b].add(x),r[_].add(x),c[I].add(g),c[b].add(g),c[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,b=v.length;I<b;++I){const _=v[I],w=_.start,P=_.count;for(let U=w,C=w+P;U<C;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new z,y=new z,A=new z,R=new z;function E(I){A.fromBufferAttribute(s,I),R.copy(A);const b=r[I];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),y.crossVectors(R,b);const w=y.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,w)}for(let I=0,b=v.length;I<b;++I){const _=v[I],w=_.start,P=_.count;for(let U=w,C=w+P;U<C;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new z,a=new z,o=new z,r=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),a.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),r.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),r.add(h),c.add(h),l.add(h),i.setXYZ(p,r.x,r.y,r.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,u=r.normalized,f=new l.constructor(c.length*h);let m=0,p=0;for(let x=0,g=c.length;x<g;x++){r.isInterleavedBufferAttribute?m=c[x]*r.data.stride+r.offset:m=c[x]*h;for(let d=0;d<h;d++)f[p++]=l[m++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,i=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=t(c,i);e.setAttribute(r,l)}const a=this.morphAttributes;for(const r in a){const c=[],l=a[r];for(let h=0,u=l.length;h<u;h++){const f=l[h],m=t(f,i);c.push(m)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,c=o.length;r<c;r++){const l=o[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const h0=new pe,Di=new bo,Aa=new Ls,u0=new z,Ra=new z,Ca=new z,Pa=new z,jo=new z,Da=new z,f0=new z,La=new z;class Xt extends ke{constructor(t=new Ae,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){Da.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=r[c],u=a[c];h!==0&&(jo.fromBufferAttribute(u,t),o?Da.addScaledVector(jo,h):Da.addScaledVector(jo.sub(e),h))}e.add(Da)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(a),Di.copy(t.ray).recast(t.near),!(Aa.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Aa,u0)===null||Di.origin.distanceToSquared(u0)>(t.far-t.near)**2))&&(h0.copy(a).invert(),Di.copy(t.ray).applyMatrix4(h0),!(i.boundingBox!==null&&Di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,i){let s;const a=this.geometry,o=this.material,r=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,m=a.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],d=o[g.materialIndex],v=Math.max(g.start,m.start),M=Math.min(r.count,Math.min(g.start+g.count,m.start+m.count));for(let y=v,A=M;y<A;y+=3){const R=r.getX(y),E=r.getX(y+1),I=r.getX(y+2);s=Ia(this,d,t,i,l,h,u,R,E,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,m.start),x=Math.min(r.count,m.start+m.count);for(let g=p,d=x;g<d;g+=3){const v=r.getX(g),M=r.getX(g+1),y=r.getX(g+2);s=Ia(this,o,t,i,l,h,u,v,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],d=o[g.materialIndex],v=Math.max(g.start,m.start),M=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=v,A=M;y<A;y+=3){const R=y,E=y+1,I=y+2;s=Ia(this,d,t,i,l,h,u,R,E,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=p,d=x;g<d;g+=3){const v=g,M=g+1,y=g+2;s=Ia(this,o,t,i,l,h,u,v,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function zu(n,t,e,i,s,a,o,r){let c;if(t.side===Qe?c=i.intersectTriangle(o,a,s,!0,r):c=i.intersectTriangle(s,a,o,t.side===Ti,r),c===null)return null;La.copy(r),La.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:n}}function Ia(n,t,e,i,s,a,o,r,c,l){n.getVertexPosition(r,Ra),n.getVertexPosition(c,Ca),n.getVertexPosition(l,Pa);const h=zu(n,t,e,i,Ra,Ca,Pa,f0);if(h){const u=new z;vn.getBarycoord(f0,Ra,Ca,Pa,u),s&&(h.uv=vn.getInterpolatedAttribute(s,r,c,l,u,new gt)),a&&(h.uv1=vn.getInterpolatedAttribute(a,r,c,l,u,new gt)),o&&(h.normal=vn.getInterpolatedAttribute(o,r,c,l,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:c,c:l,normal:new z,materialIndex:0};vn.getNormal(Ra,Ca,Pa,f.normal),h.face=f,h.barycoord=u}return h}class st extends Ae{constructor(t=1,e=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,m=0;p("z","y","x",-1,-1,i,e,t,o,a,0),p("z","y","x",1,-1,i,e,-t,o,a,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,a,4),p("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(x,g,d,v,M,y,A,R,E,I,b){const _=y/E,w=A/I,P=y/2,U=A/2,C=R/2,D=E+1,F=I+1;let j=0,H=0;const lt=new z;for(let ot=0;ot<F;ot++){const _t=ot*w-U;for(let q=0;q<D;q++){const B=q*_-P;lt[x]=B*v,lt[g]=_t*M,lt[d]=C,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[g]=0,lt[d]=R>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(q/E),u.push(1-ot/I),j+=1}}for(let ot=0;ot<I;ot++)for(let _t=0;_t<E;_t++){const q=f+_t+D*ot,B=f+_t+D*(ot+1),V=f+(_t+1)+D*(ot+1),et=f+(_t+1)+D*ot;c.push(q,B,et),c.push(B,V,et),H+=6}r.addGroup(m,H,b),m+=H,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new st(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=Es(n[e]);for(const s in i)t[s]=i[s]}return t}function Bu(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kl(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const na={clone:Es,merge:$e};var ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class jl extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new z,d0=new gt,p0=new gt;class fn extends jl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ac*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,d0,p0),e.subVectors(p0,d0)}setViewOffset(t,e,i,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;a+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,rs=1;class Hu extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(os,rs,t,e);s.layers=this.layers,this.add(s);const a=new fn(os,rs,t,e);a.layers=this.layers,this.add(a);const o=new fn(os,rs,t,e);o.layers=this.layers,this.add(o);const r=new fn(os,rs,t,e);r.layers=this.layers,this.add(r);const c=new fn(os,rs,t,e);c.layers=this.layers,this.add(c);const l=new fn(os,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,o,r,c]=e;for(const l of e)this.remove(l);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Jl extends tn{constructor(t=[],e=Ss,i,s,a,o,r,c,l,h){super(t,e,i,s,a,o,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vu extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new st(5,5,5),a=new Be({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:si});a.uniforms.tEquirect.value=e;const o=new Xt(s,a),r=e.minFilter;return e.minFilter===Bi&&(e.minFilter=zn),new Hu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(a)}}class ce extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wu={type:"move"};class Jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,o=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),d=this._getHandJoint(l,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,p=.005;l.inputState.pinching&&f>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Wu)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ac{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new Ac(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xu extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new z;class po{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),s=ge(s,this.array),a=ge(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class kn extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cs;const Gs=new z,ls=new z,hs=new z,us=new gt,Hs=new gt,$l=new pe,Ua=new z,Vs=new z,Na=new z,m0=new gt,$o=new gt,g0=new gt;class ei extends ke{constructor(t=new kn){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qu(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new po(i,3,0,!1)),cs.setAttribute("uv",new po(i,2,3,!1))}this.geometry=cs,this.material=t,this.center=new gt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),$l.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-hs.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const o=this.center;Fa(Ua.set(-.5,-.5,0),hs,o,ls,s,a),Fa(Vs.set(.5,-.5,0),hs,o,ls,s,a),Fa(Na.set(.5,.5,0),hs,o,ls,s,a),m0.set(0,0),$o.set(1,0),g0.set(1,1);let r=t.ray.intersectTriangle(Ua,Vs,Na,!1,Gs);if(r===null&&(Fa(Vs.set(-.5,.5,0),hs,o,ls,s,a),$o.set(0,1),r=t.ray.intersectTriangle(Ua,Na,Vs,!1,Gs),r===null))return;const c=t.ray.origin.distanceTo(Gs);c<t.near||c>t.far||e.push({distance:c,point:Gs.clone(),uv:vn.getInterpolation(Gs,Ua,Vs,Na,m0,$o,g0,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fa(n,t,e,i,s,a){us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Hs.x=a*us.x-s*us.y,Hs.y=s*us.x+a*us.y):Hs.copy(us),n.copy(t),n.x+=Hs.x,n.y+=Hs.y,n.applyMatrix4($l)}const Qo=new z,Yu=new z,Zu=new te;class Mi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Qo.subVectors(i,e).cross(Yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Qo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Zu.getNormalMatrix(t),s=this.coplanarPoint(Qo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Ls,Ku=new gt(.5,.5),Oa=new z;class Rc{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,a=new Mi,o=new Mi){this.planes=[t,e,i,s,a,o]}set(t,e,i,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){const s=this.planes,a=t.elements,o=a[0],r=a[1],c=a[2],l=a[3],h=a[4],u=a[5],f=a[6],m=a[7],p=a[8],x=a[9],g=a[10],d=a[11],v=a[12],M=a[13],y=a[14],A=a[15];if(s[0].setComponents(l-o,m-h,d-p,A-v).normalize(),s[1].setComponents(l+o,m+h,d+p,A+v).normalize(),s[2].setComponents(l+r,m+u,d+x,A+M).normalize(),s[3].setComponents(l-r,m-u,d-x,A-M).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,m-f,d-g,A-y).normalize();else if(s[4].setComponents(l-c,m-f,d-g,A-y).normalize(),e===Bn)s[5].setComponents(l+c,m+f,d+g,A+y).normalize();else if(e===uo)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);const e=Ku.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ju extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const x0=new pe,oc=new bo,za=new Ls,Ba=new z;class Ql extends ke{constructor(t=new Ae,e=new ju){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=a,t.ray.intersectsSphere(za)===!1)return;x0.copy(s).invert(),oc.copy(t.ray).applyMatrix4(x0);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=f,x=m;p<x;p++){const g=l.getX(p);Ba.fromBufferAttribute(u,g),_0(Ba,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=f,x=m;p<x;p++)Ba.fromBufferAttribute(u,p),_0(Ba,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function _0(n,t,e,i,s,a,o){const r=oc.distanceSqToPoint(n);if(r<e){const c=new z;oc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class th extends tn{constructor(t,e,i,s,a,o,r,c,l){super(t,e,i,s,a,o,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class eh extends tn{constructor(t,e,i=Hi,s,a,o,r=yn,c=yn,l,h=Qs,u=1){if(h!==Qs&&h!==ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,a,o,r,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class nh extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bi extends Ae{constructor(t=1,e=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:a},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));const o=[],r=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,m=2*u+f,p=i*2+a,x=s+1,g=new z,d=new z;for(let v=0;v<=p;v++){let M=0,y=0,A=0,R=0;if(v<=i){const b=v/i,_=b*Math.PI/2;y=-h-t*Math.cos(_),A=t*Math.sin(_),R=-t*Math.cos(_),M=b*u}else if(v<=i+a){const b=(v-i)/a;y=-h+b*e,A=t,R=0,M=u+b*f}else{const b=(v-i-a)/i,_=b*Math.PI/2;y=h+t*Math.sin(_),A=t*Math.cos(_),R=t*Math.sin(_),M=u+f+b*u}const E=Math.max(0,Math.min(1,M/m));let I=0;v===0?I=.5/s:v===p&&(I=-.5/s);for(let b=0;b<=s;b++){const _=b/s,w=_*Math.PI*2,P=Math.sin(w),U=Math.cos(w);d.x=-A*U,d.y=y,d.z=A*P,r.push(d.x,d.y,d.z),g.set(-A*U,R,A*P),g.normalize(),c.push(g.x,g.y,g.z),l.push(_+I,E)}if(v>0){const b=(v-1)*x;for(let _=0;_<s;_++){const w=b+_,P=b+_+1,U=v*x+_,C=v*x+_+1;o.push(w,P,U),o.push(P,C,U)}}}this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class on extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],c=[],l=new z,h=new gt;o.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=i+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),r.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class wt extends Ae{constructor(t=1,e=1,i=1,s=32,a=1,o=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],f=[],m=[];let p=0;const x=[],g=i/2;let d=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(m,2));function v(){const y=new z,A=new z;let R=0;const E=(e-t)/i;for(let I=0;I<=a;I++){const b=[],_=I/a,w=_*(e-t)+t;for(let P=0;P<=s;P++){const U=P/s,C=U*c+r,D=Math.sin(C),F=Math.cos(C);A.x=w*D,A.y=-_*i+g,A.z=w*F,u.push(A.x,A.y,A.z),y.set(D,E,F).normalize(),f.push(y.x,y.y,y.z),m.push(U,1-_),b.push(p++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<a;b++){const _=x[b][I],w=x[b+1][I],P=x[b+1][I+1],U=x[b][I+1];(t>0||b!==0)&&(h.push(_,w,U),R+=3),(e>0||b!==a-1)&&(h.push(w,P,U),R+=3)}l.addGroup(d,R,0),d+=R}function M(y){const A=p,R=new gt,E=new z;let I=0;const b=y===!0?t:e,_=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*_,0),f.push(0,_,0),m.push(.5,.5),p++;const w=p;for(let P=0;P<=s;P++){const C=P/s*c+r,D=Math.cos(C),F=Math.sin(C);E.x=b*F,E.y=g*_,E.z=b*D,u.push(E.x,E.y,E.z),f.push(0,_,0),R.x=D*.5+.5,R.y=F*.5*_+.5,m.push(R.x,R.y),p++}for(let P=0;P<s;P++){const U=A+P,C=w+P;y===!0?h.push(C,C+1,U):h.push(C+1,C,U),I+=3}l.addGroup(d,I,y===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ee extends wt{constructor(t=1,e=1,i=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,i,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Ee(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class So extends Ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],o=[];r(s),l(i),h(),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(a.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(v){const M=new z,y=new z,A=new z;for(let R=0;R<e.length;R+=3)m(e[R+0],M),m(e[R+1],y),m(e[R+2],A),c(M,y,A,v)}function c(v,M,y,A){const R=A+1,E=[];for(let I=0;I<=R;I++){E[I]=[];const b=v.clone().lerp(y,I/R),_=M.clone().lerp(y,I/R),w=R-I;for(let P=0;P<=w;P++)P===0&&I===R?E[I][P]=b:E[I][P]=b.clone().lerp(_,P/w)}for(let I=0;I<R;I++)for(let b=0;b<2*(R-I)-1;b++){const _=Math.floor(b/2);b%2===0?(f(E[I][_+1]),f(E[I+1][_]),f(E[I][_])):(f(E[I][_+1]),f(E[I+1][_+1]),f(E[I+1][_]))}}function l(v){const M=new z;for(let y=0;y<a.length;y+=3)M.x=a[y+0],M.y=a[y+1],M.z=a[y+2],M.normalize().multiplyScalar(v),a[y+0]=M.x,a[y+1]=M.y,a[y+2]=M.z}function h(){const v=new z;for(let M=0;M<a.length;M+=3){v.x=a[M+0],v.y=a[M+1],v.z=a[M+2];const y=g(v)/2/Math.PI+.5,A=d(v)/Math.PI+.5;o.push(y,1-A)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const M=o[v+0],y=o[v+2],A=o[v+4],R=Math.max(M,y,A),E=Math.min(M,y,A);R>.9&&E<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){a.push(v.x,v.y,v.z)}function m(v,M){const y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){const v=new z,M=new z,y=new z,A=new z,R=new gt,E=new gt,I=new gt;for(let b=0,_=0;b<a.length;b+=9,_+=6){v.set(a[b+0],a[b+1],a[b+2]),M.set(a[b+3],a[b+4],a[b+5]),y.set(a[b+6],a[b+7],a[b+8]),R.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),I.set(o[_+4],o[_+5]),A.copy(v).add(M).add(y).divideScalar(3);const w=g(A);x(R,_+0,v,w),x(E,_+2,M,w),x(I,_+4,y,w)}}function x(v,M,y,A){A<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.vertices,t.indices,t.radius,t.details)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const a=i.length;let o;e?o=e:o=t*i[a-1];let r=0,c=a-1,l;for(;r<=c;)if(s=Math.floor(r+(c-r)/2),l=i[s]-o,l<0)r=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(a-1);const h=i[s],f=i[s+1]-h,m=(o-h)/f;return(s+m)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),c=e||(o.isVector2?new gt:new z);return c.copy(r).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new z,s=[],a=[],o=[],r=new z,c=new pe;for(let m=0;m<=t;m++){const p=m/t;s[m]=this.getTangentAt(p,new z)}a[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let m=1;m<=t;m++){if(a[m]=a[m-1].clone(),o[m]=o[m-1].clone(),r.crossVectors(s[m-1],s[m]),r.length()>Number.EPSILON){r.normalize();const p=Math.acos(ne(s[m-1].dot(s[m]),-1,1));a[m].applyMatrix4(c.makeRotationAxis(r,p))}o[m].crossVectors(s[m],a[m])}if(e===!0){let m=Math.acos(ne(a[0].dot(a[t]),-1,1));m/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(m=-m);for(let p=1;p<=t;p++)a[p].applyMatrix4(c.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Cc extends Wn{constructor(t=0,e=0,i=1,s=1,a=0,o=Math.PI*2,r=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=c}getPoint(t,e=new gt){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(r),l=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ju extends Cc{constructor(t,e,i,s,a,o){super(t,e,i,i,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let n=0,t=0,e=0,i=0;function s(a,o,r,c){n=a,t=r,e=-3*a+3*o-2*r-c,i=2*a-2*o+r+c}return{initCatmullRom:function(a,o,r,c,l){s(o,r,l*(r-a),l*(c-o))},initNonuniformCatmullRom:function(a,o,r,c,l,h,u){let f=(o-a)/l-(r-a)/(l+h)+(r-o)/h,m=(r-o)/h-(c-o)/(h+u)+(c-r)/u;f*=h,m*=h,s(o,r,f,m)},calc:function(a){const o=a*a,r=o*a;return n+t*a+e*o+i*r}}}const ka=new z,tr=new Pc,er=new Pc,nr=new Pc;class Dc extends Wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){const i=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),c=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:c===0&&r===a-1&&(r=a-2,c=1);let l,h;this.closed||r>0?l=s[(r-1)%a]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);const u=s[r%a],f=s[(r+1)%a];if(this.closed||r+2<a?h=s[(r+2)%a]:(ka.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=ka),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),tr.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),er.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),nr.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(tr.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),er.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),nr.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(tr.calc(c),er.calc(c),nr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function v0(n,t,e,i,s){const a=(i-t)*.5,o=(s-e)*.5,r=n*n,c=n*r;return(2*e-2*i+a+o)*c+(-3*e+3*i-2*a-o)*r+a*n+e}function $u(n,t){const e=1-n;return e*e*t}function Qu(n,t){return 2*(1-n)*n*t}function tf(n,t){return n*n*t}function Zs(n,t,e,i){return $u(n,t)+Qu(n,e)+tf(n,i)}function ef(n,t){const e=1-n;return e*e*e*t}function nf(n,t){const e=1-n;return 3*e*e*n*t}function sf(n,t){return 3*(1-n)*n*n*t}function af(n,t){return n*n*n*t}function Ks(n,t,e,i,s){return ef(n,t)+nf(n,e)+sf(n,i)+af(n,s)}class ih extends Wn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(Ks(t,s.x,a.x,o.x,r.x),Ks(t,s.y,a.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class of extends Wn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){const i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(Ks(t,s.x,a.x,o.x,r.x),Ks(t,s.y,a.y,o.y,r.y),Ks(t,s.z,a.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sh extends Wn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rf extends Wn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Wn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(Zs(t,s.x,a.x,o.x),Zs(t,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Wn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){const i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(Zs(t,s.x,a.x,o.x),Zs(t,s.y,a.y,o.y),Zs(t,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(v0(r,c.x,l.x,h.x,u.x),v0(r,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var mo=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:Dc,CubicBezierCurve:ih,CubicBezierCurve3:of,EllipseCurve:Cc,LineCurve:sh,LineCurve3:rf,QuadraticBezierCurve:ah,QuadraticBezierCurve3:oh,SplineCurve:rh});class cf extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const o=s[a]-i,r=this.curves[a],c=r.getLength(),l=c===0?0:1-o/c;return r.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const o=a[s],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(r);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new mo[s.type]().fromJSON(s))}return this}}class rc extends cf{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new sh(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new ah(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,o){const r=new ih(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new rh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,o){const r=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+r,e+c,i,s,a,o),this}absarc(t,e,i,s,a,o){return this.absellipse(t,e,i,i,s,a,o),this}ellipse(t,e,i,s,a,o,r,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,a,o,r,c),this}absellipse(t,e,i,s,a,o,r,c){const l=new Cc(t,e,i,s,a,o,r,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ri extends rc{constructor(t){super(t),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new rc().fromJSON(s))}return this}}function lf(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let a=ch(n,0,s,e,!0);const o=[];if(!a||a.next===a.prev)return o;let r,c,l;if(i&&(a=pf(n,t,a,e)),n.length>80*e){r=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const m=n[f],p=n[f+1];m<r&&(r=m),p<c&&(c=p),m>h&&(h=m),p>u&&(u=p)}l=Math.max(h-r,u-c),l=l!==0?32767/l:0}return ia(a,o,e,r,c,l,0),o}function ch(n,t,e,i,s){let a;if(s===Tf(n,t,e,i)>0)for(let o=t;o<e;o+=i)a=M0(o/i|0,n[o],n[o+1],a);else for(let o=e-i;o>=t;o-=i)a=M0(o/i|0,n[o],n[o+1],a);return a&&As(a,a.next)&&(aa(a),a=a.next),a}function Vi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(As(e,e.next)||we(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ia(n,t,e,i,s,a,o){if(!n)return;!o&&a&&vf(n,i,s,a);let r=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(a?uf(n,i,s,a):hf(n)){t.push(c.i,n.i,l.i),aa(n),n=l.next,r=l.next;continue}if(n=l,n===r){o?o===1?(n=ff(Vi(n),t),ia(n,t,e,i,s,a,2)):o===2&&df(n,t,e,i,s,a):ia(Vi(n),t,e,i,s,a,1);break}}}function hf(n){const t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;const s=t.x,a=e.x,o=i.x,r=t.y,c=e.y,l=i.y,h=Math.min(s,a,o),u=Math.min(r,c,l),f=Math.max(s,a,o),m=Math.max(r,c,l);let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=m&&qs(s,r,a,c,o,l,p.x,p.y)&&we(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function uf(n,t,e,i){const s=n.prev,a=n,o=n.next;if(we(s,a,o)>=0)return!1;const r=s.x,c=a.x,l=o.x,h=s.y,u=a.y,f=o.y,m=Math.min(r,c,l),p=Math.min(h,u,f),x=Math.max(r,c,l),g=Math.max(h,u,f),d=cc(m,p,t,e,i),v=cc(x,g,t,e,i);let M=n.prevZ,y=n.nextZ;for(;M&&M.z>=d&&y&&y.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&qs(r,h,c,u,l,f,M.x,M.y)&&we(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=m&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&qs(r,h,c,u,l,f,y.x,y.y)&&we(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=d;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&qs(r,h,c,u,l,f,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&qs(r,h,c,u,l,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ff(n,t){let e=n;do{const i=e.prev,s=e.next.next;!As(i,s)&&hh(i,e,e.next,s)&&sa(i,s)&&sa(s,i)&&(t.push(i.i,e.i,s.i),aa(e),aa(e.next),e=n=s),e=e.next}while(e!==n);return Vi(e)}function df(n,t,e,i,s,a){let o=n;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&bf(o,r)){let c=uh(o,r);o=Vi(o,o.next),c=Vi(c,c.next),ia(o,t,e,i,s,a,0),ia(c,t,e,i,s,a,0);return}r=r.next}o=o.next}while(o!==n)}function pf(n,t,e,i){const s=[];for(let a=0,o=t.length;a<o;a++){const r=t[a]*i,c=a<o-1?t[a+1]*i:n.length,l=ch(n,r,c,i,!1);l===l.next&&(l.steiner=!0),s.push(yf(l))}s.sort(mf);for(let a=0;a<s.length;a++)e=gf(s[a],e);return e}function mf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function gf(n,t){const e=xf(n,t);if(!e)return t;const i=uh(e,n);return Vi(i,i.next),Vi(e,e.next)}function xf(n,t){let e=t;const i=n.x,s=n.y;let a=-1/0,o;if(As(n,e))return e;do{if(As(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>a&&(a=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const r=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&lh(s<l?i:a,s,c,l,s<l?a:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);sa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&_f(o,e)))&&(o=e,h=u)}e=e.next}while(e!==r);return o}function _f(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function vf(n,t,e,i){let s=n;do s.z===0&&(s.z=cc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mf(s)}function Mf(n){let t,e=1;do{let i=n,s;n=null;let a=null;for(t=0;i;){t++;let o=i,r=0;for(let l=0;l<e&&(r++,o=o.nextZ,!!o);l++);let c=e;for(;r>0||c>0&&o;)r!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,r--):(s=o,o=o.nextZ,c--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=o}a.nextZ=null,e*=2}while(t>1);return n}function cc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lh(n,t,e,i,s,a,o,r){return(s-o)*(t-r)>=(n-o)*(a-r)&&(n-o)*(i-r)>=(e-o)*(t-r)&&(e-o)*(a-r)>=(s-o)*(i-r)}function qs(n,t,e,i,s,a,o,r){return!(n===o&&t===r)&&lh(n,t,e,i,s,a,o,r)}function bf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Sf(n,t)&&(sa(n,t)&&sa(t,n)&&wf(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||As(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function As(n,t){return n.x===t.x&&n.y===t.y}function hh(n,t,e,i){const s=Ha(we(n,t,e)),a=Ha(we(n,t,i)),o=Ha(we(e,i,n)),r=Ha(we(e,i,t));return!!(s!==a&&o!==r||s===0&&Ga(n,e,t)||a===0&&Ga(n,i,t)||o===0&&Ga(e,n,i)||r===0&&Ga(e,t,i))}function Ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ha(n){return n>0?1:n<0?-1:0}function Sf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function sa(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function wf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function uh(n,t){const e=lc(n.i,n.x,n.y),i=lc(t.i,t.x,t.y),s=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function M0(n,t,e,i){const s=lc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tf(n,t,e,i){let s=0;for(let a=t,o=e-i;a<e;a+=i)s+=(n[o]-n[a])*(n[a+1]+n[o+1]),o=a;return s}class Ef{static triangulate(t,e,i=2){return lf(t,e,i)}}class ni{static area(t){const e=t.length;let i=0;for(let s=e-1,a=0;a<e;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return ni.area(t)<0}static triangulateShape(t,e){const i=[],s=[],a=[];y0(t),b0(i,t);let o=t.length;e.forEach(y0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,b0(i,e[c]);const r=Ef.triangulate(i,s);for(let c=0;c<r.length;c+=3)a.push(r.slice(c,c+3));return a}}function y0(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function b0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Is extends Ae{constructor(t=new ri([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],a=[];for(let r=0,c=t.length;r<c;r++){const l=t[r];o(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(a,2)),this.computeVertexNormals();function o(r){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Af;let M,y=!1,A,R,E,I;d&&(M=d.getSpacedPoints(h),y=!0,f=!1,A=d.computeFrenetFrames(h,!1),R=new z,E=new z,I=new z),f||(g=0,m=0,p=0,x=0);const b=r.extractPoints(l);let _=b.shape;const w=b.holes;if(!ni.isClockWise(_)){_=_.reverse();for(let O=0,G=w.length;O<G;O++){const it=w[O];ni.isClockWise(it)&&(w[O]=it.reverse())}}function U(O){const it=10000000000000001e-36;let Q=O[0];for(let pt=1;pt<=O.length;pt++){const rt=pt%O.length,xt=O[rt],Dt=xt.x-Q.x,Nt=xt.y-Q.y,N=Dt*Dt+Nt*Nt,T=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(Q.x),Math.abs(Q.y)),Y=it*T*T;if(N<=Y){O.splice(rt,1),pt--;continue}Q=xt}}U(_),w.forEach(U);const C=w.length,D=_;for(let O=0;O<C;O++){const G=w[O];_=_.concat(G)}function F(O,G,it){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(G,it)}const j=_.length;function H(O,G,it){let Q,pt,rt;const xt=O.x-G.x,Dt=O.y-G.y,Nt=it.x-O.x,N=it.y-O.y,T=xt*xt+Dt*Dt,Y=xt*N-Dt*Nt;if(Math.abs(Y)>Number.EPSILON){const ct=Math.sqrt(T),vt=Math.sqrt(Nt*Nt+N*N),ut=G.x-Dt/ct,Ot=G.y+xt/ct,Et=it.x-N/vt,mt=it.y+Nt/vt,Mt=((Et-ut)*N-(mt-Ot)*Nt)/(xt*N-Dt*Nt);Q=ut+xt*Mt-O.x,pt=Ot+Dt*Mt-O.y;const bt=Q*Q+pt*pt;if(bt<=2)return new gt(Q,pt);rt=Math.sqrt(bt/2)}else{let ct=!1;xt>Number.EPSILON?Nt>Number.EPSILON&&(ct=!0):xt<-Number.EPSILON?Nt<-Number.EPSILON&&(ct=!0):Math.sign(Dt)===Math.sign(N)&&(ct=!0),ct?(Q=-Dt,pt=xt,rt=Math.sqrt(T)):(Q=xt,pt=Dt,rt=Math.sqrt(T/2))}return new gt(Q/rt,pt/rt)}const lt=[];for(let O=0,G=D.length,it=G-1,Q=O+1;O<G;O++,it++,Q++)it===G&&(it=0),Q===G&&(Q=0),lt[O]=H(D[O],D[it],D[Q]);const ot=[];let _t,q=lt.concat();for(let O=0,G=C;O<G;O++){const it=w[O];_t=[];for(let Q=0,pt=it.length,rt=pt-1,xt=Q+1;Q<pt;Q++,rt++,xt++)rt===pt&&(rt=0),xt===pt&&(xt=0),_t[Q]=H(it[Q],it[rt],it[xt]);ot.push(_t),q=q.concat(_t)}let B;if(g===0)B=ni.triangulateShape(D,w);else{const O=[],G=[];for(let it=0;it<g;it++){const Q=it/g,pt=m*Math.cos(Q*Math.PI/2),rt=p*Math.sin(Q*Math.PI/2)+x;for(let xt=0,Dt=D.length;xt<Dt;xt++){const Nt=F(D[xt],lt[xt],rt);X(Nt.x,Nt.y,-pt),Q===0&&O.push(Nt)}for(let xt=0,Dt=C;xt<Dt;xt++){const Nt=w[xt];_t=ot[xt];const N=[];for(let T=0,Y=Nt.length;T<Y;T++){const ct=F(Nt[T],_t[T],rt);X(ct.x,ct.y,-pt),Q===0&&N.push(ct)}Q===0&&G.push(N)}}B=ni.triangulateShape(O,G)}const V=B.length,et=p+x;for(let O=0;O<j;O++){const G=f?F(_[O],q[O],et):_[O];y?(E.copy(A.normals[0]).multiplyScalar(G.x),R.copy(A.binormals[0]).multiplyScalar(G.y),I.copy(M[0]).add(E).add(R),X(I.x,I.y,I.z)):X(G.x,G.y,0)}for(let O=1;O<=h;O++)for(let G=0;G<j;G++){const it=f?F(_[G],q[G],et):_[G];y?(E.copy(A.normals[O]).multiplyScalar(it.x),R.copy(A.binormals[O]).multiplyScalar(it.y),I.copy(M[O]).add(E).add(R),X(I.x,I.y,I.z)):X(it.x,it.y,u/h*O)}for(let O=g-1;O>=0;O--){const G=O/g,it=m*Math.cos(G*Math.PI/2),Q=p*Math.sin(G*Math.PI/2)+x;for(let pt=0,rt=D.length;pt<rt;pt++){const xt=F(D[pt],lt[pt],Q);X(xt.x,xt.y,u+it)}for(let pt=0,rt=w.length;pt<rt;pt++){const xt=w[pt];_t=ot[pt];for(let Dt=0,Nt=xt.length;Dt<Nt;Dt++){const N=F(xt[Dt],_t[Dt],Q);y?X(N.x,N.y+M[h-1].y,M[h-1].x+it):X(N.x,N.y,u+it)}}}W(),K();function W(){const O=s.length/3;if(f){let G=0,it=j*G;for(let Q=0;Q<V;Q++){const pt=B[Q];at(pt[2]+it,pt[1]+it,pt[0]+it)}G=h+g*2,it=j*G;for(let Q=0;Q<V;Q++){const pt=B[Q];at(pt[0]+it,pt[1]+it,pt[2]+it)}}else{for(let G=0;G<V;G++){const it=B[G];at(it[2],it[1],it[0])}for(let G=0;G<V;G++){const it=B[G];at(it[0]+j*h,it[1]+j*h,it[2]+j*h)}}i.addGroup(O,s.length/3-O,0)}function K(){const O=s.length/3;let G=0;dt(D,G),G+=D.length;for(let it=0,Q=w.length;it<Q;it++){const pt=w[it];dt(pt,G),G+=pt.length}i.addGroup(O,s.length/3-O,1)}function dt(O,G){let it=O.length;for(;--it>=0;){const Q=it;let pt=it-1;pt<0&&(pt=O.length-1);for(let rt=0,xt=h+g*2;rt<xt;rt++){const Dt=j*rt,Nt=j*(rt+1),N=G+Q+Dt,T=G+pt+Dt,Y=G+pt+Nt,ct=G+Q+Nt;k(N,T,Y,ct)}}}function X(O,G,it){c.push(O),c.push(G),c.push(it)}function at(O,G,it){J(O),J(G),J(it);const Q=s.length/3,pt=v.generateTopUV(i,s,Q-3,Q-2,Q-1);S(pt[0]),S(pt[1]),S(pt[2])}function k(O,G,it,Q){J(O),J(G),J(Q),J(G),J(it),J(Q);const pt=s.length/3,rt=v.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);S(rt[0]),S(rt[1]),S(rt[3]),S(rt[1]),S(rt[2]),S(rt[3])}function J(O){s.push(c[O*3+0]),s.push(c[O*3+1]),s.push(c[O*3+2])}function S(O){a.push(O.x),a.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Rf(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,o=t.shapes.length;a<o;a++){const r=e[t.shapes[a]];i.push(r)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mo[s.type]().fromJSON(s)),new Is(i,t.options)}}const Af={generateTopUV:function(n,t,e,i,s){const a=t[e*3],o=t[e*3+1],r=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new gt(a,o),new gt(r,c),new gt(l,h)]},generateSideWallUV:function(n,t,e,i,s,a){const o=t[e*3],r=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],m=t[s*3+1],p=t[s*3+2],x=t[a*3],g=t[a*3+1],d=t[a*3+2];return Math.abs(r-h)<Math.abs(o-l)?[new gt(o,1-c),new gt(l,1-u),new gt(f,1-p),new gt(x,1-d)]:[new gt(r,1-c),new gt(h,1-u),new gt(m,1-p),new gt(g,1-d)]}};function Rf(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const a=n[i];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class wn extends So{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wn(t.radius,t.detail)}}class Lc extends So{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lc(t.radius,t.detail)}}class Ie extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(i),c=Math.floor(s),l=r+1,h=c+1,u=t/r,f=e/c,m=[],p=[],x=[],g=[];for(let d=0;d<h;d++){const v=d*f-o;for(let M=0;M<l;M++){const y=M*u-a;p.push(y,-v,0),x.push(0,0,1),g.push(M/r),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<r;v++){const M=v+l*d,y=v+l*(d+1),A=v+1+l*(d+1),R=v+1+l*d;m.push(M,y,R),m.push(y,A,R)}this.setIndex(m),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.width,t.height,t.widthSegments,t.heightSegments)}}class go extends Ae{constructor(t=new ri([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],a=[],o=[];let r=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(r,c,h),r+=c,c=0;this.setIndex(i),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let m=f.shape;const p=f.holes;ni.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,d=p.length;g<d;g++){const v=p[g];ni.isClockWise(v)===!0&&(p[g]=v.reverse())}const x=ni.triangulateShape(m,p);for(let g=0,d=p.length;g<d;g++){const v=p[g];m=m.concat(v)}for(let g=0,d=m.length;g<d;g++){const v=m[g];s.push(v.x,v.y,0),a.push(0,0,1),o.push(v.x,v.y)}for(let g=0,d=x.length;g<d;g++){const v=x[g],M=v[0]+u,y=v[1]+u,A=v[2]+u;i.push(M,y,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Cf(e,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];i.push(o)}return new go(i,t.curveSegments)}}function Cf(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class qt extends Ae{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+r,Math.PI);let l=0;const h=[],u=new z,f=new z,m=[],p=[],x=[],g=[];for(let d=0;d<=i;d++){const v=[],M=d/i;let y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const R=A/e;u.x=-t*Math.cos(s+R*a)*Math.sin(o+M*r),u.y=t*Math.cos(o+M*r),u.z=t*Math.sin(s+R*a)*Math.sin(o+M*r),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(R+y,1-M),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){const M=h[d][v+1],y=h[d][v],A=h[d+1][v],R=h[d+1][v+1];(d!==0||o>0)&&m.push(M,y,R),(d!==i-1||c<Math.PI)&&m.push(y,A,R)}this.setIndex(m),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class he extends Ae{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const o=[],r=[],c=[],l=[],h=new z,u=new z,f=new z;for(let m=0;m<=i;m++)for(let p=0;p<=s;p++){const x=p/s*a,g=m/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),r.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let p=1;p<=s;p++){const x=(s+1)*m+p-1,g=(s+1)*(m-1)+p-1,d=(s+1)*(m-1)+p,v=(s+1)*m+p;o.push(x,g,v),o.push(g,d,v)}this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xo extends Ae{constructor(t=new oh(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:a};const o=t.computeFrenetFrames(e,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new z,c=new z,l=new gt;let h=new z;const u=[],f=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(m,2));function x(){for(let M=0;M<e;M++)g(M);g(a===!1?e:0),v(),d()}function g(M){h=t.getPointAt(M/e,h);const y=o.normals[M],A=o.binormals[M];for(let R=0;R<=s;R++){const E=R/s*Math.PI*2,I=Math.sin(E),b=-Math.cos(E);c.x=b*y.x+I*A.x,c.y=b*y.y+I*A.y,c.z=b*y.z+I*A.z,c.normalize(),f.push(c.x,c.y,c.z),r.x=h.x+i*c.x,r.y=h.y+i*c.y,r.z=h.z+i*c.z,u.push(r.x,r.y,r.z)}}function d(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const A=(s+1)*(M-1)+(y-1),R=(s+1)*M+(y-1),E=(s+1)*M+y,I=(s+1)*(M-1)+y;p.push(A,R,I),p.push(R,E,I)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xo(new mo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Pf extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ne extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Df extends Ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Lf extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class If extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ic extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Uf extends Ic{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ir=new pe,S0=new z,w0=new z;class fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;S0.setFromMatrixPosition(t.matrixWorld),e.position.copy(S0),w0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(w0),e.updateMatrixWorld(),ir.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ir,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ir)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const T0=new pe,Ws=new z,sr=new z;class Nf extends fh{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ws),sr.copy(i.position),sr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sr),i.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),T0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(T0,i.coordinateSystem,i.reversedDepth)}}class Ff extends Ic{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Uc extends jl{constructor(t=-1,e=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,o=i+t,r=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,o=a+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Of extends fh{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class E0 extends Ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zf extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Bf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const A0=new pe;class kf{constructor(t,e,i=0,s=1/0){this.ray=new bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return A0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(t,e=!0,i=[]){return hc(t,this,i,e),i.sort(R0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,a=t.length;s<a;s++)hc(t[s],this,i,e);return i.sort(R0),i}}function R0(n,t){return n.distance-t.distance}function hc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let o=0,r=a.length;o<r;o++)hc(a[o],t,e,!0)}}class C0{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gf extends qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function P0(n,t,e,i){const s=Hf(i);switch(e){case zl:return n*t;case kl:return n*t/s.components*s.byteLength;case bc:return n*t/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case Sc:return n*t*2/s.components*s.byteLength;case Bl:return n*t*3/s.components*s.byteLength;case In:return n*t*4/s.components*s.byteLength;case wc:return n*t*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case so:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dr:case Ir:return Math.max(n,16)*Math.max(t,8)/4;case Pr:case Lr:return Math.max(n,8)*Math.max(t,8)/2;case Ur:case Nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zr:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Br:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kr:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gr:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Hr:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wr:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xr:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case qr:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zr:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kr:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jr:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jr:case $r:case Qr:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hf(n){switch(n){case Vn:case Ul:return{byteLength:1,components:1};case Js:case Nl:case Gn:return{byteLength:2,components:1};case Mc:case yc:return{byteLength:2,components:4};case Hi:case vc:case ti:return{byteLength:4,components:1};case Fl:case Ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);function dh(){let n=null,t=!1,e=null,i=null;function s(a,o){e(a,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function Vf(n){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),r.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,r),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<u.length;m++){const p=u[f],x=u[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,p=u.length;m<p;m++){const x=u[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(n.deleteBuffer(c.buffer),t.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,r,c),l.version=r.version}}return{get:s,remove:a,update:o}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,md=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,hm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,um=`#define PHONG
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
}`,fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dm=`#define STANDARD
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
}`,pm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mm=`#define TOON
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
}`,gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Mm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ym=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:qf,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:Kf,aomap_fragment:jf,aomap_pars_fragment:Jf,batching_pars_vertex:$f,batching_vertex:Qf,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:rd,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:fd,common:dd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:xd,emissivemap_fragment:_d,emissivemap_pars_fragment:vd,colorspace_fragment:Md,colorspace_pars_fragment:yd,envmap_fragment:bd,envmap_common_pars_fragment:Sd,envmap_pars_fragment:wd,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Fd,envmap_vertex:Ed,fog_vertex:Ad,fog_pars_vertex:Rd,fog_fragment:Cd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Dd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Ud,lights_pars_begin:Nd,lights_toon_fragment:Od,lights_toon_pars_fragment:zd,lights_phong_fragment:Bd,lights_phong_pars_fragment:kd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Vd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Kd,map_fragment:jd,map_pars_fragment:Jd,map_particle_fragment:$d,map_particle_pars_fragment:Qd,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:rp,normal_fragment_maps:cp,normal_pars_fragment:lp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:_p,premultiplied_alpha_fragment:vp,project_vertex:Mp,dithering_fragment:yp,dithering_pars_fragment:bp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Dp,skinnormal_vertex:Lp,specularmap_fragment:Ip,specularmap_pars_fragment:Up,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:zp,uv_pars_fragment:Bp,uv_pars_vertex:kp,uv_vertex:Gp,worldpos_vertex:Hp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:Zp,depth_vert:Kp,depth_frag:jp,distanceRGBA_vert:Jp,distanceRGBA_frag:$p,equirect_vert:Qp,equirect_frag:tm,linedashed_vert:em,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:rm,meshmatcap_frag:cm,meshnormal_vert:lm,meshnormal_frag:hm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:dm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:xm,points_frag:_m,shadow_vert:vm,shadow_frag:Mm,sprite_vert:ym,sprite_frag:bm},Ut={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Nn={basic:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:$e([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:$e([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:$e([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:$e([Ut.points,Ut.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:$e([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:$e([Ut.common,Ut.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:$e([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:$e([Ut.sprite,Ut.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:$e([Ut.common,Ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:$e([Ut.lights,Ut.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Nn.physical={uniforms:$e([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Va={r:0,b:0,g:0},Ii=new Sn,Sm=new pe;function wm(n,t,e,i,s,a,o){const r=new Tt(0);let c=a===!0?0:1,l,h,u=null,f=0,m=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1;const A=p(M);A===null?d(r,c):A&&A.isColor&&(d(A,1),y=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,y){const A=p(y);A&&(A.isCubeTexture||A.mapping===yo)?(h===void 0&&(h=new Xt(new st(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Es(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(y.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(Ii)),h.material.toneMapped=oe.getTransfer(A.colorSpace)!==de,(u!==A||f!==A.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,m=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Xt(new Ie(2,2),new Be({name:"BackgroundMaterial",uniforms:Es(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(A.colorSpace)!==de,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,m=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,y){M.getRGB(Va,Kl(n)),i.buffers.color.setClear(Va.r,Va.g,Va.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,y=1){r.set(M),c=y,d(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(r,c)},render:x,addToRenderList:g,dispose:v}}function Tm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let a=s,o=!1;function r(_,w,P,U,C){let D=!1;const F=u(U,P,w);a!==F&&(a=F,l(a.object)),D=m(_,U,P,C),D&&p(_,U,P,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(_,w,P,U),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,w,P){const U=P.wireframe===!0;let C=i[_.id];C===void 0&&(C={},i[_.id]=C);let D=C[w.id];D===void 0&&(D={},C[w.id]=D);let F=D[U];return F===void 0&&(F=f(c()),D[U]=F),F}function f(_){const w=[],P=[],U=[];for(let C=0;C<e;C++)w[C]=0,P[C]=0,U[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:U,object:_,attributes:{},index:null}}function m(_,w,P,U){const C=a.attributes,D=w.attributes;let F=0;const j=P.getAttributes();for(const H in j)if(j[H].location>=0){const ot=C[H];let _t=D[H];if(_t===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;F++}return a.attributesNum!==F||a.index!==U}function p(_,w,P,U){const C={},D=w.attributes;let F=0;const j=P.getAttributes();for(const H in j)if(j[H].location>=0){let ot=D[H];ot===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));const _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),C[H]=_t,F++}a.attributes=C,a.attributesNum=F,a.index=U}function x(){const _=a.newAttributes;for(let w=0,P=_.length;w<P;w++)_[w]=0}function g(_){d(_,0)}function d(_,w){const P=a.newAttributes,U=a.enabledAttributes,C=a.attributeDivisors;P[_]=1,U[_]===0&&(n.enableVertexAttribArray(_),U[_]=1),C[_]!==w&&(n.vertexAttribDivisor(_,w),C[_]=w)}function v(){const _=a.newAttributes,w=a.enabledAttributes;for(let P=0,U=w.length;P<U;P++)w[P]!==_[P]&&(n.disableVertexAttribArray(P),w[P]=0)}function M(_,w,P,U,C,D,F){F===!0?n.vertexAttribIPointer(_,w,P,C,D):n.vertexAttribPointer(_,w,P,U,C,D)}function y(_,w,P,U){x();const C=U.attributes,D=P.getAttributes(),F=w.defaultAttributeValues;for(const j in D){const H=D[j];if(H.location>=0){let lt=C[j];if(lt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),lt!==void 0){const ot=lt.normalized,_t=lt.itemSize,q=t.get(lt);if(q===void 0)continue;const B=q.buffer,V=q.type,et=q.bytesPerElement,W=V===n.INT||V===n.UNSIGNED_INT||lt.gpuType===vc;if(lt.isInterleavedBufferAttribute){const K=lt.data,dt=K.stride,X=lt.offset;if(K.isInstancedInterleavedBuffer){for(let at=0;at<H.locationSize;at++)d(H.location+at,K.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let at=0;at<H.locationSize;at++)g(H.location+at);n.bindBuffer(n.ARRAY_BUFFER,B);for(let at=0;at<H.locationSize;at++)M(H.location+at,_t/H.locationSize,V,ot,dt*et,(X+_t/H.locationSize*at)*et,W)}else{if(lt.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)d(H.location+K,lt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let K=0;K<H.locationSize;K++)g(H.location+K);n.bindBuffer(n.ARRAY_BUFFER,B);for(let K=0;K<H.locationSize;K++)M(H.location+K,_t/H.locationSize,V,ot,_t*et,_t/H.locationSize*K*et,W)}}else if(F!==void 0){const ot=F[j];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(H.location,ot);break;case 3:n.vertexAttrib3fv(H.location,ot);break;case 4:n.vertexAttrib4fv(H.location,ot);break;default:n.vertexAttrib1fv(H.location,ot)}}}}v()}function A(){I();for(const _ in i){const w=i[_];for(const P in w){const U=w[P];for(const C in U)h(U[C].object),delete U[C];delete w[P]}delete i[_]}}function R(_){if(i[_.id]===void 0)return;const w=i[_.id];for(const P in w){const U=w[P];for(const C in U)h(U[C].object),delete U[C];delete w[P]}delete i[_.id]}function E(_){for(const w in i){const P=i[w];if(P[_.id]===void 0)continue;const U=P[_.id];for(const C in U)h(U[C].object),delete U[C];delete P[_.id]}}function I(){b(),o=!0,a!==s&&(a=s,l(a.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Em(n,t,e){let i;function s(l){i=l}function a(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function r(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let p=0;p<u;p++)m+=h[p];e.update(m,i,1)}function c(l,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function Am(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==In&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(E){const I=E===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Vn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ti&&!I)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:A,maxSamples:R}}function Rm(n){const t=this;let e=null,i=0,s=!1,a=!1;const o=new Mi,r=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||p===null||p.length===0||a&&!g)a?h(null):l();else{const v=a?0:i,M=v*4;let y=d.clippingState||null;c.value=y,y=h(p,f,M,m);for(let A=0;A!==M;++A)y[A]=e[A];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,p!==!0||g===null){const d=m+x*4,v=f.matrixWorldInverse;r.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,y=m;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(v,r),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Cm(n){let t=new WeakMap;function e(o,r){return r===Ar?o.mapping=Ss:r===Rr&&(o.mapping=ws),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===Ar||r===Rr)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Vu(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const xs=4,D0=[.125,.215,.35,.446,.526,.582],Oi=20,ar=new Uc,L0=new Tt;let or=null,rr=0,cr=0,lr=!1;const Ni=(1+Math.sqrt(5))/2,fs=1/Ni,I0=[new z(-Ni,fs,0),new z(Ni,fs,0),new z(-fs,0,Ni),new z(fs,0,Ni),new z(0,Ni,-fs),new z(0,Ni,fs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Pm=new z;class U0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,a={}){const{size:o=256,position:r=Pm}=a;or=this._renderer.getRenderTarget(),rr=this._renderer.getActiveCubeFace(),cr=this._renderer.getActiveMipmapLevel(),lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,r),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(or,rr,cr),this._renderer.xr.enabled=lr,t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),or=this._renderer.getRenderTarget(),rr=this._renderer.getActiveCubeFace(),cr=this._renderer.getActiveMipmapLevel(),lr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Gn,format:In,colorSpace:Ts,depthBuffer:!1},s=N0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=N0(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(a)),this._blurMaterial=Lm(a,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,ar)}_sceneToCubeUV(t,e,i,s,a){const c=new fn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(L0),u.toneMapping=wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Le({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new Xt(new st,x);let d=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,d=!0):(x.color.copy(L0),d=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[M],a.y,a.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[M],a.z)):(c.up.set(0,l[M],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[M]));const A=this._cubeSize;Wa(s,y*A,M>2?A:0,A,A),u.setRenderTarget(s),d&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=F0());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const c=this._cubeSize;Wa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ar)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=I0[(s-a-1)%I0.length];this._blur(t,a-1,a,o,r)}e.autoClear=i}_blur(t,e,i,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",a),this._halfBlur(o,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Oi-1),x=a/p,g=isFinite(a)?1+Math.floor(h*x):Oi;g>Oi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);const d=[];let v=0;for(let E=0;E<Oi;++E){const I=E/x,b=Math.exp(-I*I/2);d.push(b),E===0?v+=b:E<g&&(v+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-i;const y=this._sizeLods[s],A=3*y*(s>M-xs?s-M+xs:0),R=4*(this._cubeSize-y);Wa(e,A,R,3*y,2*y),c.setRenderTarget(e),c.render(u,ar)}}function Dm(n){const t=[],e=[],i=[];let s=n;const a=n-xs+1+D0.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let c=1/r;o>n-xs?c=D0[o-n+xs-1]:o===0&&(c=0),i.push(c);const l=1/(r-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,p=6,x=3,g=2,d=1,v=new Float32Array(x*p*m),M=new Float32Array(g*p*m),y=new Float32Array(d*p*m);for(let R=0;R<m;R++){const E=R%3*2/3-1,I=R>2?0:-1,b=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];v.set(b,x*p*R),M.set(f,g*p*R);const _=[R,R,R,R,R,R];y.set(_,d*p*R)}const A=new Ae;A.setAttribute("position",new Te(v,x)),A.setAttribute("uv",new Te(M,g)),A.setAttribute("faceIndex",new Te(y,d)),t.push(A),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function N0(n,t,e){const i=new bn(n,t,e);return i.texture.mapping=yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Lm(n,t,e){const i=new Float32Array(Oi),s=new z(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function F0(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function O0(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Nc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Im(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const c=r.mapping,l=c===Ar||c===Rr,h=c===Ss||c===ws;if(l||h){let u=t.get(r);const f=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new U0(n)),u=l?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const m=r.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new U0(n)),u=l?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function s(r){let c=0;const l=6;for(let h=0;h<l;h++)r[h]!==void 0&&c++;return c===l}function a(r){const c=r.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Um(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ea("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Nm(n,t,e,i){const s={},a=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const m=a.get(f);m&&(t.remove(m),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],n.ARRAY_BUFFER)}function l(u){const f=[],m=u.index,p=u.attributes.position;let x=0;if(m!==null){const v=m.array;x=m.version;for(let M=0,y=v.length;M<y;M+=3){const A=v[M+0],R=v[M+1],E=v[M+2];f.push(A,R,R,E,E,A)}}else if(p!==void 0){const v=p.array;x=p.version;for(let M=0,y=v.length/3-1;M<y;M+=3){const A=M+0,R=M+1,E=M+2;f.push(A,R,R,E,E,A)}}else return;const g=new(Wl(f)?Zl:Yl)(f,1);g.version=x;const d=a.get(u);d&&t.remove(d),a.set(u,g)}function h(u){const f=a.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return a.get(u)}return{get:r,update:c,getWireframeAttribute:h}}function Fm(n,t,e){let i;function s(f){i=f}let a,o;function r(f){a=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,a,f*o),e.update(m,i,1)}function l(f,m,p){p!==0&&(n.drawElementsInstanced(i,m,a,f*o,p),e.update(m,i,p))}function h(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,f,0,p);let g=0;for(let d=0;d<p;d++)g+=m[d];e.update(g,i,1)}function u(f,m,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,a,f,0,x,0,p);let d=0;for(let v=0;v<p;v++)d+=m[v]*x[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Om(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=r*(a/3);break;case n.LINES:e.lines+=r*(a/2);break;case n.LINE_STRIP:e.lines+=r*(a-1);break;case n.LINE_LOOP:e.lines+=r*a;break;case n.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function zm(n,t,e){const i=new WeakMap,s=new _e;function a(o,r,c){const l=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(r);if(f===void 0||f.count!==u){let _=function(){I.dispose(),i.delete(r),r.removeEventListener("dispose",_)};var m=_;f!==void 0&&f.texture.dispose();const p=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,d=r.morphAttributes.position||[],v=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let A=r.attributes.position.count*y,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const E=new Float32Array(A*R*4*u),I=new Xl(E,A,R,u);I.type=ti,I.needsUpdate=!0;const b=y*4;for(let w=0;w<u;w++){const P=d[w],U=v[w],C=M[w],D=A*R*4*w;for(let F=0;F<P.count;F++){const j=F*b;p===!0&&(s.fromBufferAttribute(P,F),E[D+j+0]=s.x,E[D+j+1]=s.y,E[D+j+2]=s.z,E[D+j+3]=0),x===!0&&(s.fromBufferAttribute(U,F),E[D+j+4]=s.x,E[D+j+5]=s.y,E[D+j+6]=s.z,E[D+j+7]=0),g===!0&&(s.fromBufferAttribute(C,F),E[D+j+8]=s.x,E[D+j+9]=s.y,E[D+j+10]=s.z,E[D+j+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new gt(A,R)},i.set(r,f),r.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const x=r.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function Bm(n,t,e,i){let s=new WeakMap;function a(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}const ph=new tn,z0=new eh(1,1),mh=new Xl,gh=new Au,xh=new Jl,B0=[],k0=[],G0=new Float32Array(16),H0=new Float32Array(9),V0=new Float32Array(4);function Us(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=B0[s];if(a===void 0&&(a=new Float32Array(s),B0[s]=a),t!==0){i.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,n[o].toArray(a,r)}return a}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wo(n,t){let e=k0[t];e===void 0&&(e=new Int32Array(t),k0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function km(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function Hm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Wm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;V0.set(i),n.uniformMatrix2fv(this.addr,!1,V0),He(e,i)}}function Xm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;H0.set(i),n.uniformMatrix3fv(this.addr,!1,H0),He(e,i)}}function qm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;G0.set(i),n.uniformMatrix4fv(this.addr,!1,G0),He(e,i)}}function Ym(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Jm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function eg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(z0.compareFunction=Vl,a=z0):a=ph,e.setTexture2D(t||a,s)}function ng(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gh,s)}function ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||xh,s)}function sg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mh,s)}function ag(n){switch(n){case 5126:return km;case 35664:return Gm;case 35665:return Hm;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return jm;case 5125:return Jm;case 36294:return $m;case 36295:return Qm;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function og(n,t){n.uniform1fv(this.addr,t)}function rg(n,t){const e=Us(t,this.size,2);n.uniform2fv(this.addr,e)}function cg(n,t){const e=Us(t,this.size,3);n.uniform3fv(this.addr,e)}function lg(n,t){const e=Us(t,this.size,4);n.uniform4fv(this.addr,e)}function hg(n,t){const e=Us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ug(n,t){const e=Us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fg(n,t){const e=Us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dg(n,t){n.uniform1iv(this.addr,t)}function pg(n,t){n.uniform2iv(this.addr,t)}function mg(n,t){n.uniform3iv(this.addr,t)}function gg(n,t){n.uniform4iv(this.addr,t)}function xg(n,t){n.uniform1uiv(this.addr,t)}function _g(n,t){n.uniform2uiv(this.addr,t)}function vg(n,t){n.uniform3uiv(this.addr,t)}function Mg(n,t){n.uniform4uiv(this.addr,t)}function yg(n,t,e){const i=this.cache,s=t.length,a=wo(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ph,a[o])}function bg(n,t,e){const i=this.cache,s=t.length,a=wo(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gh,a[o])}function Sg(n,t,e){const i=this.cache,s=t.length,a=wo(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xh,a[o])}function wg(n,t,e){const i=this.cache,s=t.length,a=wo(e,s);Ge(i,a)||(n.uniform1iv(this.addr,a),He(i,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mh,a[o])}function Tg(n){switch(n){case 5126:return og;case 35664:return rg;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return _g;case 36295:return vg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}class Eg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}}class Ag{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tg(e.type)}}class Rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],i)}}}const hr=/(\w+)(\])?(\[|\.)?/g;function W0(n,t){n.seq.push(t),n.map[t.id]=t}function Cg(n,t,e){const i=n.name,s=i.length;for(hr.lastIndex=0;;){const a=hr.exec(i),o=hr.lastIndex;let r=a[1];const c=a[2]==="]",l=a[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===s){W0(e,l===void 0?new Eg(r,n,t):new Ag(r,n,t));break}else{let u=e.map[r];u===void 0&&(u=new Rg(r),W0(e,u)),e=u}}}class ro{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);Cg(a,o,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],c=i[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function X0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Pg=37297;let Dg=0;function Lg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const q0=new te;function Ig(n){oe._getMatrix(q0,oe.workingColorSpace,n);const t=`mat3( ${q0.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Y0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+a+`

`+Lg(n.getShaderSource(t),r)}else return a}function Ug(n,t){const e=Ig(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(n,t){let e;switch(t){case Al:e="Linear";break;case Rl:e="Reinhard";break;case Cl:e="Cineon";break;case _c:e="ACESFilmic";break;case Dl:e="AgX";break;case Ll:e="Neutral";break;case Pl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xa=new z;function Fg(){oe.getLuminanceCoefficients(Xa);const n=Xa.x.toFixed(4),t=Xa.y.toFixed(4),e=Xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function zg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),o=a.name;let r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:n.getAttribLocation(t,o),locationSize:r}}return e}function Ys(n){return n!==""}function Z0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function K0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(n){return n.replace(kg,Hg)}const Gg=new Map;function Hg(n,t){let e=ee[t];if(e===void 0){const i=Gg.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function j0(n){return n.replace(Vg,Wg)}function Wg(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function J0(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Zg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case au:t="ENVMAP_BLENDING_MIX";break;case ou:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jg(n,t,e,i){const s=n.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const c=Xg(e),l=qg(e),h=Yg(e),u=Zg(e),f=Kg(e),m=Og(e),p=zg(a),x=s.createProgram();let g,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ys).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ys).join(`
`),d.length>0&&(d+=`
`)):(g=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),d=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ee.tonemapping_pars_fragment:"",e.toneMapping!==wi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=uc(o),o=Z0(o,e),o=K0(o,e),r=uc(r),r=Z0(r,e),r=K0(r,e),o=j0(o),r=j0(r),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=v+g+o,y=v+d+r,A=X0(s,s.VERTEX_SHADER,M),R=X0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(w){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",C=s.getShaderInfoLog(R)||"",D=P.trim(),F=U.trim(),j=C.trim();let H=!0,lt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,R);else{const ot=Y0(s,A,"vertex"),_t=Y0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+ot+`
`+_t)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||j==="")&&(lt=!1);lt&&(w.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:g},fragmentShader:{log:j,prefix:d}})}s.deleteShader(A),s.deleteShader(R),I=new ro(s,x),b=Bg(s,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Pg)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}let Jg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Qg(t),e.set(t,i)),i}}class Qg{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}}function t1(n,t,e,i,s,a,o){const r=new Ec,c=new $g,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,_,w,P,U){const C=P.fog,D=U.geometry,F=b.isMeshStandardMaterial?P.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),H=j&&j.mapping===yo?j.image.height:null,lt=p[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const ot=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,_t=ot!==void 0?ot.length:0;let q=0;D.morphAttributes.position!==void 0&&(q=1),D.morphAttributes.normal!==void 0&&(q=2),D.morphAttributes.color!==void 0&&(q=3);let B,V,et,W;if(lt){const ue=Nn[lt];B=ue.vertexShader,V=ue.fragmentShader}else B=b.vertexShader,V=b.fragmentShader,c.update(b),et=c.getVertexShaderID(b),W=c.getFragmentShaderID(b);const K=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),X=U.isInstancedMesh===!0,at=U.isBatchedMesh===!0,k=!!b.map,J=!!b.matcap,S=!!j,O=!!b.aoMap,G=!!b.lightMap,it=!!b.bumpMap,Q=!!b.normalMap,pt=!!b.displacementMap,rt=!!b.emissiveMap,xt=!!b.metalnessMap,Dt=!!b.roughnessMap,Nt=b.anisotropy>0,N=b.clearcoat>0,T=b.dispersion>0,Y=b.iridescence>0,ct=b.sheen>0,vt=b.transmission>0,ut=Nt&&!!b.anisotropyMap,Ot=N&&!!b.clearcoatMap,Et=N&&!!b.clearcoatNormalMap,mt=N&&!!b.clearcoatRoughnessMap,Mt=Y&&!!b.iridescenceMap,bt=Y&&!!b.iridescenceThicknessMap,At=ct&&!!b.sheenColorMap,Vt=ct&&!!b.sheenRoughnessMap,kt=!!b.specularMap,Lt=!!b.specularColorMap,Qt=!!b.specularIntensityMap,Z=vt&&!!b.transmissionMap,Pt=vt&&!!b.thicknessMap,It=!!b.gradientMap,Bt=!!b.alphaMap,Rt=b.alphaTest>0,yt=!!b.alphaHash,Ht=!!b.extensions;let $t=wi;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&($t=n.toneMapping);const Me={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:B,fragmentShader:V,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:at,batchingColor:at&&U._colorsTexture!==null,instancing:X,instancingColor:X&&U.instanceColor!==null,instancingMorph:X&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ts,alphaToCoverage:!!b.alphaToCoverage,map:k,matcap:J,envMap:S,envMapMode:S&&j.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:G,bumpMap:it,normalMap:Q,displacementMap:f&&pt,emissiveMap:rt,normalMapObjectSpace:Q&&b.normalMapType===hu,normalMapTangentSpace:Q&&b.normalMapType===Hl,metalnessMap:xt,roughnessMap:Dt,anisotropy:Nt,anisotropyMap:ut,clearcoat:N,clearcoatMap:Ot,clearcoatNormalMap:Et,clearcoatRoughnessMap:mt,dispersion:T,iridescence:Y,iridescenceMap:Mt,iridescenceThicknessMap:bt,sheen:ct,sheenColorMap:At,sheenRoughnessMap:Vt,specularMap:kt,specularColorMap:Lt,specularIntensityMap:Qt,transmission:vt,transmissionMap:Z,thicknessMap:Pt,gradientMap:It,opaque:b.transparent===!1&&b.blending===Ms&&b.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Rt,alphaHash:yt,combine:b.combine,mapUv:k&&x(b.map.channel),aoMapUv:O&&x(b.aoMap.channel),lightMapUv:G&&x(b.lightMap.channel),bumpMapUv:it&&x(b.bumpMap.channel),normalMapUv:Q&&x(b.normalMap.channel),displacementMapUv:pt&&x(b.displacementMap.channel),emissiveMapUv:rt&&x(b.emissiveMap.channel),metalnessMapUv:xt&&x(b.metalnessMap.channel),roughnessMapUv:Dt&&x(b.roughnessMap.channel),anisotropyMapUv:ut&&x(b.anisotropyMap.channel),clearcoatMapUv:Ot&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(b.sheenRoughnessMap.channel),specularMapUv:kt&&x(b.specularMap.channel),specularColorMapUv:Lt&&x(b.specularColorMap.channel),specularIntensityMapUv:Qt&&x(b.specularIntensityMap.channel),transmissionMapUv:Z&&x(b.transmissionMap.channel),thicknessMapUv:Pt&&x(b.thicknessMap.channel),alphaMapUv:Bt&&x(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Q||Nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(k||Bt),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:q,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:k&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function d(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const w in b.defines)_.push(w),_.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(v(_,b),M(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function v(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),_.gradientMap&&r.enable(22),b.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),b.push(r.mask)}function y(b){const _=p[b.type];let w;if(_){const P=Nn[_];w=na.clone(P.uniforms)}else w=b.uniforms;return w}function A(b,_){let w;for(let P=0,U=h.length;P<U;P++){const C=h[P];if(C.cacheKey===_){w=C,++w.usedTimes;break}}return w===void 0&&(w=new jg(n,_,b,a),h.push(w)),w}function R(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:A,releaseProgram:R,releaseShaderCache:E,programs:h,dispose:I}}function e1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,c){n.get(o)[r]=c}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function n1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Q0(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,m,p,x,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=p,d.renderOrder=u.renderOrder,d.z=x,d.group=g),t++,d}function r(u,f,m,p,x,g){const d=o(u,f,m,p,x,g);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(u,f,m,p,x,g){const d=o(u,f,m,p,x,g);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||n1),i.length>1&&i.sort(f||$0),s.length>1&&s.sort(f||$0)}function h(){for(let u=t,f=n.length;u<f;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:r,unshift:c,finish:h,sort:l}}function i1(){let n=new WeakMap;function t(i,s){const a=n.get(i);let o;return a===void 0?(o=new Q0,n.set(i,[o])):s>=a.length?(o=new Q0,a.push(o)):o=a[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function s1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Tt};break;case"SpotLight":e={position:new z,direction:new z,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function a1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let o1=0;function r1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function c1(n){const t=new s1,e=a1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);const s=new z,a=new pe,o=new pe;function r(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,p=0,x=0,g=0,d=0,v=0,M=0,y=0,A=0,R=0,E=0;l.sort(r1);for(let b=0,_=l.length;b<_;b++){const w=l[b],P=w.color,U=w.intensity,C=w.distance,D=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=P.r*U,u+=P.g*U,f+=P.b*U;else if(w.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(w.sh.coefficients[F],U);E++}else if(w.isDirectionalLight){const F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const j=w.shadow,H=e.get(w);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=w.shadow.matrix,v++}i.directional[m]=F,m++}else if(w.isSpotLight){const F=t.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(P).multiplyScalar(U),F.distance=C,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[x]=F;const j=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,j.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[x]=j.matrix,w.castShadow){const H=e.get(w);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=D,y++}x++}else if(w.isRectAreaLight){const F=t.get(w);F.color.copy(P).multiplyScalar(U),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=F,g++}else if(w.isPointLight){const F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){const j=w.shadow,H=e.get(w);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=w.shadow.matrix,M++}i.point[p]=F,p++}else if(w.isHemisphereLight){const F=t.get(w);F.skyColor.copy(w.color).multiplyScalar(U),F.groundColor.copy(w.groundColor).multiplyScalar(U),i.hemi[d]=F,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==d||I.numDirectionalShadows!==v||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==A||I.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=d,I.numDirectionalShadows=v,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=A,I.numLightProbes=E,i.version=o1++)}function c(l,h){let u=0,f=0,m=0,p=0,x=0;const g=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){const M=l[d];if(M.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const y=i.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),a.copy(M.matrixWorld),a.premultiply(g),o.extractRotation(a),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:r,setupView:c,state:i}}function tl(n){const t=new c1(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:a,pushShadow:o}}function l1(n){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new tl(n),t.set(s,[r])):a>=o.length?(r=new tl(n),o.push(r)):r=o[a],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function f1(n,t,e){let i=new Rc;const s=new gt,a=new gt,o=new _e,r=new Lf({depthPacking:lu}),c=new If,l={},h=e.maxTextureSize,u={[Ti]:Qe,[Qe]:Ti,[Oe]:Oe},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:h1,fragmentShader:u1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const p=new Ae;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let d=this.type;this.render=function(R,E,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const b=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),P=n.state;P.setBlending(si),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=d!==Qn&&this.type===Qn,C=d===Qn&&this.type!==Qn;for(let D=0,F=R.length;D<F;D++){const j=R[D],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const lt=H.getFrameExtents();if(s.multiply(lt),a.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/lt.x),s.x=a.x*lt.x,H.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/lt.y),s.y=a.y*lt.y,H.mapSize.y=a.y)),H.map===null||U===!0||C===!0){const _t=this.type!==Qn?{minFilter:yn,magFilter:yn}:{};H.map!==null&&H.map.dispose(),H.map=new bn(s.x,s.y,_t),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ot=H.getViewportCount();for(let _t=0;_t<ot;_t++){const q=H.getViewport(_t);o.set(a.x*q.x,a.y*q.y,a.x*q.z,a.y*q.w),P.viewport(o),H.updateMatrices(j,_t),i=H.getFrustum(),y(E,I,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Qn&&v(H,I),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(b,_,w)};function v(R,E){const I=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(E,null,I,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(E,null,I,m,x,null)}function M(R,E,I,b){let _=null;const w=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)_=w;else if(_=I.isPointLight===!0?c:r,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const P=_.uuid,U=E.uuid;let C=l[P];C===void 0&&(C={},l[P]=C);let D=C[U];D===void 0&&(D=_.clone(),C[U]=D,E.addEventListener("dispose",A)),_=D}if(_.visible=E.visible,_.wireframe=E.wireframe,b===Qn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const P=n.properties.get(_);P.light=I}return _}function y(R,E,I,b,_){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===Qn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const U=t.update(R),C=R.material;if(Array.isArray(C)){const D=U.groups;for(let F=0,j=D.length;F<j;F++){const H=D[F],lt=C[H.materialIndex];if(lt&&lt.visible){const ot=M(R,lt,b,_);R.onBeforeShadow(n,R,E,I,U,ot,H),n.renderBufferDirect(I,null,U,ot,R,H),R.onAfterShadow(n,R,E,I,U,ot,H)}}}else if(C.visible){const D=M(R,C,b,_);R.onBeforeShadow(n,R,E,I,U,D,null),n.renderBufferDirect(I,null,U,D,R,null),R.onAfterShadow(n,R,E,I,U,D,null)}}const P=R.children;for(let U=0,C=P.length;U<C;U++)y(P[U],E,I,b,_)}function A(R){R.target.removeEventListener("dispose",A);for(const I in l){const b=l[I],_=R.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const d1={[Mr]:yr,[br]:Tr,[Sr]:Er,[bs]:wr,[yr]:Mr,[Tr]:br,[Er]:Sr,[wr]:bs};function p1(n,t){function e(){let Z=!1;const Pt=new _e;let It=null;const Bt=new _e(0,0,0,0);return{setMask:function(Rt){It!==Rt&&!Z&&(n.colorMask(Rt,Rt,Rt,Rt),It=Rt)},setLocked:function(Rt){Z=Rt},setClear:function(Rt,yt,Ht,$t,Me){Me===!0&&(Rt*=$t,yt*=$t,Ht*=$t),Pt.set(Rt,yt,Ht,$t),Bt.equals(Pt)===!1&&(n.clearColor(Rt,yt,Ht,$t),Bt.copy(Pt))},reset:function(){Z=!1,It=null,Bt.set(-1,0,0,0)}}}function i(){let Z=!1,Pt=!1,It=null,Bt=null,Rt=null;return{setReversed:function(yt){if(Pt!==yt){const Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Pt=yt;const $t=Rt;Rt=null,this.setClear($t)}},getReversed:function(){return Pt},setTest:function(yt){yt?K(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(yt){It!==yt&&!Z&&(n.depthMask(yt),It=yt)},setFunc:function(yt){if(Pt&&(yt=d1[yt]),Bt!==yt){switch(yt){case Mr:n.depthFunc(n.NEVER);break;case yr:n.depthFunc(n.ALWAYS);break;case br:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Sr:n.depthFunc(n.EQUAL);break;case wr:n.depthFunc(n.GEQUAL);break;case Tr:n.depthFunc(n.GREATER);break;case Er:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=yt}},setLocked:function(yt){Z=yt},setClear:function(yt){Rt!==yt&&(Pt&&(yt=1-yt),n.clearDepth(yt),Rt=yt)},reset:function(){Z=!1,It=null,Bt=null,Rt=null,Pt=!1}}}function s(){let Z=!1,Pt=null,It=null,Bt=null,Rt=null,yt=null,Ht=null,$t=null,Me=null;return{setTest:function(ue){Z||(ue?K(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(ue){Pt!==ue&&!Z&&(n.stencilMask(ue),Pt=ue)},setFunc:function(ue,Yn,Un){(It!==ue||Bt!==Yn||Rt!==Un)&&(n.stencilFunc(ue,Yn,Un),It=ue,Bt=Yn,Rt=Un)},setOp:function(ue,Yn,Un){(yt!==ue||Ht!==Yn||$t!==Un)&&(n.stencilOp(ue,Yn,Un),yt=ue,Ht=Yn,$t=Un)},setLocked:function(ue){Z=ue},setClear:function(ue){Me!==ue&&(n.clearStencil(ue),Me=ue)},reset:function(){Z=!1,Pt=null,It=null,Bt=null,Rt=null,yt=null,Ht=null,$t=null,Me=null}}}const a=new e,o=new i,r=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,m=[],p=null,x=!1,g=null,d=null,v=null,M=null,y=null,A=null,R=null,E=new Tt(0,0,0),I=0,b=!1,_=null,w=null,P=null,U=null,C=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,j=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=j>=2);let lt=null,ot={};const _t=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),B=new _e().fromArray(_t),V=new _e().fromArray(q);function et(Z,Pt,It,Bt){const Rt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(Z,yt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<It;Ht++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Pt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(Pt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return yt}const W={};W[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),K(n.DEPTH_TEST),o.setFunc(bs),it(!1),Q(Yc),K(n.CULL_FACE),O(si);function K(Z){h[Z]!==!0&&(n.enable(Z),h[Z]=!0)}function dt(Z){h[Z]!==!1&&(n.disable(Z),h[Z]=!1)}function X(Z,Pt){return u[Z]!==Pt?(n.bindFramebuffer(Z,Pt),u[Z]=Pt,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Pt),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Pt),!0):!1}function at(Z,Pt){let It=m,Bt=!1;if(Z){It=f.get(Pt),It===void 0&&(It=[],f.set(Pt,It));const Rt=Z.textures;if(It.length!==Rt.length||It[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Ht=Rt.length;yt<Ht;yt++)It[yt]=n.COLOR_ATTACHMENT0+yt;It.length=Rt.length,Bt=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(It)}function k(Z){return p!==Z?(n.useProgram(Z),p=Z,!0):!1}const J={[Fi]:n.FUNC_ADD,[Hh]:n.FUNC_SUBTRACT,[Vh]:n.FUNC_REVERSE_SUBTRACT};J[Wh]=n.MIN,J[Xh]=n.MAX;const S={[qh]:n.ZERO,[Yh]:n.ONE,[Zh]:n.SRC_COLOR,[_r]:n.SRC_ALPHA,[tu]:n.SRC_ALPHA_SATURATE,[$h]:n.DST_COLOR,[jh]:n.DST_ALPHA,[Kh]:n.ONE_MINUS_SRC_COLOR,[vr]:n.ONE_MINUS_SRC_ALPHA,[Qh]:n.ONE_MINUS_DST_COLOR,[Jh]:n.ONE_MINUS_DST_ALPHA,[eu]:n.CONSTANT_COLOR,[nu]:n.ONE_MINUS_CONSTANT_COLOR,[iu]:n.CONSTANT_ALPHA,[su]:n.ONE_MINUS_CONSTANT_ALPHA};function O(Z,Pt,It,Bt,Rt,yt,Ht,$t,Me,ue){if(Z===si){x===!0&&(dt(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),Z!==Gh){if(Z!==g||ue!==b){if((d!==Fi||y!==Fi)&&(n.blendEquation(n.FUNC_ADD),d=Fi,y=Fi),ue)switch(Z){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,M=null,A=null,R=null,E.set(0,0,0),I=0,g=Z,b=ue}return}Rt=Rt||Pt,yt=yt||It,Ht=Ht||Bt,(Pt!==d||Rt!==y)&&(n.blendEquationSeparate(J[Pt],J[Rt]),d=Pt,y=Rt),(It!==v||Bt!==M||yt!==A||Ht!==R)&&(n.blendFuncSeparate(S[It],S[Bt],S[yt],S[Ht]),v=It,M=Bt,A=yt,R=Ht),($t.equals(E)===!1||Me!==I)&&(n.blendColor($t.r,$t.g,$t.b,Me),E.copy($t),I=Me),g=Z,b=!1}function G(Z,Pt){Z.side===Oe?dt(n.CULL_FACE):K(n.CULL_FACE);let It=Z.side===Qe;Pt&&(It=!It),it(It),Z.blending===Ms&&Z.transparent===!1?O(si):O(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),a.setMask(Z.colorWrite);const Bt=Z.stencilWrite;r.setTest(Bt),Bt&&(r.setMask(Z.stencilWriteMask),r.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),r.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),rt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(Z){_!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),_=Z)}function Q(Z){Z!==Bh?(K(n.CULL_FACE),Z!==w&&(Z===Yc?n.cullFace(n.BACK):Z===kh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),w=Z}function pt(Z){Z!==P&&(F&&n.lineWidth(Z),P=Z)}function rt(Z,Pt,It){Z?(K(n.POLYGON_OFFSET_FILL),(U!==Pt||C!==It)&&(n.polygonOffset(Pt,It),U=Pt,C=It)):dt(n.POLYGON_OFFSET_FILL)}function xt(Z){Z?K(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function Dt(Z){Z===void 0&&(Z=n.TEXTURE0+D-1),lt!==Z&&(n.activeTexture(Z),lt=Z)}function Nt(Z,Pt,It){It===void 0&&(lt===null?It=n.TEXTURE0+D-1:It=lt);let Bt=ot[It];Bt===void 0&&(Bt={type:void 0,texture:void 0},ot[It]=Bt),(Bt.type!==Z||Bt.texture!==Pt)&&(lt!==It&&(n.activeTexture(It),lt=It),n.bindTexture(Z,Pt||W[Z]),Bt.type=Z,Bt.texture=Pt)}function N(){const Z=ot[lt];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{n.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{n.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{n.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function mt(){try{n.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{n.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(){try{n.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(Z){B.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function Vt(Z){V.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),V.copy(Z))}function kt(Z,Pt){let It=l.get(Pt);It===void 0&&(It=new WeakMap,l.set(Pt,It));let Bt=It.get(Z);Bt===void 0&&(Bt=n.getUniformBlockIndex(Pt,Z.name),It.set(Z,Bt))}function Lt(Z,Pt){const Bt=l.get(Pt).get(Z);c.get(Pt)!==Bt&&(n.uniformBlockBinding(Pt,Bt,Z.__bindingPointIndex),c.set(Pt,Bt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,ot={},u={},f=new WeakMap,m=[],p=null,x=!1,g=null,d=null,v=null,M=null,y=null,A=null,R=null,E=new Tt(0,0,0),I=0,b=!1,_=null,w=null,P=null,U=null,C=null,B.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:K,disable:dt,bindFramebuffer:X,drawBuffers:at,useProgram:k,setBlending:O,setMaterial:G,setFlipSided:it,setCullFace:Q,setLineWidth:pt,setPolygonOffset:rt,setScissorTest:xt,activeTexture:Dt,bindTexture:Nt,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:Y,texImage2D:Mt,texImage3D:bt,updateUBOMapping:kt,uniformBlockBinding:Lt,texStorage2D:Et,texStorage3D:mt,texSubImage2D:ct,texSubImage3D:vt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ot,scissor:At,viewport:Vt,reset:Qt}}function m1(n,t,e,i,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return m?new OffscreenCanvas(N,T):fo("canvas")}function x(N,T,Y){let ct=1;const vt=Nt(N);if((vt.width>Y||vt.height>Y)&&(ct=Y/Math.max(vt.width,vt.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ut=Math.floor(ct*vt.width),Ot=Math.floor(ct*vt.height);u===void 0&&(u=p(ut,Ot));const Et=T?p(ut,Ot):u;return Et.width=ut,Et.height=Ot,Et.getContext("2d").drawImage(N,0,0,ut,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ut+"x"+Ot+")."),Et}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),N;return N}function g(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,T,Y,ct,vt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut=T;if(T===n.RED&&(Y===n.FLOAT&&(ut=n.R32F),Y===n.HALF_FLOAT&&(ut=n.R16F),Y===n.UNSIGNED_BYTE&&(ut=n.R8)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ut=n.R8UI),Y===n.UNSIGNED_SHORT&&(ut=n.R16UI),Y===n.UNSIGNED_INT&&(ut=n.R32UI),Y===n.BYTE&&(ut=n.R8I),Y===n.SHORT&&(ut=n.R16I),Y===n.INT&&(ut=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ut=n.RG32F),Y===n.HALF_FLOAT&&(ut=n.RG16F),Y===n.UNSIGNED_BYTE&&(ut=n.RG8)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ut=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ut=n.RG16UI),Y===n.UNSIGNED_INT&&(ut=n.RG32UI),Y===n.BYTE&&(ut=n.RG8I),Y===n.SHORT&&(ut=n.RG16I),Y===n.INT&&(ut=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),Y===n.UNSIGNED_INT&&(ut=n.RGB32UI),Y===n.BYTE&&(ut=n.RGB8I),Y===n.SHORT&&(ut=n.RGB16I),Y===n.INT&&(ut=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ut=n.RGBA32UI),Y===n.BYTE&&(ut=n.RGBA8I),Y===n.SHORT&&(ut=n.RGBA16I),Y===n.INT&&(ut=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),T===n.RGBA){const Ot=vt?ho:oe.getTransfer(ct);Y===n.FLOAT&&(ut=n.RGBA32F),Y===n.HALF_FLOAT&&(ut=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ut=Ot===de?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function y(N,T){let Y;return N?T===null||T===Hi||T===$s?Y=n.DEPTH24_STENCIL8:T===ti?Y=n.DEPTH32F_STENCIL8:T===Js&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===$s?Y=n.DEPTH_COMPONENT24:T===ti?Y=n.DEPTH_COMPONENT32F:T===Js&&(Y=n.DEPTH_COMPONENT16),Y}function A(N,T){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==yn&&N.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function R(N){const T=N.target;T.removeEventListener("dispose",R),I(T),T.isVideoTexture&&h.delete(T)}function E(N){const T=N.target;T.removeEventListener("dispose",E),_(T)}function I(N){const T=i.get(N);if(T.__webglInit===void 0)return;const Y=N.source,ct=f.get(Y);if(ct){const vt=ct[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&b(N),Object.keys(ct).length===0&&f.delete(Y)}i.remove(N)}function b(N){const T=i.get(N);n.deleteTexture(T.__webglTexture);const Y=N.source,ct=f.get(Y);delete ct[T.__cacheKey],o.memory.textures--}function _(N){const T=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let vt=0;vt<T.__webglFramebuffer[ct].length;vt++)n.deleteFramebuffer(T.__webglFramebuffer[ct][vt]);else n.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)n.deleteFramebuffer(T.__webglFramebuffer[ct]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Y=N.textures;for(let ct=0,vt=Y.length;ct<vt;ct++){const ut=i.get(Y[ct]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),i.remove(Y[ct])}i.remove(N)}let w=0;function P(){w=0}function U(){const N=w;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),w+=1,N}function C(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function D(N,T){const Y=i.get(N);if(N.isVideoTexture&&xt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){const ct=N.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,N,T);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function F(N,T){const Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){W(Y,N,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function j(N,T){const Y=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){W(Y,N,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function H(N,T){const Y=i.get(N);if(N.version>0&&Y.__version!==N.version){K(Y,N,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}const lt={[lo]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[Cr]:n.MIRRORED_REPEAT},ot={[yn]:n.NEAREST,[ru]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Co]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},_t={[uu]:n.NEVER,[xu]:n.ALWAYS,[fu]:n.LESS,[Vl]:n.LEQUAL,[du]:n.EQUAL,[gu]:n.GEQUAL,[pu]:n.GREATER,[mu]:n.NOTEQUAL};function q(N,T){if(T.type===ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===Co||T.magFilter===xa||T.magFilter===Bi||T.minFilter===zn||T.minFilter===Co||T.minFilter===xa||T.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,lt[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,lt[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,lt[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ot[T.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,_t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==xa&&T.minFilter!==Bi||T.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function B(N,T){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",R));const ct=T.source;let vt=f.get(ct);vt===void 0&&(vt={},f.set(ct,vt));const ut=C(T);if(ut!==N.__cacheKey){vt[ut]===void 0&&(vt[ut]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),vt[ut].usedTimes++;const Ot=vt[N.__cacheKey];Ot!==void 0&&(vt[N.__cacheKey].usedTimes--,Ot.usedTimes===0&&b(T)),N.__cacheKey=ut,N.__webglTexture=vt[ut].texture}return Y}function V(N,T,Y){return Math.floor(Math.floor(N/Y)/T)}function et(N,T,Y,ct){const ut=N.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,ct,T.data);else{ut.sort((bt,At)=>bt.start-At.start);let Ot=0;for(let bt=1;bt<ut.length;bt++){const At=ut[Ot],Vt=ut[bt],kt=At.start+At.count,Lt=V(Vt.start,T.width,4),Qt=V(At.start,T.width,4);Vt.start<=kt+1&&Lt===Qt&&V(Vt.start+Vt.count-1,T.width,4)===Lt?At.count=Math.max(At.count,Vt.start+Vt.count-At.start):(++Ot,ut[Ot]=Vt)}ut.length=Ot+1;const Et=n.getParameter(n.UNPACK_ROW_LENGTH),mt=n.getParameter(n.UNPACK_SKIP_PIXELS),Mt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let bt=0,At=ut.length;bt<At;bt++){const Vt=ut[bt],kt=Math.floor(Vt.start/4),Lt=Math.ceil(Vt.count/4),Qt=kt%T.width,Z=Math.floor(kt/T.width),Pt=Lt,It=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(n.TEXTURE_2D,0,Qt,Z,Pt,It,Y,ct,T.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Et),n.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function W(N,T,Y){let ct=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=n.TEXTURE_3D);const vt=B(N,T),ut=T.source;e.bindTexture(ct,N.__webglTexture,n.TEXTURE0+Y);const Ot=i.get(ut);if(ut.version!==Ot.__version||vt===!0){e.activeTexture(n.TEXTURE0+Y);const Et=oe.getPrimaries(oe.workingColorSpace),mt=T.colorSpace===yi?null:oe.getPrimaries(T.colorSpace),Mt=T.colorSpace===yi||Et===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let bt=x(T.image,!1,s.maxTextureSize);bt=Dt(T,bt);const At=a.convert(T.format,T.colorSpace),Vt=a.convert(T.type);let kt=M(T.internalFormat,At,Vt,T.colorSpace,T.isVideoTexture);q(ct,T);let Lt;const Qt=T.mipmaps,Z=T.isVideoTexture!==!0,Pt=Ot.__version===void 0||vt===!0,It=ut.dataReady,Bt=A(T,bt);if(T.isDepthTexture)kt=y(T.format===ta,T.type),Pt&&(Z?e.texStorage2D(n.TEXTURE_2D,1,kt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,kt,bt.width,bt.height,0,At,Vt,null));else if(T.isDataTexture)if(Qt.length>0){Z&&Pt&&e.texStorage2D(n.TEXTURE_2D,Bt,kt,Qt[0].width,Qt[0].height);for(let Rt=0,yt=Qt.length;Rt<yt;Rt++)Lt=Qt[Rt],Z?It&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,Lt.width,Lt.height,At,Vt,Lt.data):e.texImage2D(n.TEXTURE_2D,Rt,kt,Lt.width,Lt.height,0,At,Vt,Lt.data);T.generateMipmaps=!1}else Z?(Pt&&e.texStorage2D(n.TEXTURE_2D,Bt,kt,bt.width,bt.height),It&&et(T,bt,At,Vt)):e.texImage2D(n.TEXTURE_2D,0,kt,bt.width,bt.height,0,At,Vt,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Z&&Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,kt,Qt[0].width,Qt[0].height,bt.depth);for(let Rt=0,yt=Qt.length;Rt<yt;Rt++)if(Lt=Qt[Rt],T.format!==In)if(At!==null)if(Z){if(It)if(T.layerUpdates.size>0){const Ht=P0(Lt.width,Lt.height,T.format,T.type);for(const $t of T.layerUpdates){const Me=Lt.data.subarray($t*Ht/Lt.data.BYTES_PER_ELEMENT,($t+1)*Ht/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,$t,Lt.width,Lt.height,1,At,Me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,0,Lt.width,Lt.height,bt.depth,At,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Rt,kt,Lt.width,Lt.height,bt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Rt,0,0,0,Lt.width,Lt.height,bt.depth,At,Vt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Rt,kt,Lt.width,Lt.height,bt.depth,0,At,Vt,Lt.data)}else{Z&&Pt&&e.texStorage2D(n.TEXTURE_2D,Bt,kt,Qt[0].width,Qt[0].height);for(let Rt=0,yt=Qt.length;Rt<yt;Rt++)Lt=Qt[Rt],T.format!==In?At!==null?Z?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,Rt,0,0,Lt.width,Lt.height,At,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Rt,kt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?It&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,Lt.width,Lt.height,At,Vt,Lt.data):e.texImage2D(n.TEXTURE_2D,Rt,kt,Lt.width,Lt.height,0,At,Vt,Lt.data)}else if(T.isDataArrayTexture)if(Z){if(Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,kt,bt.width,bt.height,bt.depth),It)if(T.layerUpdates.size>0){const Rt=P0(bt.width,bt.height,T.format,T.type);for(const yt of T.layerUpdates){const Ht=bt.data.subarray(yt*Rt/bt.data.BYTES_PER_ELEMENT,(yt+1)*Rt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,bt.width,bt.height,1,At,Vt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,At,Vt,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,bt.width,bt.height,bt.depth,0,At,Vt,bt.data);else if(T.isData3DTexture)Z?(Pt&&e.texStorage3D(n.TEXTURE_3D,Bt,kt,bt.width,bt.height,bt.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,At,Vt,bt.data)):e.texImage3D(n.TEXTURE_3D,0,kt,bt.width,bt.height,bt.depth,0,At,Vt,bt.data);else if(T.isFramebufferTexture){if(Pt)if(Z)e.texStorage2D(n.TEXTURE_2D,Bt,kt,bt.width,bt.height);else{let Rt=bt.width,yt=bt.height;for(let Ht=0;Ht<Bt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,kt,Rt,yt,0,At,Vt,null),Rt>>=1,yt>>=1}}else if(Qt.length>0){if(Z&&Pt){const Rt=Nt(Qt[0]);e.texStorage2D(n.TEXTURE_2D,Bt,kt,Rt.width,Rt.height)}for(let Rt=0,yt=Qt.length;Rt<yt;Rt++)Lt=Qt[Rt],Z?It&&e.texSubImage2D(n.TEXTURE_2D,Rt,0,0,At,Vt,Lt):e.texImage2D(n.TEXTURE_2D,Rt,kt,At,Vt,Lt);T.generateMipmaps=!1}else if(Z){if(Pt){const Rt=Nt(bt);e.texStorage2D(n.TEXTURE_2D,Bt,kt,Rt.width,Rt.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Vt,bt)}else e.texImage2D(n.TEXTURE_2D,0,kt,At,Vt,bt);g(T)&&d(ct),Ot.__version=ut.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function K(N,T,Y){if(T.image.length!==6)return;const ct=B(N,T),vt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Y);const ut=i.get(vt);if(vt.version!==ut.__version||ct===!0){e.activeTexture(n.TEXTURE0+Y);const Ot=oe.getPrimaries(oe.workingColorSpace),Et=T.colorSpace===yi?null:oe.getPrimaries(T.colorSpace),mt=T.colorSpace===yi||Ot===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,At=[];for(let yt=0;yt<6;yt++)!Mt&&!bt?At[yt]=x(T.image[yt],!0,s.maxCubemapSize):At[yt]=bt?T.image[yt].image:T.image[yt],At[yt]=Dt(T,At[yt]);const Vt=At[0],kt=a.convert(T.format,T.colorSpace),Lt=a.convert(T.type),Qt=M(T.internalFormat,kt,Lt,T.colorSpace),Z=T.isVideoTexture!==!0,Pt=ut.__version===void 0||ct===!0,It=vt.dataReady;let Bt=A(T,Vt);q(n.TEXTURE_CUBE_MAP,T);let Rt;if(Mt){Z&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,Qt,Vt.width,Vt.height);for(let yt=0;yt<6;yt++){Rt=At[yt].mipmaps;for(let Ht=0;Ht<Rt.length;Ht++){const $t=Rt[Ht];T.format!==In?kt!==null?Z?It&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,$t.width,$t.height,kt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,Qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,$t.width,$t.height,kt,Lt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,Qt,$t.width,$t.height,0,kt,Lt,$t.data)}}}else{if(Rt=T.mipmaps,Z&&Pt){Rt.length>0&&Bt++;const yt=Nt(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Bt,Qt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(bt){Z?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,At[yt].width,At[yt].height,kt,Lt,At[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Qt,At[yt].width,At[yt].height,0,kt,Lt,At[yt].data);for(let Ht=0;Ht<Rt.length;Ht++){const Me=Rt[Ht].image[yt].image;Z?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,Me.width,Me.height,kt,Lt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,Qt,Me.width,Me.height,0,kt,Lt,Me.data)}}else{Z?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,kt,Lt,At[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Qt,kt,Lt,At[yt]);for(let Ht=0;Ht<Rt.length;Ht++){const $t=Rt[Ht];Z?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,kt,Lt,$t.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,Qt,kt,Lt,$t.image[yt])}}}g(T)&&d(n.TEXTURE_CUBE_MAP),ut.__version=vt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function dt(N,T,Y,ct,vt,ut){const Ot=a.convert(Y.format,Y.colorSpace),Et=a.convert(Y.type),mt=M(Y.internalFormat,Ot,Et,Y.colorSpace),Mt=i.get(T),bt=i.get(Y);if(bt.__renderTarget=T,!Mt.__hasExternalTextures){const At=Math.max(1,T.width>>ut),Vt=Math.max(1,T.height>>ut);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,ut,mt,At,Vt,T.depth,0,Ot,Et,null):e.texImage2D(vt,ut,mt,At,Vt,0,Ot,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),rt(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,vt,bt.__webglTexture,0,pt(T)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,vt,bt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function X(N,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){const ct=T.depthTexture,vt=ct&&ct.isDepthTexture?ct.type:null,ut=y(T.stencilBuffer,vt),Ot=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=pt(T);rt(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,ut,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ut,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ut,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,N)}else{const ct=T.textures;for(let vt=0;vt<ct.length;vt++){const ut=ct[vt],Ot=a.convert(ut.format,ut.colorSpace),Et=a.convert(ut.type),mt=M(ut.internalFormat,Ot,Et,ut.colorSpace),Mt=pt(T);Y&&rt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,mt,T.width,T.height):rt(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt,mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,mt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=i.get(T.depthTexture);ct.__renderTarget=T,(!ct.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);const vt=ct.__webglTexture,ut=pt(T);if(T.depthTexture.format===Qs)rt(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,vt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,vt,0);else if(T.depthTexture.format===ta)rt(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,vt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function k(N){const T=i.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const ct=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",vt)};ct.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=ct}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const ct=N.texture.mipmaps;ct&&ct.length>0?at(T.__webglFramebuffer[0],N):at(T.__webglFramebuffer,N)}else if(Y){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=n.createRenderbuffer(),X(T.__webglDepthbuffer[ct],N,!1);else{const vt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,ut)}}else{const ct=N.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),X(T.__webglDepthbuffer,N,!1);else{const vt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,ut)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(N,T,Y){const ct=i.get(N);T!==void 0&&dt(ct.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&k(N)}function S(N){const T=N.texture,Y=i.get(N),ct=i.get(T);N.addEventListener("dispose",E);const vt=N.textures,ut=N.isWebGLCubeRenderTarget===!0,Ot=vt.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=T.version,o.memory.textures++),ut){Y.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Et]=[];for(let mt=0;mt<T.mipmaps.length;mt++)Y.__webglFramebuffer[Et][mt]=n.createFramebuffer()}else Y.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Et=0;Et<T.mipmaps.length;Et++)Y.__webglFramebuffer[Et]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let Et=0,mt=vt.length;Et<mt;Et++){const Mt=i.get(vt[Et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&rt(N)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<vt.length;Et++){const mt=vt[Et];Y.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);const Mt=a.convert(mt.format,mt.colorSpace),bt=a.convert(mt.type),At=M(mt.internalFormat,Mt,bt,mt.colorSpace,N.isXRRenderTarget===!0),Vt=pt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,At,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),X(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),q(n.TEXTURE_CUBE_MAP,T);for(let Et=0;Et<6;Et++)if(T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)dt(Y.__webglFramebuffer[Et][mt],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,mt);else dt(Y.__webglFramebuffer[Et],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(T)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Et=0,mt=vt.length;Et<mt;Et++){const Mt=vt[Et],bt=i.get(Mt);let At=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(At=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,bt.__webglTexture),q(At,Mt),dt(Y.__webglFramebuffer,N,Mt,n.COLOR_ATTACHMENT0+Et,At,0),g(Mt)&&d(At)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Et=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ct.__webglTexture),q(Et,T),T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)dt(Y.__webglFramebuffer[mt],N,T,n.COLOR_ATTACHMENT0,Et,mt);else dt(Y.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,Et,0);g(T)&&d(Et),e.unbindTexture()}N.depthBuffer&&k(N)}function O(N){const T=N.textures;for(let Y=0,ct=T.length;Y<ct;Y++){const vt=T[Y];if(g(vt)){const ut=v(N),Ot=i.get(vt).__webglTexture;e.bindTexture(ut,Ot),d(ut),e.unbindTexture()}}}const G=[],it=[];function Q(N){if(N.samples>0){if(rt(N)===!1){const T=N.textures,Y=N.width,ct=N.height;let vt=n.COLOR_BUFFER_BIT;const ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(N),Et=T.length>1;if(Et)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const mt=N.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Mt]);const bt=i.get(T[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,Y,ct,0,0,Y,ct,vt,n.NEAREST),c===!0&&(G.length=0,it.length=0,G.push(n.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(G.push(ut),it.push(ut),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Mt]);const bt=i.get(T[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function pt(N){return Math.min(s.maxSamples,N.samples)}function rt(N){const T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(N){const T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Dt(N,T){const Y=N.colorSpace,ct=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Ts&&Y!==yi&&(oe.getTransfer(Y)===de?(ct!==In||vt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=J,this.setupRenderTarget=S,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=rt}function g1(n,t){function e(i,s=yi){let a;const o=oe.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ol)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ul)return n.BYTE;if(i===Nl)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===zl)return n.ALPHA;if(i===Bl)return n.RGB;if(i===In)return n.RGBA;if(i===Qs)return n.DEPTH_COMPONENT;if(i===ta)return n.DEPTH_STENCIL;if(i===kl)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Gl)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===wc)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ao)if(o===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===no)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===no)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pr||i===Dr||i===Lr||i===Ir)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Pr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ir)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ur||i===Nr||i===Fr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ur||i===Nr)return o===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Fr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Or||i===zr||i===Br||i===kr||i===Gr||i===Hr||i===Vr||i===Wr||i===Xr||i===qr||i===Yr||i===Zr||i===Kr||i===jr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Or)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Br)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jr)return o===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jr||i===$r||i===Qr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Jr)return o===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$r)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===tc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class v1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new nh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Be({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ie(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M1 extends qi{constructor(t,e){super();const i=this;let s=null,a=1,o=null,r="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,p=null;const x=typeof XRWebGLBinding<"u",g=new v1,d={},v=e.getContextAttributes();let M=null,y=null;const A=[],R=[],E=new gt;let I=null;const b=new fn;b.viewport=new _e;const _=new fn;_.viewport=new _e;const w=[b,_],P=new zf;let U=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=A[W];return K===void 0&&(K=new Jo,A[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=A[W];return K===void 0&&(K=new Jo,A[W]=K),K.getGripSpace()},this.getHand=function(W){let K=A[W];return K===void 0&&(K=new Jo,A[W]=K),K.getHandSpace()};function D(W){const K=R.indexOf(W.inputSource);if(K===-1)return;const dt=A[K];dt!==void 0&&(dt.update(W.inputSource,W.frame,l||o),dt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",j);for(let W=0;W<A.length;W++){const K=R[W];K!==null&&(R[W]=null,A[W].disconnect(K))}U=null,C=null,g.reset();for(const W in d)delete d[W];t.setRenderTarget(M),m=null,f=null,u=null,s=null,y=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,X=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=v.stencil?ta:Qs,X=v.stencil?$s:Hi);const k={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:a};u=this.getBinding(),f=u.createProjectionLayer(k),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:In,type:Vn,depthTexture:new eh(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new bn(m.framebufferWidth,m.framebufferHeight,{format:In,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(r),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(W){for(let K=0;K<W.removed.length;K++){const dt=W.removed[K],X=R.indexOf(dt);X>=0&&(R[X]=null,A[X].disconnect(dt))}for(let K=0;K<W.added.length;K++){const dt=W.added[K];let X=R.indexOf(dt);if(X===-1){for(let k=0;k<A.length;k++)if(k>=R.length){R.push(dt),X=k;break}else if(R[k]===null){R[k]=dt,X=k;break}if(X===-1)break}const at=A[X];at&&at.connect(dt)}}const H=new z,lt=new z;function ot(W,K,dt){H.setFromMatrixPosition(K.matrixWorld),lt.setFromMatrixPosition(dt.matrixWorld);const X=H.distanceTo(lt),at=K.projectionMatrix.elements,k=dt.projectionMatrix.elements,J=at[14]/(at[10]-1),S=at[14]/(at[10]+1),O=(at[9]+1)/at[5],G=(at[9]-1)/at[5],it=(at[8]-1)/at[0],Q=(k[8]+1)/k[0],pt=J*it,rt=J*Q,xt=X/(-it+Q),Dt=xt*-it;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Dt),W.translateZ(xt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),at[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Nt=J+xt,N=S+xt,T=pt-Dt,Y=rt+(X-Dt),ct=O*S/N*Nt,vt=G*S/N*Nt;W.projectionMatrix.makePerspective(T,Y,ct,vt,Nt,N),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function _t(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,dt=W.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),P.near=_.near=b.near=K,P.far=_.far=b.far=dt,(U!==P.near||C!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,C=P.far),P.layers.mask=W.layers.mask|6,b.layers.mask=P.layers.mask&3,_.layers.mask=P.layers.mask&5;const X=W.parent,at=P.cameras;_t(P,X);for(let k=0;k<at.length;k++)_t(at[k],X);at.length===2?ot(P,b,_):P.projectionMatrix.copy(b.projectionMatrix),q(W,P,X)};function q(W,K,dt){dt===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(dt.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ac*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(W){return d[W]};let B=null;function V(W,K){if(h=K.getViewerPose(l||o),p=K,h!==null){const dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let X=!1;dt.length!==P.cameras.length&&(P.cameras.length=0,X=!0);for(let S=0;S<dt.length;S++){const O=dt[S];let G=null;if(m!==null)G=m.getViewport(O);else{const Q=u.getViewSubImage(f,O);G=Q.viewport,S===0&&(t.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(y))}let it=w[S];it===void 0&&(it=new fn,it.layers.enable(S),it.viewport=new _e,w[S]=it),it.matrix.fromArray(O.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(O.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(G.x,G.y,G.width,G.height),S===0&&(P.matrix.copy(it.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),X===!0&&P.cameras.push(it)}const at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const S=u.getDepthInformation(dt[0]);S&&S.isValid&&S.texture&&g.init(S,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let S=0;S<dt.length;S++){const O=dt[S].camera;if(O){let G=d[O];G||(G=new nh,d[O]=G);const it=u.getCameraImage(O);G.sourceTexture=it}}}}for(let dt=0;dt<A.length;dt++){const X=R[dt],at=A[dt];X!==null&&at!==void 0&&at.update(X,K,l||o)}B&&B(W,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),p=null}const et=new dh;et.setAnimationLoop(V),this.setAnimationLoop=function(W){B=W},this.dispose=function(){}}}const Ui=new Sn,y1=new pe;function b1(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Kl(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,v,M,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?a(g,d):d.isMeshToonMaterial?(a(g,d),u(g,d)):d.isMeshPhongMaterial?(a(g,d),h(g,d)):d.isMeshStandardMaterial?(a(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,y)):d.isMeshMatcapMaterial?(a(g,d),p(g,d)):d.isMeshDepthMaterial?a(g,d):d.isMeshDistanceMaterial?(a(g,d),x(g,d)):d.isMeshNormalMaterial?a(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&r(g,d)):d.isPointsMaterial?c(g,d,v,M):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Qe&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Qe&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const v=t.get(d),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,Ui.copy(y),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),g.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(Ui)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function r(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,v,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,v){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function S1(n,t,e,i){let s={},a={},o=[];const r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const y=M.program;i.uniformBlockBinding(v,y)}function l(v,M){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));const A=M.program;i.updateUBOMapping(v,A);const R=t.render.frame;a[v.id]!==R&&(f(v),a[v.id]=R)}function h(v){const M=u();v.__bindingPointIndex=M;const y=n.createBuffer(),A=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let v=0;v<r;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,E=y.length;R<E;R++){const I=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,_=I.length;b<_;b++){const w=I[b];if(m(w,R,b,A)===!0){const P=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let C=0;for(let D=0;D<U.length;D++){const F=U[D],j=x(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+C,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,C),C+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,M,y,A){const R=v.value,E=M+"_"+y;if(A[E]===void 0)return typeof R=="number"||typeof R=="boolean"?A[E]=R:A[E]=R.clone(),!0;{const I=A[E];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return A[E]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function p(v){const M=v.uniforms;let y=0;const A=16;for(let E=0,I=M.length;E<I;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,w=b.length;_<w;_++){const P=b[_],U=Array.isArray(P.value)?P.value:[P.value];for(let C=0,D=U.length;C<D;C++){const F=U[C],j=x(F),H=y%A,lt=H%j.boundary,ot=H+lt;y+=lt,ot!==0&&A-ot<j.storage&&(y+=A-ot),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=j.storage}}}const R=y%A;return R>0&&(y+=A-R),v.__size=y,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){const M=v.target;M.removeEventListener("dispose",g);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function d(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},a={}}return{bind:c,update:l,dispose:d}}class w1{constructor(t={}){const{canvas:e=Mu(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,d=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=an;let R=0,E=0,I=null,b=-1,_=null;const w=new _e,P=new _e;let U=null;const C=new Tt(0);let D=0,F=e.width,j=e.height,H=1,lt=null,ot=null;const _t=new _e(0,0,F,j),q=new _e(0,0,F,j);let B=!1;const V=new Rc;let et=!1,W=!1;const K=new pe,dt=new z,X=new _e,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let k=!1;function J(){return I===null?H:1}let S=i;function O(L,tt){return e.getContext(L,tt)}try{const L={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),S===null){const tt="webgl2";if(S=O(tt,L),S===null)throw O(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let G,it,Q,pt,rt,xt,Dt,Nt,N,T,Y,ct,vt,ut,Ot,Et,mt,Mt,bt,At,Vt,kt,Lt,Qt;function Z(){G=new Um(S),G.init(),kt=new g1(S,G),it=new Am(S,G,t,kt),Q=new p1(S,G),it.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),pt=new Om(S),rt=new e1,xt=new m1(S,G,Q,rt,it,kt,pt),Dt=new Cm(y),Nt=new Im(y),N=new Vf(S),Lt=new Tm(S,N),T=new Nm(S,N,pt,Lt),Y=new Bm(S,T,N,pt),bt=new zm(S,it,xt),Et=new Rm(rt),ct=new t1(y,Dt,Nt,G,it,Lt,Et),vt=new b1(y,rt),ut=new i1,Ot=new l1(G),Mt=new wm(y,Dt,Nt,Q,Y,m,c),mt=new f1(y,Y,it),Qt=new S1(S,pt,it,Q),At=new Em(S,G,pt),Vt=new Fm(S,G,pt),pt.programs=ct.programs,y.capabilities=it,y.extensions=G,y.properties=rt,y.renderLists=ut,y.shadowMap=mt,y.state=Q,y.info=pt}Z();const Pt=new M1(y,S);this.xr=Pt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const L=G.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=G.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(L){L!==void 0&&(H=L,this.setSize(F,j,!1))},this.getSize=function(L){return L.set(F,j)},this.setSize=function(L,tt,ht=!0){if(Pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,j=tt,e.width=Math.floor(L*H),e.height=Math.floor(tt*H),ht===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(F*H,j*H).floor()},this.setDrawingBufferSize=function(L,tt,ht){F=L,j=tt,H=ht,e.width=Math.floor(L*ht),e.height=Math.floor(tt*ht),this.setViewport(0,0,L,tt)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(_t)},this.setViewport=function(L,tt,ht,ft){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,tt,ht,ft),Q.viewport(w.copy(_t).multiplyScalar(H).round())},this.getScissor=function(L){return L.copy(q)},this.setScissor=function(L,tt,ht,ft){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,tt,ht,ft),Q.scissor(P.copy(q).multiplyScalar(H).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(L){Q.setScissorTest(B=L)},this.setOpaqueSort=function(L){lt=L},this.setTransparentSort=function(L){ot=L},this.getClearColor=function(L){return L.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,ht=!0){let ft=0;if(L){let nt=!1;if(I!==null){const Ct=I.texture.format;nt=Ct===wc||Ct===Sc||Ct===bc}if(nt){const Ct=I.texture.type,Ft=Ct===Vn||Ct===Hi||Ct===Js||Ct===$s||Ct===Mc||Ct===yc,Gt=Mt.getClearColor(),zt=Mt.getClearAlpha(),Kt=Gt.r,Jt=Gt.g,Wt=Gt.b;Ft?(p[0]=Kt,p[1]=Jt,p[2]=Wt,p[3]=zt,S.clearBufferuiv(S.COLOR,0,p)):(x[0]=Kt,x[1]=Jt,x[2]=Wt,x[3]=zt,S.clearBufferiv(S.COLOR,0,x))}else ft|=S.COLOR_BUFFER_BIT}tt&&(ft|=S.DEPTH_BUFFER_BIT),ht&&(ft|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Mt.dispose(),ut.dispose(),Ot.dispose(),rt.dispose(),Dt.dispose(),Nt.dispose(),Y.dispose(),Lt.dispose(),Qt.dispose(),ct.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Un),Pt.removeEventListener("sessionend",Gc),Ai.stop()};function It(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const L=pt.autoReset,tt=mt.enabled,ht=mt.autoUpdate,ft=mt.needsUpdate,nt=mt.type;Z(),pt.autoReset=L,mt.enabled=tt,mt.autoUpdate=ht,mt.needsUpdate=ft,mt.type=nt}function Rt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function yt(L){const tt=L.target;tt.removeEventListener("dispose",yt),Ht(tt)}function Ht(L){$t(L),rt.remove(L)}function $t(L){const tt=rt.get(L).programs;tt!==void 0&&(tt.forEach(function(ht){ct.releaseProgram(ht)}),L.isShaderMaterial&&ct.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,ht,ft,nt,Ct){tt===null&&(tt=at);const Ft=nt.isMesh&&nt.matrixWorld.determinant()<0,Gt=Ih(L,tt,ht,ft,nt);Q.setMaterial(ft,Ft);let zt=ht.index,Kt=1;if(ft.wireframe===!0){if(zt=T.getWireframeAttribute(ht),zt===void 0)return;Kt=2}const Jt=ht.drawRange,Wt=ht.attributes.position;let ie=Jt.start*Kt,me=(Jt.start+Jt.count)*Kt;Ct!==null&&(ie=Math.max(ie,Ct.start*Kt),me=Math.min(me,(Ct.start+Ct.count)*Kt)),zt!==null?(ie=Math.max(ie,0),me=Math.min(me,zt.count)):Wt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Wt.count));const Re=me-ie;if(Re<0||Re===1/0)return;Lt.setup(nt,ft,Gt,ht,zt);let ye,ve=At;if(zt!==null&&(ye=N.get(zt),ve=Vt,ve.setIndex(ye)),nt.isMesh)ft.wireframe===!0?(Q.setLineWidth(ft.wireframeLinewidth*J()),ve.setMode(S.LINES)):ve.setMode(S.TRIANGLES);else if(nt.isLine){let Yt=ft.linewidth;Yt===void 0&&(Yt=1),Q.setLineWidth(Yt*J()),nt.isLineSegments?ve.setMode(S.LINES):nt.isLineLoop?ve.setMode(S.LINE_LOOP):ve.setMode(S.LINE_STRIP)}else nt.isPoints?ve.setMode(S.POINTS):nt.isSprite&&ve.setMode(S.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))ve.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Yt=nt._multiDrawStarts,be=nt._multiDrawCounts,le=nt._multiDrawCount,rn=zt?N.get(zt).bytesPerElement:1,Zi=rt.get(ft).currentProgram.getUniforms();for(let cn=0;cn<le;cn++)Zi.setValue(S,"_gl_DrawID",cn),ve.render(Yt[cn]/rn,be[cn])}else if(nt.isInstancedMesh)ve.renderInstances(ie,Re,nt.count);else if(ht.isInstancedBufferGeometry){const Yt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,be=Math.min(ht.instanceCount,Yt);ve.renderInstances(ie,Re,be)}else ve.render(ie,Re)};function Me(L,tt,ht){L.transparent===!0&&L.side===Oe&&L.forceSinglePass===!1?(L.side=Qe,L.needsUpdate=!0,ga(L,tt,ht),L.side=Ti,L.needsUpdate=!0,ga(L,tt,ht),L.side=Oe):ga(L,tt,ht)}this.compile=function(L,tt,ht=null){ht===null&&(ht=L),d=Ot.get(ht),d.init(tt),M.push(d),ht.traverseVisible(function(nt){nt.isLight&&nt.layers.test(tt.layers)&&(d.pushLight(nt),nt.castShadow&&d.pushShadow(nt))}),L!==ht&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(tt.layers)&&(d.pushLight(nt),nt.castShadow&&d.pushShadow(nt))}),d.setupLights();const ft=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Ct=nt.material;if(Ct)if(Array.isArray(Ct))for(let Ft=0;Ft<Ct.length;Ft++){const Gt=Ct[Ft];Me(Gt,ht,nt),ft.add(Gt)}else Me(Ct,ht,nt),ft.add(Ct)}),d=M.pop(),ft},this.compileAsync=function(L,tt,ht=null){const ft=this.compile(L,tt,ht);return new Promise(nt=>{function Ct(){if(ft.forEach(function(Ft){rt.get(Ft).currentProgram.isReady()&&ft.delete(Ft)}),ft.size===0){nt(L);return}setTimeout(Ct,10)}G.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ue=null;function Yn(L){ue&&ue(L)}function Un(){Ai.stop()}function Gc(){Ai.start()}const Ai=new dh;Ai.setAnimationLoop(Yn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(L){ue=L,Pt.setAnimationLoop(L),L===null?Ai.stop():Ai.start()},Pt.addEventListener("sessionstart",Un),Pt.addEventListener("sessionend",Gc),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(tt),tt=Pt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,tt,I),d=Ot.get(L,M.length),d.init(tt),M.push(d),K.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V.setFromProjectionMatrix(K,Bn,tt.reversedDepth),W=this.localClippingEnabled,et=Et.init(this.clippingPlanes,W),g=ut.get(L,v.length),g.init(),v.push(g),Pt.enabled===!0&&Pt.isPresenting===!0){const Ct=y.xr.getDepthSensingMesh();Ct!==null&&Ao(Ct,tt,-1/0,y.sortObjects)}Ao(L,tt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(lt,ot),k=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,k&&Mt.addToRenderList(g,L),this.info.render.frame++,et===!0&&Et.beginShadows();const ht=d.state.shadowsArray;mt.render(ht,L,tt),et===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=g.opaque,nt=g.transmissive;if(d.setupLights(),tt.isArrayCamera){const Ct=tt.cameras;if(nt.length>0)for(let Ft=0,Gt=Ct.length;Ft<Gt;Ft++){const zt=Ct[Ft];Vc(ft,nt,L,zt)}k&&Mt.render(L);for(let Ft=0,Gt=Ct.length;Ft<Gt;Ft++){const zt=Ct[Ft];Hc(g,L,zt,zt.viewport)}}else nt.length>0&&Vc(ft,nt,L,tt),k&&Mt.render(L),Hc(g,L,tt);I!==null&&E===0&&(xt.updateMultisampleRenderTarget(I),xt.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(y,L,tt),Lt.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(d=M[M.length-1],et===!0&&Et.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ao(L,tt,ht,ft){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)ht=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||V.intersectsSprite(L)){ft&&X.setFromMatrixPosition(L.matrixWorld).applyMatrix4(K);const Ft=Y.update(L),Gt=L.material;Gt.visible&&g.push(L,Ft,Gt,ht,X.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||V.intersectsObject(L))){const Ft=Y.update(L),Gt=L.material;if(ft&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),X.copy(L.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),X.copy(Ft.boundingSphere.center)),X.applyMatrix4(L.matrixWorld).applyMatrix4(K)),Array.isArray(Gt)){const zt=Ft.groups;for(let Kt=0,Jt=zt.length;Kt<Jt;Kt++){const Wt=zt[Kt],ie=Gt[Wt.materialIndex];ie&&ie.visible&&g.push(L,Ft,ie,ht,X.z,Wt)}}else Gt.visible&&g.push(L,Ft,Gt,ht,X.z,null)}}const Ct=L.children;for(let Ft=0,Gt=Ct.length;Ft<Gt;Ft++)Ao(Ct[Ft],tt,ht,ft)}function Hc(L,tt,ht,ft){const nt=L.opaque,Ct=L.transmissive,Ft=L.transparent;d.setupLightsView(ht),et===!0&&Et.setGlobalState(y.clippingPlanes,ht),ft&&Q.viewport(w.copy(ft)),nt.length>0&&ma(nt,tt,ht),Ct.length>0&&ma(Ct,tt,ht),Ft.length>0&&ma(Ft,tt,ht),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Vc(L,tt,ht,ft){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ft.id]===void 0&&(d.state.transmissionRenderTarget[ft.id]=new bn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Gn:Vn,minFilter:Bi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const Ct=d.state.transmissionRenderTarget[ft.id],Ft=ft.viewport||w;Ct.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);const Gt=y.getRenderTarget(),zt=y.getActiveCubeFace(),Kt=y.getActiveMipmapLevel();y.setRenderTarget(Ct),y.getClearColor(C),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),k&&Mt.render(ht);const Jt=y.toneMapping;y.toneMapping=wi;const Wt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),d.setupLightsView(ft),et===!0&&Et.setGlobalState(y.clippingPlanes,ft),ma(L,ht,ft),xt.updateMultisampleRenderTarget(Ct),xt.updateRenderTargetMipmap(Ct),G.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let me=0,Re=tt.length;me<Re;me++){const ye=tt[me],ve=ye.object,Yt=ye.geometry,be=ye.material,le=ye.group;if(be.side===Oe&&ve.layers.test(ft.layers)){const rn=be.side;be.side=Qe,be.needsUpdate=!0,Wc(ve,ht,ft,Yt,be,le),be.side=rn,be.needsUpdate=!0,ie=!0}}ie===!0&&(xt.updateMultisampleRenderTarget(Ct),xt.updateRenderTargetMipmap(Ct))}y.setRenderTarget(Gt,zt,Kt),y.setClearColor(C,D),Wt!==void 0&&(ft.viewport=Wt),y.toneMapping=Jt}function ma(L,tt,ht){const ft=tt.isScene===!0?tt.overrideMaterial:null;for(let nt=0,Ct=L.length;nt<Ct;nt++){const Ft=L[nt],Gt=Ft.object,zt=Ft.geometry,Kt=Ft.group;let Jt=Ft.material;Jt.allowOverride===!0&&ft!==null&&(Jt=ft),Gt.layers.test(ht.layers)&&Wc(Gt,tt,ht,zt,Jt,Kt)}}function Wc(L,tt,ht,ft,nt,Ct){L.onBeforeRender(y,tt,ht,ft,nt,Ct),L.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(y,tt,ht,ft,L,Ct),nt.transparent===!0&&nt.side===Oe&&nt.forceSinglePass===!1?(nt.side=Qe,nt.needsUpdate=!0,y.renderBufferDirect(ht,tt,ft,nt,L,Ct),nt.side=Ti,nt.needsUpdate=!0,y.renderBufferDirect(ht,tt,ft,nt,L,Ct),nt.side=Oe):y.renderBufferDirect(ht,tt,ft,nt,L,Ct),L.onAfterRender(y,tt,ht,ft,nt,Ct)}function ga(L,tt,ht){tt.isScene!==!0&&(tt=at);const ft=rt.get(L),nt=d.state.lights,Ct=d.state.shadowsArray,Ft=nt.state.version,Gt=ct.getParameters(L,nt.state,Ct,tt,ht),zt=ct.getProgramCacheKey(Gt);let Kt=ft.programs;ft.environment=L.isMeshStandardMaterial?tt.environment:null,ft.fog=tt.fog,ft.envMap=(L.isMeshStandardMaterial?Nt:Dt).get(L.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,Kt===void 0&&(L.addEventListener("dispose",yt),Kt=new Map,ft.programs=Kt);let Jt=Kt.get(zt);if(Jt!==void 0){if(ft.currentProgram===Jt&&ft.lightsStateVersion===Ft)return qc(L,Gt),Jt}else Gt.uniforms=ct.getUniforms(L),L.onBeforeCompile(Gt,y),Jt=ct.acquireProgram(Gt,zt),Kt.set(zt,Jt),ft.uniforms=Gt.uniforms;const Wt=ft.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=Et.uniform),qc(L,Gt),ft.needsLights=Nh(L),ft.lightsStateVersion=Ft,ft.needsLights&&(Wt.ambientLightColor.value=nt.state.ambient,Wt.lightProbe.value=nt.state.probe,Wt.directionalLights.value=nt.state.directional,Wt.directionalLightShadows.value=nt.state.directionalShadow,Wt.spotLights.value=nt.state.spot,Wt.spotLightShadows.value=nt.state.spotShadow,Wt.rectAreaLights.value=nt.state.rectArea,Wt.ltc_1.value=nt.state.rectAreaLTC1,Wt.ltc_2.value=nt.state.rectAreaLTC2,Wt.pointLights.value=nt.state.point,Wt.pointLightShadows.value=nt.state.pointShadow,Wt.hemisphereLights.value=nt.state.hemi,Wt.directionalShadowMap.value=nt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Wt.spotShadowMap.value=nt.state.spotShadowMap,Wt.spotLightMatrix.value=nt.state.spotLightMatrix,Wt.spotLightMap.value=nt.state.spotLightMap,Wt.pointShadowMap.value=nt.state.pointShadowMap,Wt.pointShadowMatrix.value=nt.state.pointShadowMatrix),ft.currentProgram=Jt,ft.uniformsList=null,Jt}function Xc(L){if(L.uniformsList===null){const tt=L.currentProgram.getUniforms();L.uniformsList=ro.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function qc(L,tt){const ht=rt.get(L);ht.outputColorSpace=tt.outputColorSpace,ht.batching=tt.batching,ht.batchingColor=tt.batchingColor,ht.instancing=tt.instancing,ht.instancingColor=tt.instancingColor,ht.instancingMorph=tt.instancingMorph,ht.skinning=tt.skinning,ht.morphTargets=tt.morphTargets,ht.morphNormals=tt.morphNormals,ht.morphColors=tt.morphColors,ht.morphTargetsCount=tt.morphTargetsCount,ht.numClippingPlanes=tt.numClippingPlanes,ht.numIntersection=tt.numClipIntersection,ht.vertexAlphas=tt.vertexAlphas,ht.vertexTangents=tt.vertexTangents,ht.toneMapping=tt.toneMapping}function Ih(L,tt,ht,ft,nt){tt.isScene!==!0&&(tt=at),xt.resetTextureUnits();const Ct=tt.fog,Ft=ft.isMeshStandardMaterial?tt.environment:null,Gt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ts,zt=(ft.isMeshStandardMaterial?Nt:Dt).get(ft.envMap||Ft),Kt=ft.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Jt=!!ht.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Wt=!!ht.morphAttributes.position,ie=!!ht.morphAttributes.normal,me=!!ht.morphAttributes.color;let Re=wi;ft.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Re=y.toneMapping);const ye=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,ve=ye!==void 0?ye.length:0,Yt=rt.get(ft),be=d.state.lights;if(et===!0&&(W===!0||L!==_)){const je=L===_&&ft.id===b;Et.setState(ft,L,je)}let le=!1;ft.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==be.state.version||Yt.outputColorSpace!==Gt||nt.isBatchedMesh&&Yt.batching===!1||!nt.isBatchedMesh&&Yt.batching===!0||nt.isBatchedMesh&&Yt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Yt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Yt.instancing===!1||!nt.isInstancedMesh&&Yt.instancing===!0||nt.isSkinnedMesh&&Yt.skinning===!1||!nt.isSkinnedMesh&&Yt.skinning===!0||nt.isInstancedMesh&&Yt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Yt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Yt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Yt.instancingMorph===!1&&nt.morphTexture!==null||Yt.envMap!==zt||ft.fog===!0&&Yt.fog!==Ct||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Et.numPlanes||Yt.numIntersection!==Et.numIntersection)||Yt.vertexAlphas!==Kt||Yt.vertexTangents!==Jt||Yt.morphTargets!==Wt||Yt.morphNormals!==ie||Yt.morphColors!==me||Yt.toneMapping!==Re||Yt.morphTargetsCount!==ve)&&(le=!0):(le=!0,Yt.__version=ft.version);let rn=Yt.currentProgram;le===!0&&(rn=ga(ft,tt,nt));let Zi=!1,cn=!1,Fs=!1;const Se=rn.getUniforms(),mn=Yt.uniforms;if(Q.useProgram(rn.program)&&(Zi=!0,cn=!0,Fs=!0),ft.id!==b&&(b=ft.id,cn=!0),Zi||_!==L){Q.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Se.setValue(S,"projectionMatrix",L.projectionMatrix),Se.setValue(S,"viewMatrix",L.matrixWorldInverse);const en=Se.map.cameraPosition;en!==void 0&&en.setValue(S,dt.setFromMatrixPosition(L.matrixWorld)),it.logarithmicDepthBuffer&&Se.setValue(S,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Se.setValue(S,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,cn=!0,Fs=!0)}if(nt.isSkinnedMesh){Se.setOptional(S,nt,"bindMatrix"),Se.setOptional(S,nt,"bindMatrixInverse");const je=nt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Se.setValue(S,"boneTexture",je.boneTexture,xt))}nt.isBatchedMesh&&(Se.setOptional(S,nt,"batchingTexture"),Se.setValue(S,"batchingTexture",nt._matricesTexture,xt),Se.setOptional(S,nt,"batchingIdTexture"),Se.setValue(S,"batchingIdTexture",nt._indirectTexture,xt),Se.setOptional(S,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Se.setValue(S,"batchingColorTexture",nt._colorsTexture,xt));const gn=ht.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&bt.update(nt,ht,rn),(cn||Yt.receiveShadow!==nt.receiveShadow)&&(Yt.receiveShadow=nt.receiveShadow,Se.setValue(S,"receiveShadow",nt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(mn.envMap.value=zt,mn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&tt.environment!==null&&(mn.envMapIntensity.value=tt.environmentIntensity),cn&&(Se.setValue(S,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&Uh(mn,Fs),Ct&&ft.fog===!0&&vt.refreshFogUniforms(mn,Ct),vt.refreshMaterialUniforms(mn,ft,H,j,d.state.transmissionRenderTarget[L.id]),ro.upload(S,Xc(Yt),mn,xt)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(ro.upload(S,Xc(Yt),mn,xt),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Se.setValue(S,"center",nt.center),Se.setValue(S,"modelViewMatrix",nt.modelViewMatrix),Se.setValue(S,"normalMatrix",nt.normalMatrix),Se.setValue(S,"modelMatrix",nt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const je=ft.uniformsGroups;for(let en=0,Ro=je.length;en<Ro;en++){const Ri=je[en];Qt.update(Ri,rn),Qt.bind(Ri,rn)}}return rn}function Uh(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function Nh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,tt,ht){const ft=rt.get(L);ft.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),rt.get(L.texture).__webglTexture=tt,rt.get(L.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ht,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){const ht=rt.get(L);ht.__webglFramebuffer=tt,ht.__useDefaultFramebuffer=tt===void 0};const Fh=S.createFramebuffer();this.setRenderTarget=function(L,tt=0,ht=0){I=L,R=tt,E=ht;let ft=!0,nt=null,Ct=!1,Ft=!1;if(L){const zt=rt.get(L);if(zt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(S.FRAMEBUFFER,null),ft=!1;else if(zt.__webglFramebuffer===void 0)xt.setupRenderTarget(L);else if(zt.__hasExternalTextures)xt.rebindTextures(L,rt.get(L.texture).__webglTexture,rt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Wt=L.depthTexture;if(zt.__boundDepthTexture!==Wt){if(Wt!==null&&rt.has(Wt)&&(L.width!==Wt.image.width||L.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(L)}}const Kt=L.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ft=!0);const Jt=rt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[tt])?nt=Jt[tt][ht]:nt=Jt[tt],Ct=!0):L.samples>0&&xt.useMultisampledRTT(L)===!1?nt=rt.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?nt=Jt[ht]:nt=Jt,w.copy(L.viewport),P.copy(L.scissor),U=L.scissorTest}else w.copy(_t).multiplyScalar(H).floor(),P.copy(q).multiplyScalar(H).floor(),U=B;if(ht!==0&&(nt=Fh),Q.bindFramebuffer(S.FRAMEBUFFER,nt)&&ft&&Q.drawBuffers(L,nt),Q.viewport(w),Q.scissor(P),Q.setScissorTest(U),Ct){const zt=rt.get(L.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+tt,zt.__webglTexture,ht)}else if(Ft){const zt=tt;for(let Kt=0;Kt<L.textures.length;Kt++){const Jt=rt.get(L.textures[Kt]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Kt,Jt.__webglTexture,ht,zt)}}else if(L!==null&&ht!==0){const zt=rt.get(L.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,zt.__webglTexture,ht)}b=-1},this.readRenderTargetPixels=function(L,tt,ht,ft,nt,Ct,Ft,Gt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt){Q.bindFramebuffer(S.FRAMEBUFFER,zt);try{const Kt=L.textures[Gt],Jt=Kt.format,Wt=Kt.type;if(!it.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-ft&&ht>=0&&ht<=L.height-nt&&(L.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Gt),S.readPixels(tt,ht,ft,nt,kt.convert(Jt),kt.convert(Wt),Ct))}finally{const Kt=I!==null?rt.get(I).__webglFramebuffer:null;Q.bindFramebuffer(S.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(L,tt,ht,ft,nt,Ct,Ft,Gt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(zt=zt[Ft]),zt)if(tt>=0&&tt<=L.width-ft&&ht>=0&&ht<=L.height-nt){Q.bindFramebuffer(S.FRAMEBUFFER,zt);const Kt=L.textures[Gt],Jt=Kt.format,Wt=Kt.type;if(!it.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,ie),S.bufferData(S.PIXEL_PACK_BUFFER,Ct.byteLength,S.STREAM_READ),L.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Gt),S.readPixels(tt,ht,ft,nt,kt.convert(Jt),kt.convert(Wt),0);const me=I!==null?rt.get(I).__webglFramebuffer:null;Q.bindFramebuffer(S.FRAMEBUFFER,me);const Re=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await yu(S,Re,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,ie),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Ct),S.deleteBuffer(ie),S.deleteSync(Re),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,ht=0){const ft=Math.pow(2,-ht),nt=Math.floor(L.image.width*ft),Ct=Math.floor(L.image.height*ft),Ft=tt!==null?tt.x:0,Gt=tt!==null?tt.y:0;xt.setTexture2D(L,0),S.copyTexSubImage2D(S.TEXTURE_2D,ht,0,0,Ft,Gt,nt,Ct),Q.unbindTexture()};const Oh=S.createFramebuffer(),zh=S.createFramebuffer();this.copyTextureToTexture=function(L,tt,ht=null,ft=null,nt=0,Ct=null){Ct===null&&(nt!==0?(ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=nt,nt=0):Ct=0);let Ft,Gt,zt,Kt,Jt,Wt,ie,me,Re;const ye=L.isCompressedTexture?L.mipmaps[Ct]:L.image;if(ht!==null)Ft=ht.max.x-ht.min.x,Gt=ht.max.y-ht.min.y,zt=ht.isBox3?ht.max.z-ht.min.z:1,Kt=ht.min.x,Jt=ht.min.y,Wt=ht.isBox3?ht.min.z:0;else{const gn=Math.pow(2,-nt);Ft=Math.floor(ye.width*gn),Gt=Math.floor(ye.height*gn),L.isDataArrayTexture?zt=ye.depth:L.isData3DTexture?zt=Math.floor(ye.depth*gn):zt=1,Kt=0,Jt=0,Wt=0}ft!==null?(ie=ft.x,me=ft.y,Re=ft.z):(ie=0,me=0,Re=0);const ve=kt.convert(tt.format),Yt=kt.convert(tt.type);let be;tt.isData3DTexture?(xt.setTexture3D(tt,0),be=S.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(xt.setTexture2DArray(tt,0),be=S.TEXTURE_2D_ARRAY):(xt.setTexture2D(tt,0),be=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,tt.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,tt.unpackAlignment);const le=S.getParameter(S.UNPACK_ROW_LENGTH),rn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Zi=S.getParameter(S.UNPACK_SKIP_PIXELS),cn=S.getParameter(S.UNPACK_SKIP_ROWS),Fs=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ye.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ye.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Kt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Jt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Wt);const Se=L.isDataArrayTexture||L.isData3DTexture,mn=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){const gn=rt.get(L),je=rt.get(tt),en=rt.get(gn.__renderTarget),Ro=rt.get(je.__renderTarget);Q.bindFramebuffer(S.READ_FRAMEBUFFER,en.__webglFramebuffer),Q.bindFramebuffer(S.DRAW_FRAMEBUFFER,Ro.__webglFramebuffer);for(let Ri=0;Ri<zt;Ri++)Se&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,rt.get(L).__webglTexture,nt,Wt+Ri),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,rt.get(tt).__webglTexture,Ct,Re+Ri)),S.blitFramebuffer(Kt,Jt,Ft,Gt,ie,me,Ft,Gt,S.DEPTH_BUFFER_BIT,S.NEAREST);Q.bindFramebuffer(S.READ_FRAMEBUFFER,null),Q.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(nt!==0||L.isRenderTargetTexture||rt.has(L)){const gn=rt.get(L),je=rt.get(tt);Q.bindFramebuffer(S.READ_FRAMEBUFFER,Oh),Q.bindFramebuffer(S.DRAW_FRAMEBUFFER,zh);for(let en=0;en<zt;en++)Se?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,gn.__webglTexture,nt,Wt+en):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,gn.__webglTexture,nt),mn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,je.__webglTexture,Ct,Re+en):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,je.__webglTexture,Ct),nt!==0?S.blitFramebuffer(Kt,Jt,Ft,Gt,ie,me,Ft,Gt,S.COLOR_BUFFER_BIT,S.NEAREST):mn?S.copyTexSubImage3D(be,Ct,ie,me,Re+en,Kt,Jt,Ft,Gt):S.copyTexSubImage2D(be,Ct,ie,me,Kt,Jt,Ft,Gt);Q.bindFramebuffer(S.READ_FRAMEBUFFER,null),Q.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else mn?L.isDataTexture||L.isData3DTexture?S.texSubImage3D(be,Ct,ie,me,Re,Ft,Gt,zt,ve,Yt,ye.data):tt.isCompressedArrayTexture?S.compressedTexSubImage3D(be,Ct,ie,me,Re,Ft,Gt,zt,ve,ye.data):S.texSubImage3D(be,Ct,ie,me,Re,Ft,Gt,zt,ve,Yt,ye):L.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,Ct,ie,me,Ft,Gt,ve,Yt,ye.data):L.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,Ct,ie,me,ye.width,ye.height,ve,ye.data):S.texSubImage2D(S.TEXTURE_2D,Ct,ie,me,Ft,Gt,ve,Yt,ye);S.pixelStorei(S.UNPACK_ROW_LENGTH,le),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,rn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Zi),S.pixelStorei(S.UNPACK_SKIP_ROWS,cn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Fs),Ct===0&&tt.generateMipmaps&&S.generateMipmap(be),Q.unbindTexture()},this.initRenderTarget=function(L){rt.get(L).__webglFramebuffer===void 0&&xt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?xt.setTextureCube(L,0):L.isData3DTexture?xt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?xt.setTexture2DArray(L,0):xt.setTexture2D(L,0),Q.unbindTexture()},this.resetState=function(){R=0,E=0,I=null,Q.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const el={type:"change"},Fc={type:"start"},_h={type:"end"},qa=new bo,nl=new Mi,T1=Math.cos(70*vu.DEG2RAD),Ue=new z,nn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ur=1e-6;class E1 extends Gf{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new hi,this._lastTargetPosition=new z,this._quat=new hi().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new C0,this._sphericalDelta=new C0,this._scale=1,this._panOffset=new z,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new z,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R1.bind(this),this._onPointerDown=A1.bind(this),this._onPointerUp=C1.bind(this),this._onContextMenu=F1.bind(this),this._onMouseWheel=L1.bind(this),this._onKeyDown=I1.bind(this),this._onTouchStart=U1.bind(this),this._onTouchMove=N1.bind(this),this._onMouseDown=P1.bind(this),this._onMouseMove=D1.bind(this),this._interceptControlDown=O1.bind(this),this._interceptControlUp=z1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(el),this.update(),this.state=xe.NONE}update(t=null){const e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=nn:i>Math.PI&&(i-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=Ue.length();o=this._clampDistance(r*this._scale);const c=r-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const r=new z(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(r),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qa.origin.copy(this.object.position),qa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qa.direction))<T1?this.object.lookAt(this.target):(nl.setFromNormalAndCoplanarPoint(this.object.up,this.target),qa.intersectPlane(nl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ur||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ur||this._lastTargetPosition.distanceToSquared(this.target)>ur?(this.dispatchEvent(el),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ue.copy(s).sub(this.target);let a=Ue.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,a=e-i.top,o=i.width,r=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function A1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function R1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function C1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_h),this.state=xe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function P1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xe.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Fc)}function D1(n){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function L1(n){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(n.preventDefault(),this.dispatchEvent(Fc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_h))}function I1(n){this.enabled!==!1&&this._handleKeyDown(n)}function U1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=xe.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xe.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Fc)}function N1(n){switch(this._trackPointer(n),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xe.NONE}}function F1(n){this.enabled!==!1&&n.preventDefault()}function O1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const fe={x:13.6,tableR:25.2,tableTop:-1.5,waterR:24.2,waterY:-.42};function dn(n){const t=Math.max(0,1-(n/17)**2);return 1.4+5.8*Math.sqrt(t)}const un={decatur:{z0:3.2,z1:4.9},chartres:{z0:-2.55,z1:-1.55},royal:{z0:-4.8,z1:-3.75},bourbon:{z0:-7.15,z1:-5.95},esplanade:{z0:-10.05,z1:-9.15},crossX:[-10.4,-5.7,5.7,10.4],crossW:1.1},jt={superX:[-5.15,5.15],midLeftX:[-9.85,-6.25],midRightX:[6.25,9.85],outerLeftX:[-13.6,-10.95],outerRightX:[10.95,13.6],bandA:[-1.55,3.2],bandB:[-3.75,-2.55],bandC:[-5.95,-4.8],bandD:[-9.15,-7.15],outerMid:[-5.95,-1.55],outerBack:[-9.15,-5.95]},vh={x0:-2.62,x1:2.62,z0:.58,z1:3.02,cx:0,cz:1.8},re={stucco:["#f2e3c6","#e8c9a0","#f0d9b5","#dcb890","#e6b89c","#cf8a72","#dd967c","#eabca9","#f4e6cf","#c3d4bd","#aec9c0","#e9d19f","#d6a677","#bd8d72","#f1d7c9","#93b3ab","#a8c0ac","#f2c9a8","#f6eedb","#e3b38c","#c9a7b8"],shotguns:["#e98a7a","#7fc4bd","#f2c76e","#b99ad6","#8ec98a","#f4a261","#6fb3d9","#f28fa8","#f5e6c8","#9ad0c2"],trim:["#fbf3e2","#f7ead0","#fff8ec","#efe2c8"],shutters:["#2f5d53","#3d6b5c","#1f3b4a","#5a2a3a","#54301f","#2b4a5e","#6b2d2d","#274036","#7a3f2c"],iron:["#1d1b20","#242126","#191a1c","#27231f","#20302a","#2b1d33"],roofs:["#514b4b","#5b4b45","#464c53","#5c5450","#414149","#6b4a3e","#3f4b52","#585047"],awnings:["#1e5a45","#7b2d3a","#2c4c7a","#a8552e","#4c2f6e","#1f6f6a","#b23a48"]},Ya={golden:{label:"Golden Hour",exposure:1.16,sun:{color:"#ffb670",intensity:3.9,pos:[-27,20.5,21]},fill:{color:"#8494e6",intensity:.62,pos:[18,13,-14]},hemi:{sky:"#ffe0bd",ground:"#5a3f4e",intensity:1.22},fog:{color:"#8a5660",density:.0036},sky:{zenith:"#232a66",mid:"#a2476e",horizon:"#ff9c58",glow:"#ffd991",stars:0,moon:.25,clouds:.55,cloudLight:"#ffc08a",cloudDark:"#7a3f68"},water:{deep:"#1c3050",mid:"#39607a",shallow:"#a06a52",skyLow:"#ffb066",skyHigh:"#9c7796",sun:"#fff1cc",glint:2.2,foam:"#ffe2bb"},winLit:.95,winDim:.42,winDark:.45,lamp:.95,neon:.9,glow:.62,fireflies:.55,mist:.32,stars:0,bloom:.55,bloomThreshold:.64,pointLights:.6,grade:{blur:2.3,focus:.5,band:.17,vignette:.38,saturation:1.14,contrast:1.03,warmth:.3}},blue:{label:"Blue Hour",exposure:1.06,sun:{color:"#ff8a6a",intensity:.85,pos:[-32,5,16]},fill:{color:"#8ba0ff",intensity:.75,pos:[20,16,10]},hemi:{sky:"#9b8cff",ground:"#2a1e45",intensity:.78},fog:{color:"#3d3a72",density:.0052},sky:{zenith:"#131c4c",mid:"#4c3d8e",horizon:"#f0836f",glow:"#ffb48a",stars:.45,moon:.6,clouds:.5,cloudLight:"#f2a49a",cloudDark:"#47306e"},water:{deep:"#141f42",mid:"#2a3566",shallow:"#6b4668",skyLow:"#f08a74",skyHigh:"#4c4a9a",sun:"#ffd2b0",glint:1.6,foam:"#f3c0b0"},winLit:1.55,winDim:.85,winDark:.62,lamp:1.6,neon:1.5,glow:1.05,fireflies:.85,mist:.55,stars:.45,bloom:.78,bloomThreshold:.58,pointLights:1.05,grade:{blur:2.4,focus:.52,band:.16,vignette:.46,saturation:1.18,contrast:1.05,warmth:.12}},night:{label:"Night",exposure:1.12,sun:{color:"#9db4ff",intensity:1.25,pos:[19,24,13]},fill:{color:"#ffae72",intensity:.32,pos:[-10,9,22]},hemi:{sky:"#38488f",ground:"#17122c",intensity:.5},fog:{color:"#141a3a",density:.0058},sky:{zenith:"#050817",mid:"#101b45",horizon:"#2c2f6b",glow:"#5d4a8c",stars:1,moon:1,clouds:.3,cloudLight:"#4d5a9e",cloudDark:"#121838"},water:{deep:"#07102a",mid:"#15224e",shallow:"#3a2c5e",skyLow:"#3a3478",skyHigh:"#141a44",sun:"#dfe6ff",glint:2,foam:"#9fb0e8"},winLit:2.35,winDim:1.35,winDark:.5,lamp:2.4,neon:2.1,glow:1.7,fireflies:1,mist:.42,stars:1,bloom:.95,bloomThreshold:.52,pointLights:1.35,grade:{blur:2.5,focus:.52,band:.16,vignette:.5,saturation:1.18,contrast:1.06,warmth:-.04}}};function Mh(n,t,e,i){for(const s of Object.keys(e)){const a=t[s],o=e[s];if(a===void 0){n[s]=o;continue}typeof o=="number"?n[s]=a+(o-a)*i:typeof o=="string"?o[0]==="#"?((!n[s]||!n[s].isColor)&&(n[s]=new Tt),n[s].set(a).lerp(B1.set(o),i)):n[s]=o:typeof o=="object"&&(n[s]||(n[s]={}),Mh(n[s],a,o,i))}}const B1=new Tt;function fc(n){const t={};for(const e of Object.keys(n)){const i=n[e];typeof i=="string"&&i[0]==="#"?t[e]=new Tt(i):typeof i=="number"?t[e]=i:typeof i=="object"?t[e]=fc(i):t[e]=i}return t}function To(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),a={},o={},r=n[0].morphTargetsRelative,c=new Ae;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let p=0;p<m.count;++p)u.push(m.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(const h in a){const u=il(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);const p=il(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function il(n){let t,e,i,s=-1,a=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const o=new t(a),r=new Te(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,m=h.count;f<m;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);r.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(r.gpuType=s),r}const Zt=Math.PI*2,se=(n,t,e)=>Math.min(e,Math.max(t,n));function k1(n){let t=n>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}class ze{constructor(t=1718){this.next=k1(t)}f(){return this.next()}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)%t.length]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}}const yh=new z,_o=new hi,bh=new z,vo=new Sn,fr=new pe,G1=8;function Eo(n=0,t=0,e=0,i=0,s=0,a=0,o=1,r=1,c=1){return vo.set(i,s,a,"XYZ"),_o.setFromEuler(vo),new pe().compose(yh.set(n,t,e),_o,bh.set(o,r,c))}function Sh(n){let t=n.index?n.toNonIndexed():n;for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="color"&&t.deleteAttribute(e);return t.attributes.normal||t.computeVertexNormals(),t.morphAttributes={},t}function wh(n,t,e=1){const i=t&&t.isColor?t:new Tt(t),s=i.r*e,a=i.g*e,o=i.b*e,r=n.attributes.position.count,c=new Float32Array(r*3);for(let l=0;l<r;l++)c[l*3]=s,c[l*3+1]=a,c[l*3+2]=o;return n.setAttribute("color",new Te(c,3)),n}class oa{constructor(){this.buckets=new Map,this.stack=[],this.matrix=new pe,this.count=0}push(t=0,e=0,i=0,s=0,a=0,o=0){this.stack.push(this.matrix);const r=Eo(t,e,i,a,s,o);return this.matrix=this.matrix.clone().multiply(r),this}pop(){return this.matrix=this.stack.pop(),this}add(t,e,i,s=0,a=0,o=0,r=0,c=0,l=0,h=1,u=1,f=1){s||a||o||r||c||l||h!==1||u!==1||f!==1?(vo.set(r,c,l,"XYZ"),_o.setFromEuler(vo),fr.compose(yh.set(s,a,o),_o,bh.set(h,u,f)),fr.premultiply(this.matrix),e.applyMatrix4(fr)):e.applyMatrix4(this.matrix);const m=Sh(e);i!=null&&wh(m,i);let p=this.buckets.get(t);return p||(p=[],this.buckets.set(t,p)),p.push(m),this.count++,this}box(t,e,i,s,a,o=0,r=0,c=0,l=0,h=0,u=0){return this.add(t,new st(i,s,a),e,o,r,c,h,l,u)}boxB(t,e,i,s,a,o=0,r=0,c=0,l=0){return this.add(t,new st(i,s,a),e,o,r+s/2,c,0,l,0)}cyl(t,e,i,s,a,o=0,r=0,c=0,l=12,h=0,u=0,f=0){return this.add(t,new wt(i,s,a,l),e,o,r,c,u,h,f)}cylB(t,e,i,s,a,o=0,r=0,c=0,l=12,h=0){return this.add(t,new wt(i,s,a,l),e,o,r+a/2,c,0,h,0)}cone(t,e,i,s,a=0,o=0,r=0,c=12,l=0,h=0,u=0){return this.add(t,new Ee(i,s,c),e,a,o,r,h,l,u)}ball(t,e,i,s=0,a=0,o=0,r=1,c=1,l=1,h=12,u=10){return this.add(t,new qt(i,h,u),e,s,a,o,0,0,0,r,c,l)}merge(t,e,i={}){const s={};for(const[a,o]of this.buckets){if(!o.length)continue;const r=t[a];if(!r){console.warn("Builder: no material for bucket",a);continue}const c=o.length===1?o[0]:To(o,!1);if(!c){console.warn("Builder: merge failed for",a);continue}c.computeBoundingSphere(),c.computeBoundingBox();const l=new Xt(c,r);l.name="batch:"+a;const h=i.castShadow!==void 0?i.castShadow:a!=="glow",u=i.receiveShadow!==void 0?i.receiveShadow:!0;l.castShadow=h&&a!=="glow",l.receiveShadow=u&&a!=="glow",e.add(l),s[a]=l}return this.buckets.clear(),s}}function Fe(n,t,e="colored"){const i=[];for(const o of n){let[r,c,l]=o;l&&r.applyMatrix4(l),r=Sh(r),c!=null&&wh(r,c),i.push(r)}const s=i.length===1?i[0]:To(i,!1),a=new Xt(s,t);return a.name=e,a}function Xn(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,{canvas:e,ctx:e.getContext("2d")}}function qn(n,{repeat:t=null,srgb:e=!0,filter:i=!0}={}){const s=new th(n);return e&&(s.colorSpace=an),s.anisotropy=G1,t&&(s.wrapS=s.wrapT=lo,s.repeat.set(t[0],t[1])),i||(s.magFilter=yn),s.needsUpdate=!0,s}function Ei(n,t={}){const e=t.w||512,i=t.h||128,{canvas:s,ctx:a}=Xn(e,i),o=t.radius??16;if(!t.transparent){a.clearRect(0,0,e,i);const c=Math.min(o,i/2);a.beginPath(),a.moveTo(c,0),a.lineTo(e-c,0),a.quadraticCurveTo(e,0,e,c),a.lineTo(e,i-c),a.quadraticCurveTo(e,i,e-c,i),a.lineTo(c,i),a.quadraticCurveTo(0,i,0,i-c),a.lineTo(0,c),a.quadraticCurveTo(0,0,c,0),a.closePath();const l=t.bg||"#16352a";if(t.bgGradient){const h=a.createLinearGradient(0,0,0,i);h.addColorStop(0,t.bgGradient[0]),h.addColorStop(1,t.bgGradient[1]),a.fillStyle=h}else a.fillStyle=l;if(a.fill(),t.border){a.lineWidth=t.borderWidth||Math.max(3,i*.045),a.strokeStyle=t.border;const h=a.lineWidth*.9+2;a.beginPath(),a.moveTo(h+c,h),a.lineTo(e-h-c,h),a.quadraticCurveTo(e-h,h,e-h,h+c),a.lineTo(e-h,i-h-c),a.quadraticCurveTo(e-h,i-h,e-h-c,i-h),a.lineTo(h+c,i-h),a.quadraticCurveTo(h,i-h,h,i-h-c),a.lineTo(h,h+c),a.quadraticCurveTo(h,h,h+c,h),a.closePath(),a.stroke()}}a.textAlign="center",a.textBaseline="middle";const r=t.lines||[{text:n,font:t.font||`700 ${t.fontSize||Math.floor(i*.52)}px Georgia, serif`,color:t.fg||"#f8ecd4",dy:0}];for(const c of r){a.font=c.font;const l=c.size||parseFloat(c.font.match(/(\d+(\.\d+)?)px/)?.[1]||i*.4);a.fillStyle=c.color||t.fg||"#f8ecd4",t.glow||c.glow?(a.shadowColor=c.glowColor||t.glowColor||c.color||t.fg||"#ffd890",a.shadowBlur=c.glowBlur||t.glowBlur||l*.45):(a.shadowColor="transparent",a.shadowBlur=0);const h=c.spacing??t.spacing??0,u=c.text??"",f=i/2+(c.dy||0)+(t.dy||0);if(h){a.font=c.font;let m=0;const p=[];for(const d of u){const v=a.measureText(d).width;p.push(v),m+=v+h}m-=h;let x=(e-m)/2;a.textAlign="left";let g=0;for(const d of u)a.fillText(d,x,f),x+=p[g++]+h;a.textAlign="center"}else a.fillText(u,e/2+(c.dx||0),f);a.shadowBlur=0,a.shadowColor="transparent"}return qn(s)}let Za=null;function ua(){if(Za)return Za;const{canvas:n,ctx:t}=Xn(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.72)"),e.addColorStop(.42,"rgba(255,255,255,0.26)"),e.addColorStop(.72,"rgba(255,255,255,0.06)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Za=qn(n,{srgb:!1}),Za}let Ka=null;function Th(){if(Ka)return Ka;const{canvas:n,ctx:t}=Xn(128,128),e=new ze(77);for(let i=0;i<26;i++){const s=64+e.range(-26,26),a=64+e.range(-26,26),o=e.range(16,34),r=t.createRadialGradient(s,a,0,s,a,o);r.addColorStop(0,"rgba(255,255,255,0.16)"),r.addColorStop(.6,"rgba(255,255,255,0.06)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,128,128)}return Ka=qn(n,{srgb:!1}),Ka}function Xe(n,t){const e=new Tt(n);return t>=0?e.lerp(new Tt("#ffffff"),t):e.lerp(new Tt("#000000"),-t)}function H1(n,t,e,i,s=.2){const a=new ri,o=n,r=t,c=5.94,l=8.9;return a.moveTo(o+s,c),a.lineTo(r-s,c),a.quadraticCurveTo(r,c,r,c+s),a.lineTo(r,l-s),a.quadraticCurveTo(r,l,r-s,l),a.lineTo(o+s,l),a.quadraticCurveTo(o,l,o,l-s),a.lineTo(o,c+s),a.quadraticCurveTo(o,c,o+s,c),a}class ra{constructor(t,e=!0){this.pts=t.map(i=>i.isVector3?i.clone():new z(i[0],i[1]||0,i[2]||0)),e&&this.pts.push(this.pts[0].clone()),this.cum=[0];for(let i=1;i<this.pts.length;i++)this.cum.push(this.cum[i-1]+this.pts[i].distanceTo(this.pts[i-1]));this.length=this.cum[this.cum.length-1],this.closed=e}sample(t,e,i,s){const a=this.length;this.closed?t=(t%a+a)%a:t=se(t,0,a-1e-4);let o=0,r=this.cum.length-1;for(;r-o>1;){const u=o+r>>1;this.cum[u]<=t?o=u:r=u}const c=(t-this.cum[o])/Math.max(1e-6,this.cum[r]-this.cum[o]),l=this.pts[o],h=this.pts[r];e.lerpVectors(l,h,c),i&&i.subVectors(h,l).normalize(),s&&s.subVectors(h,l).normalize()}resample(t){const e=Math.max(2,Math.round(this.length/t)),i=[];for(let s=0;s<e;s++){const a=new z;this.sample(s/e*this.length,a,null),i.push(a)}return i}}function V1(n,t,e=0,i=!1){const s=n.map(m=>m.isVector3?m:new z(m[0],0,m[1]));i&&s.push(s[0].clone());const a=s.length,o=new Float32Array(a*2*3),r=new Float32Array(a*2*2),c=[],l=new z,h=new z;let u=0;for(let m=0;m<a;m++){const p=s[Math.max(0,m-1)],x=s[Math.min(a-1,m+1)];l.subVectors(x,p).setY(0).normalize(),h.set(-l.z,0,l.x),m>0&&(u+=s[m].distanceTo(s[m-1]));const g=s[m];if(o.set([g.x-h.x*t/2,e,g.z-h.z*t/2,g.x+h.x*t/2,e,g.z+h.z*t/2],m*6),r.set([0,u,1,u],m*4),m<a-1){const d=m*2;c.push(d,d+2,d+1,d+1,d+2,d+3)}}const f=new Ae;return f.setAttribute("position",new Te(o,3)),f.setAttribute("uv",new Te(r,2)),f.setIndex(c),f.computeVertexNormals(),f}function W1(){const n=e=>new Ne({vertexColors:!0,...e});return{matte:n({roughness:.88,metalness:0}),satin:n({roughness:.52,metalness:.06}),roof:n({roughness:.78,metalness:.08}),iron:n({roughness:.48,metalness:.55}),gold:n({roughness:.3,metalness:.92}),winLit:n({roughness:.24,metalness:.18,emissive:new Tt("#ffb25a"),emissiveIntensity:1}),winDim:n({roughness:.28,metalness:.18,emissive:new Tt("#ff8f45"),emissiveIntensity:.5}),winDark:n({roughness:.16,metalness:.55,emissive:new Tt("#43629a"),emissiveIntensity:.45}),glow:new Le({vertexColors:!0,toneMapped:!1})}}function X1(){const n=t=>new Ne({vertexColors:!0,...t});return{paint:n({roughness:.55,metalness:.12}),gloss:n({roughness:.28,metalness:.35}),fabric:n({roughness:.92,metalness:0}),skin:n({roughness:.72,metalness:0}),glass:n({roughness:.12,metalness:.5,emissive:new Tt("#ffb45e"),emissiveIntensity:.8}),glow:new Le({vertexColors:!0,toneMapped:!1})}}function q1(){const{canvas:t,ctx:e}=Xn(512,512),i=new ze(4201);e.fillStyle="#4b443d",e.fillRect(0,0,512,512);const s=16,a=512/s;for(let o=0;o<s;o++){const r=o*a;let c=o%2===0?0:-a*.6;for(;c<512;){const l=a*i.range(1.05,1.55),h=a-2.4,u=104+i.range(-22,24),f=i.range(.72,.9),m=Math.round(u*.98),p=Math.round(u*f),x=Math.round(u*f*.82),g=5;for(const d of[0,-512,512]){const v=c+d+1.2;if(v>514||v+l<-2)continue;e.beginPath(),e.roundRect(v,r+1.2,l-2.4,h,g);const M=e.createLinearGradient(v,r,v,r+h);M.addColorStop(0,`rgb(${m+14},${p+12},${x+10})`),M.addColorStop(.55,`rgb(${m},${p},${x})`),M.addColorStop(1,`rgb(${m-16},${p-14},${x-12})`),e.fillStyle=M,e.fill(),e.strokeStyle=`rgba(255,235,210,${i.range(.05,.12)})`,e.lineWidth=1,e.beginPath(),e.roundRect(v+1.5,r+2.4,l-5.4,h-4.4,g-1),e.stroke()}c+=l}}for(let o=0;o<5e3;o++){const r=i.range(20,220)|0;e.fillStyle=`rgba(${r},${r-6},${r-12},${i.range(.025,.075)})`,e.fillRect(i.range(0,512),i.range(0,512),i.range(1,3),i.range(1,3))}return qn(t,{repeat:[1,1]})}function Y1(){const{canvas:t,ctx:e}=Xn(512,512),i=new ze(933);e.fillStyle="#5b554d",e.fillRect(0,0,512,512);const s=4,a=512/s;for(let o=0;o<s;o++)for(let r=0;r<s;r++){const l=142+i.range(-16,16);e.beginPath(),e.roundRect(o*a+3,r*a+3,a-6,a-6,7);const h=e.createLinearGradient(o*a,r*a,o*a+a,r*a+a);h.addColorStop(0,`rgb(${l+12},${l+4},${l-10})`),h.addColorStop(1,`rgb(${l-12},${l-15},${l-22})`),e.fillStyle=h,e.fill(),e.strokeStyle="rgba(40,34,30,0.25)",e.lineWidth=2,e.stroke()}for(let o=0;o<2600;o++){const r=i.range(30,230)|0;e.fillStyle=`rgba(${r},${r-8},${r-16},${i.range(.02,.06)})`,e.fillRect(i.range(0,512),i.range(0,512),i.range(1,4),i.range(1,3))}return qn(t,{repeat:[1,1]})}function dr(){const{canvas:t,ctx:e}=Xn(512,512),i=new ze(1718);e.fillStyle="#4d7a3f",e.fillRect(0,0,512,512);for(let s=0;s<240;s++){const a=i.range(0,512),o=i.range(0,512),r=i.range(18,70),c=e.createRadialGradient(a,o,0,a,o,r),l=i.chance(.5);c.addColorStop(0,l?`rgba(122,166,82,${i.range(.12,.3)})`:`rgba(38,76,46,${i.range(.14,.32)})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(a-r,o-r,r*2,r*2)}for(let s=0;s<4200;s++){const a=i.range(0,512),o=i.range(0,512);e.strokeStyle=i.chance(.5)?`rgba(150,184,96,${i.range(.1,.28)})`:`rgba(34,70,42,${i.range(.12,.3)})`,e.lineWidth=1,e.beginPath(),e.moveTo(a,o),e.lineTo(a+i.range(-2,2),o-i.range(3,7)),e.stroke()}return qn(t,{repeat:[1,1]})}function Z1(){const{canvas:t,ctx:e}=Xn(256,256),i=new ze(52);e.fillStyle="#c9b48f",e.fillRect(0,0,256,256);for(let s=0;s<3600;s++){const a=i.range(110,235)|0;e.fillStyle=`rgba(${a},${a-14},${a-36},${i.range(.15,.5)})`,e.beginPath(),e.arc(i.range(0,256),i.range(0,256),i.range(.6,2.2),0,6.3),e.fill()}return qn(t,{repeat:[1,1]})}function K1(){const{canvas:t,ctx:e}=Xn(1024,1024),i=new ze(88),s=1024/2,a=1024/2,o=e.createRadialGradient(s,a,80,s,a,1024*.52);o.addColorStop(0,"#8a5a35"),o.addColorStop(.5,"#6b4226"),o.addColorStop(1,"#3c2315"),e.fillStyle=o,e.fillRect(0,0,1024,1024);for(let r=0;r<130;r++){const c=26+r*3.6+i.range(-1.2,1.2);e.beginPath();for(let l=0;l<=6.3;l+=.08){const h=Math.sin(l*3+r*.7)*2.2+Math.sin(l*7+r)*1.1,u=c+h,f=s+Math.cos(l)*u,m=a+Math.sin(l)*u*.98;l===0?e.moveTo(f,m):e.lineTo(f,m)}e.strokeStyle=i.chance(.5)?`rgba(190,132,80,${i.range(.1,.26)})`:`rgba(40,22,12,${i.range(.12,.32)})`,e.lineWidth=i.range(.8,2.2),e.stroke()}for(let r=0;r<90;r++){const c=i.range(0,6.3),l=i.range(60,260),h=l+i.range(60,240);e.strokeStyle=`rgba(210,150,92,${i.range(.03,.1)})`,e.lineWidth=1,e.beginPath(),e.moveTo(s+Math.cos(c)*l,a+Math.sin(c)*l),e.lineTo(s+Math.cos(c)*h,a+Math.sin(c)*h),e.stroke()}return qn(t,{repeat:[1,1]})}function sl(n,t,e,i=1,s=0,a=0){const o=new Ie(n,t),r=o.attributes.uv;for(let c=0;c<r.count;c++)r.setXY(c,r.getX(c)*n/i,r.getY(c)*t/i);return o.rotateX(-Math.PI/2),s&&o.rotateX(s),a&&o.rotateY(a),o}const j1=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,J1=`
precision highp float;
varying vec3 vDir;
uniform vec3 uZenith, uMid, uHorizon, uGlow, uSunDir, uSunColor, uMoonDir, uCloudLight, uCloudDark;
uniform float uTime, uStars, uMoon, uClouds, uSunGlow;

float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  v += a * noise2(p); p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5;
  v += a * noise2(p); p = p * 2.01 + vec2(3.7, 11.3); a *= 0.5;
  v += a * noise2(p); p = p * 1.99 + vec2(17.3, 2.9); a *= 0.5;
  v += a * noise2(p);
  return v;
}
float hash31(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

void main() {
  vec3 d = normalize(vDir);
  float y = d.y;

  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.26, y));
  col = mix(col, uZenith, smoothstep(0.16, 0.72, y));
  col += uGlow * exp(-abs(y - 0.015) * 7.5) * 0.5;
  col = mix(col, uZenith * 0.3, smoothstep(0.0, -0.3, y));

  // sun disc + broad glow
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 320.0) * 7.0 + pow(s, 24.0) * 0.42 + pow(s, 4.0) * 0.12) * uSunGlow;

  // moon
  float m = max(dot(d, normalize(uMoonDir)), 0.0);
  float disk = smoothstep(0.99955, 0.99978, m);
  float mare = 0.8 + 0.2 * noise2(d.xz * 90.0 + 3.0);
  col += vec3(0.86, 0.91, 1.0) * (disk * mare * 2.6 + pow(m, 900.0) * 0.5 + pow(m, 40.0) * 0.1) * uMoon * smoothstep(-0.01, 0.06, y);

  // stars
  if (uStars > 0.001 && y > -0.02) {
    vec3 sp = d * 160.0;
    vec3 cell = floor(sp);
    float h = hash31(cell);
    if (h > 0.981) {
      vec3 jitter = vec3(hash31(cell + 1.7), hash31(cell + 3.1), hash31(cell + 5.3)) - 0.5;
      float r = length(fract(sp) - 0.5 - jitter * 0.55);
      float tw = 0.55 + 0.45 * sin(uTime * (1.6 + h * 26.0) + h * 140.0);
      float star = smoothstep(0.1, 0.0, r) * tw;
      vec3 tint = mix(vec3(1.0, 0.83, 0.68), vec3(0.72, 0.84, 1.0), hash31(cell + 9.0));
      col += tint * star * uStars * smoothstep(-0.02, 0.24, y) * (1.2 + 2.4 * fract(h * 57.0));
    }
  }

  // drifting cloud bands
  if (uClouds > 0.001 && y > 0.0) {
    vec2 cp = d.xz / (y + 0.4);
    cp = cp * 0.85 + vec2(uTime * 0.008, uTime * 0.003);
    float f = fbm(cp * 1.3);
    float band = smoothstep(0.015, 0.2, y) * smoothstep(1.0, 0.3, y);
    float cloud = smoothstep(0.5, 0.82, f + 0.08 * fbm(cp * 3.1 + 4.0)) * band * uClouds;
    float lit = clamp(0.25 + 0.75 * f + 0.35 * max(dot(d, normalize(uSunDir)), 0.0), 0.0, 1.0);
    vec3 cc = mix(uCloudDark, uCloudLight, lit);
    col = mix(col, cc, cloud * 0.72);
  }

  // subtle dither to avoid banding
  float n = hash21(gl_FragCoord.xy * 0.7) - 0.5;
  col += n * 0.012;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;function $1(){const n={uTime:{value:0},uZenith:{value:new Tt},uMid:{value:new Tt},uHorizon:{value:new Tt},uGlow:{value:new Tt},uSunDir:{value:new z(0,.3,1)},uSunColor:{value:new Tt("#ffd9a0")},uMoonDir:{value:new z(.4,.5,.6)},uCloudLight:{value:new Tt},uCloudDark:{value:new Tt},uStars:{value:0},uMoon:{value:.2},uClouds:{value:.5},uSunGlow:{value:1}},t=new Be({uniforms:n,vertexShader:j1,fragmentShader:J1,side:Qe,depthWrite:!1,fog:!1}),e=new Xt(new qt(190,48,32),t);return e.name="sky",e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,uniforms:n}}function Q1(n,t,e,i,s=1){const a=t.sky;n.uZenith.value.copy(a.zenith),n.uMid.value.copy(a.mid),n.uHorizon.value.copy(a.horizon),n.uGlow.value.copy(a.glow),n.uCloudLight.value.copy(a.cloudLight),n.uCloudDark.value.copy(a.cloudDark),n.uSunDir.value.copy(e),n.uStars.value=a.stars,n.uMoon.value=a.moon,n.uClouds.value=a.clouds,n.uTime.value=i,n.uSunGlow.value=s,n.uSunColor.value.copy(t.sun.color).lerp(new Tt("#fff4dc"),.35),n.uMoonDir.value.set(.52,.46,.72).normalize()}const t2=`
uniform float uTime;
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  wp.y += (sin(wp.x * 1.15 + uTime * 0.85) + sin(wp.z * 1.55 - uTime * 0.65)) * 0.014;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,e2=`
precision highp float;
uniform float uTime, uGlint, uShoreGlow, uHasRiver;
uniform vec3 uDeep, uMid, uShallow, uSkyLow, uSkyHigh, uSunColor, uFoam, uGlowColor, uSunDir;
uniform vec2 uPondCenter;
varying vec3 vWorld;

float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float waves(vec2 p, float t) {
  float h = 0.0;
  h += sin(p.x * 1.65 + p.y * 0.85 + t * 1.05) * 0.33;
  h += sin(p.x * -0.75 + p.y * 2.25 + t * 1.45) * 0.21;
  h += sin(p.x * 3.1 + p.y * -2.15 + t * 2.05) * 0.09;
  h += sin(p.x * 0.35 + p.y * 0.5 - t * 0.55) * 0.28;
  h += (noise2(p * 1.9 + vec2(t * 0.2, -t * 0.15)) - 0.5) * 0.45;
  return h;
}
float zEdgeOf(float x) {
  float t = clamp(1.0 - (x / 17.0) * (x / 17.0), 0.0, 1.0);
  return 1.4 + 5.8 * sqrt(t);
}
float rectDist(vec2 p, vec2 c, vec2 halfSize) {
  vec2 q = abs(p - c) - halfSize;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
void main() {
  vec2 p = vWorld.xz;
  float e = 0.055;
  float h0 = waves(p, uTime);
  float hx = waves(p + vec2(e, 0.0), uTime);
  float hz = waves(p + vec2(0.0, e), uTime);
  vec3 n = normalize(vec3((h0 - hx) * 1.3, 0.09, (h0 - hz) * 1.3));
  vec3 viewDir = normalize(cameraPosition - vWorld);
  vec3 r = reflect(-viewDir, n);
  float ndv = max(dot(n, viewDir), 0.0);
  float fres = 0.025 + 0.9 * pow(1.0 - ndv, 3.4);

  float ry = smoothstep(-0.02, 0.62, r.y);
  vec3 sky = mix(uSkyLow, uSkyHigh, ry);
  vec3 sd = normalize(uSunDir);
  float sdot = max(dot(r, sd), 0.0);
  float glint = pow(sdot, 420.0) * 3.4 + pow(sdot, 72.0) * 0.24 + pow(sdot, 12.0) * 0.05;

  float depthMix = smoothstep(-0.55, 0.75, h0 * 0.75 + (noise2(p * 0.33 + uTime * 0.03) - 0.5) * 0.8);
  vec3 body = mix(uDeep, uMid, depthMix * 0.75);

  float shoreDist = 3.0;
  float mask = 0.0;
  if (uHasRiver > 0.5) {
    if (abs(p.x) < 13.6) { shoreDist = p.y - zEdgeOf(p.x); mask = 1.0; }
  } else {
    shoreDist = -rectDist(p, uPondCenter, vec2(0.98, 1.48));
    mask = 1.0;
  }
  float shallow = exp(-max(shoreDist, 0.0) * (uHasRiver > 0.5 ? 1.05 : 2.6));
  body = mix(body, uShallow, shallow * 0.62);

  vec3 col = mix(body, sky, clamp(fres, 0.0, 0.92));
  col += uSunColor * glint * uGlint * (0.3 + 0.7 * fres);

  // shimmering specular flecks
  float fleckSeed = hash21(floor(p * vec2(7.0, 9.0)) + floor(uTime * 1.6));
  float fleck = step(0.991, fleckSeed) * pow(sdot, 10.0) * 1.8;
  col += uSunColor * fleck * uGlint;

  if (mask > 0.5) {
    float wob = 0.09 * sin(p.x * 3.1 + uTime * 1.35) + 0.05 * sin(p.x * 6.7 - uTime * 1.9);
    if (uHasRiver < 0.5) wob = 0.05 * sin(p.y * 5.0 + uTime * 1.2);
    float foam = smoothstep(0.22, 0.0, shoreDist + wob) * step(-0.25, shoreDist);
    float foam2 = smoothstep(0.045, 0.0, abs(shoreDist - 0.4 - wob * 1.7)) * 0.32;
    col = mix(col, uFoam, clamp(foam * 0.62 + foam2 * 0.4, 0.0, 0.8) * (uHasRiver > 0.5 ? 1.0 : 0.6));
    // warm reflected glow of the city near the bank
    float gn = exp(-max(shoreDist, 0.0) * 0.4) * (0.35 + 0.65 * noise2(p * 1.5 + vec2(0.0, uTime * 0.12)));
    col += uGlowColor * gn * uShoreGlow * (uHasRiver > 0.5 ? 0.55 : 0.3);
  }

  // far water melts into horizon haze
  col = mix(col, uSkyLow, smoothstep(15.0, 34.0, length(p)) * 0.4);
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;function al(n){return new Be({vertexShader:t2,fragmentShader:e2,uniforms:{uTime:{value:0},uGlint:{value:2.2},uShoreGlow:{value:.5},uHasRiver:{value:n?1:0},uDeep:{value:new Tt},uMid:{value:new Tt},uShallow:{value:new Tt},uSkyLow:{value:new Tt},uSkyHigh:{value:new Tt},uSunColor:{value:new Tt},uFoam:{value:new Tt},uGlowColor:{value:new Tt("#ffb066")},uSunDir:{value:new z(0,.3,1)},uPondCenter:{value:new gt(-12.22,-7.42)}},side:Oe})}function ol(n,t,e,i,s){const a=t.water;n.uTime.value=i,n.uDeep.value.copy(a.deep),n.uMid.value.copy(a.mid),n.uShallow.value.copy(a.shallow),n.uSkyLow.value.copy(a.skyLow),n.uSkyHigh.value.copy(a.skyHigh),n.uSunColor.value.copy(a.sun),n.uFoam.value.copy(a.foam),n.uSunDir.value.copy(e),n.uGlint.value=a.glint,n.uShoreGlow.value=s}function n2(){const{canvas:n,ctx:t}=Xn(512,256),e=new ze(31);t.fillStyle="#5d4f45",t.fillRect(0,0,512,256);const i=4,s=256/i;for(let a=0;a<i;a++){let o=a%2?-40:0;for(;o<512;){const r=e.range(52,92),c=e.range(88,132);t.fillStyle=`rgb(${c+12},${c+2},${c-10})`,t.beginPath(),t.roundRect(o+2,a*s+2,r-4,s-4,4),t.fill(),t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(o+3,a*s+s-12,r-6,8),o+=r}}return qn(n,{repeat:[1,1]})}function i2(n){const{scene:t,mats:e,builder:i}=n,s={},a=K1(),o=new Df({map:a,roughness:.5,metalness:.04,clearcoat:.55,clearcoatRoughness:.38,color:16773596}),r=new Xt(new wt(fe.tableR,fe.tableR-.5,.32,96),o);r.position.y=fe.tableTop-.16,r.receiveShadow=!0,r.name="table",t.add(r);const c=new Ne({color:"#b58c4f",metalness:.85,roughness:.38}),l=new Xt(new he(fe.tableR-.05,.11,10,140),c);l.rotation.x=Math.PI/2,l.position.y=fe.tableTop-.12,t.add(l);const h=new Xt(new he(fe.waterR+.22,.035,6,140),c);h.rotation.x=Math.PI/2,h.position.y=fe.tableTop+.012,t.add(h);const u=new Ne({color:"#2c1a13",roughness:.6,metalness:.08}),f=new Xt(new wt(fe.tableR-.55,fe.tableR-1.5,.9,64),u);f.position.y=fe.tableTop-.75,t.add(f);const m=new Xt(new wt(3.2,4.6,7.6,40),u);m.position.y=fe.tableTop-1.1-3.8,t.add(m);const p=Ei("",{w:1024,h:128,radius:10,bgGradient:["#d9b06a","#966c34"],border:"#f6e0a8",borderWidth:4,lines:[{text:"NEW ORLEANS  ·  THE CRESCENT CITY",font:'700 50px Georgia, "Times New Roman", serif',color:"#2a190c",dy:-12,spacing:5},{text:"FOUNDED 1718   ·   LOUISIANA   ·   A MINIATURE KEEPSAKE",font:'600 20px "Helvetica Neue", Arial, sans-serif',color:"#3a2614",dy:34,spacing:4}]}),x=new Xt(new Ie(6.4,.8),new Le({map:p,toneMapped:!0}));x.rotation.x=-Math.PI/2,x.position.set(0,fe.tableTop+.022,fe.tableR-.58),t.add(x);const g=new ri,d=[];for(let mt=0;mt<=80;mt++){const Mt=-13.6+2*fe.x*(mt/80);d.push([Mt,dn(Mt)])}g.moveTo(d[0][0],-d[0][1]);for(let mt=1;mt<d.length;mt++)g.lineTo(d[mt][0],-d[mt][1]);g.lineTo(fe.x,10.25),g.quadraticCurveTo(fe.x,-10.5,fe.x-.25,10.5),g.lineTo(-13.6+.25,10.5),g.quadraticCurveTo(-13.6,10.5,-13.6,10.25),g.closePath();const v=H1(-13.2,-11.24,-8.9,-5.94,.4),M=new rc(v.getPoints(10));g.holes.push(M);const y=new Is(g,{depth:1.45,bevelEnabled:!1,curveSegments:14});y.rotateX(-Math.PI/2),y.translate(0,-1.45,0);const A=dr();A.repeat.set(.24,.24);const R=new Ne({map:A,roughness:.95,metalness:0,color:13227700}),E=n2();E.repeat.set(.3,.7);const I=new Ne({map:E,roughness:.92,metalness:.02,color:13220004}),b=new Xt(y,[R,I]);b.receiveShadow=!0,b.castShadow=!1,b.name="land-slab",t.add(b);const _=new ri,w=fe.waterR,P=Math.atan2(dn(fe.x),fe.x),U=Math.atan2(dn(-13.6),-13.6);_.moveTo(-13.6,-dn(-13.6));for(let mt=1;mt<=70;mt++){const Mt=-13.6+2*fe.x*(mt/70);_.lineTo(Mt,-dn(Mt))}_.lineTo(w*Math.cos(P),-w*Math.sin(P));for(let mt=1;mt<=64;mt++){const Mt=P+(U-P)*(mt/64);_.lineTo(w*Math.cos(Mt),-w*Math.sin(Mt))}_.closePath();const C=new go(_,24);C.rotateX(-Math.PI/2);const D=al(!0),F=new Xt(C,D);F.position.y=fe.waterY,F.name="river",F.receiveShadow=!1,t.add(F),s.river=F,s.riverMat=D;const j=al(!1),H=new Ie(2.3,3.2);H.rotateX(-Math.PI/2);const lt=new Xt(H,j);lt.position.set(-12.22,fe.waterY+.06,-7.42),lt.name="bayou",t.add(lt),s.pondMat=j;const ot=q1(),_t=new Ne({map:ot,roughness:.93,metalness:.02,color:14273981}),q=[],B=(mt,Mt,bt,At)=>{const Vt=Mt-mt,kt=At-bt,Lt=sl(Vt,kt,null,1.75);Lt.translate((mt+Mt)/2,.016,(bt+At)/2),q.push(Lt)};B(-13.45,13.45,un.decatur.z0,un.decatur.z1),B(-13.5,13.5,un.chartres.z0,un.chartres.z1),B(-13.5,13.5,un.royal.z0,un.royal.z1),B(-13.5,13.5,un.bourbon.z0,un.bourbon.z1),B(-13.5,13.5,un.esplanade.z0,un.esplanade.z1);for(const mt of un.crossX)B(mt-un.crossW/2,mt+un.crossW/2,-10.08,4.9);B(-13.5,-11,-10.05,-9.15);const V=new Xt(To(q,!1),_t);V.receiveShadow=!0,V.name="streets",t.add(V);const et=Y1(),W=new Ne({map:et,roughness:.9,metalness:.03,color:14734013}),K=new ri;K.moveTo(-13.55,-4.9),K.lineTo(13.55,-4.9);for(let mt=60;mt>=0;mt--){const Mt=-13.55+27.1*(mt/60);K.lineTo(Mt,-Math.max(4.9,dn(Mt)))}K.closePath();const dt=new go(K,12);{const mt=dt.attributes.uv;for(let Mt=0;Mt<mt.count;Mt++)mt.setXY(Mt,mt.getX(Mt)*.55,mt.getY(Mt)*.55)}dt.rotateX(-Math.PI/2);const X=new Xt(dt,W);X.position.y=.028,X.receiveShadow=!0,X.name="promenade",t.add(X);const at=new Xt(sl(27.2,.5,null,3),new Ne({map:dr(),roughness:.95,color:11125140}));at.position.set(0,.03,-10.27),at.receiveShadow=!0,t.add(at);const k=["#b9ae9c","#b3a793","#bdb19c","#ada391","#c0b39d"];let J=0;const S=(mt,Mt,bt,At)=>{i.box("matte",k[J++%k.length],Mt-mt,.09,At-bt,(mt+Mt)/2,.035,(bt+At)/2)};S(jt.superX[0],jt.superX[1],jt.bandA[0],jt.bandA[1]);for(const[mt,Mt]of[jt.bandB,jt.bandC,jt.bandD])S(jt.superX[0],jt.superX[1],mt,Mt);for(const[mt,Mt]of[jt.midLeftX,jt.midRightX])S(mt,Mt,jt.bandA[0],jt.bandA[1]),S(mt,Mt,jt.bandB[0],jt.bandB[1]),S(mt,Mt,jt.bandC[0],jt.bandC[1]),S(mt,Mt,jt.bandD[0],jt.bandD[1]);S(jt.outerLeftX[0],jt.outerLeftX[1],jt.bandA[0],jt.bandA[1]),S(jt.outerLeftX[0],jt.outerLeftX[1],jt.outerMid[0],jt.outerMid[1]),S(jt.outerRightX[0],jt.outerRightX[1],jt.bandA[0],jt.bandA[1]),S(jt.outerRightX[0],jt.outerRightX[1],jt.outerMid[0],jt.outerMid[1]),S(jt.outerRightX[0],jt.outerRightX[1],jt.outerBack[0],jt.outerBack[1]);const O=dr(),G=Z1(),it=(()=>{const{canvas:mt,ctx:Mt}=Xn(256,256),bt=new ze(77);Mt.fillStyle="#b9a48c",Mt.fillRect(0,0,256,256);for(let At=0;At<8;At++)for(let Vt=0;Vt<5;Vt++){const kt=At%2?25:0,Lt=bt.range(-18,18);Mt.fillStyle=`rgb(${166+Lt},${92+Lt*.6},${68+Lt*.5})`,Mt.beginPath(),Mt.roundRect(Vt*52+kt-26,At*32+2,48,28,4),Mt.fill()}return qn(mt)})();n.groundMats={grass:new Ne({map:O,roughness:.96,metalness:0,color:14674118}),gravel:new Ne({map:G,roughness:.95,metalness:0,color:15260870}),brick:new Ne({map:it,roughness:.9,metalness:.02,color:14730412})},n.groundQuads={grass:[],gravel:[],brick:[]};const Q=Eh(0,-2.61,10.4,6.99,1.75,18),pt=new ra(Q,!0);s.trackPath=pt;const rt=pt.resample(.3),xt=[rl(rt,.245),rl(rt,-.245)],Dt=new Ne({color:"#8d8780",metalness:.92,roughness:.32});for(const mt of xt){const Mt=new Xt(new xo(mt,460,.024,5,!0),Dt);Mt.position.y=.05,Mt.receiveShadow=!0,t.add(Mt)}const Nt=V1(pt.resample(.35),.68,.036,!0),N=new Xt(Nt,new Ne({color:"#6d6156",roughness:.95}));N.receiveShadow=!0,N.position.y=.004,t.add(N);const T=pt.resample(1.2).map(mt=>new z(mt.x,1.74,mt.z)),Y=new Dc(T,!0,"catmullrom",.1),ct=new Xt(new xo(Y,320,.013,4,!0),new Ne({color:"#26221f",metalness:.7,roughness:.5}));t.add(ct),s.wireY=1.74;const vt=new Ne({color:"#28352f",metalness:.55,roughness:.55}),ut=new wt(.035,.05,1.95,8),Ot=new st(.04,.04,.9),Et=[];for(const mt of[-8.4,-6,-3.6,-1.2,1.2,3.3])Et.push([10.93,mt]),Et.push([-10.93,mt]);for(const mt of[-8.2,-5,-1.8,1.4,4.6,7.8])Et.push([mt,4.86]);for(const[mt,Mt]of Et){const bt=new Xt(ut,vt);bt.position.set(mt,.08+.975,Mt),bt.castShadow=!0,t.add(bt);const At=new Xt(Ot,vt);Math.abs(mt)>10?(At.rotation.x=Math.PI/2,At.scale.z=Math.max(.35,Math.abs(mt)-10.4+.42)/.9,At.position.set(mt-Math.sign(mt)*At.scale.z*.45,1.86,Mt)):(At.rotation.y=Math.PI/2,At.scale.z=Math.max(.35,Math.abs(Mt-4.38)+.42)/.9,At.position.set(mt,1.86,Mt-Math.sign(Mt-4.38)*At.scale.z*.45)),t.add(At)}return s}function Ze(n,t,e,i,s,a,o,r=0,c=2){const l=new Ie(s,a),h=l.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*s/c,h.getY(u)*a/c);l.rotateX(-Math.PI/2),r&&l.rotateY(r),l.translate(e,o,i),n.groundQuads[t].push(l)}function s2(n){for(const t of Object.keys(n.groundQuads)){const e=n.groundQuads[t];if(!e.length)continue;const i=To(e,!1),s=new Xt(i,n.groundMats[t]);s.receiveShadow=!0,s.name="ground:"+t,n.scene.add(s)}n.groundQuads={grass:[],gravel:[],brick:[]}}function Eh(n,t,e,i,s,a=14){const o=[],r=n+e,c=n-e,l=t+i,h=t-i;o.push([c+s,l],[r-s,l]);for(let u=1;u<=a;u++){const f=Math.PI/2-Math.PI/2*(u/a);o.push([r-s+Math.cos(f)*s,l-s+Math.sin(f)*s])}o.push([r,h+s]);for(let u=1;u<=a;u++){const f=-(Math.PI/2)*(u/a);o.push([r-s+Math.cos(f)*s,h+s+Math.sin(f)*s])}o.push([c+s,h]);for(let u=1;u<=a;u++){const f=-Math.PI/2-Math.PI/2*(u/a);o.push([c+s+Math.cos(f)*s,h+s+Math.sin(f)*s])}o.push([c,l-s]);for(let u=1;u<=a;u++){const f=Math.PI-Math.PI/2*(u/a);o.push([c+s+Math.cos(f)*s,l-s+Math.sin(f)*s])}return o}function rl(n,t,e=0){const i=[],s=n.length;for(let a=0;a<s;a++){const o=n[(a-1+s)%s],r=n[(a+1)%s],c=r.x-o.x,l=r.z-o.z,h=Math.hypot(c,l)||1,u=-l/h,f=c/h;i.push(new z(n[a].x+u*t,e,n[a].z+f*t))}return new Dc(i,!0,"catmullrom",.2)}function Wi(n,t=12){return new on(n,t,0,Math.PI)}function dc(n,t,e){const i=new ri;i.moveTo(-n/2,0),i.lineTo(n/2,0),i.lineTo(0,e),i.closePath();const s=new Is(i,{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),s}function Rs(n,t,e,i,s,a,o=!0,r=.12){if(o){const c=dc(i+r*2,e+.08,s);c.rotateY(Math.PI/2),n.add("roof",c,t,0,a,0)}else{const c=dc(e+r*2,i+.08,s);n.add("roof",c,t,0,a,0)}}function ca(n,t,e,i,s,a,o=.02,r=.08){const c=e/2+r,l=i/2+r;let h=new wt(Math.max(o,.004),1,s,4,1,!1);h.rotateY(Math.PI/4),h.scale(c*Math.SQRT2,1,l*Math.SQRT2),h.translate(0,a+s/2,0),h=h.toNonIndexed(),h.computeVertexNormals(),n.add("roof",h,t)}function Oc(n,{x:t,y:e,z:i,wall:s="#f3e7cf",trim:a="#f8efdd",roof:o="#4f4a4a",glass:r="winLit",w:c=.26,h:l=.28}){n.box("matte",s,c,l,.24,t,e+l/2,i),n.box("satin",a,c+.05,.035,.05,t,e+l+.01,i+.115),n.box(r,"#ffe9c4",c*.55,l*.62,.03,t,e+l*.52,i+.125),n.box("satin",a,.03,l*.62,.035,t,e+l*.52,i+.135);const h=dc(c+.1,.32,.13);n.add("roof",h,o,t,e+l,i+.02)}function ci(n,t,e,i,s=.5,a="#9c5340"){n.box("matte",a,.17,s,.17,t,e+s/2,i),n.box("satin","#d9c7ab",.23,.045,.23,t,e+s+.02,i),n.cyl("roof","#7a4a3a",.035,.045,.11,t-.045,e+s+.1,i),n.cyl("roof","#7a4a3a",.035,.045,.11,t+.045,e+s+.1,i)}const a2=["#fff0d2","#ffe4bc","#ffe9c8","#ffdca6"],o2=["#f0b586","#e8a678","#dba27c"],r2=["#b6c6e0","#9fb4d6","#c8d5ea","#8ba4c8"];function On(n,t=.42,e=.3){const i=n.f();return i<t?["winLit",n.pick(a2)]:i<t+e?["winDim",n.pick(o2)]:["winDark",n.pick(r2)]}function Dn(n,{x:t,y:e,w:i=.25,h:s=.34,F:a,frame:o="#f6ecd8",shutter:r=null,glass:c="winLit",tint:l="#fff0d2",arch:h=!1,shutters:u=!1,ironGrille:f=!1,mullion:m=!0}){if(h){const p=i/2;n.box(c,l,i,s,.03,t,e,a+.016),n.add("satin",Wi(p+.035),o,t,e+s/2,a+.028),n.add(c,Wi(p),l,t,e+s/2,a+.04),m&&(n.box("satin",o,.028,s+p*.5,.035,t,e+p*.24,a+.05),n.box("satin",o,i,.03,.035,t,e,a+.05)),n.box("satin",o,i+.13,.045,.1,t,e-s/2-.022,a+.045),n.box("satin",o,.055,s+.02,.07,t-i/2-.025,e,a+.035),n.box("satin",o,.055,s+.02,.07,t+i/2+.025,e,a+.035)}else n.box(c,l,i,s,.03,t,e,a+.016),n.box("satin",o,i+.09,.04,.06,t,e+s/2+.02,a+.03),n.box("satin",o,i+.12,.045,.1,t,e-s/2-.022,a+.04),n.box("satin",o,.042,s,.055,t-i/2-.02,e,a+.03),n.box("satin",o,.042,s,.055,t+i/2+.02,e,a+.03),m&&(n.box("satin",o,.024,s,.035,t,e,a+.034),n.box("satin",o,i,.024,.035,t,e+s*.12,a+.034));if(u&&r){const p=i*.44;for(const x of[-1,1]){const g=t+x*(i/2+p/2+.045);n.box("satin",r,p,s+(h?.05:0),.035,g,e,a+.018);for(let d=-2;d<=2;d++)n.box("matte",Xe(r,-.18),p*.72,.018,.025,g,e+d*s*.16,a+.038)}}if(f){const p=e-s/2+.1;for(let x=-2;x<=2;x++)n.box("iron","#1f1c20",.016,.17,.016,t+x*i*.2,p,a+.07);n.box("iron","#1f1c20",i+.02,.02,.02,t,p+.09,a+.07)}}function ki(n,{x:t,yBottom:e,w:i=.26,h:s=.5,F:a,color:o="#2e4a3c",frame:r="#f4ead6",arch:c=!0,glassFan:l=!0,tint:h="#ffe1ad",knob:u=!0,transomOnly:f=!1}){const m=e+s/2;if(f?n.box(o==="glass"?"winLit":"matte",o==="glass"?h:o,i,s,.04,t,m,a+.016):(n.box("matte",o,i,s,.04,t,m,a+.02),n.box("satin",Xe(o,.14),i*.66,s*.32,.02,t,m+s*.24,a+.045),n.box("satin",Xe(o,.14),i*.66,s*.34,.02,t,m-s*.22,a+.045),u&&n.ball("gold","#d9b26a",.022,t+i*.3,m-.02,a+.07)),n.box("satin",r,.05,s,.07,t-i/2-.024,m,a+.03),n.box("satin",r,.05,s,.07,t+i/2+.024,m,a+.03),c){const p=i/2+.02;n.add("satin",Wi(p+.04),r,t,e+s,a+.03),n.add(l?"winLit":"winDark",Wi(p-.01),l?h:"#9db2d4",t,e+s,a+.045);for(const x of[-.6,0,.6])n.box("satin",r,.02,p*.95,.03,t+Math.sin(x)*p*.48,e+s+Math.cos(x)*p*.46,a+.055,0,0,-x);n.box("satin",r,i+.14,.04,.075,t,e+s,a+.04)}else n.box("satin",r,i+.12,.05,.08,t,e+s+.025,a+.035)}function _s(n,t,{W:e,y:i,F:s,depth:a=.4,floor:o="#d9c8aa",iron:r="#1e1c20",topY:c=null,postColor:l=null,basket:h=!1,slabThick:u=.055}){const f=s+a/2;n.box("satin",o,e+.04,u,a,0,i+u/2,f),n.box("satin",Xe(o,-.18),e+.04,.03,.035,0,i-.015,s+a-.01);const m=Math.max(2,Math.round(e/.62));for(let M=0;M<=m;M++){const y=-e/2+.06+(e-.12)*(M/m);n.box("iron",r,.028,.03,a*.72,y,i-.02,s+a*.38),n.box("iron",r,.028,.15,.028,y,i-.085,s+a*.74)}const p=i+u,x=s+a-.022,g=.33;n.box("iron",r,e+.04,.032,.032,0,p+g,x),n.box("iron",r,e+.04,.024,.024,0,p+.075,x);const d=Math.max(3,Math.round(e/.092));for(let M=0;M<=d;M++){const y=-e/2+e*M/d;n.box("iron",r,.017,g,.017,y,p+g/2,x),M%4===2&&n.box("iron",r,.035,.035,.03,y,p+g*.5,x)}for(const M of[-1,1]){const y=M*(e/2-.012);n.box("iron",r,.03,.03,a,y,p+g,f),n.box("iron",r,.024,.024,a,y,p+.075,f);for(let A=0;A<=4;A++)n.box("iron",r,.017,g,.017,y,p+g/2,s+.04+(a-.08)*(A/4))}const v=Math.max(2,Math.round(e/.8)+1);if(c!==null){l!==null&&n.box("satin",l,e+.1,.055,a+.08,0,c,s+a/2+.01);for(let M=0;M<v;M++){const y=-e/2+.05+(e-.1)*(M/(v-1));n.box("satin",l||r,.032,c-i-.03,.032,y,(c+i)/2+.02,x),n.box("iron",r,.07,.03,.07,y,c-.06,x),n.box("iron",r,.022,.2,.022,y,c-.16,x-.1,0,.7,0)}h&&Ln(n,t,-e/2+.35,c-.06,x),h&&Ln(n,t,e/2-.35,c-.06,x)}else{for(const M of[-1,1]){const y=M*(e/2-.06);n.box("iron",r,.03,g,.03,y,p+g/2,x)}h&&Ln(n,t,.1*(t.rng.f()-.5),p-.01,x-.02,!1)}}function Ln(n,t,e,i,s,a=!0){n.box("iron","#1c1a1c",.012,.1,.012,e,i-.05,s),n.cyl("satin","#5a3a24",.095,.06,.09,e,i-.135,s,8);const o=["#3f7a3e","#4c8a45","#356b39","#5a9a4a"];if(n.ball("matte",t.rng.pick(o),.12,e,i-.095,s,1.1,.65,1.1,7,5),n.ball("matte",t.rng.pick(o),.085,e+.07,i-.085,s+.04,1,.75,1,6,4),n.ball("matte",t.rng.pick(o),.08,e-.07,i-.09,s-.02,1,.7,1,6,4),a)for(let r=0;r<4;r++){const c=e+(t.rng.f()-.5)*.2,l=s+(t.rng.f()-.5)*.12;for(let h=0;h<3;h++)n.ball("matte",t.rng.pick(o),.03,c+(t.rng.f()-.5)*.02,i-.2-h*.075,l,.8,1.3,.8,5,3)}}function c2(n,{x:t=0,y:e,F:i,width:s,depth:a=.42,c1:o="#1f5e47",c2:r="#f5efe0",stripes:c=8,drop:l=.2}){const h=s/c,u=Math.atan2(l,a),f=Math.hypot(a,l);for(let p=0;p<c;p++){const x=t-s/2+(p+.5)*h;n.add("satin",new st(h+.004,.028,f),p%2===0?o:r,x,e-l/2+.02,i+a/2,u,0,0)}const m=Math.max(4,Math.round(s/.13));for(let p=0;p<m;p++){const x=t-s/2+(p+.5)*(s/m);n.add("satin",new st(s/m+.004,.085,.02),p%2===0?o:r,x,e-l-.03,i+a-.01),n.ball("satin",p%2===0?o:r,.04,x,e-l-.075,i+a-.01,1,1.15,.35,6,4)}for(const p of[-1,1])n.box("iron","#1c1a1c",.02,.02,f,t+p*(s/2-.01),e-l/2,i+a/2,0,u,0)}const li={decatur:[["PO-BOYS","#7a2a25","#f8e2b0"],["SEAFOOD","#1c3e5a","#f3d79a"],["FRENCH MARKET","#2e5b3e","#f7e8c2"],["CIGARS","#3a2314","#e8c27a"],["CAFÉ","#231a33","#f0cc8c"],["OYSTER HOUSE","#1d3b37","#f5e3b5"]],royal:[["GALLERY","#1c1b22","#e2c27f"],["ANTIQUES","#2a1d17","#e6c88c"],["FINE ART","#18262c","#f0d79c"],["BOUTIQUE","#3b1d30","#f2d9a6"],["JEWELRY","#2b1d12","#f0cf88"],["MASK MARKET","#14342a","#f3ddb0"]],chartres:[["BOOKS","#2a1c26","#f0d49a"],["TAROT","#2a1b3d","#f4d489"],["CAFÉ","#1f352b","#f2dfb2"],["POSTCARDS","#3a2018","#f4d28c"]],bourbon:[["JAZZ","#ff5fa2"],["BLUES","#58d8ff"],["GUMBO","#ffc857"],["BIG EASY","#ff7a59"],["OYSTER BAR","#7dffb0"],["COCKTAILS","#ff6ad5"],["VOODOO","#b48bff"],["PRESERVATION","#ffd166"],["LA FLEUR","#ff8fb3"],["MAISON","#6fe3ff"]],general:[["CAFÉ","#1f3a2f","#f2debb"],["BOOKS","#2c2438","#efd59c"],["FLOWERS","#274232","#f6dcc0"],["BAKERY","#43281c","#f5dda6"],["DELI","#22354a","#f1d79f"],["ART","#2b2a35","#ecd092"],["RECORDS","#34203a","#f3dca8"]]};function zc(n,t,e=0,i=0,s=0,a=0,o=0,r=0){const c=Eo(e,i,s,a,o,r);return n.applyMatrix4(c.premultiply(t.matrix)),n}function Bc(n,t,{w:e=.9,h:i=.2,bg:s="#1e1a2a",fg:a="#f2dca8",border:o=a,font:r="700 64px Georgia, serif",kind:c="board",neonColor:l=null,transparent:h=!0,vertical:u=!1,sub:f=null,glow:m=!1,spacing:p=0}={}){let x;const g=u?192:Math.max(256,Math.round(e/i*160)),d=u?Math.max(256,Math.round(i/e*160)):160;if(u){const y=[...t],A=y.map((R,E)=>({text:R,font:`700 ${Math.floor(120/Math.max(1,y.length*.78))}px Georgia, serif`,color:a,dy:(E-(y.length-1)/2)*Math.min(96,520/y.length),glow:c==="neon",glowColor:a,glowBlur:22}));x=Ei("",{w:g,h:d,transparent:h,bg:s,fg:a,border:c==="neon"?a:o,lines:A,radius:18,glow:c==="neon",glowColor:a})}else{const y=[{text:t,font:r,color:a,dy:f?-12:0,glow:c==="neon"||m,glowColor:l||a,glowBlur:26}];f&&y.push({text:f,font:'600 26px "Helvetica Neue", Arial, sans-serif',color:a,dy:34,spacing:4}),x=Ei("",{w:g,h:d,transparent:h||c==="neon",bg:s,fg:a,border:o,lines:y,radius:16,borderWidth:c==="neon"?5:6,glow:c==="neon"||m,glowColor:l||a,glowBlur:26,spacing:p})}let v;c==="neon"?(v=new Le({map:x,transparent:!0,depthWrite:!1,toneMapped:!1,side:Oe,alphaTest:.01}),v.userData.neonBase=1.05,n.neonMats.push(v)):(v=new Le({map:x,transparent:!0,alphaTest:.02,side:Oe,toneMapped:!0}),v.color.setScalar(.94),v.userData.signBase=.94,n.signMats.push(v));const M=new Xt(new Ie(e,i),v);return M.renderOrder=3,M}function l2(n,t,{x:e,y:i,z:s,text:a,w:o=.2,h:r=.7,kind:c="neon",fg:l="#ff5fa2",bg:h="#1a0f24",bracket:u=.16,vertical:f=!0}){const m=Bc(n,a,{w:o,h:r,kind:c,fg:l,bg:h,border:l,vertical:f,font:"700 58px Georgia, serif"});zc(m,t,e,i,s+u+o/2+.02,0,Math.PI/2,0),n.scene.add(m),t.box("iron","#1b191c",.026,.026,u+o+.06,e,i+r/2+.03,s+(u+o)/2),t.box("iron","#1b191c",.02,.03,.02,e,i+r/2-.05,s+u+o*.5)}function ui(n,t,{x:e,y:i,z:s,text:a,w:o=.95,h:r=.2,bg:c="#1f2c25",fg:l="#f2dca8",kind:h="board",border:u=null,font:f="700 68px Georgia, serif",sub:m=null}){const p=Bc(n,a,{w:o,h:r,bg:c,fg:l,border:u||l,kind:h,font:f,sub:m,transparent:!0,glow:!1});return zc(p,t,e,i,s+.015),n.scene.add(p),p}function h2(n,t,e,i,s=1.28){const a=n.builder,o=s+.1;a.cylB("iron","#233029",.03,.036,o,t,.08,e,8),a.ball("gold","#c9a25c",.05,t,.08+o+.04,e),i.forEach((r,c)=>{const l=Ei("",{w:512,h:112,radius:8,bg:"#17503f",border:"#e9dfbf",borderWidth:5,lines:[{text:r,font:'700 54px "Helvetica Neue", Arial, sans-serif',color:"#f4ecd6",dy:2,spacing:3}]}),h=new Le({map:l,transparent:!0,alphaTest:.02,side:Oe,toneMapped:!0});h.color.setScalar(.9),n.signMats.push(h);const u=new Xt(new Ie(.72,.16),h);u.position.set(t,.08+o-.08-c*.17,e),u.rotation.y=c===0?0:Math.PI/2,u.rotation.z=c===0?.03:-.03,u.renderOrder=2,n.scene.add(u)})}function Ah(n,t,e){const i=t.rng,s=e.W,a=e.D,o=e.floors||2,r=e.groundH??.55,c=e.floorH??.46,l=e.H||r+(o-1)*c,h=a/2,u=e.wall,f=e.trim||"#f5ead6",m=e.shutter||"#2f5d53",p=e.iron||"#1e1c20",x=e.roofColor||"#514b4b",g=e.roofType||"gableX",d=e.gallery||"none";n.box("matte",u,s,l,a,0,l/2,0),n.box("matte",e.plinth||"#9d9282",s+.05,.16,a+.05,0,.08,0),n.box("satin",f,.06,l,.06,-s/2+.025,l/2,h+.005),n.box("satin",f,.06,l,.06,s/2-.025,l/2,h+.005),n.box("satin",f,s+.04,.045,.055,0,r,h+.012);for(let b=2;b<o;b++)n.box("satin",f,s+.04,.035,.05,0,r+(b-1)*c,h+.01);if(n.box("satin",f,s+.12,.085,.13,0,l+.03,h+.025),n.box("satin",f,s+.06,.04,.06,0,l-.03,h+.015),e.dentils){const b=Math.floor(s/.11);for(let _=0;_<b;_++)n.box("satin",f,.048,.05,.055,-s/2+(_+.5)*(s/b),l-.075,h+.075)}const v=Math.max(2,Math.round(s/.52)),M=s/v,y=se(M*.44,.2,.29),A=se(c*.7,.28,.36);for(let b=1;b<o;b++){const _=r+(b-1)*c,w=d==="balcony"&&b===1||d==="gallery2"&&b===1||d==="gallery3";for(let P=0;P<v;P++){const U=-s/2+(P+.5)*M,[C,D]=On(i,.46,.3);if(w&&b===1){const F=c*.78;Dn(n,{x:U,y:_+.06+F/2,w:y+.02,h:F,F:h,frame:f,glass:C,tint:D,shutters:i.chance(.5),shutter:m,mullion:!0})}else Dn(n,{x:U,y:_+c*.53,w:y,h:A,F:h,frame:f,glass:C,tint:D,shutters:i.chance(e.shutterP??.78),shutter:m,arch:e.archWindows&&b===1&&i.chance(.5),ironGrille:i.chance(e.grilleP??.28)})}}if(e.shop){const b=Math.min(s*.56,.82),_=e.signX??-s*.1,[w,P]=On(i,.72,.22),U=r*.56;n.box(w,P,b,U,.03,_,.28+U/2,h+.016);const C=e.shopTrim||Xe(u,-.45);n.box("satin",C,b+.12,.06,.075,_,.28+U+.035,h+.035),n.box("satin",C,b+.14,.07,.1,_,.25,h+.045),n.box("satin",C,.055,U+.05,.075,_-b/2-.03,.28+U/2,h+.035),n.box("satin",C,.055,U+.05,.075,_+b/2+.03,.28+U/2,h+.035),n.box("satin",C,.03,U,.035,_,.28+U/2,h+.036),n.box("satin",C,b,.03,.035,_,.28+U*.62,h+.036);const D=_+b/2+.085+Math.min(.17,s*.09);ki(n,{x:se(D,0,s/2-.16),yBottom:.2,w:Math.min(.24,s*.13),h:r-.25,F:h,color:e.doorColor||Xe(m,-.05),frame:C,arch:!1,glassFan:!1,tint:P}),n.box("matte","#a79b88",.42,.06,.2,se(D,0,s/2-.16),.17,h+.1),e.awning&&c2(n,{x:_,y:.56,F:h,width:Math.min(s*.82,b+.3),depth:.4,c1:e.awningColors?.[0]||"#1f5e47",c2:e.awningColors?.[1]||"#f5efe0",stripes:Math.max(6,Math.round(b/.11))});const F=r-.105;e.sign&&(e.neon?ui(t,n,{x:0,y:F,z:h+.045,text:e.sign,w:Math.min(s*.86,1.15),h:se(s*.2,.17,.24),kind:"neon",bg:"#140d20",fg:e.neonColor||"#ff5fa2",border:e.neonColor||"#ff5fa2",font:"700 70px Georgia, serif"}):ui(t,n,{x:0,y:F,z:h+.045,text:e.sign,w:Math.min(s*.86,1.1),h:se(s*.2,.17,.22),bg:e.signBg||"#1f2c25",fg:e.signFg||"#f2dca8",border:e.signFg||"#f2dca8",kind:"board"})),e.blade&&l2(t,n,{x:s/2-.13,y:.64,z:h,text:e.blade,w:.19,h:se(e.blade.length*.135,.34,.68),kind:e.neon?"neon":"board",fg:e.neonColor||"#ff5fa2",bg:e.neon?"#160e22":"#1f2c25",vertical:!0})}else{const b=se(s*.16,.22,.28),_=r*.72;if(ki(n,{x:e.doorX??0,yBottom:.16,w:b,h:_,F:h,color:e.doorColor||i.pick(["#2e4a3c","#5a2a2a","#27405e","#3d2b47","#6b3d22","#1f4a46"]),frame:f,arch:e.archedDoor??i.chance(.6)}),n.box("matte","#a79b88",b+.22,.075,.26,e.doorX??0,.14,h+.11),n.box("matte","#b7ab97",b+.34,.05,.34,e.doorX??0,.115,h+.15),s>.72)for(const w of[-1,1]){const P=w*Math.min(s*.33,s/2-y/2-.06),[U,C]=On(i,.5,.3);Dn(n,{x:P,y:.25+A/2,w:y,h:A,F:h,frame:f,shutter:m,shutters:!0,glass:U,tint:C,ironGrille:i.chance(.45)})}}if(d==="balcony")_s(n,t,{W:s,y:r+.02,F:h,depth:.34,floor:e.floor||"#d9c8aa",iron:p,topY:null,basket:i.chance(.5)});else if(d==="gallery2"||d==="gallery3"){const b=e.postColor||f;_s(n,t,{W:s,y:r+.02,F:h,depth:.42,floor:e.floor||"#d9c8aa",iron:p,topY:r+c-.005,postColor:b,basket:i.chance(.65)}),d==="gallery3"&&o>=3&&_s(n,t,{W:s,y:r+c+.02,F:h,depth:.42,floor:e.floor||"#d9c8aa",iron:p,topY:l+.02,postColor:b,basket:i.chance(.5)})}const E=e.roofH||(g==="gableZ"?se(s*.34+.1,.3,.5):.36);let I=l+.055;if(g==="gableX"){Rs(n,x,s,a,E,l+.03,!0,.13),I=l+E+.02;const b=Math.max(2,Math.round(s/.55));for(let _=0;_<b;_++)n.box("satin",f,.035,.05,.22,-s/2+.12+(s-.24)*(_/Math.max(1,b-1)),l-.03,h+.07)}else if(g==="gableZ")Rs(n,x,s,a,E,l+.03,!1,.11),I=l+E+.02,e.gableWindow?Dn(n,{x:0,y:l+E*.38,w:.18,h:.15,F:h-.004,frame:f,glass:"winLit",tint:"#ffe6ba",arch:!0}):(n.add("winDark",new on(.095,12),"#c3d2e6",0,l+E*.38,h+.014),n.add("satin",new he(.105,.022,6,16),f,0,l+E*.38,h+.03));else if(g==="hip")ca(n,x,s,a,Math.max(.28,Math.min(s,a)*.34),l+.03,.02,.11),I=l+Math.max(.28,Math.min(s,a)*.34);else if(g==="mansard"){const b=e.roofH||.36;ca(n,x,s,a,b,l+.03,.6,.07),I=l+b+.02,n.box("iron",p,s*.8,.028,.028,0,l+b+.05,0);const _=e.dormers??Math.max(1,Math.round(s/.8));for(let w=0;w<_;w++){const P=-s/2+(w+.5)*(s/_);Oc(n,{x:P,y:l+.1,z:h-.075,wall:e.dormerWall||f,trim:f,roof:x,glass:On(i)[0]})}}else n.box("roof",x,s+.04,.07,a+.04,0,l+.04,0),n.box("satin",f,s+.1,.14,.1,0,l+.09,h-.01),I=l+.08;if(e.chimney!==!1&&((e.chimneys??(i.chance(.55)?2:1))===1?ci(n,(i.chance(.5)?1:-1)*s*.26,l+E*.3,-a*.08,se(I-l+.15,.28,.5),e.chimneyColor||"#9c5340"):(ci(n,-s*.33,l+E*.25,-a*.1,se(I-l+.14,.28,.48),e.chimneyColor||"#9c5340"),ci(n,s*.33,l+E*.25,-a*.1,se(I-l+.14,.28,.48),e.chimneyColor||"#9c5340"))),e.back){n.push(0,0,-a/2,Math.PI);const b=e.trim||"#f5ead6";n.box("satin",b,s+.08,.06,.08,0,l+.01,.02),n.box("satin",b,s+.02,.04,.05,0,r,.015);const _=Math.max(2,Math.round(s/.56)),w=se(s/_*.4,.19,.27);for(let P=0;P<o;P++){const U=P===0?.3+A/2:r+(P-1)*c+c*.53;for(let C=0;C<_;C++){const D=-s/2+(C+.5)*(s/_);if(P===0&&C===Math.floor(_/2)&&i.chance(.6)){ki(n,{x:D,yBottom:.16,w:.24,h:r*.68,F:0,color:e.doorColor||Xe(m,-.05),frame:b,arch:i.chance(.5)});continue}if(P===0&&i.chance(.25))continue;const[F,j]=On(i,.4,.3);Dn(n,{x:D,y:U,w,h:A,F:0,frame:b,glass:F,tint:j,shutters:i.chance(.5),shutter:m})}}e.backBalcony&&_s(n,t,{W:s,y:r+.02,F:0,depth:.3,floor:"#d3c2a6",iron:p,topY:null,basket:!1}),n.pop()}return{H:l,roofH:E,ridgeY:I,F:h}}function cl(n,t,e){const i=t.rng,s=e.W,a=e.D,o=e.H||.66,r=a/2,c=e.wall,l=e.trim||"#f7efdd",h=e.shutter||"#2f5d53",u=e.iron||"#1e1c20",f=e.roofColor||"#55504c";n.box("matte","#a29783",s+.06,.13,a+.06,0,.065,0),n.box("matte",c,s,o,a,0,.13+o/2,0),n.box("satin",l,s+.04,.05,.05,0,.16,r+.012),n.box("satin",l,.055,o,.055,-s/2+.022,.13+o/2,r+.005),n.box("satin",l,.055,o,.055,s/2-.022,.13+o/2,r+.005),n.box("satin",l,s+.1,.075,.11,0,.13+o+.02,r+.02);const m=e.roofH||se(s*.3,.3,.44);ca(n,f,s,a,m,.13+o+.02,.03,.13);const p=e.galD??.36,x=.145;n.box("satin",e.floor||"#d9c8aa",s+.08,.06,p+.04,0,x,r+p/2+.01),n.box("matte","#b0a48f",.44,.09,.2,e.doorX??0,.045,r+p+.12),n.box("matte","#b8ac97",.52,.05,.26,e.doorX??0,.11,r+p+.1);const g=.13+o-.02,d=g-.16,v=Math.atan2(.16,p),M=Math.hypot(p+.05,.16);n.add("roof",new st(s+.16,.05,M),f,0,(g+d)/2,r+p/2+.02,v,0,0),n.box("satin",l,s+.18,.05,.045,0,d-.015,r+p+.04);const y=e.cols??Math.max(3,Math.round(s/.5)+1);for(let E=0;E<y;E++){const I=-s/2+.06+(s-.12)*(E/(y-1));n.box("satin",l,.055,d-x-.05,.055,I,(d+x)/2-.01,r+p-.03),n.box("satin",l,.1,.035,.1,I,d-.055,r+p-.03),n.box("satin",l,.095,.035,.095,I,x+.045,r+p-.03)}n.box("iron",u,s-.06,.026,.026,0,x+.25,r+p-.03);for(let E=0;E<Math.round(s/.11);E++){const I=-s/2+.05+(s-.1)*(E/Math.round(s/.11));n.box("iron",u,.014,.22,.014,I,x+.135,r+p-.03)}const A=se(s*.17,.22,.27);ki(n,{x:e.doorX??0,yBottom:x+.02,w:A,h:.42,F:r,color:e.doorColor||i.pick(["#3b2a4a","#5b2b2b","#1f4a46","#2e4a3c","#25405e"]),frame:l,arch:!0});const R=s>1.35?2:1;for(const E of[-1,1])for(let I=0;I<R;I++){const b=A/2+.1+I*.38,_=E*Math.min(b,s/2-.18-I*.38);if(Math.abs(_)<A)continue;const[w,P]=On(i,.5,.28);Dn(n,{x:_,y:x+.28,w:.21,h:.36,F:r,frame:l,shutter:h,shutters:!0,glass:w,tint:P,ironGrille:i.chance(.3)})}return ci(n,(i.chance(.5)?1:-1)*s*.3,.13+o+m*.3,-a*.08,.34,e.chimneyColor||"#9c5340"),{H:.13+o,F:r}}const fa=.46;function pc(n,t,e,i=.78,s=1.22){const a=[];let o=t;for(;o<e-1e-4;){const r=e-o;let c;r<=s*1.04?c=r:(c=n.range(i,s),r-c<i&&(c=r)),a.push({x0:o,x1:o+c,w:c}),o+=c}return a}function da(n){const t=n.pick(re.awnings),e=n.chance(.75)?"#f5efe0":n.pick(["#f0cc8c","#e8dcc0","#f7e3c2"]);return[t,e]}function ds(n,{x0:t,x1:e,zMin:i,zMax:s,facing:a="+",minW:o=.8,maxW:r=1.2,gap:c=.035,make:l,setback:h=.035,skip:u=null}){const f=n.builder,m=n.rng,p=pc(m,t,e,o,r),x=a==="+"?s-h:i+h,g=a==="+"?i:s,d=Math.abs(x-g),v=(x+g)/2,M=a==="+"?0:Math.PI;let y=0;for(const A of p){const R=A.w-c,E=(A.x0+A.x1)/2;if(u&&u(y,p.length,E)){y++;continue}const I=l(y,p.length,R,d,E);if(!I){y++;continue}I.W=R,I.D=d,f.push(E,.08,v,M),Ah(f,n,I),f.pop(),y++}return p.length}function u2(n,t,e,i,s){const a=n.chance(.38)?3:2,o=n.pick(re.stucco),r=n.pick(re.trim),c=n.pick(re.shutters),l=li.decatur,h=n.pick(l),u=n.chance(.9),f=n.chance(.6)?"gableX":n.chance(.5)?"hip":"mansard",m=n.chance(.5)?"gallery2":n.chance(.55)?"balcony":"none";return{floors:a,wall:o,trim:r,shutter:c,doorColor:n.pick(["#2e4a3c","#5a2a2a","#27405e","#6b3d22","#3d2b47"]),roofColor:n.pick(re.roofs),roofType:f,gallery:m,iron:n.pick(re.iron),floor:n.pick(["#d9c8aa","#cbb693","#e0d0b4"]),shop:u,awning:u&&n.chance(.68),awningColors:da(n),sign:u?h[0]:null,signBg:h[1],signFg:h[2],signFg2:h[2],blade:u&&n.chance(.24)?n.pick(["CAFE","PO-BOYS","SEAFOOD","FRENCH MARKET","CIGARS","OYSTERS"]):null,neon:!1,dentils:n.chance(.5),archWindows:!0,gableWindow:n.chance(.3),back:!1,floorH:fa,groundH:.55}}function f2(n,t,e,i,s){const a=n.chance(.35)?3:2,o=n.pick(re.stucco),r=n.pick(re.trim),c=n.chance(.62),l=n.pick(li.chartres),h=n.chance(.42)?"balcony":n.chance(.3)?"gallery2":"none";return{floors:a,wall:o,trim:r,shutter:n.pick(re.shutters),roofColor:n.pick(re.roofs),roofType:n.chance(.45)?"hip":n.chance(.85)?"gableX":"gableZ",gallery:h,iron:n.pick(re.iron),floor:"#d5c4a6",shop:c,awning:c&&n.chance(.4),awningColors:da(n),sign:c?l[0]:null,signBg:l[1],signFg:l[2],blade:c&&n.chance(.2)?n.pick(["BOOKS","TAROT","CAFE","POSTCARDS"]):null,neon:!1,archWindows:!0,shuttersP:.86,dentils:n.chance(.4),back:!1,gableWindow:n.chance(.35),floorH:fa,groundH:.55}}function ll(n,t,e,i,s){const a=n.chance(.45)?3:2,o=n.pick(re.stucco),r=n.pick(re.trim),c=n.pick(li.royal),l=n.chance(.5)?"gallery2":n.chance(.5)?"balcony":"none";return{floors:a,wall:o,trim:r,shutter:n.pick(re.shutters),roofColor:n.pick(re.roofs),roofType:n.chance(.12)?"mansard":n.chance(.55)?"gableX":"hip",gallery:l,iron:n.pick(re.iron),floor:n.pick(["#d9c8aa","#cfbfa2","#e2d2b6"]),shop:!0,awning:n.chance(.5),awningColors:da(n),sign:c[0],signBg:c[1],signFg:c[2],blade:n.chance(.42)?n.pick(["GALLERY","ANTIQUES","FINE ART","JEWELRY","BOUTIQUE"]):null,neon:!1,dentils:n.chance(.55),archWindows:!0,back:!0,backBalcony:n.chance(.35),floorH:fa,groundH:.55}}function d2(n,t,e,i,s){const a=n.chance(.45)?3:2,o=["#e9b8a8","#d98e73","#f2c9a8","#c9a7b8","#aec9c0","#e9d19f","#dcb890","#cf8a72","#f6eedb","#b99ad6","#8fb8b0"],r=n.chance(.8)?n.pick(o):n.pick(re.stucco),c=n.pick(re.trim),l=n.pick(li.bourbon),h=l[1],u=n.chance(.58)?"gallery2":n.chance(.5)?"balcony":"none",f=n.chance(.85);return{floors:a,wall:r,trim:c,shutter:n.pick(re.shutters),roofColor:n.pick(re.roofs),roofType:n.chance(.16)?"mansard":n.chance(.55)?"gableX":"hip",gallery:u,iron:n.pick([...re.iron,"#2b1d33"]),floor:n.pick(["#d9c8aa","#c9b18f","#e0cfb2"]),shop:!0,awning:n.chance(.62),awningColors:da(n),sign:l[0],neon:f,neonColor:h,signBg:"#170d24",signFg:h,blade:n.chance(.68)?n.pick(li.bourbon.slice(0,6)).map(m=>m[0]).concat(["JAZZ","BLUES","GUMBO","BAR"])[n.int(0,9)]:null,dentils:n.chance(.4),archWindows:!0,back:!0,backBalcony:n.chance(.4),floorH:fa,groundH:.54}}function p2(n,t,e,i,s){const o=["#e6b89c","#f2c9a8","#c9a7b8","#aec9c0","#e9d19f","#dd967c","#f1d7c9","#b99ad6","#93b3ab","#f2e3c6"],r=n.pick(o),c=n.pick(re.trim),l=n.pick(li.bourbon),h=n.chance(.66)?"balcony":n.chance(.4)?"gallery2":"none";return{floors:2,wall:r,trim:c,shutter:n.pick(re.shutters),roofColor:n.pick(re.roofs),roofType:n.chance(.7)?"gableX":"hip",gallery:h,iron:n.pick([...re.iron,"#2b1d33"]),floor:"#d6c4a4",shop:!0,awning:n.chance(.45),awningColors:da(n),sign:l[0],neon:n.chance(.9),neonColor:l[1],signBg:"#170d24",signFg:l[1],blade:n.chance(.6)?n.pick(["JAZZ","BLUES","GUMBO","BAR","CAFE","BEADS"]):null,archWindows:!0,back:!1,floorH:fa,groundH:.54,chimney:n.chance(.6)}}function m2(n,t,e){const i=n.pick(re.shotguns);return{W:t,D:e,wall:i,trim:n.pick(["#fbf3e2","#f7ead0","#fff8ec"]),shutter:n.pick(["#2f5d53","#3d6b5c","#2b4a5e","#5a2a3a","#fbf3e2","#e9d8b8"]),roofColor:n.pick(["#5a5b60","#63646a","#52555c","#6b6c72"]),H:n.range(.54,.62),roofH:n.range(.34,.46),porchD:.26,doorX:n.chance(.5)?-t*.17:t*.17,camelback:n.chance(.18),swing:n.chance(.45),posts:t>1.1?4:3,floor:n.pick(["#cdbb9c","#d8c7a8","#c2b092"])}}function g2(n){const t=n.builder,e=n.rng,i=[{name:"left",x0:jt.midLeftX[0],x1:jt.midLeftX[1]},{name:"center",x0:jt.superX[0],x1:jt.superX[1]},{name:"right",x0:jt.midRightX[0],x1:jt.midRightX[1]}];for(const o of[i[0],i[2]])ds(n,{x0:o.x0,x1:o.x1,zMin:2.18,zMax:3.165,facing:"+",minW:.82,maxW:1.18,gap:.04,make:(r,c,l,h)=>u2(e)}),ds(n,{x0:o.x0,x1:o.x1,zMin:-1.52,zMax:-.58,facing:"-",minW:.8,maxW:1.18,gap:.04,make:(r,c,l,h)=>f2(e)}),n.courtyards.push({cx:(o.x0+o.x1)/2,cz:.82,w:o.x1-o.x0-.12,d:2.7});for(const o of i)ds(n,{x0:o.x0,x1:o.x1,zMin:jt.bandB[0]+.005,zMax:jt.bandB[1]-.01,facing:"-",minW:.78,maxW:1.2,gap:.035,make:(r,c,l,h)=>ll(e)});for(const o of i)ds(n,{x0:o.x0,x1:o.x1,zMin:jt.bandC[0]+.005,zMax:jt.bandC[1]-.01,facing:"-",minW:.8,maxW:1.2,gap:.035,make:(r,c,l,h)=>d2(e)});for(const o of i)ds(n,{x0:o.x0,x1:o.x1,zMin:-8.04,zMax:-7.175,facing:"+",minW:.82,maxW:1.2,gap:.035,make:(r,c,l,h)=>p2(e)});for(const o of i)ds(n,{x0:o.x0,x1:o.x1,zMin:-9.11,zMax:-8.11,facing:"-",minW:.92,maxW:1.28,gap:.07,make:(r,c,l,h,u)=>m2(e,l,h)});{const o=pc(e,-13.5,-11.02,1.1,1.35);for(const r of o){const l={W:r.w-.08,D:1.38,wall:e.pick(re.stucco),trim:e.pick(re.trim),shutter:e.pick(re.shutters),roofColor:e.pick(["#5b4b45","#5c5450","#514b4b","#6b4a3e"]),H:e.range(.62,.72)};t.push((r.x0+r.x1)/2,.08,2.42,0),cl(t,n,l),t.pop(),n.plantings.push({type:"magnolia",x:(r.x0+r.x1)/2+e.range(-.2,.2),z:1.15,s:.7}),n.plantings.push({type:"flowerBed",x:(r.x0+r.x1)/2,z:1.72,w:.86,d:.16})}}const s=(o,r,c,l,h)=>{const m=pc(e,-5.85,-1.66,1.18,1.48);m.forEach((p,x)=>{const g=p.w-.06,d=(p.x0+p.x1)/2;if(x===1){const v={W:g,D:1.75,wall:e.pick(re.stucco),trim:e.pick(re.trim),shutter:e.pick(re.shutters),roofColor:e.pick(re.roofs),H:e.range(.64,.72),galD:.32};t.push(r?l-.875:c+.875,.08,d,h),cl(t,n,v),t.pop()}else{const v=ll(e,x,m.length);v.W=g,v.D=2,v.back=!1,v.floors=e.chance(.4)?3:2,v.gallery=e.chance(.55)?"gallery2":e.chance(.5)?"balcony":"none",v.sign=e.pick(li.general)[0];const M=li.general.find(y=>y[0]===v.sign)||li.general[0];v.signBg=M[1],v.signFg=M[2],v.blade=e.chance(.3)?v.sign:null,v.neon=!1,t.push(r?l-1:c+1,.08,d,h),Ah(t,n,v),t.pop()}})};s(-1,!0,-13.25,-10.99,Math.PI/2),s(1,!1,10.99,13.25,-Math.PI/2);const a=[[4.95,3.06,["DECATUR ST","ST. ANN ST"]],[-4.95,3.06,["DECATUR ST","ST. PETER ST"]],[9.7,3.06,["DECATUR ST","DUMAINE ST"]],[-9.7,3.06,["DECATUR ST","ST. LOUIS ST"]],[4.95,-4.72,["ROYAL ST","ST. ANN ST"]],[-4.95,-4.72,["ROYAL ST","ST. PETER ST"]],[4.95,-7.02,["BOURBON ST","ST. ANN ST"]],[-4.95,-7.02,["BOURBON ST","ST. PETER ST"]],[4.6,-9.13,["ESPLANADE AV","ST. ANN ST"]],[-4.6,-9.13,["ESPLANADE AV","ST. PETER ST"]]];for(const[o,r,c]of a)h2(n,o,r,c)}function Ke(n,t,e,i,s,{size:a=.07,color:o="#ffd9a0",halo:r=1,mul:c=2.3,light:l=0,dist:h=4.5}={}){n.ball("glow",new Tt(o).multiplyScalar(c),a,e,i,s,1,1.15,1,8,6),t.lamps.push({x:e,y:i,z:s,size:a,color:o,halo:r}),l>0&&t.lightSpots.push({x:e,y:i,z:s,color:o,intensity:l,distance:h})}function x2(n,t,{x:e,y:i,z:s,text:a,w:o=.52,h:r=.19,bg:c="#1f2c25",fg:l="#f2dca8"}){const h=Bc(n,a,{w:o,h:r,bg:c,fg:l,border:l,kind:"board",font:"700 62px Georgia, serif"});zc(h,t,e,i,s+o/2+.05,0,Math.PI/2,0),n.scene.add(h),t.box("iron","#1b191c",.024,.024,o+.09,e,i+r/2+.03,s+(o+.09)/2),t.box("iron","#1b191c",.016,.028,.016,e,i+r/2-.04,s+o+.04)}function _2(n){const t=n.builder;n.rng;const e="#f4ead6",i="#eee1ca",s="#f8f0df",a="#e3d5bb",o="#566070",r="#49525f",c="#e8c16c",l="#232024";t.push(0,.08,.3,0),t.box("matte",e,2.46,1.72,.2,0,.86,-.1),t.box("matte","#c9bca6",2.56,.14,.28,0,.07,-.06);for(const p of[-1.17,-.58,.58,1.17])t.box("satin",s,.075,1.58,.06,p,.92,.035),t.box("satin",s,.11,.07,.09,p,.18,.04),t.box("satin",s,.11,.07,.09,p,.99,.04),t.box("satin",s,.12,.06,.1,p,1.68,.04);t.box("satin",s,2.56,.06,.1,0,1.03,.03),t.box("satin",s,2.62,.09,.16,0,1.71,.02);for(let p=0;p<34;p++)t.box("satin",s,.045,.055,.07,-1.23+p*(2.46/33),1.635,.075);t.box("matte",a,2.34,.06,.5,0,.03,.27),t.box("matte","#d6c8ae",2.14,.06,.38,0,.09,.22),ki(t,{x:0,yBottom:.12,w:.46,h:.58,F:.015,color:"#3c261b",frame:s,arch:!0,glassFan:!0,tint:"#ffd99c"});for(const p of[-1,1])ki(t,{x:p*.88,yBottom:.12,w:.29,h:.46,F:.015,color:"#3c261b",frame:s,arch:!0,glassFan:!0,tint:"#ffd99c"});for(const p of[-1,1])t.box("iron",l,.03,.03,.16,p*.36,.92,.09),t.box("iron",l,.016,.1,.016,p*.36,.86,.16),t.box("iron",l,.085,.025,.085,p*.36,.8,.16),Ke(t,n,p*.36,.745,.16,{size:.05,color:"#ffd08a",halo:.85});const h=1.33,u=.02;t.add("winLit",new on(.19,24),"#ffe2ab",0,h,u+.012),t.add("satin",new he(.215,.036,8,28),s,0,h,u+.03),t.add("satin",new he(.13,.016,6,22),s,0,h,u+.03),t.add("gold",new on(.048,12),c,0,h,u+.042);for(let p=0;p<8;p++){const x=p/8*Math.PI;t.add("satin",new st(.022,.38,.024),s,0,h,u+.032,0,0,x)}const f=["#ffd27a","#ffb46b","#ffe0a6","#f7c47e"];for(let p=0;p<8;p++){const x=p/8*ja;t.add("winLit",new on(.062,8),f[p%4],Math.cos(x)*.085,h+Math.sin(x)*.085,u+.04)}for(const p of[-1,1])Dn(t,{x:p*.88,y:1.31,w:.17,h:.28,F:.03,frame:s,glass:"winLit",tint:p<0?"#ffd690":"#ffe2b0",arch:!0,mullion:!0}),t.box("satin",s,.26,.04,.08,p*.88,1.56,.05);{const p=new ri;p.moveTo(-1.26,0),p.lineTo(1.26,0),p.lineTo(0,.56),p.closePath();const x=new Is(p,{depth:.22,bevelEnabled:!1});x.translate(0,1.74,-.16),t.add("matte",x,e);const g=Math.hypot(1.3,.56),d=Math.atan2(.56,1.3);for(const v of[-1,1])t.add("satin",new st(g,.075,.27),s,v*.63,2.02+.02,-.05,0,0,v*d);t.cyl("gold",c,.065,.065,.04,0,2.03,.071,12,0,Math.PI/2,0);for(let v=0;v<8;v++){const M=v/8*ja;t.add("gold",new st(.02,v%2?.1:.16,.025),c,Math.sin(M)*.12,2.03+Math.cos(M)*.12,.06,0,0,-M)}}t.box("matte",i,1.24,1.4,1.7,0,.7,-1),t.push(0,0,-1),Rs(t,o,1.24,1.66,.48,1.4,!1,.12),t.pop();for(const p of[-1,1])for(let x=0;x<4;x++){const g=-.42-x*.4;t.push(p*.62,0,g,p*Math.PI/2),Dn(t,{x:0,y:1.28,w:.16,h:.24,F:0,frame:s,glass:"winLit",tint:x%2?"#ffd48c":"#ffe4b5",arch:!0,mullion:!1}),t.pop()}for(const p of[-1,1]){const x=p*.93;t.box("matte",i,.64,.98,1.5,x,.49,-.95),t.box("matte","#c5b8a2",.68,.1,1.56,x,.05,-.95);const g=p*-Math.atan2(.2,.7);t.add("roof",new st(.78,.05,1.68),r,p*.95,1.09,-.95,0,0,g);for(let v=0;v<4;v++){const M=-.3-v*.44;t.box("matte","#e7dbc5",.09,1.02,.13,p*1.28,.51,M),t.add("roof",new st(.12,.07,.16),a,p*1.28,1.05,M,0,0,p*.35)}const d=[["#ffd27a","#ffb86e"],["#7fe0d0","#94e8dc"],["#d6a0ff","#f0b4ff"],["#ff9fb0","#ffc0a8"]];for(let v=0;v<3;v++){const M=-.48-v*.45;t.push(p*1.255,0,M,p*Math.PI/2),Dn(t,{x:0,y:.56,w:.23,h:.44,F:0,frame:s,glass:"winLit",tint:d[(v+(p>0?1:0))%4][0],arch:!0,mullion:!0}),t.pop()}}t.cyl("matte",i,.56,.56,1.05,0,.525,-1.86,12),t.cone("roof",r,.64,.48,0,1.3,-1.86,12),t.box("matte",i,.7,.72,.45,0,.36,-2.2),t.push(0,0,-2.2),Rs(t,r,.7,.42,.26,.72,!0,.06),t.pop();const m=(p,x,g,d,v,M,y,A,R,E,I,b)=>{const _=x-M/2;t.box("matte",e,d,v,M,p,g+v/2,_);for(const C of[-1,1])for(const D of[-1,1])t.box("satin",s,.055,v,.055,p+C*(d/2-.02),g+v/2,x+(D<0?0:.025));if(t.box("satin",s,d+.1,.07,M+.12,p,g+v+.02,_+.02),t.box("satin",s,d+.04,.045,M+.05,p,g+v*.55,_+.01),b){const C=g+v*.52;t.add("winLit",new on(.155,22),"#fff1d2",p,C,x+.036),t.add("satin",new he(.165,.028,8,24),"#d9b46a",p,C,x+.05),t.add("iron",new st(.022,.11,.022),"#2a211c",p+.025,C-.035,x+.065,0,0,-.75),t.add("iron",new st(.018,.135,.022),"#2a211c",p-.035,C+.01,x+.068,0,0,1.15),t.add("gold",new on(.022,8),c,p,C,x+.075);for(let D=0;D<12;D++){const F=D/12*ja;t.add("iron",new st(.012,.026,.012),"#6d5b42",p+Math.sin(F)*.125,C+Math.cos(F)*.125,x+.055,0,0,-F)}}const w=g+v+.05;t.cyl("matte",e,y*.95,y,A,p,w+A/2,_,8);for(let C=0;C<4;C++){const D=C*Math.PI/2;t.push(p,0,_,D);const F=y*.93;t.add("winDim",Wi(.075,8),"#ffd79c",0,w+A*.62,F+.012),t.box("winDim","#ffd79c",.15,A*.36,.03,0,w+A*.42,F+.014);for(const j of[.34,.46,.58])t.box("satin","#3f3a36",.16,.022,.035,0,w+A*j,F+.03);t.add("satin",new he(.085,.022,6,12,Math.PI),s,0,w+A*.62,F+.02),t.pop()}t.cyl("satin",s,y*1.13,y*1.1,.065,p,w+A+.035,_,8);const P=w+A+.07;t.cone("roof",o,R,E,p,P+E/2,_,8);for(let C=0;C<8;C++){const D=C/8*ja,F=Math.hypot(R*.94,E),j=Math.atan2(R*.94,E);t.add("roof",new st(.026,F,.026),r,p+Math.sin(D)*R*.47,P+E/2,_+Math.cos(D)*R*.47,0,D,Math.PI-j-.02)}const U=P+E;t.ball("gold",c,.055*I,p,U+.035,_,1,1,1,10,8),t.box("gold",c,.032*I,.32*I,.032*I,p,U+.05+.16*I,_),t.box("gold",c,.17*I,.032*I,.032*I,p,U+.05+.205*I,_);for(const C of[-1,1])for(const D of[-1,1]){const F=p+C*(d/2-.045),j=_+D*(M/2-.045);t.cylB("satin",s,.04,.055,.17,F,g+v+.04,j,6),t.cone("roof",o,.058,.24,F,g+v+.09+.17+.12,j,6),t.ball("gold",c,.022,F,g+v+.09+.17+.25,j,1,1,1,6,4)}};m(0,.1,1.76,.94,.86,.74,.45,.34,.52,1.38,1,!0),m(-.93,.12,1.74,.64,.72,.56,.29,.28,.35,.98,.72,!1),m(.93,.12,1.74,.64,.72,.56,.29,.28,.35,.98,.72,!1),ui(n,t,{x:0,y:1.615,z:.1,text:"ST. LOUIS CATHEDRAL",w:.96,h:.11,bg:"#5a4632",fg:"#f6dfa8",border:"#c9a25f",kind:"board",font:"700 44px Georgia, serif"}),t.pop(),n.lightSpots.push({x:-1.3,y:.4,z:1.15,color:"#ffb56a",intensity:4.2,distance:5.5}),n.lightSpots.push({x:1.3,y:.4,z:1.15,color:"#ffb56a",intensity:4.2,distance:5.5}),n.birdFlocks.push({cx:0,cy:3.6,cz:-.35,rx:1.9,rz:1.5,count:14,speed:.34,size:.085,seed:3})}function hl(n,{x:t,z:e,W:i=3,D:s=1.7,wall:a="#ead7b2",roofColor:o="#474b57",name:r="THE CABILDO",bays:c=5,shutter:l="#2d5a4c"}){const h=n.builder,u=n.rng,f="#f6eedb",m="#cdbfa6",p="#1f2a25",x=.6,g=.58,d=x+g,v=s/2;h.push(t,.08,e,0),h.box("matte",a,i,d,s,0,d/2,0),h.box("matte",m,i+.06,.14,s+.06,0,.07,0);for(const b of[-1,1]){h.box("satin",f,.09,d,.07,b*(i/2-.02),d/2,v+.025);for(const _ of[-1,1])h.box("satin",f,.09,d,.07,b*(i/2-.02),d/2,_*(s/2-.02)+(_>0,0))}h.box("satin",f,i+.05,.055,.07,0,x,v+.02),h.box("satin",f,i+.1,.085,.14,0,d+.025,v+.03),h.box("satin",f,i+.06,.04,.06,0,d-.035,v+.025);for(let b=0;b<Math.floor(i/.12);b++)h.box("satin",f,.05,.055,.07,-i/2+.08+b*.12,d-.075,v+.085);const M=i/c;for(let b=0;b<c;b++){const _=-i/2+(b+.5)*M,w=Math.min(.42,M*.56),P=w/2,U=.09+.32,C=u.chance(.55);h.box(C?"winDim":"winDark",C?"#ffdca4":"#aebfd8",w,.34,.03,_,.09+.17,v+.015),h.add(C?"winDim":"winDark",Wi(P,12),C?"#ffdca4":"#aebfd8",_,U,v+.016),h.box("satin",f,.055,.36,.07,_-P-.028,.09+.18,v+.035),h.box("satin",f,.055,.36,.07,_+P+.028,.09+.18,v+.035),h.add("satin",new he(P+.03,.032,6,16,Math.PI),f,_,U,v+.04),h.box("satin","#fbf5e8",.075,.09,.09,_,U+P+.035,v+.05),h.box("matte",m,w+.16,.05,.1,_,.085,v+.045);for(let ot=0;ot<4;ot++)h.box("iron",p,.016,.32,.018,_-w*.33+ot*w*.22,.25,v+.055);h.box("iron",p,w,.022,.022,_,.41,v+.055),h.box("iron",p,w,.022,.022,_,.22,v+.055);const D=Math.min(.25,M*.36),F=.4,j=x+.5*g+0,[H,lt]=On(u,.48,.3);Dn(h,{x:_,y:j,w:D,h:F,F:v,frame:f,glass:H,tint:lt,shutter:l,shutters:!0,arch:!1,mullion:!0});for(let ot=-2;ot<=2;ot++)h.box("iron",p,.015,.14,.015,_+ot*D*.2,j-F*.34,v+.075);h.box("iron",p,D+.02,.02,.02,_,j-F*.34+.075,v+.075)}const y=x+.045,A=.46;_s(h,n,{W:i,y,F:v,depth:A,floor:"#d9c7a8",iron:p,topY:null,basket:!1});const R=c+1;for(let b=0;b<R;b++){const _=-i/2+.08+(i-.16)*(b/(R-1));h.cyl("iron","#2a4038",.024,.03,y-.08,_,.08+(y-.08)/2,v+A-.05,8),h.box("iron","#2a4038",.075,.03,.075,_,y-.035,v+A-.05),h.box("iron","#2a4038",.065,.028,.065,_,.1,v+A-.05),h.add("iron",new st(.022,.2,.022),p,_,y-.12,v+A-.14,.65,0,0)}Ln(h,n,-i*.32,y+.32,v+A-.02),Ln(h,n,i*.05,y+.32,v+A-.02),Ln(h,n,i*.36,y+.32,v+A-.02);for(const b of[-i*.42,0,i*.42])h.box("iron",p,.02,.11,.02,b,y+.32,v+.13),h.box("iron",p,.07,.028,.07,b,y+.43,v+.13),Ke(h,n,b,y+.385,v+.13,{size:.045,color:"#ffd28c",halo:.7});const E=.42;ca(h,o,i,s,E,d+.04,.64,.07),h.box("iron",p,i*.74,.025,.025,0,d+E+.09,0);for(let b=0;b<Math.round(i*.74/.13);b++)h.box("iron",p,.02,.09,.02,-i*.37+b*.13,d+E+.11,0);const I=[-i*.33,0,i*.33];for(const b of I)Oc(h,{x:b,y:d+.155,z:v-.135,wall:f,trim:f,roof:o,w:.34,h:.3,glass:On(u,.55,.25)[0]});ci(h,-i/2+.35,d+E*.35,-s*.12,se(d+E-.3,.35,.6)+.12,"#9c5340"),ci(h,i/2-.35,d+E*.35,-s*.12,se(d+E-.3,.35,.6)+.12,"#9c5340"),ui(n,h,{x:0,y:d+.018,z:v+.1,text:r,w:.9,h:.095,bg:"#5a4632",fg:"#f6dfa8",border:"#c9a25f",kind:"board",font:"700 44px Georgia, serif"}),h.pop(),n.lightSpots.push({x:t,y:.5,z:e+v+.9,color:"#ffb872",intensity:3.2,distance:4.6})}function ul(n,{x:t,z:e,ry:i,wall:s,roofColor:a="#4b505c",name:o="PONTALBA",side:r=1}){const c=n.builder,l=n.rng,h="#f3e9d5",u="#c9bca5",f="#1d2522",m="#d8b066",p=2.68,x=1.94,g=.58,d=.45,v=.42,M=g+d+v,y=x/2,A=6,R=p/A;c.push(t,.08,e,i),c.box("matte",s,p,M,x,0,M/2,0),c.box("matte",u,p+.06,.14,x+.06,0,.07,0);for(let _=1;_<6;_++)c.box("matte",Xe(s,-.1),p,.018,.02,0,.14+_*.075,y+.004);for(const _ of[-1,1]){c.box("satin",h,.085,M,.07,_*(p/2-.02),M/2,y+.025);for(let w=0;w<8;w++)c.box("satin","#f8f1e3",w%2?.09:.13,.07,.085,_*(p/2-.035),.16+w*.15,y+.035)}c.box("satin",h,p+.05,.055,.07,0,g,y+.02),c.box("satin",h,p+.06,.045,.07,0,g+d,y+.02),c.box("satin",h,p+.12,.09,.15,0,M+.025,y+.035);for(let _=0;_<A;_++){const w=-p/2+(_+.5)*R,P=Math.min(.32,R*.58),U=P/2,C=.08+.3,D=l.chance(.68);c.box(D?"winDim":"winDark",D?"#ffd9a2":"#b4c4dc",P,.32,.03,w,.08+.16,y+.014),c.add(D?"winDim":"winDark",Wi(U,12),D?"#ffd9a2":"#b4c4dc",w,C,y+.015),c.box("satin",h,.05,.33,.065,w-U-.026,.08+.165,y+.035),c.box("satin",h,.05,.33,.065,w+U+.026,.08+.165,y+.035),c.add("satin",new he(U+.028,.028,6,14,Math.PI),h,w,C,y+.038),c.box("satin","#fbf5e8",.06,.075,.08,w,C+U+.03,y+.045),c.box("matte",u,P+.13,.045,.09,w,.08,y+.04),c.box(D?"winLit":"winDim",D?"#ffe4b5":"#f0bd88",P*.62,.3,.03,w,.23,y+.02),c.box("satin",Xe(s,-.35),.025,.3,.03,w,.23,y+.035),c.box("satin",Xe(s,-.35),.025,.03,.03,w,.3,y+.035),c.ball("gold",m,.016,w+P*.18,.24,y+.05)}for(let _=0;_<2;_++){const w=g+(_===0?0:d),P=_===0?d:v;for(let D=0;D<A;D++){const F=-p/2+(D+.5)*R,j=.22,H=P*.68,[lt,ot]=On(l,.6,.27);c.box(lt,ot,j,H,.03,F,w+.07+H/2,y+.016);const _t="#f6efe0";c.box("satin",_t,j+.08,.036,.06,F,w+.07+H+.02,y+.03),c.box("satin",_t,.04,H,.055,F-j/2-.02,w+.07+H/2,y+.03),c.box("satin",_t,.04,H,.055,F+j/2+.02,w+.07+H/2,y+.03),c.box("satin",_t,.026,H,.035,F,w+.07+H/2,y+.034),c.box("iron",f,j,.03,.03,F,w+.07+H*.5,y+.03);const q="#2c5a4c";for(const B of[-1,1]){const V=F+B*(j/2+.085);c.box("satin",q,.115,H,.03,V,w+.07+H/2,y+.022);for(let et=-2;et<=2;et++)c.box("matte",Xe(q,-.2),.085,.014,.02,V,w+.07+H/2+et*H*.16,y+.04)}}const U=w+.03,C=_===0?g+d-.005:M+.02;if(_s(c,n,{W:p,y:U,F:y,depth:.42,floor:"#d9c8aa",iron:f,topY:C,postColor:"#2c4a40",basket:!1}),_===0)for(let D=0;D<=A;D++){const F=-p/2+.09+(p-.18)*(D/A);c.cyl("iron","#26453c",.026,.033,U-.06,F,.08+(U-.06)/2,y+.4,8),c.box("iron","#26453c",.075,.03,.075,F,U-.035,y+.4),c.box("iron","#26453c",.065,.028,.065,F,.1,y+.4),c.add("iron",new st(.02,.2,.02),f,F,U-.12,y+.32,.6,0,0)}}Ln(c,n,-p*.38,g+d-.06,y+.4),Ln(c,n,-p*.05,g+d-.06,y+.4),Ln(c,n,p*.28,g+d-.06,y+.4),Ln(c,n,-p*.22,M-.04,y+.4),Ln(c,n,p*.34,M-.04,y+.4);for(const _ of[-p*.3,0,p*.3])c.box("iron",f,.018,.09,.018,_,M-.06,y+.24),Ke(c,n,_,M-.125,y+.24,{size:.042,color:"#ffd28c",halo:.65});const E=["#7b3fa0","#3fae7a","#f2c14e"];for(let _=0;_<12;_++){const w=-p*.42+_*.075;c.ball("satin",E[_%3],.022,w,g+d-.24-Math.sin(_/11*Math.PI)*.09,y+.435,1,1,1,6,4)}for(let _=0;_<9;_++){const w=p*.18+_*.07;c.ball("satin",E[(_+1)%3],.02,w,g+.05-Math.sin(_/8*Math.PI)*.07,y+.435,1,1,1,6,4)}const I=.36;ca(c,a,p,x,I,M+.04,.62,.07),c.box("iron",f,p*.78,.026,.026,0,M+I+.09,0);for(let _=0;_<16;_++)c.box("iron",f,.018,.085,.018,-p*.39+_*(p*.78/15),M+I+.11,0);for(let _=0;_<4;_++){const w=-p*.36+_*(p*.72/3);Oc(c,{x:w,y:M+.15,z:y-.13,wall:"#f3e9d5",trim:h,roof:a,w:.3,h:.25,glass:On(l,.6,.25)[0]})}ci(c,-p/2+.22,M+I*.4,0,.46,"#96503c"),ci(c,p/2-.22,M+I*.4,0,.46,"#96503c"),ci(c,.2,M+I*.4,-x*.15,.42,"#96503c"),(r<0?[["GALLERY","#1f2c25"],["FRENCH ART","#2a1d17"],["CAFÉ","#223a30"]]:[["ANTIQUES","#2a1d17"],["BOUTIQUE","#3b1d30"],["JEWELRY","#2b1d12"]]).forEach((_,w)=>{x2(n,c,{x:-p*.32+w*p*.32,y:.44,z:y+.44,text:_[0],w:.48,h:.17,bg:_[1],fg:"#f2dca8"})}),c.pop(),n.lightSpots.push({x:t+(r<0?1:-1)*.9,y:.6,z:e,color:"#ffb973",intensity:2.6,distance:4.2})}function v2(n,t,e,i){const s=n.builder;n.rng;const a=1.26,o=1.62,r=.82,c=o/2,l="#f4f0e4",h="#fbf8ef",u="#4d5560",f="#e2b866",m="#22252a",p=.5;s.push(t,.08,e,i),s.box("matte",l,a,r,o,0,r/2,0),s.box("matte","#b9ae9b",a+.06,.14,o+.06,0,.07,0);for(let v=0;v<5;v++)s.box("satin","#e6e0d2",a+.012,.022,.03,0,.16+v*.14,c+.006);for(const v of[-1,1])s.box("satin",h,.06,r,.06,v*(a/2-.025),r/2,c+.01);s.box("satin",h,a+.12,.07,.12,0,r+.03,c+.02),Rs(s,u,a,o,p,r+.04,!1,.14);const x=["#ffd285","#ffe0ab","#ffc87a"];for(const v of[-1,1])for(let M=0;M<3;M++)s.push(v*(a/2+.002),0,-.5+M*.5,v*Math.PI/2),Dn(s,{x:0,y:.47,w:.2,h:.36,F:0,frame:h,glass:"winLit",tint:x[M],arch:!0,mullion:!0}),s.pop();ki(s,{x:0,yBottom:.16,w:.3,h:.42,F:c,color:"#5a3326",frame:h,arch:!0,glassFan:!0,tint:"#ffdca4"}),s.box("matte","#c1b6a2",.6,.07,.24,0,.115,c+.1),s.box("matte","#cec3ae",.72,.045,.34,0,.075,c+.14);const g=r+p*.3;s.add("winLit",new on(.095,16),"#ffe0a8",0,g,c+.03),s.add("satin",new he(.105,.026,6,18),h,0,g,c+.045),s.box("satin",h,.02,.19,.025,0,g,c+.05),s.box("satin",h,.19,.02,.025,0,g,c+.05);const d=r+.04+p*.55;s.box("matte",l,.34,.42,.34,0,d+.1,c-.32),s.box("satin",h,.4,.045,.4,0,d+.325,c-.32);for(const[v,M,y]of[[0,.175,0],[0,-.175,0],[.175,0,Math.PI/2],[-.175,0,Math.PI/2]]){s.push(0,0,c-.32,y),s.box("winDim","#ffd18a",.16,.22,.02,0,d+.13,M*1);for(let A=0;A<3;A++)s.box("satin","#3d3a36",.17,.02,.025,0,d+.06+A*.06,M);s.pop()}s.cone("roof",u,.27,.6,0,d+.35+.34,c-.32,4,Math.PI/4),s.ball("gold",f,.04,0,d+.35+.66,c-.32),s.box("gold",f,.024,.24,.024,0,d+.35+.66+.14,c-.32),s.box("gold",f,.13,.024,.024,0,d+.35+.66+.17,c-.32),s.cyl("gold",f,.035,.055,.08,0,d+.07,c-.32,8);for(const v of[-1,1])s.box("iron",m,.022,.02,.12,v*.3,.56,c+.06),Ke(s,n,v*.3,.51,c+.11,{size:.04,color:"#ffd28c",halo:.75});s.box("matte",l,.62,.56,.48,0,.28,-o/2-.2),s.push(0,0,-o/2-.2),Rs(s,u,.62,.46,.24,.56,!0,.06),s.pop(),ui(n,s,{x:0,y:.66,z:c+.075,text:"ST. MARY",w:.62,h:.13,bg:"#23332c",fg:"#f2dca8",border:"#d8b066",kind:"board",font:"700 62px Georgia, serif"}),s.pop(),n.lightSpots.push({x:t,y:.4,z:e,color:"#ffbf7e",intensity:2.4,distance:4})}const ja=Math.PI*2,pa=.08;function ii(n,t,e,i,{yBase:s=pa,h:a=.98,globes:o=1,light:r=0,dist:c=4.4,glowSize:l=.058,color:h="#ffd69a",armAngle:u=0}={}){const f="#20231f";if(n.cylB("iron",f,.028,.055,.07,e,s,i,8),n.cylB("iron",f,.045,.055,.09,e,s+.06,i,8),n.cylB("iron",f,.036,.048,.05,e,s+.15,i,8),n.cylB("iron",f,.022,.03,a-.24,e,s+.2,i,8),n.cylB("iron",f,.04,.026,.055,e,s+a-.045,i,8),o===1)n.cyl("iron",f,.032,.05,.05,e,s+a+.02,i,8),Ke(n,t,e,s+a+.115,i,{size:l,color:h,halo:1,light:r,dist:c});else{const m=Math.cos(u),p=Math.sin(u);n.add("iron",new st(.5,.028,.032),f,e,s+a+.03,i,0,-u,0),n.ball("iron","#232622",.045,e,s+a+.07,i),Ke(n,t,e,s+a+.16,i,{size:l*1.05,color:h,halo:1.05,light:r,dist:c});for(const x of[-1,1]){const g=e+x*m*.25,d=i+x*p*.25;n.cyl("iron",f,.045,.03,.045,g,s+a+.03,d,8),Ke(n,t,g,s+a+.108,d,{size:l*.85,color:h,halo:.9})}}}function pn(n,t,e,i,s=0,{yBase:a=pa,color:o="#2f4a3c",len:r=.66}={}){const c="#1f2220";n.push(e,a,i,s);for(let l=0;l<3;l++)n.box("satin",o,r,.026,.062,0,.205,-.065+l*.07);for(let l=0;l<3;l++)n.add("satin",new st(r,.052,.024),o,0,.28+l*.072,-.125-l*.014,-.16,0,0);for(const l of[-1,1]){const h=l*(r/2-.055);n.box("iron",c,.035,.21,.035,h,.105,.075),n.box("iron",c,.035,.21,.035,h,.105,-.085),n.add("iron",new st(.035,.46,.035),c,h,.3,-.135,-.16,0,0),n.box("iron",c,.035,.035,.3,h,.205,-.01),n.box("iron",c,.04,.03,.24,h,.36,0),n.box("iron",c,.03,.15,.03,h,.29,.1)}n.pop()}function Si(n,t,e,i,s,a,{yBase:o=pa,h:r=.3,spacing:c=.105,stoneH:l=.09,stoneW:h=.1,iron:u="#1f1f1d",tip:f="#8c7a4c"}={}){const m=s-e,p=a-i,x=Math.hypot(m,p);if(x<.05)return;const g=Math.atan2(-p,m);n.push((e+s)/2,o,(i+a)/2,g),n.box("matte","#b3a794",x+.04,l,h,0,l/2,0);const d=Math.max(1,Math.floor(x/c));for(let v=0;v<d;v++){const M=-x/2+(v+.5)*(x/d);n.box("iron",u,.02,r,.02,M,l+r/2,0),n.add("gold",new Lc(.028,0),f,M,l+r+.025,0,0,0,0,.8,1.4,.8)}n.box("iron",u,x,.026,.028,0,l+r*.78,0),n.box("iron",u,x,.026,.028,0,l+r*.16,0),n.pop()}function Cs(n,t,e,i,{yBase:s=pa,h:a=.46,s:o=.17,lamp:r=!0,size:c=.05}={}){n.box("matte","#c7baa4",o,a,o,e,s+a/2,i),n.box("satin","#e8dfcc",o+.05,.05,o+.05,e,s+a+.02,i),n.box("matte","#b8ab96",o+.07,.07,o+.07,e,s+.035,i),r?(n.cyl("iron","#20231f",.05,.035,.045,e,s+a+.065,i,8),Ke(n,t,e,s+a+.15,i,{size:c,color:"#ffd69a",halo:.95})):n.ball("matte","#d4c8b3",.055,e,s+a+.07,i,1,1.1,1,8,6)}function De(n,t,e,i,s,a){const o=new z(...i),r=new z(...s),c=new z().subVectors(r,o),l=c.length(),h=new bi(a,Math.max(.01,l-a*1.4),3,8),u=new hi().setFromUnitVectors(new z(0,1,0),c.clone().normalize()),f=new Sn().setFromQuaternion(u,"XYZ"),m=o.clone().add(r).multiplyScalar(.5);n.add(t,h,e,m.x,m.y,m.z,f.x,f.y,f.z)}function M2(n,t){const e="#d3c7b1",i="#b8ab95",s="#5c6b55",a="#4a5946",r=vh.cz,c=pa;n.box("matte",i,.86,.12,.86,0,c+.06,r),n.box("matte",e,.72,.1,.72,0,c+.17,r),n.box("matte",e,.52,.4,.52,0,c+.42,r),n.box("satin","#e6dcc8",.6,.07,.6,0,c+.65,r),n.box("matte","#c7bba5",.46,.05,.46,0,c+.71,r),n.box("gold","#7c6a45",.3,.19,.02,0,c+.43,r+.265),n.box("satin","#9a8555",.34,.025,.03,0,c+.54,r+.27),n.box("satin","#9a8555",.34,.025,.03,0,c+.32,r+.27);const l=Ei("",{w:384,h:200,radius:8,bgGradient:["#a58a52","#6e5a34"],border:"#d8bd7a",borderWidth:6,lines:[{text:"ANDREW",font:"700 54px Georgia, serif",color:"#2b1e0c",dy:-34,spacing:6},{text:"JACKSON",font:"700 62px Georgia, serif",color:"#2b1e0c",dy:30,spacing:5},{text:"1815",font:"600 26px Georgia, serif",color:"#3a2a14",dy:76,spacing:6}]}),h=new Xt(new Ie(.28,.145),new Le({map:l,toneMapped:!0}));h.position.set(0,c+.43,r+.278),t.scene.add(h);const u=c+.735;De(n,"gold",a,[-.1,u+.02,-.2],[-.12,u+.34,-.2],.05),De(n,"gold",a,[.1,u+.02,-.24],[.12,u+.34,-.24],.05),n.box("gold","#3f4a3b",.11,.035,.13,-.12,u+.02,-.18),n.box("gold","#3f4a3b",.11,.035,.13,.12,u+.02,-.22),n.ball("gold",s,.19,0,u+.4,-.2,1,.95,1.05,10,8),De(n,"gold",s,[0,u+.42,-.16],[0,u+.74,.14],.165),n.ball("gold",s,.17,0,u+.76,.13,1,1.05,1,10,8),De(n,"gold",a,[-.11,u+.82,.22],[-.12,u+.78,.44],.048),De(n,"gold",a,[-.12,u+.78,.44],[-.12,u+.6,.5],.04),De(n,"gold",s,[.11,u+.84,.22],[.13,u+.92,.42],.048),De(n,"gold",s,[.13,u+.92,.42],[.13,u+.76,.52],.04),n.box("gold","#3f4a3b",.085,.075,.09,-.12,u+.58,.51),n.box("gold","#3f4a3b",.085,.075,.09,.13,u+.73,.53),De(n,"gold",s,[0,u+.82,.2],[0,u+1.07,.34],.095),De(n,"gold",s,[0,u+1.07,.35],[0,u+1,.55],.072),n.ball("gold",a,.062,0,u+.99,.6,1,.9,1.15,8,6),n.cone("gold",s,.028,.085,-.05,u+1.15,.33,5),n.cone("gold",s,.028,.085,.05,u+1.15,.33,5);for(let f=0;f<6;f++){const m=f/5;n.box("gold",a,.045,.07,.06,0,u+.86+m*.26,.17+m*.14,.6,0,0)}De(n,"gold",a,[0,u+.46,-.34],[-.02,u+.3,-.5],.045),De(n,"gold",a,[-.02,u+.3,-.5],[.02,u+.08,-.52],.04),n.box("gold","#4e5a45",.36,.05,.34,0,u+.9,-.02,0,0,.22),De(n,"gold",s,[0,u+.94,-.06],[0,u+1.26,.05],.095),n.box("gold",a,.22,.09,.26,0,u+1.05,-.03),n.ball("gold",a,.068,0,u+1.35,.08,1,1.05,1,10,8),n.cyl("gold",a,.105,.105,.03,0,u+1.41,.08,10),n.cyl("gold",s,.052,.062,.07,0,u+1.455,.08,8),De(n,"gold",a,[-.11,u+.92,-.02],[-.2,u+.68,.08],.045),De(n,"gold",a,[-.2,u+.68,.08],[-.18,u+.44,.06],.04),De(n,"gold",a,[.11,u+.92,-.02],[.2,u+.68,.08],.045),De(n,"gold",a,[.2,u+.68,.08],[.18,u+.44,.06],.04),n.box("gold","#3f4a3b",.07,.06,.13,-.18,u+.42,.1),n.box("gold","#3f4a3b",.07,.06,.13,.18,u+.42,.1),De(n,"gold",s,[-.2,u+1.2,.02],[-.2,u+1.02,.18],.04),De(n,"gold",s,[-.2,u+1.02,.18],[-.08,u+.98,.28],.035),De(n,"gold",s,[.2,u+1.22,.02],[.32,u+1.34,.14],.04),De(n,"gold",s,[.32,u+1.34,.14],[.36,u+1.5,.2],.035),n.ball("gold",a,.04,.36,u+1.53,.21)}function y2(n){const t=n.builder,e=n.rng,{x0:i,x1:s,z0:a,z1:o,cx:r,cz:c}=vh;Ze(n,"grass",r,c,s-i-.04,o-a-.04,.086,0,2.2);const l=.092;Ze(n,"gravel",r,c,.6,o-a-.06,l,0,1.1),Ze(n,"gravel",r,c,s-i-.06,.56,l,0,1.1);{const d=new on(.8,28),v=d.attributes.uv;for(let M=0;M<v.count;M++)v.setXY(M,v.getX(M)*1.45,v.getY(M)*1.45);d.rotateX(-Math.PI/2),d.translate(r,l+.002,c),n.groundQuads.gravel.push(d),t.add("matte",new he(.82,.038,6,36),"#b8ab95",r,l+.02,c,Math.PI/2,0,0)}for(const d of[-1,1])for(const v of[-1,1]){const M=r+d*2.2,y=c+v*1,A=r+d*.52,R=c+v*.5,E=M-A,I=y-R,b=Math.hypot(E,I)+.12,_=Math.atan2(-I,E);Ze(n,"gravel",(M+A)/2,(y+R)/2,b,.34,l,_,1.1)}const h=.086,u=.48;for(const d of[o,a]){Si(t,n,i,d,r-u,d,{yBase:h}),Si(t,n,r+u,d,s,d,{yBase:h});for(const v of[-1,1])Cs(t,n,r+v*u,d,{yBase:h,h:.44,s:.15,lamp:d===o,size:.05}),t.box("matte","#bfb39d",.17,.42,.17,v>0?s:i,h+.21,d),t.box("satin","#e2d8c4",.21,.05,.21,v>0?s:i,h+.44,d),t.ball("matte","#d3c6af",.065,v>0?s:i,h+.53,d,1,1.15,1,8,6)}for(const d of[i,s]){Si(t,n,d,a,d,c-u,{yBase:h}),Si(t,n,d,c+u,d,o,{yBase:h});for(const v of[-1,1])Cs(t,n,d,c+v*u,{yBase:h,h:.44,s:.15,lamp:v>0,size:.05})}const f=Ei("",{w:640,h:128,radius:14,bgGradient:["#1e5741","#153c2e"],border:"#e6cf9a",borderWidth:5,lines:[{text:"JACKSON SQUARE",font:"700 58px Georgia, serif",color:"#f6e5bd",dy:-8,spacing:5},{text:"EST. 1721",font:'600 22px "Helvetica Neue", Arial, sans-serif',color:"#d9c08a",dy:40,spacing:6}]}),m=new Le({map:f,transparent:!0,alphaTest:.02,side:Oe,toneMapped:!0});m.color.setScalar(.92),n.signMats.push(m);const p=new Xt(new Ie(1.02,.204),m);p.position.set(r,.56,o+.02),n.scene.add(p),M2(t,n),ii(t,n,r-.72,c+.62,{yBase:.086,h:.92,globes:3,glowSize:.05,light:3.2,dist:4.6}),ii(t,n,r+.72,c-.62,{yBase:.086,h:.92,globes:3,glowSize:.05,light:3.2,dist:4.6}),ii(t,n,r-2.1,c,{yBase:.086,h:.85,globes:1,glowSize:.05}),ii(t,n,r+2.1,c,{yBase:.086,h:.85,globes:1,glowSize:.05}),pn(t,n,-1.25,2.25,Math.PI,{yBase:l}),pn(t,n,1.25,2.25,Math.PI,{yBase:l}),pn(t,n,-1.25,1.35,0,{yBase:l}),pn(t,n,1.25,1.35,0,{yBase:l}),pn(t,n,-2.28,2.45,Math.PI/2,{yBase:.09}),pn(t,n,2.28,1.15,-Math.PI/2,{yBase:.09}),n.plantings.push({type:"magnolia",x:-1.75,z:2.62,s:.72}),n.plantings.push({type:"magnolia",x:1.75,z:.98,s:.74}),n.plantings.push({type:"palm",x:-1.7,z:.96,s:.78}),n.plantings.push({type:"palm",x:1.7,z:2.62,s:.8});for(const[d,v]of[[-1.3,.95],[1.3,.95],[-1.3,2.65],[1.3,2.65]])n.plantings.push({type:"flowerBed",x:d,z:v,w:.86,d:.34,seed:Math.floor(e.f()*9999)});for(let d=0;d<4;d++){const v=Math.PI/4+d*Math.PI/2;for(let M=-1;M<=1;M++){const y=v+M*.26;n.plantings.push({type:"bush",x:r+Math.cos(y)*1.06,z:c+Math.sin(y)*1.06,s:.36,color:"#3f6f45"})}}n.artistSpots.push({x:-1.12,z:2.02,ry:.12}),n.artistSpots.push({x:1.18,z:1.58,ry:Math.PI+.08}),n.artistSpots.push({x:1.65,z:5.72,ry:2.5,y:.03});for(const d of n.artistSpots)b2(t,n,d);n.fortuneSpot={x:-.95,z:2.78};const x=-.95,g=2.78;t.cyl("satin","#3f2c55",.2,.2,.025,x,l+.26,g,12),t.cyl("satin","#7b3fa0",.21,.2,.035,x,l+.24,g,12),t.cylB("iron","#221f24",.02,.03,.23,x,l,g,6),t.cylB("iron","#221f24",.1,.12,.025,x,l,g,10),t.ball("satin","#9fd8e0",.075,x+.03,l+.325,g,1,1,1,10,8),t.box("satin","#f3e6c8",.09,.008,.13,x-.09,l+.278,g+.04,0,.4,0),t.box("satin","#7b3fa0",.07,.009,.11,x-.09,l+.28,g+.04,0,.4,0),t.box("satin","#f3e6c8",.08,.008,.12,x-.12,l+.284,g-.01,0,-.3,0)}function b2(n,t,e){const i=e.y??.086;n.push(e.x,i,e.z,e.ry);const s="#8a623c";n.add("satin",new st(.026,.62,.026),s,0,.3,.08,-.2,0,0),n.add("satin",new st(.026,.62,.026),s,-.11,.3,-.04,.2,0,.12),n.add("satin",new st(.026,.62,.026),s,.11,.3,-.04,.2,0,-.12),n.box("satin",s,.5,.03,.05,0,.33,.09),n.add("satin",new st(.44,.52,.03),"#f6eedc",0,.52,.08,-.16,0,0),n.add("satin",new st(.36,.16,.01),"#f2b374",0,.66,.108,-.16,0,0),n.add("satin",new st(.36,.13,.01),"#7e8fb8",0,.52,.118,-.16,0,0),n.add("satin",new st(.36,.11,.01),"#5c7a5f",0,.38,.128,-.16,0,0),n.add("satin",new st(.055,.17,.012),"#f7eedb",.02,.55,.132,-.16,0,0),n.add("satin",new Ee(.045,.13,4),"#4d5568",.02,.68,.122,-.16,0,0),n.add("satin",new on(.035,8),"#ffd27a",-.08,.66,.12,-.16,0,0),n.box("satin","#5d452c",.2,.05,.14,.28,.29,.02);const a=["#d94f4f","#f2c14e","#3fae7a","#4a7fd9","#9b5fd0"];for(let o=0;o<5;o++)n.cyl("matte",a[o],.02,.02,.05,.21+o*.035,.335,.02,6);n.cyl("satin","#7a5634",.1,.1,.025,.24,.25,-.26,10);for(const[o,r]of[[-.06,-.06],[.06,-.06],[-.06,.06],[.06,.06]])n.box("satin","#6b4a2c",.022,.24,.022,.24+o,.12,-.26+r);n.pop()}const Rh=.034;function Mn(n,t){const e=t.radius??.6,i=new Le({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),s=new Xt(new qt(e,10,8),i);return s.position.set(t.x??0,t.y??0,t.z??0),s.name="proxy:"+t.id,s.renderOrder=-1,s.userData.proxy=t,n.proxyGroup.add(s),n.proxies.push({mesh:s,info:t}),s}function mc(n,{x:t,y:e,z:i,w:s,d:a=.46,drop:o=.17,stripes:r=8,c1:c="#1f6b4a",c2:l="#f6efdd",valance:h=.09,valanceC:u=null,ry:f=0}){n.push(t,e,i,f);const m=Math.hypot(a,o),p=Math.atan2(o,a),x=s/r;for(let g=0;g<r;g++){const d=g%2?l:c,v=-s/2+(g+.5)*x;n.add("satin",new st(x+.004,.028,m),d,v,-o/2,0,p,0,0),h>0&&(n.add("satin",new st(x+.004,h,.024),u||d,v,-o-h/2+.005,a/2,0,0,0),n.add("satin",new wt(x*.33,x*.33,.024,8,1,!1,0,Math.PI),u||d,v,-o-h+.01,a/2,0,0,Math.PI/2))}n.pop()}function Ch(n,t,e,i,s,{top:a="#efe6d2",rim:o="#c9a25c",r=.185,h:c=.29}={}){n.cylB("iron","#24211f",.022,.03,c-.03,e,s,i,8),n.cylB("iron","#24211f",.1,.12,.028,e,s,i,12),n.cyl("satin",o,r,r,.026,e,s+c,i,20),n.cyl("satin",a,r-.022,r-.022,.03,e,s+c+.006,i,20)}function Ph(n,t,e,i,s,a,o="#2c6a4f"){n.push(e,a,i,s),n.box("satin",o,.17,.02,.17,0,.165,0);for(const[r,c]of[[-.07,-.07],[.07,-.07],[-.07,.07],[.07,.07]])n.box("iron","#211f1d",.016,.16,.016,r,.085,c);n.box("iron","#211f1d",.016,.24,.016,-.07,.28,-.075),n.box("iron","#211f1d",.016,.24,.016,.07,.28,-.075),n.box("satin",o,.16,.07,.018,0,.345,-.075),n.box("satin",o,.16,.04,.018,0,.255,-.075),n.pop()}function S2(n){const t=n.builder,e=6,i=5.3,s=Rh;Ze(n,"brick",6,5.72,2.72,1.56,s+.006,0,1.5),t.push(e,s,i,0);const a=2.16,o=.6,r=.86;t.box("matte","#f4eddc",a,r,o,0,r/2,0),t.box("matte","#1f6b4a",a+.05,.13,o+.05,0,.065,0),t.box("satin","#1c5a40",a+.012,.3,.02,0,.3,o/2+.004);for(let u=0;u<13;u++)t.box("satin","#164a35",.024,.3,.024,-a/2+.1+u*((a-.2)/12),.3,o/2+.018);for(const u of[-1,1])t.box("satin","#f7f0e0",.07,r,.07,u*(a/2-.02),r/2,o/2+.01),t.box("satin","#f7f0e0",.07,r,.07,u*(a/2-.02),r/2,-o/2+0);t.box("satin","#f7f0e0",a+.08,.06,o+.1,0,r+.02,0),t.box("matte","#2a211c",1.2,.36,.03,0,.66,o/2+.006),t.box("satin","#efe6d2",1.34,.045,.19,0,.47,o/2+.1),t.box("iron","#26231f",1.24,.04,.03,0,.445,o/2+.02);for(let u=0;u<2;u++){t.box("satin","#8a6a44",1.12,.02,.03,0,.63+u*.15,o/2+.03);for(let f=0;f<8;f++)t.cyl("satin",f%2?"#f8f2e4":"#d7c7a6",.028,.024,.075,-.48+f*.137,.678+u*.15,o/2+.045,8)}for(const u of[-.42,.42])t.cyl("gold","#b97a3e",.07,.085,.19,u,.59,o/2+.09,14),t.cyl("gold","#d59a55",.055,.07,.03,u,.7,o/2+.09,14),t.ball("iron","#2a221c",.022,u,.725,o/2+.09,1,1,1,8,6),t.cyl("satin","#5b3a20",.012,.012,.06,u+.075,.6,o/2+.09,6);t.box("satin","#d9cfb8",.3,.012,.14,.02,.5,o/2+.1);for(let u=0;u<9;u++)t.ball("satin",u%3===0?"#f6dda6":"#e9bf7c",.03,-.09+u%3*.08,.522,o/2+.07+Math.floor(u/3)*.045,1,.7,1,8,6),t.ball("satin","#fff8ea",.018,-.09+u%3*.08,.536,o/2+.07+Math.floor(u/3)*.045,1,.45,1,6,4);mc(t,{x:0,y:r+.03,z:o/2+.26,w:a+.24,d:.52,drop:.2,stripes:12,c1:"#1c6447",c2:"#f7f1e2",valance:.1}),mc(t,{x:0,y:r+.03,z:-o/2-.1,w:a+.1,d:.2,drop:.08,stripes:12,c1:"#1c6447",c2:"#f7f1e2",valance:0,ry:Math.PI});for(const u of[-.72,.72])t.box("iron","#1e2a24",.03,.44,.03,u,r+.3,-o/2+.05),t.box("iron","#1e2a24",.03,.03,.06,u,r+.5,-o/2+.08);const c=ui(n,t,{x:0,y:r+.5,z:-o/2+.11,text:"CAFÉ DU MONDE",w:1.72,h:.34,bg:"#17553d",fg:"#f6e9c8",border:"#e3c88c",font:"700 78px Georgia, serif"});c.userData.label="Café du Monde",t.cyl("satin","#e7cf9a",.04,.05,.06,0,r+.72,-o/2+.06,8),t.ball("gold","#e7c47c",.035,0,r+.77,-o/2+.06);for(const u of[-.85,-.28,.28,.85])t.box("iron","#1c2622",.012,.12,.012,u,r-.03,o/2+.4),t.cyl("iron","#1c2622",.05,.035,.03,u,r-.1,o/2+.4,8),Ke(t,n,u,r-.125,o/2+.4,{size:.032,color:"#ffd692",halo:.75});t.pop();const l=[{x:5.15,z:5.98},{x:5.92,z:6.22},{x:6.7,z:6},{x:6.14,z:5.65},{x:4.86,z:6.38},{x:7.06,z:6.34}],h=[];l.forEach((u,f)=>{Ch(t,n,u.x,u.z,s,{}),t.cyl("satin","#e9e2d2",.03,.03,.06,u.x-.05,s+.35,u.z+.03,8),t.cyl("satin","#fbf7ee",.032,.026,.05,u.x+.06,s+.345,u.z-.04,10),t.cyl("satin","#7a5a3a",.028,.024,.018,u.x+.06,s+.362,u.z-.04,10);const m=f<4?3:2,p=f%2*.5;for(let x=0;x<m;x++){const g=p+x/m*Math.PI*2+.35,d=u.x+Math.cos(g)*.3,v=u.z+Math.sin(g)*.3;if(v>6.62||v<5.36||d<4.6||d>7.3)continue;const M=Math.atan2(u.x-d,u.z-v);Ph(t,n,d,v,M,s),h.push({x:d,z:v,ry:M,table:f,y:s})}}),n.cafe={cx:e,cz:i,tables:l,seats:h,y:s,steam:[{x:6.42,y:s+.75,z:5.44},{x:5.58,y:s+.75,z:5.44}],post:()=>{}},Mn(n,{id:"cafe",label:"Café du Monde",hint:"Café au lait, beignets & a little steam",x:6,y:.72,z:5.68,radius:.66})}function w2(n){const t=n.builder,e=Rh,i=5.3;Ze(n,"brick",-7.35,5.66,4.7,1.36,e+.006,0,1.5);const s=[{x:-9.1,roof:["#5a2b7a","#f3e6c8"],sign:"PRODUCE",bg:"#1f3a2c"},{x:-8.02,roof:["#1c6447","#f7f1e2"],sign:"OYSTERS",bg:"#153b4d"},{x:-6.94,roof:["#7a2a3a","#f7ecd8"],sign:"PRALINES",bg:"#4a2a1c"},{x:-5.86,roof:["#b07a1e","#3d2a5e"],sign:"PEPPERS",bg:"#1f3a2c"}],a=["produce","oysters","pralines","peppers"];s.forEach((o,r)=>{t.push(o.x,e,i+.04,0);const c=.94,l=.5,h=.74;t.box("matte","#efe4cd",c,h,.05,0,h/2,-l/2);for(let u=0;u<5;u++)t.box("satin","#e0d2b6",c+.01,.018,.062,0,.16+u*.12,-l/2+.006);for(const u of[-1,1])t.box("matte","#e7dcc4",.045,h,l,u*(c/2-.024),h/2,0);for(const u of[-1,1])t.box("satin","#f8f2e3",.055,h+.05,.055,u*(c/2-.03),(h+.05)/2,l/2-.025);t.box("satin","#e9dfc9",c-.06,.04,.3,0,.34,.04);for(let u=0;u<6;u++)t.box("satin",u%2?"#f4ecd9":o.roof[0],(c-.08)/6,.3,.02,-c/2+.06+(u+.5)*((c-.1)/6),.18,l/2+.005);for(let u=0;u<2;u++)t.box("satin","#8a6a44",c-.14,.022,.11,0,.5+u*.16,-l/2+.08);if(a[r]==="produce"){const u=["#e98a2e","#d94f3a","#f2c94c","#6fb35a","#9b59b6","#e8d44d","#e06c3c","#7ec850"];for(let f=0;f<24;f++){const m=-c/2+.12+f%8*.1+(f/8|0)*.02,p=-.02+Math.floor(f/8)*.075;t.ball("satin",u[f%u.length],.036+f%3*.006,m,.385+f%2*.012,p,1,.95,1,8,6)}for(let f=0;f<2;f++){t.box("satin","#9a7648",.22,.15,.2,-c/2-.12,.075+f*.15,.1);for(let m=0;m<5;m++)t.ball("satin",u[(f*3+m)%u.length],.04,-c/2-.2+m%3*.08,.17+f*.15,.06+Math.floor(m/3)*.08,1,1,1,6,5)}}else if(a[r]==="oysters"){t.ball("satin","#e9f2f5",.15,-.2,.4,.02,1.2,.42,1,10,6);for(let u=0;u<7;u++)t.ball("satin",u%2?"#d8d2c4":"#b9b3a4",.04,-.3+u%4*.075,.455+(u>3?.02:0),-.02+(u/4|0)*.06,1.2,.45,1,8,5);for(let u=0;u<4;u++)t.ball("satin","#f6d84a",.035,.12+u*.07,.39,0+u%2*.06,1,1,1,8,5);for(let u=0;u<3;u++)t.cyl("satin","#c0392b",.022,.024,.075,.14+u*.075,.42,-.06,8);Ke(t,n,.02,.66,.02,{size:.03,color:"#ffd692",halo:.7})}else if(a[r]==="pralines"){for(let u=0;u<18;u++){const f=-c/2+.15+u%6*.12,m=-.04+Math.floor(u/6)*.07;t.ball("satin",u%3===0?"#c98a4b":"#d9a25e",.038,f,.385,m,1,.55,1,8,5)}for(let u=0;u<6;u++)t.ball("satin",u%2?"#d9a25e":"#c98a4b",.04,-c/2+.16+u*.1,.56,-l/2+.08,1,.6,1,8,5)}else{const u=["#d63a2f","#e8642a","#f0b13a","#b02a4a"];for(let f=0;f<12;f++){const m=-c/2+.08+f%6*.155,p=l/2+.01;t.ball("satin",u[f%4],.032,m,.7-Math.floor(f/6)*.07,p,1,1.25,1,7,5),t.ball("satin","#f2ead6",.03,m,.55,p,1,1.1,1,7,5)}for(let f=0;f<10;f++)t.ball("satin",f%3===0?"#e8b13a":"#d63a2f",.042,-c/2+.16+f%5*.15,.385,0+Math.floor(f/5)*.08,1,.8,1,8,5)}ui(n,t,{x:0,y:.6,z:l/2+.035,text:o.sign,w:.62,h:.15,bg:o.bg,fg:"#f4e4bd",border:"#d8b877",font:"700 64px Georgia, serif"}),mc(t,{x:0,y:h+.05,z:l/2+.2,w:c+.1,d:.48,drop:.15,stripes:6,c1:o.roof[0],c2:o.roof[1],valance:.085}),ui(n,t,{x:0,y:h+.29,z:-l/2+.05,text:r===0||r===3?"FRENCH MARKET":"MARCHÉ FRANÇAIS",w:.86,h:.2,bg:"#1c3b30",fg:"#f3e2ba",border:"#dbbf85",font:"700 58px Georgia, serif"});for(const u of[-.36,.36])t.box("iron","#21302a",.026,.22,.026,u,h+.13,-l/2+.04);t.pop()});for(let o=0;o<13;o++){const r=o/12,c=-9.6+r*4.8,l=.9-Math.sin(r*Math.PI)*.09;Ke(t,n,c,l,i+.42,{size:.022,color:"#ffdca0",halo:.55,mul:2})}n.market={stalls:s,x0:-9.6,x1:-5.4,z:i},Mn(n,{id:"market",label:"French Market",hint:"Oysters, pralines & a Mardi Gras song",x:-7.5,y:.66,z:5.62,radius:.66})}function T2(n){const t=n.builder,e=12.3,i=.9,s=.088;Ze(n,"grass",12.27,.82,2.42,4.5,s,0,2),Ze(n,"gravel",12.27,.82,2.42,.46,s+.004,0,1.1),Ze(n,"gravel",12.27,1.9,.4,2.1,s+.004,0,1.1);{const u=new on(1.06,32),f=u.attributes.uv;for(let m=0;m<f.count;m++)f.setXY(m,f.getX(m)*1.3,f.getY(m)*1.3);u.rotateX(-Math.PI/2),u.translate(e,s+.006,i),n.groundQuads.gravel.push(u),t.add("matte",new he(1.06,.04,6,40),"#b3a690",e,s+.012,i,Math.PI/2,0,0)}t.push(e,s,i,Math.PI/8);const a=.82,o=.16;t.cyl("matte","#d9d0be",a+.14,a+.2,o,0,o/2,0,8),t.cyl("matte","#c6bba6",a+.02,a+.06,.035,0,o+.017,0,8),t.box("matte","#cdc2ae",.62,.11,.5,-a-.3,.055,0),t.box("matte","#d8cfbc",.6,.11,.36,-a-.19,.11,0),t.box("matte","#c6bba6",.14,.035,.66,-a-.42,.132,0),t.cyl("satin","#e6dcc8",a-.04,a-.04,.02,0,o+.045,0,16);const r=8,c=.82;for(let u=0;u<r;u++){const f=u/r*Math.PI*2,m=Math.cos(f)*a,p=Math.sin(f)*a;t.box("satin","#f7f2e6",.06,c,.06,m,o+.04+c/2,p),t.box("satin","#e5dcc8",.09,.05,.09,m,o+.065,p);for(const g of[-1,1]){const d=f+g*.16;t.add("satin",new st(.03,.22,.03),"#f3ecdc",m+Math.cos(d)*.08,o+.04+c-.02,p+Math.sin(d)*.08,0,0,0)}const x=(u+1)%r;if(u!==4){const g=x/r*Math.PI*2,d=Math.cos(g)*a,v=Math.sin(g)*a,M=(m+d)/2,y=(p+v)/2,A=Math.hypot(d-m,v-p),R=Math.atan2(-(v-p),d-m);t.push(M,0,y,R),t.box("satin","#f7f2e6",A,.035,.04,0,o+.33,0),t.box("satin","#f7f2e6",A,.028,.035,0,o+.215,0);for(let E=1;E<5;E++)t.box("satin","#f3ecdc",.018,.12,.018,-A/2+E/5*A,o+.27,0);t.pop()}}t.cyl("satin","#f5efe1",a+.13,a+.13,.07,0,o+.04+c+.03,0,16),t.cyl("satin","#e6dcc8",a+.2,a+.15,.045,0,o+.04+c+.085,0,16);for(let u=0;u<16;u++){const f=u/16*Math.PI*2;t.box("satin","#f0e8d7",.04,.07,.04,Math.cos(f)*(a+.13),o+.04+c+.03,Math.sin(f)*(a+.13),-f,0,0)}const l=o+.04+c+.1;t.cyl("roof","#5f8a7a",a+.34,a+.42,.16,0,l+.08,0,8),t.cone("roof","#4f7f70",a+.42,.36,0,l+.16+.18,0,8),t.cyl("satin","#f4eedf",.14,.16,.1,0,l+.56,0,8),t.cone("roof","#3f6c5f",.3,.3,0,l+.76,0,8),t.ball("gold","#e6c078",.045,0,l+.93,0,1,1.2,1,10,8),t.box("gold","#e6c078",.022,.2,.022,0,l+1.06,0),t.box("satin","#7b3fa0",.16,.085,.012,.09,l+1.13,0),t.box("satin","#3fae7a",.05,.085,.013,.09,l+1.13,0),t.cyl("iron","#1f2a24",.012,.012,.26,0,l-.12,0,6),t.cyl("iron","#1f2a24",.12,.06,.05,0,l-.25,0,10),Ke(t,n,0,l-.315,0,{size:.07,color:"#ffd596",halo:1.15,light:1.8,dist:4.2,mul:2.2});for(let u=0;u<8;u++){const f=u/8*Math.PI*2+Math.PI/8;t.box("iron","#1f2a24",.012,.06,.012,Math.cos(f)*(a+.02),l-.03,Math.sin(f)*(a+.02)),Ke(t,n,Math.cos(f)*(a+.02),l-.07,Math.sin(f)*(a+.02),{size:.026,color:"#ffd692",halo:.55})}t.pop(),ii(t,n,11.25,2.95,{yBase:s,h:.94,globes:3,glowSize:.05,light:1.5,dist:4}),ii(t,n,13.2,-1.15,{yBase:s,h:.94,globes:3,glowSize:.05}),pn(t,n,11.42,1.25,Math.PI/2,{yBase:s,color:"#2f4a3c"}),pn(t,n,13.2,.45,-Math.PI/2,{yBase:s,color:"#5b3a2f"}),pn(t,n,11.42,-.15,Math.PI/2,{yBase:s,color:"#2f4a3c"});const h=n.plantings;h.push({type:"oak",x:12.1,z:2.55,s:.82,moss:!0}),h.push({type:"magnolia",x:11.5,z:-.95,s:.66}),h.push({type:"palm",x:13.22,z:2.42,s:.7}),h.push({type:"palm",x:11.42,z:.55,s:.62}),h.push({type:"myrtle",x:13.25,z:1.85,s:.62}),h.push({type:"flowerBed",x:12.75,z:3,w:.8,d:.24,seed:311}),h.push({type:"flowerBed",x:11.55,z:2.05,w:.5,d:.26,seed:422}),h.push({type:"flowerBed",x:13.25,z:.85,w:.3,d:.5,seed:733});for(const[u,f]of[[11.6,2.72],[13.15,2.7],[13.3,-.45],[11.45,-1.2]])h.push({type:"bush",x:u,z:f,s:.34,color:"#3f6f45"});Si(t,n,10.99,-1.42,10.99,.5,{yBase:s,h:.3}),Si(t,n,10.99,1.3,10.99,3.08,{yBase:s,h:.3}),Cs(t,n,10.99,.5,{yBase:s,h:.35,s:.13,lamp:!1}),Cs(t,n,10.99,1.3,{yBase:s,h:.35,s:.13,lamp:!1}),t.box("matte","#c7bba6",.1,.02,.8,11.1,s+.01,.9),n.gazebo={x:e,z:i,y:s},Mn(n,{id:"gazebo",label:"The Gazebo",hint:"Sunday afternoon brass in the park",x:e,y:.7,z:i,radius:.62})}function E2(n,t){const e=n.builder,i=.088,s=12.55,a=-7.55;Ze(n,"grass",12.27,-7.55,2.42,2.92,i,0,2),Ze(n,"gravel",11.36,-7.55,.62,2.94,i+.004,0,1.1),Ze(n,"gravel",11.7,-7.55,.7,.44,i+.004,0,1.1),t(n,s,a,-Math.PI/2),[[-8.72,"#cfc5b2"],[-8.34,"#bdb4a2"],[-8.02,"#d6ccb9"],[-7.02,"#c2b8a5"],[-6.66,"#d2c8b5"],[-6.3,"#b9b09d"]].forEach(([c,l],h)=>{const u=11.3+h%2*.12+(h===2?.17:0),f=Math.PI/2;e.push(u,i,c,f);const m=.24+h%3*.05,p=.15+h%2*.03;e.box("matte","#b3a894",p+.04,.05,.16,0,.025,0),e.box("matte",l,p,m,.055,0,.05+m/2,0),e.cyl("matte",l,p/2,p/2,.055,0,.05+m,0,12,0,Math.PI/2,0),e.box("satin",Xe(l,-.35),.022,.035,.008,0,.045,.03),e.box("satin",Xe(l,-.35),.022,.032,.008,0,.06,.03),e.box("satin",Xe(l,-.3),.045,.012,.008,0,.065,.031),e.pop()}),e.box("matte","#cfc6b4",.56,.4,.36,12.1,i+.2,-8.62),e.box("satin","#b8ae9b",.62,.06,.42,12.1,i+.43,-8.62),e.box("roof","#59606a",.6,.09,.4,12.1,i+.5,-8.62),e.box("iron","#2a2a2a",.2,.14,.03,12.1,i+.22,-8.43),Si(e,n,11,-9,11,-7.86,{yBase:i,h:.28,spacing:.14}),Si(e,n,11,-7.24,11,-6.1,{yBase:i,h:.28,spacing:.14}),Cs(e,n,11,-7.86,{yBase:i,h:.33,s:.13,lamp:!0,size:.04}),Cs(e,n,11,-7.24,{yBase:i,h:.33,s:.13,lamp:!0,size:.04}),e.box("matte","#bfb5a2",2.5,.28,.1,12.27,i+.14,-9.02);for(let c=0;c<22;c++)e.box("iron","#232421",.018,.14,.018,11.08+c*.113,i+.35,-9.02);ii(e,n,11.14,-6.38,{yBase:i,h:.88,globes:1,glowSize:.048});const r=n.plantings;r.push({type:"cypress",x:13.38,z:-8.7,s:.92}),r.push({type:"cypress",x:13.36,z:-6.35,s:.8}),r.push({type:"magnolia",x:12.72,z:-8.64,s:.64}),r.push({type:"myrtle",x:11.42,z:-8.9,s:.62}),r.push({type:"myrtle",x:11.55,z:-6.4,s:.55}),r.push({type:"flowerBed",x:12.85,z:-6.42,w:.62,d:.26,seed:808}),r.push({type:"flowerBed",x:11.26,z:-7.02,w:.24,d:.4,seed:909}),r.push({type:"flowerBed",x:11.26,z:-8.12,w:.24,d:.4,seed:101});for(const[c,l]of[[13.25,-8.05],[12.95,-6.6],[11.22,-8.95],[12.35,-9]])r.push({type:"bush",x:c,z:l,s:.3,color:"#3c6a4c"});n.chapel={x:s,z:a,gateZ:-7.55},Mn(n,{id:"chapel",label:"St. Mary's Little Chapel",hint:"Ring the little bell for a blessing",x:12.05,y:.72,z:a,radius:.55})}function A2(n){const t=n.builder,e=.09;n.courtyards.forEach((i,s)=>{const{cx:a,cz:o,w:r,d:c}=i,l=new ze(500+s*17);Ze(n,"grass",a,o,r-.04,c-.14,e,0,1.9),Ze(n,"brick",a,o,.44,c-.1,e+.004,0,1.3),Ze(n,"brick",a,o,r-.1,.44,e+.004,0,1.3);const h=a-.82,u=o-.62;{const x=new on(.52,24),g=x.attributes.uv;for(let d=0;d<g.count;d++)g.setXY(d,g.getX(d)*.9,g.getY(d)*.9);x.rotateX(-Math.PI/2),x.translate(h,e+.009,u),n.groundQuads.brick.push(x)}Ze(n,"brick",h+.42,u,.86,.36,e+.006,0,1.3),t.push(h,e+.01,u,0),t.cyl("matte","#c8bda8",.46,.5,.05,0,.025,0,16),t.cyl("matte","#d6ccb8",.42,.45,.12,0,.08,0,16),t.cyl("satin","#e9e0cd",.38,.38,.035,0,.15,0,16),t.cyl("satin","#3f7f97",.35,.35,.02,0,.165,0,16),t.cyl("matte","#cfc5b1",.07,.1,.26,0,.28,0,10),t.cyl("matte","#ddd3c0",.25,.1,.075,0,.42,0,16),t.cyl("satin","#4f93aa",.22,.22,.018,0,.455,0,16),t.cyl("matte","#d6ccb8",.035,.05,.16,0,.53,0,8),t.ball("satin","#8fc3d1",.055,0,.63,0,1,1.15,1,10,8);for(let x=0;x<6;x++){const g=x/6*Math.PI*2;for(let d=0;d<4;d++){const v=(d+1)/5,M=.06+v*.24,y=.66+Math.sin(v*Math.PI)*.13-v*.22;t.ball("satin","#bfe3ee",.017,Math.cos(g)*M,y,Math.sin(g)*M,1,1.4,1,6,4)}}t.pop();for(let x=0;x<2;x++){const g=o-.72+x*1.25,d=o+.3-x*1.25,v=a-r/2+.26,M=a+r/2-.26,y=1.26+x*.08,A=1.2,R=7;for(let E=0;E<=R;E++){const I=E/R,b=v+(M-v)*I,_=g+(d-g)*I,w=y+(A-y)*I-Math.sin(I*Math.PI)*.16;if(E===0&&t.ball("iron","#22201f",.03,b,w,_),Ke(t,n,b,w-.02,_,{size:.024,color:E%2?"#ffd692":"#ffe0b0",halo:.6,mul:2.1}),E<R){const P=(E+.5)/R,U=v+(M-v)*P,C=g+(d-g)*P,D=y+(A-y)*P-Math.sin(P*Math.PI)*.16-.02;t.ball("iron","#22201f",.012,U,D,C,1,1,1,5,4)}}}pn(t,n,a+.62,o+.82,Math.PI*.82,{yBase:e+.006,color:"#35574a",len:.6}),pn(t,n,a-.6,o+.98,Math.PI,{yBase:e+.006,color:"#6a4634",len:.56});const f=a+.66,m=o-.2;Ch(t,n,f,m,e+.004,{top:"#f1e8d4",rim:"#2f5d53",r:.16,h:.27}),t.cyl("satin","#9fd0dc",.045,.035,.12,f+.04,e+.33,m-.02,10),Ph(t,n,f-.26,m+.06,Math.PI/2-.2,e+.004,"#7b3fa0"),t.cyl("satin","#d8c7a6",.1,.12,.03,a+.66,e+.015,m-.34,12),t.cylB("satin","#e8dcc2",.018,.022,.8,a+.66,e+.03,m-.34,8),t.cone("satin","#8a5a9e",.5,.22,a+.66,e+.93,m-.34,10),t.cone("satin","#f3e6c8",.5,.225,a+.66,e+.925,m-.34,10,0,Math.PI,0);const p=n.plantings;p.push({type:"banana",x:a+r/2-.45,z:o-.95,s:.9}),p.push({type:"palm",x:a-r/2+.5,z:o+.9,s:.68}),p.push({type:"myrtle",x:a+.15,z:o-.95,s:.7}),p.push({type:"flowerBed",x:a-.9,z:o+.62,w:.8,d:.26,seed:1200+s*7}),p.push({type:"flowerBed",x:a+1.1,z:o+.5,w:.44,d:.3,seed:1300+s*7});for(const[x,g]of[[a-1.3,o-.98],[a-.42,o+.3],[a+1.32,o+1],[a-1.45,o+.02]])p.push({type:"bush",x,z:g,s:l.range(.3,.4),color:l.pick(["#3f6f45","#4a7a4a","#355f44"])});Ke(t,n,a-.18,e+.78,o-1.18,{size:.034,color:"#ffd696",halo:.7}),t.box("iron","#26221f",.022,.02,.1,a-.18,e+.83,o-1.12),t.box("iron","#26221f",.03,.1,.03,a-.18,e+.9,o-1.24)})}function R2(n){const t=n.builder,e=fe.waterY+.06,i="#7b5a3c",s="#5f452e",a="#93704c",o=.1;for(let r=-13.42;r<-11;r+=.12)t.box("matte",Math.round((r+13.42)/.12)%3===0?s:i,.105,.035,.36,r+.05,o,-8.98);for(let r=-6.85;r<-6.1;r+=.12)t.box("matte",Math.round((r+6.85)/.12)%3===0?s:a,.62,.035,.105,-11.36,o,r+.05);for(const r of[-11.62,-11.1])for(const c of[-6.3,-6.72])t.cylB("matte",s,.032,.038,.5,r,-.4,c,8),t.cyl("satin","#2a2622",.042,.042,.03,r,.14,c,8);t.box("matte",a,.04,.04,.62,-11.65,.24,-6.5);for(const r of[-6.2,-6.5,-6.8])t.box("matte",s,.04,.2,.04,-11.65,.14,r);for(const r of[-9.17,-8.79])t.box("matte",a,2.46,.04,.04,-12.24,.25,r);for(const r of[-13.4,-12.24,-11.08])for(const c of[-9.17,-8.79])t.box("matte",s,.045,.26,.045,r,.12,c);ii(t,n,-11.12,-6.02,{yBase:.1,h:.86,globes:1,glowSize:.046,light:1.3,dist:3.4}),pn(t,n,-11.08,-7.25,Math.PI/2,{yBase:.09,color:"#6a4634",len:.54}),n.plantings.push({type:"cypress",x:-13.25,z:-9.02,s:.86,knees:!0}),n.plantings.push({type:"cypress",x:-11.05,z:-9,s:.72,knees:!0}),n.bayou={cx:-12.22,cz:-7.42,y:e,rx:.62,rz:1.3},Mn(n,{id:"gator",label:"Nibbles the Bayou Gator",hint:"He only bites tourists (gently)",x:-12.1,y:e+.12,z:-7.3,radius:.5})}function C2(n){const t=n.builder,e=.03,i=[];for(const f of[-12.15,-4.05,-1.75,1.75,8.45,11.25,12.45]){const m=dn(f)-.8;pn(t,n,f,m,.03*Math.sin(f*1.7),{yBase:e,color:f%2<1?"#2f4a3c":"#5a3a2c",len:.68}),i.push({x:f,z:m,ry:.03*Math.sin(f*1.7),y:e})}const s=[-12.9,-10.4,-8.1,-5.1,-3.05,-.9,2.6,3.9,8.5,10.7,12.6];for(const f of s){const m=dn(f)-.42;ii(t,n,f,m,{yBase:e,h:.98,globes:3,glowSize:.055,light:f===-.9||f===8.5||f===-10.4?1.7:0,dist:4.6})}const a=dn(0)-.1,o="#7a5a3e",r="#5d4530",c="#8f6c4a";for(let f=a;f<a+1.5;f+=.11)t.box("matte",Math.round((f-a)/.11)%3===0?r:o,1.5,.035,.1,0,e+.005,f+.05);for(const f of[-.66,.66])for(const m of[a+.25,a+.85,a+1.42])t.cylB("matte",r,.04,.046,.9,f,-.5,m,8),t.cyl("satin","#26231f",.05,.05,.035,f,e+.13,m,8);for(const f of[-.66,.66]){t.box("matte",c,.04,.04,1.24,f,e+.2,a+.84);for(const m of[a+.25,a+.85,a+1.42])t.box("matte",r,.045,.16,.045,f,e+.125,m)}t.box("matte","#c9bea9",1.36,.035,.18,0,e+.02,a-.1),t.box("matte","#f1e7d2",.4,.44,.3,1.15,e+.22,a-.14),t.push(1.15,e+.47,a-.14),t.box("roof","#4d5560",.5,.05,.4,0,0,0),t.cone("roof","#4d5560",.33,.18,0,.11,0,4,Math.PI/4),t.pop(),ui(n,t,{x:0,y:.1,z:a+.03,text:"STEAMBOAT LANDING",w:.96,h:.15,bg:"#2a3a4c",fg:"#f2dfb4",border:"#d9bb80",font:"700 52px Georgia, serif"});for(const f of[-.46,.46])t.box("iron","#222e28",.03,.42,.03,f,e+.24,a+0);for(const f of[-.68,.68])t.cylB("iron","#1e2421",.022,.03,.56,f,e+.04,a+1.4,8),Ke(t,n,f,e+.66,a+1.4,{size:.042,color:"#ffd692",halo:.85});const l=.17,h=.26;let u=null;for(let f=-13.1;f<=13.1;f+=1.18){if(Math.abs(f)<.85){u=null;continue}const m=dn(f)-.13;if(t.cylB("iron","#262b28",.028,.038,h,f,e,m,8),t.ball("iron","#2f3531",.042,f,e+h+.015,m,1,.8,1,8,6),u){const p=f-u.x,x=m-u.z,g=Math.hypot(p,x);g<1.5&&(t.push((f+u.x)/2,e+l,(m+u.z)/2,Math.atan2(-x,p)),t.box("iron","#2b302d",g,.018,.018,0,0,0),t.box("iron","#2b302d",g,.014,.014,0,.07,0),t.pop())}u={x:f,z:m}}for(const f of[-11.2,-6.9,3.6,9.4,12.2]){const m=dn(f)-.32;t.cyl("iron","#232825",.055,.07,.11,f,e+.055,m,10),t.cyl("iron","#2c322e",.08,.08,.028,f,e+.12,m,10)}n.promenade={benches:i,lampX:s}}function P2(n,t){S2(n),w2(n),T2(n),E2(n,t),A2(n),R2(n),C2(n)}let pr=null;function D2(){return pr||(pr=new Ne({vertexColors:!0,roughness:.84,metalness:0,flatShading:!0})),pr}const Dh=["#3f5f3c","#4a6c40","#567a48","#39573a","#60854c","#446646"],L2=["#2f5240","#375e47","#2a4938","#3f6a4f","#274435"];function Gi(n,t,e,i,s,a,o,r,c,l,h=7){const u=a-i,f=o,m=r-s,p=Math.hypot(u,f,m),x=new wt(l,c,p,h),g=Math.atan2(Math.hypot(u,m),f),d=Math.atan2(u,m);return n.add("nature",x,e,(i+a)/2,o/2,(s+r)/2,g,d,0),p}function fl(n,t,e,i,s,a=3){for(let o=0;o<a;o++){const r=t.range(.18,.4),c=new wt(.006,.028,r,4,1,!0);n.add("nature",c,o%2?"#a7b396":"#8e9b84",e+t.range(-.08,.08),i-r/2,s+t.range(-.08,.08),t.range(-.12,.12),t.range(0,Zt),t.range(-.12,.12))}}function dl(n,t,e,i){const s=["#5c4b3d","#665444","#54453a"][t.int(0,2)],a=t.range(.78,.95)*e;Gi(n,t,s,0,-.05,t.range(-.06,.06),a*.62,t.range(-.05,.05),.1*e,.075*e,8),n.cone("nature",Xe(s,-.1),.17*e,.16*e,0,.03,0,8);const o=4+(t.chance(.5)?1:0),r=[];for(let h=0;h<o;h++){const u=h/o*Zt+t.range(-.35,.35),f=t.range(.36,.58)*e,m=a*t.range(.92,1.18),p=Math.cos(u)*f,x=Math.sin(u)*f,g=Math.cos(u)*.06*e;Gi(n,t,Xe(s,.04),g,a*.58,p,m,x,.055*e,.035*e,6),r.push([p,m,x]);const d=u+t.range(.4,.9)*t.sign(),v=f*1.15;Gi(n,t,s,p*.7,a*.8,Math.cos(d)*v,m+t.range(-.05,.12)*e,Math.sin(d)*v,.032*e,.02*e,5)}const c=[],l=8+t.int(0,3);for(let h=0;h<l;h++){const u=h/l*Zt+t.range(-.3,.3),f=h===0?0:t.range(.3,.66)*e,m=Math.cos(u)*f,p=Math.sin(u)*f,x=a*.98+(h===0?.22*e:t.range(-.12,.2)*e)+(f<.35?.08*e:0),g=t.range(.34,.5)*e*(h===0?1.12:1),d=new Tt(t.pick(Dh));d.offsetHSL(t.range(-.02,.02),t.range(-.04,.05),t.range(-.03,.04)),n.add("nature",new wn(g,1),d,m,x,p,t.range(-.3,.3),t.range(0,Zt),t.range(-.3,.3),1.2,t.range(.62,.82),1.2),c.push([m,x,p,g])}for(let h=0;h<4;h++){const[u,f,m,p]=t.pick(c);n.add("nature",new wn(p*.7,0),"#334c35",u*1.06,f-p*.55,m*1.06,0,t.range(0,Zt),0,1.15,.55,1.15)}if(i){for(const[h,u,f]of r)fl(n,t,h*1.05,u-.02,f*1.05,3);for(let h=0;h<4;h++){const[u,f,m,p]=t.pick(c);fl(n,t,u*1.15,f-p*.35,m*1.15,2)}}}function I2(n,t,e){const i=1.05*e;n.cone("nature","#4b3a2d",.12*e,.16*e,0,.04,0,7),Gi(n,t,"#4a3a2e",0,-.04,t.range(-.03,.03),i*.55,t.range(-.03,.03),.07*e,.05*e,7);const s=i*.82,a=[],o=6+t.int(0,2);for(let c=0;c<o;c++){const l=c/o*Zt+t.range(-.3,.3),h=c===0?0:t.range(.22,.4)*e,u=s+(c===0?.26*e:t.range(-.28,.16)*e),f=t.range(.3,.4)*e,m=new Tt(t.pick(L2));m.offsetHSL(t.range(-.015,.02),t.range(-.03,.06),t.range(-.02,.05));const p=Math.cos(l)*h,x=Math.sin(l)*h;n.add("nature",new wn(f,1),m,p,u,x,0,t.range(0,Zt),0,1,1.25,1),a.push([p,u,x,f])}const r=7+t.int(0,4);for(let c=0;c<r;c++){const[l,h,u,f]=t.pick(a),m=t.range(0,Zt),p=t.range(.15,.95),x=l+Math.cos(m)*Math.cos(p)*f*.95,g=u+Math.sin(m)*Math.cos(p)*f*.95,d=h+Math.sin(p)*f*1.1;n.ball("nature",c%3===0?"#fff6e2":"#f7e9d2",.065*e,x,d,g,1,.8,1,7,5);for(let v=0;v<4;v++){const M=v/4*Zt+t.f();n.ball("nature","#fff1dc",.04*e,x+Math.cos(M)*.055*e,d-.01,g+Math.sin(M)*.055*e,1,.5,1,6,4)}}for(let c=0;c<9;c++){const l=t.range(0,Zt),h=t.range(.34,.5)*e;n.add("nature",new wn(.11*e,0),t.pick(["#3f7350","#4d8458","#356348"]),Math.cos(l)*h,s+t.range(-.25,.2)*e,Math.sin(l)*h,0,l,.4,1.5,.35,.8)}}function U2(n,t,e){const i=t.range(1.35,1.65)*e,s=9,a=t.range(-.18,.18)*e,o=t.range(-.14,.14)*e;let r=0,c=0,l=-.05;for(let p=0;p<s;p++){const x=(p+1)/s,g=a*x*x,d=o*x*x,v=i*x,M=(.058-x*.03)*e,y=(.058-(x+1/s)*.03)*e;Gi(n,t,p%2?"#8b7357":"#7a634a",r,l,g,v-l,d,M,Math.max(.02,y),7),r=g,c=d,l=v}const h=r,u=l,f=c;n.ball("nature","#6c5a40",.07*e,h,u,f,1,.8,1,7,5);const m=10;for(let p=0;p<m;p++){const x=p/m*Zt+t.range(-.2,.2),g=t.range(.85,1.15)*e,d=p%3===0?t.range(.35,.65):t.range(-.25,.2),v=new Tt(t.pick(["#4f7d4a","#5f8f55","#466f46","#6b9a58"]));p%4===3&&v.offsetHSL(0,-.1,.05);const M=new qt(.5,7,4);n.add("nature",M,v,h+Math.sin(x)*.3*g,u+d*.28*g,f+Math.cos(x)*.3*g,d-.35,x,0,.2*g,.035*g+.02,.8*g),n.add("nature",M,v,h+Math.sin(x)*.62*g,u+(d*.45-.36)*g,f+Math.cos(x)*.62*g,d-.95,x,0,.14*g,.03*g+.02,.48*g)}for(let p=0;p<3;p++){const x=p/3*Zt+.5;n.ball("nature","#6b4a2c",.05*e,h+Math.cos(x)*.06,u-.07*e,f+Math.sin(x)*.06,1,1,1,6,5)}}function N2(n,t,e,i){const s="#6e5847";n.cone("nature","#64503f",.2*e,.42*e,0,.16*e,0,8),Gi(n,t,s,0,.1,0,1.15*e,0,.1*e,.04*e,8);const a=5;for(let o=0;o<a;o++){const r=o/(a-1),c=(.95+r*.95)*e,l=(.3-r*.2)*e+.05,h=new Tt(o%2?"#4a6a48":"#587c54");h.offsetHSL(0,t.range(-.04,.04),t.range(-.03,.03)),n.add("nature",new wn(.5,1),h,t.range(-.04,.04),c,t.range(-.04,.04),t.range(-.2,.2),t.range(0,Zt),t.range(-.2,.2),l*1.9,l*1.5,l*1.9)}for(let o=0;o<4;o++){const r=t.range(0,Zt),c=t.range(.2,.34)*e;n.add("nature",new wn(.5,0),t.pick(["#41613f","#4f7350"]),Math.cos(r)*c,t.range(.9,1.3)*e,Math.sin(r)*c,0,0,0,.5*e,.36*e,.5*e)}if(i)for(let o=0;o<8;o++){const r=t.range(0,Zt),c=t.range(.16,.36)*e,l=t.range(.08,.2)*e;n.cyl("nature","#6a5847",.014,.045,l,Math.cos(r)*c,l/2-.01,Math.sin(r)*c,6)}}function F2(n,t,e){const i=3+(t.chance(.5)?1:0),s=[];for(let o=0;o<i;o++){const r=o/i*Zt+t.range(-.4,.4),c=t.range(.14,.3)*e,l=t.range(.72,.95)*e,h=Math.cos(r)*c,u=Math.sin(r)*c;Gi(n,t,o%2?"#9a7c64":"#8c6e58",0,-.04,h,l,u,.036*e,.022*e,6),s.push([h,l,u])}const a=["#e87ba6","#f3a3c4","#d95c8f","#f7bcd6","#c94a80"];for(const[o,r,c]of s){for(let l=0;l<5;l++){const h=new Tt(t.pick(a));n.add("nature",new wn(t.range(.11,.17)*e,1),h,o+t.range(-.16,.16)*e,r+t.range(-.06,.16)*e,c+t.range(-.16,.16)*e,0,t.range(0,Zt),0,1.1,.85,1.1)}n.add("nature",new wn(.12*e,0),"#4a6e42",o,r-.12*e,c,0,0,0,1.2,.6,1.2)}}function O2(n,t,e){n.cyl("nature","#7c9a5a",.075*e,.1*e,.55*e,0,.27*e,0,7);const i=7;for(let s=0;s<i;s++){const a=s/i*Zt+t.range(-.3,.3),o=t.range(.85,1.2)*e,r=t.range(-.1,.75),c=new Tt(t.pick(["#5c9a4a","#6fae55","#4f8a44","#7ab85c"]));s===2&&c.offsetHSL(0,-.15,.06);const l=new qt(.5,7,4);n.add("nature",l,c,Math.sin(a)*.3*o,(.52+r*.35)*e,Math.cos(a)*.3*o,r-.2,a,0,.3*o,.035,.82*o),n.add("nature",l,c,Math.sin(a)*.62*o,(.52+r*.35-.2)*e,Math.cos(a)*.62*o,r-.9,a,0,.24*o,.03,.44*o),n.box("nature",Xe(c,-.2),.016,.016,.6*o,Math.sin(a)*.3*o,(.52+r*.35-.02)*e,Math.cos(a)*.3*o,-a,-r+.2,0)}for(let s=0;s<4;s++){const a=s/4*Zt;n.ball("nature","#f0cf5a",.03*e,Math.sin(a)*.05,.37*e-s*.03,Math.cos(a)*.05,1,1.8,1,6,4)}}function z2(n,t,e,i){const s=new Tt(i||t.pick(Dh));for(let a=0;a<4;a++){const o=a/4*Zt+t.range(-.4,.4),r=a===0?0:t.range(.1,.17),c=s.clone().offsetHSL(t.range(-.02,.02),t.range(-.05,.05),t.range(-.04,.05));n.add("nature",new wn(.16+(a===0?.04:0),1),c,Math.cos(o)*r,.15+t.range(-.02,.04),Math.sin(o)*r,0,t.range(0,Zt),0,1.1,.85,1.1)}for(let a=0;a<4;a++){const o=t.range(0,Zt),r=t.range(.06,.2);n.ball("nature",t.pick(["#f4a3c0","#f6e2a0","#f2f0e6","#e98b6a"]),.026,Math.cos(o)*r,.29+t.range(-.05,.05),Math.sin(o)*r,1,1,1,6,4)}}const B2=[["#f26d7d","#ff9aa8","#f7d1d8","#ffe08a","#f4f0e2","#c98be0"],["#f6b93b","#f28e2b","#f7d794","#e55039","#f8c291","#f3a683"],["#b57edc","#d6a2e8","#f0e3ff","#f7a8c4","#fff3b0","#ff8fa8"],["#ff6b6b","#ffd166","#f7f3e8","#c084fc","#fb923c","#fde68a"]];function k2(n,t,e,i,s=0){n.box("nature","#5b4333",e,.05,i,0,.025,0);const a=Math.max(6,Math.round(e*i*95)),o=t.pick(B2);for(let r=0;r<4;r++){const c=t.range(-e*.32,e*.32),l=t.range(-i*.25,i*.25);n.add("nature",new wn(.5,0),t.pick(["#4a7a44","#3f6d3e","#588a4e"]),c,.06,l,0,t.range(0,Zt),0,Math.min(e*.5,.42),.18,Math.min(i*.5,.3))}for(let r=0;r<a;r++){const c=t.range(-e/2+.04,e/2-.04),l=t.range(-i/2+.04,i/2-.04),h=t.range(.09,.2);n.cyl("nature",r%3?"#4f7f45":"#5f9450",.007,.009,h,c,.04+h/2,l,4);const u=new Tt(t.pick(o));u.offsetHSL(t.range(-.02,.02),t.range(-.08,.08),t.range(-.05,.05));const f=t.range(.026,.042);n.ball("nature",u,f,c,.045+h,l,1,t.range(.65,.95),1,6,4),r%4===0&&n.ball("nature","#ffe9a8",f*.42,c,.045+h+f*.45,l,1,.6,1,5,3)}for(let r=0;r<Math.max(2,Math.round(e*3));r++){const c=t.range(-e*.4,e*.4),l=t.range(-i*.3,i*.3),h=t.range(.24,.36);n.cyl("nature","#557f47",.008,.01,h,c,.04+h/2,l,4);const u=new Tt(t.pick(o));for(let f=0;f<4;f++)n.ball("nature",u,.026-f*.004,c,.04+h-f*.04,l,1,.9,1,5,3)}}const mr=.09;function G2(n){const t=n.scene,e=D2(),i=new ce;i.name="nature",t.add(i);const s=[],a=[];let o=0;for(const g of n.plantings){const d=new ze(9e3+o*131+Math.round((g.x+40)*57+(g.z+40)*113));if(o++,g.type==="flowerBed"){const I=new oa;k2(I,d,g.w??.8,g.d??.28);const b=new ce;I.merge({nature:e},b),b.position.set(g.x,(g.y??mr)+.01,g.z),b.name="flowerBed",i.add(b),a.push({x:g.x,z:g.z,w:g.w??.8,d:g.d??.28,y:(g.y??mr)+.3});continue}const v=new oa;let M=.018,y="tree";const A=g.s??.8;switch(g.type){case"oak":dl(v,d,A,g.moss??!0),M=.014;break;case"magnolia":I2(v,d,A),M=.012;break;case"palm":U2(v,d,A),M=.028,y="palm";break;case"cypress":N2(v,d,A,g.knees??!0),M=.012;break;case"myrtle":F2(v,d,A),M=.022,y="palm";break;case"banana":O2(v,d,A),M=.03,y="palm";break;case"bush":z2(v,d,A,g.color),M=.01;break;default:dl(v,d,A,!0)}const R=new ce;v.merge({nature:e},R);const E=g.y??mr;R.position.set(g.x,E,g.z),R.rotation.y=d.range(0,Zt),R.name="tree:"+g.type,i.add(R),s.push({obj:R,phase:d.range(0,Zt),amp:M,mode:y,speed:d.range(.75,1.15)})}const r=n.builder,c=fe.waterY+.06,l=new ze(4111);for(let g=0;g<12;g++){const d=l.range(-13,-11.45),v=l.range(-8.55,-6.2);if(Math.abs(d+12.22)<.2&&Math.abs(v+7.42)<.45)continue;const M=l.range(.08,.15);if(r.cyl("satin","#3f7a4a",M,M,.016,d,c+.012,v,10,0,0,0),g%3===0){for(let y=0;y<5;y++){const A=y/5*Zt;r.ball("satin",g%2?"#f5a7c6":"#f8e2ee",.035,d+Math.cos(A)*.04,c+.05,v+Math.sin(A)*.04,1,.7,1,6,4)}r.ball("satin","#f7d24e",.026,d,c+.06,v,1,.8,1,6,4)}}for(let g=0;g<26;g++){const v=(g%2?-1:1)<0?l.range(-13.14,-12.92):l.range(-11.48,-11.3),M=l.range(-8.85,-6),y=l.range(.32,.62);r.cyl("matte",g%4===0?"#7a8a4a":"#557a48",.008,.014,y,v,c+y/2-.05,M,4,0,l.range(-.08,.08),l.range(-.08,.08)),g%5===0&&r.cyl("satin","#6b4a2c",.022,.022,.09,v,c+y-.02,M,6)}const h=new Le({color:15986146,side:Oe,transparent:!0,opacity:.92}),u=[];for(const g of n.birdFlocks){const d=new ze(700+g.seed*13);for(let v=0;v<g.count;v++){const M=new ce,y=new Xt(new Ee(.028,.14,5),h);y.rotation.x=Math.PI/2,M.add(y);const A=new Ie(.2,.075);A.translate(.1,0,0);const R=new Xt(A,h),E=new Xt(A,h);E.rotation.z=Math.PI,E.rotation.y=Math.PI,R.position.set(.01,.01,-.01),E.position.set(-.01,.01,-.01),M.add(R,E);const I=g.size/.085;M.scale.setScalar(I*d.range(.8,1.2)),i.add(M),u.push({g:M,wl:R,wr:E,flock:g,phase:v/g.count*Zt+d.range(-.2,.2),rad:d.range(.72,1.12),yOff:d.range(-.55,.65),ySpd:d.range(.6,1.5),yPh:d.range(0,Zt),flap:d.range(7.5,10.5),spd:d.range(.86,1.16)})}}const f={cx:0,cy:3.4,cz:15.5,rx:10.5,rz:4,speed:.13,seed:11};{const g=new ze(1701);for(let d=0;d<9;d++){const v=new ce,M=new Xt(new Ee(.035,.18,5),h);M.rotation.x=Math.PI/2,v.add(M);const y=new Ie(.34,.1);y.translate(.17,0,0);const A=new Xt(y,h),R=new Xt(y,h);R.rotation.z=Math.PI,R.rotation.y=Math.PI,v.add(A,R),v.scale.setScalar(g.range(.85,1.3)),i.add(v),u.push({g:v,wl:A,wr:R,flock:f,phase:d/9*Zt+g.range(-.3,.3),rad:g.range(.6,1.1),yOff:g.range(-.5,.8),ySpd:g.range(.3,.8),yPh:g.range(0,Zt),flap:g.range(4.5,6.5),spd:g.range(.8,1.2)})}}const m=[];if(a.length){const g=new Ie(.075,.062);g.translate(.038,0,0);const d=["#ffb703","#fb8500","#8ecae6","#ff7aa2","#c77dff","#f4e285"],v=new ze(888);for(let M=0;M<10;M++){const y=a[M%a.length],A=d[M%d.length],R=new Le({color:A,side:Oe,transparent:!0,opacity:.95}),E=new ce,I=new Xt(g,R),b=new Xt(g,R);b.rotation.y=Math.PI,E.add(I,b);const _=new Xt(new wt(.008,.008,.07,4),new Le({color:2761244}));_.rotation.x=Math.PI/2,E.add(_),i.add(E),m.push({g:E,wl:I,wr:b,ax:y.x,az:y.z,ay:y.y+.08,r:v.range(.25,.5),sp:v.range(1.6,3),ph:v.range(0,Zt),ph2:v.range(0,Zt),flap:v.range(16,22),scale:v.range(.9,1.3)})}}const p=H2(n,i);function x(g,d){const v=.6+.4*Math.sin(d*.37)+.25*Math.sin(d*.93+1.3);for(const M of s){const y=Math.sin(d*M.speed*1.25+M.phase)+.45*Math.sin(d*M.speed*2.7+M.phase*2.1),A=M.amp*(.55+.45*v);M.obj.rotation.z=y*A,M.obj.rotation.x=Math.cos(d*M.speed*.95+M.phase*1.7)*A*.6,M.mode==="palm"&&(M.obj.rotation.z+=Math.sin(d*M.speed*.5+M.phase)*M.amp*.5)}for(const M of u){const y=M.flock,A=M.phase+d*y.speed*M.spd,R=M.rad,E=y.cx+Math.cos(A)*y.rx*R+Math.sin(A*2.3+M.phase)*.3,I=y.cz+Math.sin(A)*y.rz*R,b=y.cy+M.yOff+Math.sin(d*M.ySpd+M.yPh)*.35;M.g.position.set(E,b,I);const _=-Math.sin(A)*y.rx,w=Math.cos(A)*y.rz;M.g.rotation.set(0,Math.atan2(_,w),Math.sin(d*.7+M.yPh)*.28);const P=Math.sin(d*M.flap+M.yPh)*.85;M.wl.rotation.z=P,M.wr.rotation.z=-P}for(const M of m){const y=d*M.sp+M.ph,A=M.ax+Math.cos(y)*M.r+Math.sin(y*2.1)*.1,R=M.az+Math.sin(y*1.3)*M.r*.7,E=M.ay+.12+Math.sin(d*2.3+M.ph2)*.1;M.g.position.set(A,E,R),M.g.rotation.set(0,-y+.6,Math.sin(d*3.1+M.ph2)*.2);const I=Math.sin(d*M.flap+M.ph)*1;M.wl.rotation.y=I,M.wr.rotation.y=-I,M.g.scale.setScalar(M.scale)}p.update(g,d)}return n.nature={group:i,update:x,gator:p,swayers:s},n.nature}function H2(n,t){const e=n.bayou||{cx:-12.22,cz:-7.42,y:fe.waterY+.06,rx:.45,rz:1.05},i=new ce;i.name="gator";const s=new Ne({vertexColors:!0,roughness:.78,metalness:.02,flatShading:!0}),a=new Le({color:16767050,toneMapped:!1}),o=new oa,r="#4f6a44",c="#3f5838",l="#68825a",h="#b9b98f";o.add("g",new Ee(.11,.5,7),r,0,.02,-.42,-Math.PI/2+.12,.25,0,1,1,.72),o.add("g",new Ee(.07,.34,6),c,.09,0,-.74,-Math.PI/2+.06,.75,0,1,1,.6),o.add("g",new qt(.19,9,7),r,0,.03,-.02,0,0,0,1,.62,1.85),o.add("g",new qt(.16,8,6),h,0,-.02,-.04,0,0,0,1.05,.4,1.8);for(let d=0;d<7;d++){const v=.24-d*.09,M=1-d*.07;for(const y of[-.06,.06])o.add("g",new Ee(.035*M,.075,4),c,y*M,.15-d*.004,v,.1,0,0)}for(const d of[-1,1])o.add("g",new qt(.06,6,5),c,d*.2,-.03,.12,0,0,d*.7,1.2,.6,1.6),o.add("g",new qt(.055,6,5),c,d*.21,-.03,-.2,0,0,d*.8,1.2,.6,1.5);o.add("g",new qt(.125,8,6),r,0,.05,.4,0,0,0,1,.66,1.25),o.add("g",new st(.14,.055,.34),r,0,.045,.64),o.add("g",new st(.15,.022,.3),l,0,.078,.63),o.add("g",new st(.125,.03,.32),h,0,.012,.64),o.ball("g",c,.025,-.04,.085,.82),o.ball("g",c,.025,.04,.085,.82),o.ball("g",c,.04,-.07,.128,.42),o.ball("g",c,.04,.07,.128,.42);for(let d=0;d<6;d++){const v=.5+d*.055;for(const M of[-1,1])o.add("g",new Ee(.013,.04,4),"#f4efd8",M*(.068-d*.004),.022,v,Math.PI,0,0)}const u=new ce;o.merge({g:s},u),i.add(u);const f=[];for(const d of[-1,1]){const v=new Xt(new qt(.026,8,6),a);v.position.set(d*.085,.13,.46),i.add(v),f.push(v)}const m=new ce,p=new oa;p.add("g",new st(.125,.028,.32),l,0,0,0),p.add("g",new qt(.1,8,6),r,0,0,-.14,0,0,0,.9,.3,1),p.merge({g:s},m),m.position.set(0,.03,.62),i.add(m),t.add(i);const x={t:0,excite:0,phase:1.2,blinkT:2};new z;function g(d,v){x.t+=d;let M=.11;if(x.excite>0){x.excite=Math.max(0,x.excite-d),M=.05+x.excite*1.2;const P=Math.min(1,x.excite);i.rotation.z=Math.sin(v*14)*.16*P,i.position.y+=Math.sin(v*18)*.05*P*d*12,m.rotation.x=-Math.pow(Math.abs(Math.sin(v*9)),2)*.55*P,i.scale.setScalar(1+.1*P*Math.abs(Math.sin(v*7)))}else i.rotation.z*=.88,m.rotation.x*=.9,i.scale.setScalar(1);x.phase+=d*(x.excite>0?2.2:1)*M*2.2;const y=x.phase,A=e.rx,R=e.rz,E=e.cx+Math.cos(y)*A,I=e.cz+Math.sin(y)*R,b=-Math.sin(y)*A,_=Math.cos(y)*R;if(i.position.set(E,e.y+.006+Math.sin(v*2.2)*.008,I),i.rotation.y=Math.atan2(b,_),i.rotation.z+=Math.sin(y)*.06,x.blinkT-=d,x.excite<=0){const P=(v*.045+.35)%1;let U=0;P>.82&&(U=Math.sin((P-.82)/.18*Math.PI)*.2),i.position.y-=U}u.rotation.y=Math.sin(v*3+y)*.07;const w=x.blinkT<.12?.15:1;for(const P of f)P.scale.y=w;x.blinkT<0&&(x.blinkT=2.4+Math.sin(v*1.3)*1.2)}return{root:i,update:g,react(){return x.excite=1.15,!0},get pos(){return i.position}}}const V2=["#c0392b","#2471a3","#1e8449","#8e44ad","#d68910","#e67e22","#2c3e50","#ad1457","#117a65","#d35400","#5b2c6f","#f0e6d2","#e8b4b8","#3d6e8f","#9fbf7e","#f2c14e","#7b3fa0","#2f8f6b"],W2=["#2c3e50","#34495e","#5d4037","#1b2631","#4e342e","#8a7a66","#1f3a5f","#d9d2c4","#23272e","#6b5a48"],X2=["#f1c7a1","#e3b08a","#c98f66","#a36f48","#80543a","#f6d7bd","#d8a37c"],q2=["#221a16","#3b2a1e","#6b4a2a","#b9b3a8","#d8d2c6","#15110f","#8a3b1e","#5a3b26"],Y2=["none","none","brim","cap","beret","sunhat","tophat","bandana"],Z2=["#f4ecda","#2f2a28","#7b3fa0","#2f8f6b","#d8a54a","#c0392b","#1f3a5a","#f3e6c0"],St=(n,t,e=0,i=0,s=0,a=0,o=0,r=0,c=1,l=1,h=1)=>[n,t,e||i||s||a||o||r||c!==1||l!==1||h!==1?Eo(e,i,s,a,o,r,c,l,h):null],ms=n=>new Tt(n);function Cn(n,t,e={}){const i=e.scale??n.range(1.06,1.24),s=e.coat??n.pick(V2),a=e.pants??n.pick(W2),o=e.skin??n.pick(X2),r=e.hair??n.pick(q2),c=e.hat??n.pick(Y2),l=e.hatColor??n.pick(Z2),h=e.dress??!1,u=new ce;u.name="person",u.scale.setScalar(i);const f=h?o:a,m=e.shoeColor??n.pick(["#2a2320","#efe8dc","#6b4a2f","#3a2a40"]),p=()=>Fe([St(new bi(.027,.1,3,6),f,0,-.07,0),St(new st(.052,.032,.088),m,0,-.142,.018)],t.fabric,"leg"),x=new ce,g=new ce;x.position.set(-.034,.155,0),g.position.set(.034,.155,0),x.add(p()),g.add(p());const d=h?Fe([St(new wt(.062,.1,.15,10),s,0,.155,0),St(new wt(.102,.108,.018,10),ms(s).multiplyScalar(.8),0,.085,0)],t.fabric,"skirt"):Fe([St(new wt(.064,.075,.07,8),s,0,.15,0)],t.fabric,"coatTail");u.add(x,g,d);const v=[St(new bi(.056,.1,4,8),s,0,.235,0,0,0,0,1.08,1,.82),St(new wt(.06,.062,.022,8),ms(s).multiplyScalar(.72),0,.2,0,0,0,0,1.08,1,.86)];if(!e.noBeads&&!h&&n.chance(.55)){const w=n.pick(["#7b3fa0","#3fae7a","#f2c14e"]);v.push(St(new he(.047,.013,5,12),w,0,.305,.006,Math.PI/2.1,0,0,1.08,1,1))}h&&v.push(St(new he(.048,.011,5,12),"#f4ecd8",0,.31,.008,Math.PI/2.1,0,0,1.08,1,1));const M=Fe(v,t.fabric,"torso");u.add(M);const y=e.sleeve??s,A=()=>Fe([St(new bi(.021,.085,3,6),y,0,-.058,0),St(new qt(.024,7,5),o,0,-.123,0)],t.fabric,"arm"),R=new ce,E=new ce;R.position.set(-.072,.3,0),E.position.set(.072,.3,0),R.add(A()),E.add(A()),u.add(R,E);const I=new ce;I.position.set(0,.335,0);const b=[St(new wt(.022,.026,.045,7),ms(o).multiplyScalar(.92),0,-.01,0),St(new qt(.056,10,8),o,0,.048,0,0,0,0,.95,1.04,.96),St(new qt(.014,5,4),ms(o).multiplyScalar(.88),0,.045,.052)];c!=="bandana"&&(b.push(St(new qt(.059,9,7),r,0,.062,-.01,0,0,0,1,.82,1.02)),n.chance(.35)&&!e.noLongHair&&b.push(St(new bi(.03,.06,2,6),r,0,.02,-.045))),n.chance(.22)&&b.push(St(new st(.075,.018,.02),"#1a1a22",0,.055,.045)),c==="brim"?(b.push(St(new wt(.085,.088,.012,12),l,0,.092,0)),b.push(St(new wt(.046,.052,.055,10),l,0,.12,0)),b.push(St(new wt(.053,.053,.014,10),ms(l).multiplyScalar(.6),0,.1,0))):c==="cap"?(b.push(St(new qt(.059,9,6,0,Zt,0,Math.PI/2),l,0,.07,0)),b.push(St(new st(.08,.012,.06),l,0,.075,.065))):c==="beret"?(b.push(St(new qt(.062,9,6),l,0,.098,-.004,.15,0,.15,1.12,.42,1.12)),b.push(St(new qt(.012,5,4),l,0,.128,0))):c==="sunhat"?(b.push(St(new wt(.115,.12,.01,14),l,0,.088,0)),b.push(St(new wt(.05,.06,.05,10),l,0,.112,0)),b.push(St(new wt(.0605,.0605,.016,10),"#c0392b",0,.098,0))):c==="tophat"?(b.push(St(new wt(.085,.085,.012,12),l,0,.09,0)),b.push(St(new wt(.046,.052,.11,10),l,0,.15,0)),b.push(St(new wt(.053,.053,.02,10),"#c9a25c",0,.1,0))):c==="bandana"&&(b.push(St(new qt(.0605,9,6),l,0,.06,-.012,0,0,0,1,.86,1.02)),b.push(St(new Ee(.03,.07,5),l,0,.02,-.07,-.6,0,0)));const _=Fe(b,t.skin,"head");return I.add(_),u.add(I),{g:u,scale:i,legL:x,legR:g,armL:R,armR:E,torso:M,head:I,coat:s,pants:a,skin:o,hair:r,hat:c,partCount:7}}function Ja(n,t,e,i,s,{legRot:a=-1.25,armL:o=-.7,armR:r=-.7,yaw:c=0,lean:l=0}={}){const h=n.scale;n.g.position.set(t,s-.155*h+.022,e),n.g.rotation.set(l,i,0),n.legL.rotation.set(a,0,.06),n.legR.rotation.set(a-.06,0,-.06),n.armL.rotation.set(o,0,.16),n.armR.rotation.set(r,0,-.16),n.head.rotation.set(0,c,0)}function $a(n,t,e,i,s,{armL:a=0,armR:o=0,armLz:r=.08,armRz:c=-.08}={}){n.g.position.set(t,s,e),n.g.rotation.set(0,i,0),n.armL.rotation.set(a,0,r),n.armR.rotation.set(o,0,c)}function Ce(n,t,e="prop"){return Fe(t,n.paint,e)}const Xi="#e6b95f",Ps="#f7dd9a",la="#a87a2e",pl="#d7dde2";function K2(n){return Ce(n,[St(new wt(.011,.014,.2,8),Xi,0,0,.02,Math.PI/2),St(new Ee(.05,.11,10,1,!0),Ps,0,.012,.19,Math.PI/2+.12),St(new he(.03,.008,5,10),la,0,.035,.02,0,0,0),St(new wt(.008,.008,.08,6),la,0,-.035,.02,Math.PI/2),St(new Ee(.04,.06,8,1,!0),Ps,0,-.02,0,Math.PI/2+.1)],"trumpet")}function j2(n){return Ce(n,[St(new wt(.012,.014,.26,7),Xi,0,0,.05,Math.PI/2),St(new Ee(.052,.12,10,1,!0),Ps,0,.015,.24,Math.PI/2+.15),St(new he(.048,.011,5,10),la,0,0,0,0,0,0),St(new wt(.007,.007,.3,5),pl,0,-.055,.16,Math.PI/2+.08),St(new wt(.007,.007,.3,5),pl,0,-.075,.16,Math.PI/2+.08)],"trombone")}function J2(n){return Ce(n,[St(new he(.105,.033,7,16),Xi,0,.275,0,Math.PI/2,0,.1,1,1,.92),St(new wt(.026,.026,.24,7),Xi,.115,.36,.02,0,0,-.35),St(new Ee(.095,.16,12,1,!0),Ps,.17,.5,.02,0,0,-.42),St(new Ee(.036,.08,8,1,!0),Ps,.05,.19,.1,Math.PI/2+.2),St(new wt(.01,.012,.16,6),la,0,.29,.09,Math.PI/2-.5)],"sousaphone")}function $2(n){return Ce(n,[St(new wt(.014,.02,.2,7),Xi,.02,.02,0,.75,0,.2),St(new he(.05,.02,6,10,Math.PI*1.1),la,.055,-.085,.065,Math.PI/2,0,Math.PI*.55,1,1,1.4),St(new Ee(.062,.13,10,1,!0),Ps,.02,-.075,.17,Math.PI/2-.45),St(new wt(.01,.013,.1,6),"#2b2b30",.02,.14,-.02,.6,0,.2)],"sax")}function Q2(n){return Ce(n,[St(new wt(.082,.082,.095,14),"#b23a48",0,0,0),St(new wt(.085,.085,.012,14),"#f5eedf",0,.048,0),St(new wt(.085,.085,.012,14),"#f5eedf",0,-.048,0),St(new he(.086,.008,5,16),Xi,0,.05,0,Math.PI/2),St(new he(.086,.008,5,16),Xi,0,-.05,0,Math.PI/2),St(new wt(.007,.007,.19,5),"#e8dcc0",-.06,.095,.03,0,0,.55),St(new wt(.007,.007,.19,5),"#e8dcc0",.06,.095,.03,0,0,-.55)],"snare")}function ml(n,t="#f2c14e",e=.17,i=.42){return Ce(n,[St(new wt(.009,.009,i,6),"#e8dcc0",0,i/2,0),St(new Ee(e,.075,12),t,0,i,0),St(new qt(.02,6,5),"#f7e2a0",0,i+.05,0),St(new he(e*.96,.008,4,14),ms(t).multiplyScalar(.72),0,i-.035,0,Math.PI/2)],"parasol")}function ps(n,t,e=!0){return new ra(n.map(([i,s])=>new z(i,t,s)),e)}function tx(n){const t=n.dynMats,e=new ze(20260),i=new ce;i.name="people",n.scene.add(i);const s=[],a=[],o=[],r=[],c={members:[],s:0,speed:.165,path:null,proxy:null,excite:0},l=_=>se(dn(_)-.55,5.35,6.45),h=_=>se(dn(_)-.82,5.08,6.2),u=[];for(let _=0;_<=12;_++){const w=-11.6+23.4*_/12;u.push([w,l(w)])}for(let _=12;_>=0;_--){const w=-11.6+23.4*_/12;u.push([w,Math.min(h(w),l(w)-.16)])}const f=ps(u,.034),m=ps([[-12.7,3.36],[12.7,3.36],[12.7,3.53],[-12.7,3.53]],.02),x=ps([[-9.7,-5.79],[9.7,-5.79],[9.7,-6.18],[9.7,-7.27],[-9.7,-7.27],[-9.7,-6.18]],.02),g=ps([[-2.15,2.92],[2.15,2.92],[2.15,2.74],[-2.15,2.74]],.094),d=ps([[-13.15,.55],[-13.15,-6.1],[-13.3,-6.1],[-13.3,.55]],.092,!0),v=(_,{s:w=e.range(0,_.length),speed:P=e.range(.34,.5),style:U={},stride:C=15.5}={})=>{const D=Cn(e,t,U);i.add(D.g);const F={Pp:D,path:_,s:w,speed:P,stride:C,ph:e.range(0,Zt),y:0,dir:new z,pos:new z,style:U};return s.push(F),F},M=[{dress:!0,hat:"sunhat",coat:"#e8a0a8",hatColor:"#f4e3bd",scale:1.12,noBeads:!0},{hat:"brim",coat:"#2c5d8f",pants:"#e5dcc6",scale:1.2,noBeads:!0},{dress:!0,hat:"sunhat",coat:"#3f8f7a",hatColor:"#f7eedb",scale:1.02,noBeads:!0},{hat:"cap",coat:"#c0392b",pants:"#34495e",scale:1.22,noBeads:!0},{dress:!0,hat:"beret",coat:"#e9a23b",hatColor:"#7b3fa0",scale:1.16,noBeads:!0}];for(let _=0;_<M.length;_++)v(f,{s:_/M.length*f.length+e.range(-.6,.6),speed:e.range(.3,.44),style:M[_]});for(let _=0;_<5;_++)v(m,{s:_/5*m.length+e.range(-.8,.8),speed:e.range(.38,.54),style:_===0?{scale:.82,hat:"cap",coat:"#f2c14e",pants:"#34495e"}:{}});for(let _=0;_<7;_++){const w=[{dress:!0,hat:"none",hatColor:"#7b3fa0",scale:1.15,coat:"#9b2d7a"},{hat:"brim",coat:"#3fae7a",pants:"#2c3e50",hatColor:"#241a2e"},{hat:"none",dress:!0,coat:"#f2c14e"},{hat:"cap",coat:"#7b3fa0",pants:"#1f3a5f"},{hat:"beret",coat:"#e76f51",pants:"#2c3e50",hatColor:"#2c3e50"},{hat:"sunhat",dress:!0,coat:"#58b6c9",hatColor:"#f8efd9"},{hat:"none",coat:"#e9c46a",pants:"#3d3d55"}];v(x,{s:_/7*x.length+e.range(-.5,.5),speed:e.range(.36,.52),style:w[_]})}v(g,{s:.4,speed:.3,style:{dress:!0,hat:"sunhat",coat:"#f4a6b8",hatColor:"#fff3dc",noBeads:!0}}),v(g,{s:g.length*.56,speed:.33,style:{hat:"brim",coat:"#3d6e8f",pants:"#e9dfc9",hatColor:"#e8d6b0",noBeads:!0}}),v(d,{s:2,speed:.3,style:{hat:"beret",coat:"#6b8f5a",pants:"#4e4238",hatColor:"#2f2a2a"}}),s.forEach((_,w)=>{if(w%4===1){const P=Ce(t,[St(new st(.06,.075,.03),e.pick(["#c0392b","#2f8f6b","#d68910","#7b3fa0","#f4ecd8"]),0,-.17,.01),St(new he(.022,.005,4,8,Math.PI),"#e8dcc0",0,-.128,.01)],"bag");_.Pp.armL.add(P)}if(w===0||w===4||w===11){const P=ml(t,e.pick(["#f2c14e","#e87a90","#7b3fa0","#3fae7a","#f4ecd8"]),.2,.45);P.position.set(.1,.26,.02),_.Pp.g.add(P),_.parasol=P,_.Pp.armR.rotation.set(-1.9,0,-.28),_.heldParasol=!0}});const y=(_,w,P,U,C={},D={})=>{const F=Cn(e,t,C);Ja(F,_,w,P,U,D),i.add(F.g);const j={Pp:F,ph:e.range(0,Zt),kind:D.kind||"idle",opts:D};return a.push(j),j};y(-1.36,2.24,Math.PI,.295,{hat:"sunhat",dress:!0,coat:"#f4b6c2",hatColor:"#fdf3df",scale:1.1,noBeads:!0},{legRot:-.95,kind:"chat",chat:0}),y(-1.14,2.24,Math.PI,.295,{hat:"brim",coat:"#3d6e8f",pants:"#e9dfc9",hatColor:"#e8d6b0",scale:1.18,noBeads:!0},{legRot:-.95,kind:"chat",chat:1}),y(1.36,1.34,0,.295,{dress:!0,coat:"#8f6bb0",hat:"beret",hatColor:"#2f2a32",scale:1.12,noBeads:!0},{legRot:-.95,kind:"read"}),y(-2.28,2.45,Math.PI/2,.295,{hat:"cap",coat:"#5b8a5a",pants:"#4e4238",scale:1.15},{legRot:-.95,kind:"idle"}),y(2.28,1.15,-Math.PI/2,.295,{dress:!0,coat:"#e9a23b",hat:"sunhat",hatColor:"#fff3dc",scale:1.08,noBeads:!0},{legRot:-.95,kind:"idle"});const A=n.promenade.benches,R=[{hat:"brim",coat:"#d8a54a",pants:"#34495e",scale:1.2,hatColor:"#3a2c1e"},{dress:!0,coat:"#e87a90",hat:"sunhat",hatColor:"#fdf3df",scale:1.1,noBeads:!0},{hat:"cap",coat:"#2f6f9f",pants:"#d9d2c4",scale:1.14},{dress:!0,coat:"#3fae9a",hat:"none",scale:1.1,noBeads:!0},{hat:"none",coat:"#c0392b",pants:"#2c3e50",scale:1.22},{hat:"brim",coat:"#f0e6d2",pants:"#5d4037",hatColor:"#7b3fa0",scale:1.16,skin:"#a36f48"},{dress:!0,coat:"#f2c14e",hat:"beret",hatColor:"#2f8f6b",scale:1.08,noBeads:!0}];if(A.forEach((_,w)=>{if(w===4)return;const P=y(_.x+e.range(-.08,.08),_.z-.01,_.ry+e.range(-.12,.12),.03+.205,R[w],{legRot:-.92,kind:w%3===0?"chat":w===2?"read":"idle",chat:w%2});P.promIdx=w,w===3&&(P.kind="feed")}),A[0]&&y(A[0].x+.15,A[0].z-.01,A[0].ry,.235,{scale:.82,hat:"cap",coat:"#e76f51",pants:"#3b4a5e",noBeads:!0},{legRot:-.9,kind:"idle"}),n.cafe){const _=n.cafe,w=[{hat:"brim",coat:"#f2c14e",pants:"#2c3e50",hatColor:"#2b2b2b",scale:1.16,noBeads:!0},{dress:!0,coat:"#e87a90",hat:"sunhat",hatColor:"#fdf3df",scale:1.06,noBeads:!0},{hat:"beret",coat:"#3d6e8f",pants:"#e9dfc9",hatColor:"#c0392b",scale:1.14,noBeads:!0},{dress:!0,coat:"#7b3fa0",hat:"none",scale:1.1,noBeads:!0},{hat:"none",coat:"#3fae7a",pants:"#34495e",scale:1.18,noBeads:!0},{hat:"sunhat",dress:!0,coat:"#f4ecd8",hatColor:"#f2c14e",scale:1.02,noBeads:!0},{hat:"cap",coat:"#c0392b",pants:"#1f3a5f",scale:1.2,noBeads:!0},{hat:"none",coat:"#e9a23b",pants:"#4e342e",scale:1.14,noBeads:!0,skin:"#80543a"},{dress:!0,coat:"#58b6c9",hat:"beret",hatColor:"#2f2a32",scale:1.05,noBeads:!0},{hat:"brim",coat:"#8e44ad",pants:"#d9d2c4",hatColor:"#e8d6b0",scale:1.18,noBeads:!0}],P=(_.y??.034)+.178;_.seats.forEach((H,lt)=>{if(_.seats.length-lt>9)return;const ot=y(H.x,H.z,H.ry,P,w[lt%w.length],{legRot:-1.28,kind:lt%3===0?"eat":"chatTable",chat:H.table});ot.cafe=!0});const U=new ra([new z(5.7,0,5.55),new z(4.95,0,5.75),new z(4.95,0,6.5),new z(5.9,0,6.75),new z(6.95,0,6.55),new z(7.05,0,5.8),new z(6.4,0,5.5)],!0),C=Cn(e,t,{coat:"#f6f1e4",pants:"#23262b",hat:"none",noBeads:!0,scale:1.14,hair:"#221a16"}),D=Ce(t,[St(new st(.095,.13,.02),"#1f6b4a",0,.19,.05)]);D.material=t.fabric,C.g.add(D);const F=Ce(t,[St(new wt(.085,.085,.012,12),"#2a2622",0,.07,.05),St(new wt(.03,.025,.045,8),"#f6f1e4",-.03,.098,.03),St(new qt(.026,6,5),"#e2b97e",.035,.1,.06,0,0,0,1,.7,1),St(new qt(.02,6,5),"#f7f1e2",0,.09,.08)],"tray");C.armR.add(F),C.armR.rotation.set(-2.25,0,-.25),i.add(C.g);const j={Pp:C,path:U,s:2.2,speed:.3,stride:14,ph:0,heldTray:!0};s.push(j)}if(n.market){const _=n.market,w=[{hat:"sunhat",dress:!0,coat:"#f2c14e",hatColor:"#fdf3df",scale:1.1,noBeads:!0,skin:"#a36f48"},{hat:"cap",coat:"#2f6f4f",pants:"#e9dfc9",scale:1.16,noBeads:!0},{hat:"bandana",hatColor:"#7b3fa0",dress:!0,coat:"#e76f51",scale:1.08,noBeads:!0,skin:"#80543a"},{hat:"brim",coat:"#c0392b",pants:"#2c3e50",hatColor:"#2b2b2b",scale:1.2,noBeads:!0}];_.stalls.forEach((U,C)=>{const D=Cn(e,t,w[C%4]);$a(D,U.x+(C%2?.12:-.1),5.3,0,.2,{}),i.add(D.g),o.push({Pp:D,ph:e.range(0,Zt),kind:"vendor"})});const P=ps([[-9.55,5.78],[-5.3,5.78],[-5.3,5.98],[-9.55,5.98]],.036);v(P,{s:1.2,speed:.26,style:{dress:!0,coat:"#58b6c9",hat:"sunhat",hatColor:"#fff3dc",scale:1.06,noBeads:!0}}),v(P,{s:5.4,speed:.3,style:{hat:"brim",coat:"#e9c46a",pants:"#5d4037",hatColor:"#3a2c1e",scale:1.18,noBeads:!0}})}{const _=n.fortuneSpot,w=Cn(e,t,{coat:"#5b2c8f",pants:"#3a1f5e",dress:!0,hat:"bandana",hatColor:"#e8c16c",scale:1.1,noBeads:!0,skin:"#80543a",hair:"#15110f"});Ja(w,_.x+.02,_.z-.27,0,.28,{legRot:-1.2,armL:-1.05,armR:-1.15}),i.add(w.g);const P=Ce(t,[St(new wt(.05,.1,.11,9),"#d4a017",0,.285,-.005),St(new he(.1,.018,5,12),"#7b3fa0",0,.23,-.005,Math.PI/2),St(new Ee(.045,.09,7),"#e8c16c",0,.43,-.03,-.25,0,.25)],"shawl");P.material=t.fabric,w.g.add(P);const U={Pp:w,ph:1.3,kind:"fortune"};a.push(U);const C=new Xt(new qt(.03,8,6),new Le({color:14267391,transparent:!0,opacity:.75,toneMapped:!1}));C.position.set(_.x+.03,.47,_.z),i.add(C),U.orb=C;const D=Cn(e,t,{hat:"beret",coat:"#3f7f9a",pants:"#3a3430",hatColor:"#c0392b",scale:1.12,noBeads:!0,dress:!0});Ja(D,_.x-.4,_.z+.04,Math.PI/2,.25,{legRot:-1.15,armL:-.95,armR:-.95}),i.add(D.g);const F=Ce(t,[St(new wt(.085,.085,.02,10),"#6b4a2f",0,.27,0),St(new wt(.02,.03,.25,6),"#4e342e",0,.135,0)]);F.position.set(_.x-.4,.094,_.z+.04),i.add(F),n.peopleFortune=U,Mn(n,{id:"fortune",label:"Madame Laveau, Fortune Teller",hint:"Cross her palm with a doubloon",x:_.x+.02,y:.55,z:_.z+.02,radius:.42})}if(n.gazebo){const _=n.gazebo,w=_.y+.215,P=[{x:_.x-.35,z:_.z+.25,ry:.9,style:{dress:!0,coat:"#e87a90",hat:"sunhat",hatColor:"#fdf3df",scale:1.08,noBeads:!0}},{x:_.x+.32,z:_.z+.2,ry:-.8,style:{hat:"brim",coat:"#2f6f9f",pants:"#e5dcc6",scale:1.18,hatColor:"#e8d6b0",noBeads:!0}},{x:_.x+.05,z:_.z-.34,ry:.05,style:{dress:!0,coat:"#f2c14e",hat:"beret",hatColor:"#7b3fa0",scale:1.02,noBeads:!0}}];for(const D of P){const F=Cn(e,t,D.style);$a(F,D.x,D.z,D.ry,w,{armL:.05,armR:.05}),i.add(F.g),o.push({Pp:F,ph:e.range(0,Zt),kind:"sway"})}const U=Cn(e,t,{hat:"brim",coat:"#8e3b2f",pants:"#3a3a44",hatColor:"#2b2622",scale:1.16,noBeads:!0});$a(U,_.x-1.12,_.z-.55,Math.PI/2+.15,.092,{armL:-1.05,armR:-1.15}),U.armL.rotation.z=.35,U.armR.rotation.z=-.3,i.add(U.g);const C=Ce(t,[St(new qt(.075,8,6),"#c98a3e",0,0,0,0,0,.15,.95,1.15,.28),St(new qt(.055,8,6),"#c98a3e",0,.095,0,0,0,.15,.95,1.1,.28),St(new wt(.018,.022,.2,6),"#5b3a20",.03,.24,0,0,0,.15),St(new wt(.035,.035,.014,8),"#2a1410",0,.035,0,Math.PI/2,0,.15),St(new st(.03,.055,.014),"#3a2414",.05,.36,0)],"guitar");C.position.set(_.x-1.11,.4,_.z-.55),C.rotation.set(0,Math.PI/2+.15,.25),i.add(C),o.push({Pp:U,ph:.4,kind:"busker",guitar:C})}if(n.chapel){n.chapel;const _=Cn(e,t,{dress:!0,coat:"#2f2e3e",hat:"sunhat",hatColor:"#22212c",scale:1.1,noBeads:!0,hair:"#b9b3a8"});$a(_,11.55,-8,Math.PI,.092,{armL:-.75,armR:-.75}),i.add(_.g),o.push({Pp:_,ph:.9,kind:"mourner"});const w=Ce(t,[St(new Ee(.035,.1,6),"#f0d9a8",0,.05,0)]);w.material=t.fabric,w.position.set(11.55,.15,-8.02),i.add(w)}if(n.artistSpots){const _=[{hat:"beret",coat:"#c0392b",pants:"#2c3e50",hatColor:"#1e1a24",scale:1.14,noBeads:!0},{hat:"sunhat",dress:!0,coat:"#3f8f9a",hatColor:"#f8ecd2",scale:1.06,noBeads:!0,skin:"#c98f66"},{hat:"brim",coat:"#e9c46a",pants:"#4e342e",hatColor:"#5b3a2a",scale:1.16,noBeads:!0,skin:"#80543a"}];n.artistSpots.forEach((w,P)=>{const U=Cn(e,t,_[P%3]),C=w.y??.086,D=.24,F=-.26,j=w.x+D*Math.cos(w.ry)+F*Math.sin(w.ry),H=w.z-D*Math.sin(w.ry)+F*Math.cos(w.ry),lt=w.ry-.62;Ja(U,j,H,lt,C+.262,{legRot:-1.25,armL:-.95,armR:-1.2});const ot=Ce(t,[St(new wt(.07,.07,.012,10),"#b98a56",0,0,0,.25,0,0),St(new qt(.018,5,4),"#e74c3c",.03,.012,.02),St(new qt(.016,5,4),"#f1c40f",-.03,.012,.03),St(new qt(.016,5,4),"#2e86de",0,.012,-.035),St(new qt(.016,5,4),"#27ae60",-.04,.012,-.02),St(new qt(.015,5,4),"#f5f0e6",.045,.012,-.015)]);ot.position.set(-.1,.225,.11),ot.rotation.set(-.5,.3,0),U.g.add(ot);const _t=Ce(t,[St(new wt(.006,.008,.17,5),"#8a5a34",0,-.05,.03,.35,0,0),St(new Ee(.014,.04,6),P===1?"#f2c14e":"#e74c3c",0,-.128,.062,2.65,0,.1)]);U.armR.add(_t),U.armR.rotation.set(-1.15,0,-.25),i.add(U.g),r.push({Pp:U,ph:e.range(0,Zt),sp:e.range(1.5,2.4)})}),Mn(n,{id:"artists",label:"Plein-Air Painters",hint:"They are painting the cathedral again",x:-1.1,y:.42,z:2.12,radius:.5})}{const _=Eh(0,1.8,1.5,.74,.32,5).map(([P,U])=>new z(P,.094,U));c.path=new ra(_,!0);const w=[{kind:"marshal",coat:"#6d2f9c",pants:"#f2ead6",hat:"tophat",hatColor:"#241a33",dress:!1,noBeads:!0,scale:1.26,off:0,skin:"#a36f48"},{kind:"trumpet",coat:"#e9b44c",pants:"#2f2f3a",hat:"brim",hatColor:"#1f1b22",noBeads:!0,scale:1.2,off:.66,skin:"#80543a"},{kind:"sax",coat:"#2f8f6b",pants:"#2a2a32",hat:"cap",hatColor:"#1d1b22",noBeads:!0,scale:1.18,off:1.3,skin:"#e3b08a"},{kind:"trombone",coat:"#b23a48",pants:"#2a2a32",hat:"brim",hatColor:"#e8d6b0",noBeads:!0,scale:1.24,off:1.92,skin:"#c98f66"},{kind:"tuba",coat:"#3d5a99",pants:"#2a2a32",hat:"none",noBeads:!0,scale:1.3,off:2.58,skin:"#80543a"},{kind:"snare",coat:"#f2ead6",pants:"#2a2a32",hat:"cap",hatColor:"#7b3fa0",noBeads:!0,scale:1.14,off:3.24,skin:"#c98f66"},{kind:"dancer",coat:"#e85d9a",pants:"#e85d9a",dress:!0,hat:"sunhat",hatColor:"#f2c14e",noBeads:!0,scale:1.08,off:4.15,skin:"#e3b08a"},{kind:"dancer",coat:"#3fae9a",pants:"#1e3b3a",dress:!1,hat:"tophat",hatColor:"#2e8b57",noBeads:!0,scale:1.12,off:5,skin:"#80543a"}];for(const P of w){const U=Cn(e,t,P);U.g.scale.setScalar(P.scale),i.add(U.g);const C={...P,Pp:U,ph:e.range(0,Zt)};if(P.kind==="trumpet"){const D=K2(t);D.position.set(.035,.35,.075),D.rotation.set(.2,.06,0),U.g.add(D),C.prop=D}else if(P.kind==="trombone"){const D=j2(t);D.position.set(.06,.33,.06),D.rotation.set(-.1,.15,0),U.g.add(D),C.prop=D}else if(P.kind==="sax"){const D=$2(t);D.position.set(-.01,.27,.075),D.rotation.set(-.15,.05,0),U.g.add(D),C.prop=D}else if(P.kind==="tuba"){const D=J2(t);D.position.set(0,0,0),U.g.add(D),C.prop=D}else if(P.kind==="snare"){const D=Q2(t);D.position.set(0,.2,.115),D.rotation.set(.25,0,0),U.g.add(D);const F=Ce(t,[St(new st(.03,.34,.02),"#f4ecd8",0,.27,.05),St(new st(.03,.2,.02),"#f4ecd8",-.02,.31,-.045,-.35,0,0)]);F.material=t.fabric,U.g.add(F);for(const j of[U.armL,U.armR]){const H=Ce(t,[St(new wt(.007,.007,.18,5),"#efe2c4",0,-.13,.045,.9,0,0),St(new qt(.016,5,4),"#efe2c4",0,-.13,.118)]);j.add(H)}C.prop=D}else if(P.kind==="marshal"){const D=ml(t,"#f2c14e",.24,.62);D.position.set(.13,.24,0),U.g.add(D),C.prop=D,C.parasol=D;const F=Ce(t,[St(new st(.03,.36,.012),"#f2c14e",0,.24,.056,0,0,.55)]);F.material=t.fabric,U.g.add(F)}else if(P.kind==="dancer"){const D=Ce(t,[St(new st(.06,.05,.012),"#f8f4ea",0,-.15,.01,0,0,.3)]);if(D.material=t.fabric,U.armR.add(D),P.dress){const F=Ce(t,[St(new he(.09,.022,5,12),"#f2c14e",0,.085,0,Math.PI/2)]);F.material=t.fabric,U.g.add(F)}for(let F=0;F<2;F++){const j=Ce(t,[St(new he(.05,.012,5,12),F?"#f2c14e":"#7b3fa0",0,.3-F*.03,.01+F*.012,Math.PI/2.1)]);j.material=t.fabric,U.g.add(j)}}c.members.push(C)}c.proxy=Mn(n,{id:"band",label:"Second-Line Jazz Band",hint:"Follow them — and wave a handkerchief!",x:0,y:.55,z:1.8,radius:.9})}const E=new z,I=new z;function b(_,w){for(const C of s){C.s+=C.speed*_,C.path.sample(C.s,E,I),C.Pp.g.position.set(E.x,E.y+Math.abs(Math.sin(C.s*C.stride*.5))*.012,E.z);const D=Math.atan2(I.x,I.z);C.Pp.g.rotation.y=D;const F=Math.sin(C.s*C.stride);C.Pp.legL.rotation.x=F*.62,C.Pp.legR.rotation.x=-F*.62,C.heldTray?(C.Pp.armL.rotation.x=-F*.4,C.Pp.armL.rotation.z=.08):C.heldParasol?C.Pp.armL.rotation.x=-F*.45:(C.Pp.armL.rotation.x=-F*.5,C.Pp.armR.rotation.x=F*.5,C.Pp.armL.rotation.z=.08,C.Pp.armR.rotation.z=-.08),C.Pp.head.rotation.y=Math.sin(w*.8+C.s*.3)*.25,C.Pp.g.rotation.z=Math.sin(C.s*C.stride*.5)*.028,C.parasol&&(C.parasol.rotation.z=Math.sin(w*1.3+C.s)*.05)}for(const C of a){const D=C.Pp,F=C.ph;if(C.kind==="eat")D.armR.rotation.x=-.95+Math.sin(w*2+F)*.32,D.armR.rotation.z=-.2+Math.sin(w*2+F)*.14,D.head.rotation.x=Math.sin(w*1.4+F)*.05-.05,D.g.rotation.x=Math.sin(w*1.2+F)*.012;else if(C.kind==="chat")D.head.rotation.y=Math.sin(w*1.1+F)*.42+(C.chat===1?.5:0),D.armR.rotation.x=-.7+Math.sin(w*1.7+F)*.16,D.g.rotation.x=Math.sin(w*1.2+F)*.014;else if(C.kind==="chatTable")D.head.rotation.y=Math.sin(w*.9+F)*.35,D.armR.rotation.x=-.78+Math.sin(w*1.9+F*2)*.12,D.g.rotation.x=Math.sin(w*1.1+F)*.012;else if(C.kind==="read"){if(D.head.rotation.x=.3+Math.sin(w*.7+F)*.05,D.armL.rotation.x=-1.15,D.armR.rotation.x=-1.15,D.armL.rotation.z=.12,D.armR.rotation.z=-.12,!C.paper){const j=Ce(t,[St(new st(.19,.15,.008),"#f1e8d6",0,.03,0,-.4,0,0),St(new st(.19,.15,.008),"#e6dcc6",0,.26,.02,-.2,0,0),St(new st(.12,.02,.01),"#3a3632",0,.06,.03,-.4,0,0)]);j.position.set(0,.19,.095),j.material=t.fabric,D.g.add(j),C.paper=j}}else if(C.kind==="feed")D.armR.rotation.x=-1+Math.sin(w*2.2+F)*.25,D.armR.rotation.z=-.35+Math.sin(w*1.1+F)*.18,D.head.rotation.y=Math.sin(w*.8+F)*.3;else if(C.kind==="fortune"){const j=w*1.5+F;if(D.armL.rotation.x=-1.12+Math.sin(j)*.13,D.armR.rotation.x=-1.2+Math.cos(j*1.2)*.16,D.armL.rotation.z=.28,D.armR.rotation.z=-.28,D.head.rotation.x=.12+Math.sin(j*.7)*.08,D.head.rotation.z=Math.sin(j*.45)*.12,C.orb){const H=1+Math.sin(j*1.8)*.18;C.orb.scale.setScalar(H),C.orb.position.y=.47+Math.sin(j*1.3)*.012}}else D.head.rotation.y=Math.sin(w*.55+F)*.32,D.g.rotation.x=Math.sin(w*1.1+F)*.012}for(const C of o){const D=C.Pp,F=C.ph;if(C.kind==="vendor"){const j=w*2.2+F;D.armR.rotation.z=-2.25+Math.sin(j)*.38,D.armR.rotation.x=-.15+Math.sin(j*.7)*.2,D.armL.rotation.x=-.25+Math.sin(j*.8+1)*.2,D.head.rotation.y=Math.sin(j*.5)*.35,D.g.rotation.z=Math.sin(j*.8)*.02}else if(C.kind==="sway")D.g.rotation.z=Math.sin(w*1.7+F)*.035,D.g.position.y=(n.gazebo?.y??.088)+.215+Math.abs(Math.sin(w*1.7+F))*.012,D.head.rotation.z=Math.sin(w*1.7+F)*.1,D.armL.rotation.x=-.1+Math.sin(w*1.7+F)*.15,D.armR.rotation.x=-.1-Math.sin(w*1.7+F)*.15;else if(C.kind==="busker"){const j=w*3.4+F;D.armR.rotation.x=-1.15+Math.sin(j)*.22,D.head.rotation.x=Math.sin(j*.5)*.08,D.g.rotation.z=Math.sin(j*.5)*.025}else C.kind==="mourner"&&(D.head.rotation.x=.22+Math.sin(w*.7+F)*.04,D.g.scale.y=1+Math.sin(w*1+F)*.004)}for(const C of r){const D=w*C.sp+C.ph;C.Pp.armR.rotation.x=-1.22+Math.sin(D)*.22,C.Pp.armR.rotation.z=-.22+Math.cos(D*.6)*.16,C.Pp.head.rotation.y=Math.sin(D*.23)*.12,C.Pp.head.rotation.x=.1+Math.sin(D*.31)*.05,C.Pp.g.rotation.x=Math.sin(D*.35)*.02}c.s+=_*(c.speed+(c.excite>0?.14:0)),c.excite>0&&(c.excite=Math.max(0,c.excite-_));let P=0,U=0;for(const C of c.members){const D=c.s-C.off;c.path.sample(D,E,I);const F=C.Pp,H=D*13.5;P+=E.x,U+=E.z;let lt=Math.abs(Math.sin(H*.5))*(C.kind==="dancer"?.03:.014);if(C.kind==="dancer"&&(lt+=Math.abs(Math.sin(w*4.2+C.ph))*.02),F.g.position.set(E.x,E.y+lt,E.z),F.g.rotation.set(0,Math.atan2(I.x,I.z),0),C.kind==="dancer"){const ot=w*4+C.ph;F.g.rotation.z=Math.sin(ot)*.12,F.g.rotation.y+=Math.sin(ot*.5)*.5,F.legL.rotation.x=-Math.abs(Math.sin(ot*1.3))*.7,F.legR.rotation.x=Math.abs(Math.cos(ot*1.3))*.55-.2,F.armR.rotation.set(-2.65+Math.sin(ot*1.5)*.35,0,-.45+Math.sin(ot*.9)*.3),F.armL.rotation.set(-.3+Math.sin(ot*1.2)*.3,0,.9+Math.sin(ot*1.1)*.2),F.head.rotation.z=Math.sin(ot*2)*.12}else if(C.kind==="marshal"){const ot=Math.sin(H);F.legL.rotation.x=ot*.58,F.legR.rotation.x=-ot*.58,F.armR.rotation.set(-2.1+Math.sin(H*2)*.08,0,-.3),F.armL.rotation.set(ot*.35-.5,0,.35),F.g.rotation.z=Math.sin(H*.5)*.03,C.parasol&&(C.parasol.rotation.y=w*2.2),F.head.rotation.y=Math.sin(w*1.2)*.2}else{const ot=Math.sin(H);F.legL.rotation.x=ot*.55,F.legR.rotation.x=-ot*.55,F.g.rotation.z=Math.sin(H*.5)*.03,F.head.rotation.z=Math.sin(w*3.2+C.ph)*.08;const _t=w*3+C.ph;C.kind==="trumpet"?(F.armL.rotation.set(-1.7+Math.sin(_t*.5)*.05,0,.5),F.armR.rotation.set(-2+Math.sin(_t*.5)*.06,0,-.45),C.prop&&(C.prop.rotation.x=.2+Math.sin(_t*.25)*.12)):C.kind==="sax"?(F.armL.rotation.set(-1.25+Math.sin(_t*.7)*.12,0,.35),F.armR.rotation.set(-1.4+Math.sin(_t*.7+1)*.18,0,-.4),F.g.rotation.z+=Math.sin(_t*.5)*.05):C.kind==="trombone"?(F.armL.rotation.set(-1.1+Math.sin(_t*.45)*.08,0,.4),F.armR.rotation.set(-1.05+Math.sin(_t*.45)*.28,0,-.25),C.prop&&(C.prop.position.z=.06+Math.sin(_t*.45)*.07)):C.kind==="tuba"?(F.armL.rotation.set(-1.15,0,.4),F.armR.rotation.set(-1.3+Math.sin(_t*.5)*.08,0,-.38),F.g.rotation.z+=Math.sin(H*.5)*.04):C.kind==="snare"&&(F.armL.rotation.set(-1.25+Math.max(0,Math.sin(_t*2))*.45,0,.25),F.armR.rotation.set(-1.25+Math.max(0,Math.cos(_t*2))*.45,0,-.25),F.armL.rotation.z=.25,F.armR.rotation.z=-.25)}}if(c.proxy){const C=c.members.length;c.proxy.position.set(P/C,.58,U/C)}}return n.people={group:i,update:b,walkers:s,sitters:a,idlers:o,artists:r,band:c},n.people}const $=(n,t,e=0,i=0,s=0,a=0,o=0,r=0,c=1,l=1,h=1)=>[n,t,e||i||s||a||o||r||c!==1||l!==1||h!==1?Eo(e,i,s,a,o,r,c,l,h):null],gl="#f4ecd9",ex="#c8342c",Mo="#b9bcc0";function nx(n,t){const e=new ce;e.name="streetcar";const i=Fe([$(new st(.4,.07,1.5),"#2b2623",0,.085,0),$(new st(.04,.075,.62),"#332d2a",-.2,.045,.42),$(new st(.04,.075,.62),"#332d2a",.2,.045,.42),$(new st(.04,.075,.62),"#332d2a",-.2,.045,-.42),$(new st(.04,.075,.62),"#332d2a",.2,.045,-.42),...[.46,-.46].flatMap(r=>[-.225,.225].map(c=>$(new wt(.075,.075,.05,12),"#1f1c1b",c,0,r,0,0,Math.PI/2))),...[.46,-.46].flatMap(r=>[-.252,.252].map(c=>$(new wt(.04,.04,.012,10),"#8a8378",c,0,r,0,0,Math.PI/2))),$(new st(.52,.23,1.62),ex,0,.295,0),$(new st(.49,.07,1.7),"#a82a25",0,.185,0),$(new st(.53,.034,1.64),gl,0,.415,0),$(new st(.5,.17,1.6),gl,0,.5,0),$(new st(.46,.05,1.36),"#e9dfc9",0,.605,0),...[-.71,.71].map(r=>$(new wt(.225,.225,.45,12),"#e9dfc9",0,.605,r,0,0,Math.PI/2,1,1,.5)),$(new st(.28,.06,1.12),"#f2e8d3",0,.652,0),...[-.57,.57].map(r=>$(new wt(.14,.14,.275,10),"#f2e8d3",0,.652,r,0,0,Math.PI/2,1,1,.55)),$(new st(.3,.028,1.2),"#b7332c",0,.693,0),...[-.3,0,.3].map(r=>$(new wt(.04,.05,.035,8),"#8a7c68",0,.725,r)),$(new st(.5,.1,.06),"#a82a25",0,.3,.825),$(new st(.5,.09,.06),"#a82a25",0,.3,-.825),$(new st(.44,.035,.05),Mo,0,.185,.875),$(new st(.44,.035,.05),Mo,0,.185,-.875),$(new st(.3,.045,.03),"#b9a37e",0,.14,.86),$(new st(.3,.045,.03),"#b9a37e",0,.14,-.86),$(new st(.035,.045,.05),"#2b2623",0,.72,-.22),$(new wt(.011,.016,1.09,6),"#3a332e",0,1.12,-.47,-.52,0,0),$(new qt(.022,6,5),"#2b2623",0,1.6,-.74),$(new wt(.005,.005,.62,4),"#d9c9a8",0,.82,-.56,-.95,0,0),$(new st(.04,.022,.7),"#3a332e",-.28,.16,.1),$(new st(.04,.022,.7),"#3a332e",.28,.16,.1)],t.gloss,"streetcarBody");e.add(i);const s=[];for(const r of[-1,1]){for(let c=0;c<6;c++){const l=-.55+c*.22;s.push($(new st(.016,.12,.165),c%3===1?"#ffe2b4":"#ffd28c",r*.253,.502,l))}for(let c=0;c<4;c++)s.push($(new st(.014,.036,.17),"#ffdfa8",r*.143,.655,-.36+c*.24))}for(const r of[-1,1]){s.push($(new st(.36,.11,.016),"#ffd898",0,.503,r*.803)),s.push($(new qt(.036,8,6),"#fff0c0",0,.353,r*.85,0,0,0,1,1,.5));for(const c of[-1,1])s.push($(new qt(.042,8,6),"#fff3c8",c*.16,.36,r*.852,0,0,0,1,1,.6)),s.push($(new qt(.028,6,5),"#ff4a3a",c*.16,.27,r*.853,0,0,0,1,1,.6))}const a=Fe(s,t.glass,"streetcarGlass");e.add(a);for(const r of[-1,1]){const c=Ei("",{w:512,h:96,radius:6,bg:"#f1e5cd",border:"#7a2a28",borderWidth:4,lines:[{text:"ST. CHARLES",font:'700 54px "Arial Narrow", Arial, sans-serif',color:"#5a1f1c",spacing:3}]}),l=new Le({map:c,transparent:!0,alphaTest:.02,side:Oe,toneMapped:!0});l.color.setScalar(.94),l.userData.signBase=.94,n.signMats.push(l);const h=new Xt(new Ie(.56,.075),l);h.position.set(r*.264,.42,0),h.rotation.y=r*Math.PI/2,e.add(h);const u=new Xt(new Ie(.3,.07),l);r>0&&(u.position.set(0,.63,.745),u.rotation.y=0,e.add(u))}const o=[];for(const r of[1,-1]){const c=new kn({map:ua(),color:r>0?16767392:16738890,transparent:!0,opacity:.55,depthWrite:!1,blending:Hn}),l=new ei(c);l.position.set(0,.36,r*.88),l.scale.setScalar(r>0?.5:.3),e.add(l),o.push(c)}return e.position.y=.148,{g:e,halos:o}}function xl(n,t,{color:e="#8ecfb8",convertible:i=!1,taxi:s=!1}){const a=new ce;a.name="car";const o=new Tt(e).multiplyScalar(.72),r=[$(new st(.3,.045,.78),"#211f1e",0,.075,0),...[.25,-.25].flatMap(f=>[-.165,.165].map(m=>$(new wt(.052,.052,.042,12),"#1c1a19",m,.055,f,0,0,Math.PI/2))),...[.25,-.25].flatMap(f=>[-.19,.19].map(m=>$(new wt(.03,.03,.01,10),"#e6dfd0",m,.055,f,0,0,Math.PI/2))),$(new st(.335,.1,.8),e,0,.135,0),$(new st(.335,.035,.82),o,0,.09,0),$(new st(.3,.055,.26),e,0,.2,.255),$(new st(.31,.022,.24),o,0,.232,.25),$(new st(.3,.06,.2),e,0,.2,-.285),...[-1,1].flatMap(f=>[.25,-.25].map(m=>$(new st(.055,.04,.2),o,f*.172,.115,m))),$(new st(.17,.06,.03),"#d6d0c4",0,.155,.395),$(new st(.14,.04,.032),"#2a2624",0,.155,.397),$(new st(.34,.032,.035),Mo,0,.095,.41),$(new st(.34,.032,.035),Mo,0,.095,-.41),...[-1,1].map(f=>$(new st(.035,.045,.16),o,f*.15,.215,-.32))];i?r.push($(new st(.25,.06,.08),"#b23a48",0,.22,-.02),$(new st(.25,.07,.06),"#b23a48",0,.225,-.19),$(new st(.26,.02,.2),"#2a2320",0,.2,-.1)):r.push($(new st(.27,.09,.3),e,0,.235,-.05),$(new st(.295,.03,.27),e,0,.298,-.055),...[-1,1].flatMap(f=>[.1,-.2].map(m=>$(new st(.028,.085,.028),e,f*.135,.245,m))),$(new st(.012,.018,.78),"#e9e2d2",.172,.165,0),$(new st(.012,.018,.78),"#e9e2d2",-.172,.165,0)),s&&r.push($(new st(.3,.035,.28),"#2b2b30",0,.315,-.055),$(new st(.34,.02,.66),"#2b2b30",0,.19,0,0,0,0));const c=Fe(r,t.gloss,"carBody");a.add(c);const l=[...[-1,1].flatMap(f=>i?[$(new st(.014,.075,.26),"#cfe6ea",f*.138,.263,.075,-.35,0,0)]:[$(new st(.014,.075,.12),"#cfe6ea",f*.137,.243,.035),$(new st(.014,.075,.12),"#cfe6ea",f*.137,.243,-.135)]),$(new st(.24,.075,.014),"#cfe6ea",0,.243,.1,-.25,0,0),$(new st(.24,.07,.014),"#cfe6ea",0,.243,-.2,.2,0,0),...[-1,1].flatMap(f=>[$(new qt(.036,8,6),"#fff0c4",f*.12,.178,.398,0,0,0,1,1,.55),$(new qt(.022,6,5),"#ff4a3a",f*.13,.19,-.49,0,0,0,1,1,.6)])];s&&l.push($(new st(.14,.045,.07),"#ffe7a2",0,.348,-.055)),i&&l.push($(new qt(.045,7,6),"#f1c7a1",.06,.315,-.075),$(new qt(.045,7,6),"#e3b08a",-.065,.315,-.075));const h=Fe(l,t.glass,"carGlass");if(a.add(h),i){const f=Fe([$(new wt(.075,.078,.012,10),"#f4ecd8",.06,.36,-.075),$(new wt(.042,.048,.045,8),"#f4ecd8",.06,.38,-.075),$(new qt(.05,8,5),"#7b3fa0",-.065,.36,-.075,0,0,0,1,.55,1.15)],t.gloss,"carHats");a.add(f)}const u=[];for(const f of[-1,1]){const m=new kn({map:ua(),color:16768926,transparent:!0,opacity:.5,depthWrite:!1,blending:Hn}),p=new ei(m);p.position.set(f*.12,.178,.41),p.scale.setScalar(.22),a.add(p),u.push(m)}return a.position.y=.02,{g:a,haloMats:u}}function ix(n,t,e){const i=new ce;i.name="carriage";const s=Fe([$(new bi(.1,.3,4,8),"#6b4e3a",0,.36,.72,Math.PI/2,0,0),$(new qt(.105,8,6),"#5e4433",0,.36,.55,0,0,0,.95,1.05,1),$(new wt(.05,.07,.24,7),"#6b4e3a",0,.48,.93,.5,0,0),$(new st(.1,.11,.2),"#6b4e3a",0,.585,1.04,.35,0,0),$(new st(.075,.07,.1),"#d8c7b0",0,.545,1.12,.35,0,0),$(new Ee(.024,.11,5),"#5e4433",-.04,.68,.97,-.3,0,-.2),$(new Ee(.024,.11,5),"#5e4433",.04,.68,.97,-.3,0,.2),...[[-.055,.85],[.055,.85],[-.055,.6],[.055,.6]].map(([r,c])=>$(new wt(.022,.018,.3,6),"#5a4131",r,.15,c)),...[[-.055,.85],[.055,.85],[-.055,.6],[.055,.6]].map(([r,c])=>$(new wt(.026,.03,.035,6),"#2a2420",r,.018,c)),$(new wt(.014,.02,.24,5),"#3a2a20",0,.34,.42,-.35,0,0),$(new he(.075,.018,5,10),"#c0392b",0,.46,.9,.5,0,0),$(new st(.02,.02,.62),"#3a2a20",-.085,.26,.44,-.12,0,0),$(new st(.02,.02,.62),"#3a2a20",.085,.26,.44,-.12,0,0),$(new st(.24,.018,.018),"#c0392b",0,.41,.55),$(new st(.36,.1,.56),"#1f3b33",0,.36,-.18),$(new st(.34,.05,.5),"#942f2b",0,.44,-.18),$(new st(.36,.07,.055),"#1f3b33",0,.46,.1),$(new st(.33,.2,.05),"#942f2b",0,.56,-.46,-.14,0,0),$(new st(.32,.07,.12),"#2a2320",0,.55,.13),$(new st(.33,.18,.045),"#2a2320",0,.63,.065,-.12,0,0),$(new wt(.18,.18,.34,10,1,!1,0,Math.PI),"#2a2320",0,.32,-.46,0,0,Math.PI/2,1,1,.45),...[-.2,.2].flatMap(r=>[$(new wt(.2,.2,.035,16),"#2a2320",r,.2,-.28,0,0,Math.PI/2),$(new wt(.15,.15,.037,14),"#c9a25c",r,.2,-.28,0,0,Math.PI/2,1,1,1),$(new wt(.16,.16,.04,14),"#5a3a2a",r,.16,-.02,0,0,Math.PI/2),$(new wt(.04,.04,.05,8),"#c9a25c",r,.16,-.02,0,0,Math.PI/2),$(new st(.022,.022,.62),"#2a2320",r,.25,-.2,.05,0,0)]),...[-.19,.19].map(r=>$(new wt(.012,.014,.2,5),"#2a2320",r,.62,.14)),$(new wt(.06,.075,.18,8),"#7b3fa0",0,.67,.13),$(new qt(.05,8,6),"#c98f66",0,.82,.13),$(new wt(.085,.09,.012,10),"#f2c14e",0,.845,.13),$(new wt(.045,.05,.045,8),"#f2c14e",0,.868,.13),$(new wt(.018,.022,.14,5),"#7b3fa0",-.075,.66,.16,-.7,0,.2),$(new wt(.018,.022,.14,5),"#7b3fa0",.075,.66,.16,-.7,0,-.2),$(new wt(.055,.07,.15,8),"#e9a23b",-.075,.55,-.2),$(new qt(.045,7,6),"#e3b08a",-.075,.67,-.2),$(new wt(.048,.048,.04,8),"#f4ecd8",-.075,.7,-.2),$(new qt(.06,8,6),"#e3b08a",.075,.69,-.2),$(new wt(.088,.092,.012,10),"#f4ecd8",.075,.705,-.2),$(new wt(.055,.07,.14,8),"#3d6e8f",.075,.55,-.2)],t.gloss,"carriageBody");i.add(s);const a=Fe([$(new qt(.032,8,6),"#ffe1a0",-.19,.745,.14),$(new qt(.032,8,6),"#ffe1a0",.19,.745,.14)],t.glass,"carriageGlass");i.add(a);const o=[];for(const r of[-.19,.19]){const c=new kn({map:ua(),color:16764810,transparent:!0,opacity:.55,depthWrite:!1,blending:Hn}),l=new ei(c);l.position.set(r,.745,.15),l.scale.setScalar(.34),i.add(l),o.push(c)}return i.position.y=.018,{g:i,haloMats:o}}function sx(n,t){const e=new ce;e.name="natchez";const i="#f4eee0",s="#d9d0be",a="#7a2a28",o="#5b1e1d",r="#2f6f57",c="#e6bd6a",l=new ri;l.moveTo(-.52,-2),l.lineTo(.52,-2),l.lineTo(.68,-1.1),l.lineTo(.66,1.15),l.quadraticCurveTo(.52,2,0,2.28),l.quadraticCurveTo(-.52,2,-.66,1.15),l.lineTo(-.68,-1.1),l.closePath();const h=new Is(l,{depth:.42,bevelEnabled:!1,curveSegments:10});h.rotateX(Math.PI/2),h.translate(0,.42,0),t.gloss;const u=[[h,a],$(new st(1.2,.045,3.3),o,0,.03,-.15),$(new st(1.38,.055,3.1),i,0,.4,-.22),$(new wt(.03,.03,.9,6),"#e6dcc6",0,.47,2.15,Math.PI/2,0,0,1,1,.5)],f=.42;u.push($(new st(1.08,.36,3.05),i,0,f+.18,-.18),$(new st(1.16,.045,3.2),s,0,f+.02,-.15),$(new st(1.2,.035,3.3),i,0,f+.38,-.15));const m=(B,V,et,W,K,dt=!1)=>{const X=[],k=Math.max(2,Math.round((W-et)/.24));for(let S=0;S<=k;S++){const O=et+(W-et)*S/k;X.push($(new st(.018,K,.018),i,-V,B+K/2,O),$(new st(.018,K,.018),i,V,B+K/2,O))}const J=4;for(let S=1;S<J;S++){const O=-V+2*V*S/J;X.push($(new st(.018,K,.018),i,O,B+K/2,et)),dt||X.push($(new st(.018,K,.018),i,O,B+K/2,W))}return X.push($(new st(.03,.028,W-et),s,-V,B+K,(et+W)/2),$(new st(.03,.028,W-et),s,V,B+K,(et+W)/2),$(new st(V*2,.028,.03),s,0,B+K,et),$(new st(V*2,.028,.03),s,0,B+K,W),$(new st(.02,.02,W-et),r,-V,B+K*.5,(et+W)/2),$(new st(.02,.02,W-et),r,V,B+K*.5,(et+W)/2)),X},p=f+.4;u.push(...m(p,.58,-1.86,1.86,.12,!0));for(let B=0;B<4;B++){const V=[-.24,.16,-.06,.3][B],et=1.62+B%2*.22;u.push($(new st(.24,.17,.24),B%2?"#a67c52":"#8a623e",V,f+.1+(B===3?.16:0),et,0,B*.3,0))}u.push($(new wt(.075,.075,.18,10),"#7a5a3c",.12,f+.09,2.06),$(new wt(.075,.075,.17,10),"#8a6a48",-.14,f+.085,2.08));const x=.98;u.push($(new st(.98,.32,2.62),i,0,x+.16,-.22),$(new st(1.12,.04,2.86),"#e6dcc8",0,x+.335,-.2),$(new st(1.06,.03,2.76),c,0,x+0,-.2));const g=x+.355;u.push(...m(g,.53,-1.62,1.22,.11,!1));const d=1.36;u.push($(new st(.68,.24,1.5),i,0,d+.12,-.36),$(new st(.8,.04,1.62),"#e6dcc8",0,d+.255,-.35),$(new st(.42,.22,.42),i,0,d+.38,.32),$(new st(.52,.035,.54),"#3a4a44",0,d+.505,.32),$(new wt(.008,.008,.26,5),"#2a2624",0,d+.63,.32),$(new qt(.022,6,5),c,0,d+.75,.32),$(new st(.5,.018,.018),c,0,d+.55,.6),$(new st(.018,.018,.52),c,-.25,d+.55,.32),$(new st(.018,.018,.52),c,.25,d+.55,.32));const v=d+.275;u.push(...m(v,.38,-1.12,.42,.09,!1));for(const B of[-.4,.4])for(const V of[-1.14,-.35,.44])u.push($(new wt(.014,.014,.11,5),s,B,v+.055,V));const M=.62;for(const B of[-.24,.24])u.push($(new wt(.062,.07,.82,10),"#1f1e24",B,1.2+.41,M),$(new wt(.085,.062,.11,10),"#26242c",B,2.03,M),$(new he(.078,.014,5,12),c,B,2.075,M,Math.PI/2),$(new wt(.074,.074,.035,10),"#b23a48",B,1.62,M),$(new wt(.074,.074,.022,10),c,B,1.86,M));for(const B of[-.24,.24])u.push($(new wt(.004,.004,.5,4),"#3a3632",B*1.5,1.9,M-.2,-.6,0,0));for(const B of[-1,1])for(const V of[-1.2,-.3,.6])u.push($(new he(.05,.018,5,10),"#f4ecd8",B*.548,p+.08,V,0,Math.PI/2,0));const y=0,A=2.18;u.push($(new wt(.01,.012,.62,5),"#2a2624",y,f+.5,A),$(new st(.26,.15,.012),"#7b3fa0",y+.14,f+.72,A,0,0,-.06),$(new st(.26,.05,.014),"#f2c14e",y+.14,f+.72,A,0,0,-.06),$(new st(.26,.05,.016),"#3fae7a",y+.14,f+.72,A,0,0,-.06));const R=Fe(u,t.gloss,"boatBody");e.add(R);const E=[];for(const B of[-1,1]){for(let V=0;V<7;V++){const et=-1.38+V*.4;E.push($(new st(.016,.15,.25),V%4===2?"#ffd898":"#ffe3b4",B*.543,f+.2,et)),E.push($(new st(.022,.018,.28),"#fff3d6",B*.546,f+.29,et))}for(let V=0;V<6;V++){const et=-1.28+V*.42;E.push($(new st(.016,.14,.24),V%3===1?"#ffe2b4":"#ffd594",B*.493,x+.18,et))}for(let V=0;V<3;V++)E.push($(new st(.014,.11,.26),"#ffdfae",B*.343,d+.13,-.78+V*.42));E.push($(new st(.012,.1,.3),"#fff0c8",B*.213,d+.395,.32)),E.push($(new st(.5,.12,.014),"#ffdca6",0,f+.2,1.352))}for(let B=0;B<3;B++)E.push($(new st(.2,.135,.014),"#ffe3b8",-.3+B*.3,x+.18,1.095));for(let B=0;B<2;B++)E.push($(new st(.22,.1,.014),"#ffdca6",-.16+B*.32,d+.13,.392));E.push($(new st(.3,.11,.012),"#fff0c8",0,d+.395,.532));for(const B of[-1,1])for(const V of[-1.8,1.74])E.push($(new qt(.03,6,5),"#ffe1a6",B*.58,p+.19,V));const I=["#7b3fa0","#3fae7a","#f2c14e"];for(let B=0;B<13;B++){const V=B/12,et=-1.5+V*2.6;for(const W of[-1,1])E.push($(new st(.012,.055,.085),I[B%3],W*.545,g+.08,et,.6,0,0))}const b=Fe(E,t.glass,"boatGlass");e.add(b);const _=(()=>{const B=Ei("",{w:640,h:96,radius:8,bg:"#6e2422",border:"#e6bd6a",borderWidth:5,lines:[{text:"NATCHEZ",font:"700 62px Georgia, serif",color:"#f7e3b0",spacing:10}]}),V=new Le({map:B,transparent:!0,alphaTest:.02,side:Oe,toneMapped:!0});return V.color.setScalar(.94),V.userData.signBase=.94,n.signMats.push(V),V})();for(const B of[-1,1]){const V=new Xt(new Ie(.9,.135),_);V.position.set(B*.552,f+.36,-.2),V.rotation.y=B*Math.PI/2,e.add(V)}const w=new Xt(new Ie(.84,.13),_);w.position.set(0,f+.03,2.05),w.rotation.x=0,w.rotation.y=0,w.visible=!1;const P=new ce;P.position.set(0,.32,-2.16);const U=[];for(const B of[-.17,.17]){U.push($(new he(.4,.03,7,22),"#b23a48",B,0,0,0,Math.PI/2,0)),U.push($(new he(.2,.022,6,16),c,B,0,0,0,Math.PI/2,0));for(let V=0;V<6;V++){const et=V/6*Zt;U.push($(new st(.024,.42,.026),c,B,Math.cos(et)*.21,Math.sin(et)*.21,et,0,0))}}for(let B=0;B<10;B++){const V=B/10*Zt;U.push($(new st(.36,.2,.045),B%2?"#f1e6d2":"#d9a25e",0,Math.cos(V)*.38,Math.sin(V)*.38,V,0,0))}U.push($(new wt(.07,.07,.42,10),"#3a332e",0,0,0,0,0,Math.PI/2));const C=Fe(U,t.gloss,"paddleWheel");P.add(C),e.add(P);const D=[$(new st(.04,.56,.22),i,-.31,.5,-1.94),$(new st(.04,.56,.22),i,.31,.5,-1.94),$(new st(.7,.06,.26),"#7a2a28",0,.82,-1.94),$(new wt(.38,.38,.055,20,1,!1,0,Math.PI),"#b23a48",0,.38,-1.94,0,0,Math.PI/2,1,1,.5)],F=Fe(D,t.gloss,"paddleArch");e.add(F);const j=Th();ua();const H=[];for(let B=0;B<2;B++)for(let V=0;V<7;V++){const et=new kn({map:j,color:14931663,transparent:!0,opacity:0,depthWrite:!1}),W=new ei(et);e.add(W),H.push({sp:W,mat:et,stack:B,ph:V/7,seed:V*.37+B*1.7})}const lt=[];for(let B=0;B<9;B++){const V=new Le({map:j,color:16777215,transparent:!0,opacity:0,depthWrite:!1,side:Oe}),et=new Xt(new Ie(1,1),V);et.rotation.x=-Math.PI/2,e.add(et),lt.push({m:et,mat:V,ph:B/9,side:B%2?1:-1,seed:B*.61})}const ot=[],_t=["#c0392b","#2471a3","#e9c46a","#e87a90","#7b3fa0","#3fae7a"];for(let B=0;B<5;B++){const V=B%2?1:-1,et=-1.2+B*.52,W=V*.44;ot.push($(new wt(.042,.05,.16,7),_t[B],W,x+.37,et),$(new qt(.038,6,5),B%2?"#f1c7a1":"#c98f66",W,x+.48,et),$(new wt(.05,.052,.012,8),B%2?"#f2c14e":"#f4ecd8",W,x+.51,et))}const q=Fe(ot,t.fabric,"boatFolks");return e.add(q),e.position.y=fe.waterY-.06,{root:e,wheel:P,smokeMats:H,wakes:lt}}function ax(n,t,e){const i=n.dynMats,s=new ce;s.name="vehicles",n.scene.add(s);const a=[];{const o=t.trackPath,r=o.length,c=[];for(let f=0;f<2;f++){const m=nx(n,i);s.add(m.g);const p=f===0?1:-1;c.push({...m,s:f===0?0:r*.5,dir:p,speed:f===0?.82:.76,proxy:null,bobPh:f*2.1})}Mn(n,{id:"streetcar",label:"St. Charles Streetcar",hint:"Ding-ding! Ring the bell",radius:.85,x:0,y:.42,z:0}).parent=null;const l=n.proxies[n.proxies.length-1];c.forEach((f,m)=>{if(m===0)f.proxy=l.mesh,f.g.add(l.mesh),l.mesh.position.set(0,.42,0);else{const p=Mn(n,{id:"streetcar",label:"St. Charles Streetcar",hint:"Ding-ding! Ring the bell",radius:.85,x:0,y:.42,z:0});f.proxy=p,f.g.add(p),p.position.set(0,.42,0)}});const h=new z,u=new z;a.push({kind:"streetcar",update(f,m,p){for(const x of c){x.s+=x.dir*x.speed*f,o.sample(x.s,h,u),x.g.position.set(h.x,.148+Math.sin(m*7.5+x.bobPh)*.003,h.z),x.g.rotation.y=Math.atan2(u.x*x.dir,u.z*x.dir),x.g.rotation.z=Math.sin(m*3.2+x.bobPh+h.x)*.012,x.g.rotation.x=Math.sin(m*4.4+x.bobPh)*.006,se(p.mood.lamp*.75,.35,2.2);for(const g of x.halos)g.opacity=.18+.3*p.mood.lamp}}}),n.streetcars=c}{const o=[{color:"#8ecfb8",convertible:!0,axis:"x",lane:-4.05,dir:1,speed:.42,min:-13.2,max:13.2,name:"mint convertible"},{color:"#e8846b",convertible:!1,axis:"x",lane:-4.5,dir:-1,speed:.4,min:-13.2,max:13.2,name:"coral sedan"},{color:"#7fb3dd",convertible:!1,axis:"z",lane:6,dir:1,speed:.36,min:-9.1,max:4.86,name:"sky-blue coupe"},{color:"#f1e6d0",convertible:!0,axis:"z",lane:-5.95,dir:-1,speed:.38,min:-9.2,max:4.86,name:"cream convertible"}],r=[];for(const c of o){const l=xl(n,i,c);s.add(l.g);const h=c.min+(c.max-c.min)*((r.length*.37+.2)%1);r.push({...l,...c,s:h})}{const c=xl(n,i,{color:"#f2c14e",taxi:!0,convertible:!1});s.add(c.g),r.push({...c,axis:"x",lane:0,dir:0,speed:0,s:0,color:"#f2c14e",name:"taxi",isTaxi:!0});const l=r[r.length-1];l.axis="z",l.lane=5.45,l.dir=-1,l.speed=.34,l.min=-9,l.max=4.84,l.s=2.2;const h=Mn(n,{id:"taxi",label:"St. Ann Street Taxi",hint:"Honk the horn",radius:.55,x:0,y:.22,z:0});l.g.add(h),h.position.set(0,.22,0)}a.push({kind:"cars",update(c,l,h){for(const u of r){u.s+=u.dir*u.speed*c,u.s>u.max&&(u.s=u.min),u.s<u.min&&(u.s=u.max),u.axis==="x"?(u.g.position.set(u.s,.02+Math.sin(l*9+u.s*2)*.0025,u.lane),u.g.rotation.y=u.dir>0?Math.PI/2:-Math.PI/2):(u.g.position.set(u.lane,.02+Math.sin(l*9+u.s*2)*.0025,u.s),u.g.rotation.y=u.dir>0?0:Math.PI);for(const f of u.haloMats)f.opacity=.12+.32*h.mood.lamp}}}),n.cars=r}{const o=ix(n,i,n.rng);s.add(o.g);const r={s:-11,dir:1,speed:.3,z:-1.86,min:-12.9,max:12.9};a.push({kind:"carriage",update(c,l,h){r.s+=r.dir*r.speed*c,r.s>r.max&&(r.s=r.min),o.g.position.set(r.s,.02+Math.abs(Math.sin(l*3.4))*.006,r.z),o.g.rotation.y=Math.PI/2,o.g.rotation.x=Math.sin(l*3.4)*.02,o.g.rotation.z=Math.sin(l*2.1)*.012;for(const u of o.haloMats)u.opacity=.15+.35*h.mood.lamp}})}{const o=sx(n,i);s.add(o.root);const r=.5,c=15.3,l=8.6,h=3.6,u=[];for(let v=0;v<56;v++){const M=v/56*Zt;u.push(new z(r+Math.cos(M)*l,fe.waterY,c+Math.sin(M)*h))}const f=new ra(u,!0),m={s:f.length*.62,speed:.52,path:f},p=Mn(n,{id:"boat",label:"S.S. Natchez — Sternwheeler",hint:"Blow the whistle & churn the paddle wheel",radius:1.25,x:0,y:1.05,z:0});o.root.add(p),p.position.set(0,1.05,.1);const x=new z,g=new z,d=[new Tt(15260884),new Tt(13616838),new Tt(12433085)];a.push({kind:"boat",update(v,M,y){m.s+=m.speed*v,m.path.sample(m.s,x,g);const A=Math.atan2(g.x,g.z);o.root.position.set(x.x,fe.waterY-.06+Math.sin(M*1.05)*.022,x.z),o.root.rotation.set(Math.sin(M*.7)*.012,A,Math.sin(M*.85)*.02),o.wheel.rotation.x+=v*(m.speed/.38)*1.05;for(const R of o.smokeMats){const E=(M*.21+R.ph+R.seed*.11)%1;R.ph;const I=(R.stack===0?-.24:.24)+Math.sin(E*5+R.seed*9)*.07*E,b=2.08+E*1.05,_=.62-E*E*.75-E*.15;R.sp.position.set(I,b,_);const w=.16+E*.78;R.sp.scale.set(w*1.15,w,1),R.mat.opacity=Math.sin(Math.min(1,E*1.12)*Math.PI)*.4*(.65+.35*se(y.mood.mist+.4,0,1)),R.mat.color.copy(d[R.stack+(R.stack===0&&E>.5?1:0)])}for(const R of o.wakes){const E=(M*.55+R.ph)%1,I=R.side;R.m.position.set(I*(.28+E*.75),.075,-2.25-E*2.1);const b=.45+E*1.25;R.m.scale.set(b*.85,b*1.5,1),R.mat.opacity=(1-E)*.34*Math.min(1,E*6),R.mat.color.setRGB(1,.96,.9)}}}),n.boat={root:o.root,state:m}}return{group:s,items:a,update(o,r,c){for(const l of a)l.update(o,r,c)}}}const _i=[["#a55cff","#c08bff","#f6d06a"],["#3fe39a","#a6ffd0","#f2c14e"],["#f2c14e","#ffdf9a","#b06cff"],["#a55cff","#3fe39a","#f2c14e"],["#ff6a6a","#ffd0a0","#fff4dc"],["#66d9ff","#c7f2ff","#b06cff"]];function ox(n){const e=new ze(424242),i=new ce;i.name="fireworks",n.scene.add(i);const s=new Float32Array(5600*3),a=new Float32Array(5600*3),o=new Float32Array(5600),r=new Float32Array(5600),c=new Float32Array(5600*3),l=new Float32Array(5600),h=new Float32Array(5600),u=new Float32Array(5600),f=new Float32Array(5600),m=new Float32Array(5600),p=new Float32Array(5600),x=new Float32Array(5600),g=new Float32Array(5600),d=new Float32Array(5600),v=new Int32Array(5600);let M=5600;for(let X=0;X<5600;X++)v[X]=5599-X;let y=[],A=0;new Tt;const R=new Ae,E=new Te(s,3).setUsage(Xs),I=new Te(a,3).setUsage(Xs),b=new Te(o,1).setUsage(Xs),_=new Te(r,1).setUsage(Xs);R.setAttribute("position",E),R.setAttribute("aColor",I),R.setAttribute("aSize",b),R.setAttribute("aAlpha",_),R.boundingSphere=new Ls(new z(0,4,0),60);const w=new Be({uniforms:{uScale:{value:420},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aAlpha;
      uniform float uScale;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * uPixelRatio * uScale / dist, 1.0, 190.0 * uPixelRatio);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.0, d);
        float hot = smoothstep(0.16, 0.0, d);
        float a = core * core * 0.85 + core * 0.25 + hot * 0.9;
        gl_FragColor = vec4(vColor * a * vAlpha, 1.0);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Hn}),P=new Ql(R,w);P.frustumCulled=!1,P.renderOrder=12,P.name="fireworkSparks",i.add(P);function U(X,at,k,J,S,O,G,it,Q,pt={}){if(M<=0)return-1;const rt=v[--M];return s[rt*3]=X,s[rt*3+1]=at,s[rt*3+2]=k,c[rt*3]=J,c[rt*3+1]=S,c[rt*3+2]=O,a[rt*3]=G.r,a[rt*3+1]=G.g,a[rt*3+2]=G.b,m[rt]=it,o[rt]=it,p[rt]=pt.alpha??1,r[rt]=0,l[rt]=Q,h[rt]=Q,u[rt]=pt.drag??1.4,f[rt]=pt.grav??1.6,x[rt]=pt.flick??0,g[rt]=pt.flut??0,d[rt]=e.f()*100,y.push(rt),A++,rt}const C=(X,at=2.4)=>new Tt(X).multiplyScalar(at);function D(X,at,k,J={}){const S=J.type||"peony",O=Math.min(J.count??(S==="willow"?150:120),5600-A-60);if(O<=0)return;const G=J.colors||e.pick(_i),it=J.mul??2.5,Q=G.map(Dt=>C(Dt,it)),pt=Dt=>Q[Math.min(Q.length-1,Math.floor(Dt*Q.length))],rt=J.speed??3.4,xt=J.life??1.8;if(U(X,at,k,0,0,0,C("#fff4dc",3.2),1.6+e.f()*.6,.2,{drag:0,grav:0,alpha:1}),S==="ring"){const Dt=new z(e.range(-1,1),e.range(-.4,.9),e.range(-1,1)).normalize(),Nt=new z(e.range(-1,1),e.range(-.4,.9),e.range(-1,1)).cross(Dt).normalize(),N=J.count??110;for(let T=0;T<N;T++){const Y=T/N*Zt+e.range(-.03,.03),ct=rt*e.range(.9,1.08),vt=(Dt.x*Math.cos(Y)+Nt.x*Math.sin(Y))*ct,ut=(Dt.y*Math.cos(Y)+Nt.y*Math.sin(Y))*ct,Ot=(Dt.z*Math.cos(Y)+Nt.z*Math.sin(Y))*ct,Et=T%2===0;U(X,at,k,vt,ut,Ot,pt(Et?0:.5),e.range(.15,.21),xt*e.range(.82,1.1),{drag:1.35,grav:1.35,flick:Et?0:e.range(20,34)})}for(let T=0;T<26;T++){const Y=F(),ct=rt*.28*e.f();U(X,at,k,Y.x*ct,Y.y*ct,Y.z*ct,Q[Q.length-1],.11,xt*.7,{drag:1.8,grav:1,flick:30})}return}if(S==="willow"){const Dt=J.count??150;for(let Nt=0;Nt<Dt;Nt++){const N=F(),T=rt*(.55+Math.pow(e.f(),.6)*.55);N.y=N.y*.72+.18,U(X,at,k,N.x*T,N.y*T,N.z*T,pt(e.f()),e.range(.1,.17),xt*e.range(.78,1.15),{drag:2.05,grav:2.45,flick:8+e.f()*10,alpha:.92})}return}if(S==="palm"){const Dt=J.arms??13;for(let Nt=0;Nt<Dt;Nt++){const N=Nt/Dt*Zt+e.range(-.12,.12),T=e.range(.35,1),Y=Math.cos(N)*Math.sqrt(Math.max(0,1-T*T*.72)),ct=T,vt=Math.sin(N)*Math.sqrt(Math.max(0,1-T*T*.72));for(let ut=0;ut<7;ut++){const Ot=rt*(.55+ut*.11)*e.range(.94,1.06);U(X,at,k,Y*Ot,ct*Ot,vt*Ot,pt(ut<5?.6:1),.24-ut*.016,xt*e.range(.72,1)*(1-ut*.035),{drag:1.5,grav:2,flick:ut>3?16:0,alpha:.95})}U(X+Y*.1,at+ct*.1,k+vt*.1,Y*rt*1.35,ct*rt*1.35,vt*rt*1.35,C("#fff2cc",2.8),.2,xt*.7,{drag:1.7,grav:1.7,flick:22})}return}if(S==="crackle"){const Dt=J.count??150;for(let Nt=0;Nt<Dt;Nt++){const N=F(),T=Nt%3!==0,Y=rt*(T?e.range(.82,1.1):e.range(.45,.65));U(X,at,k,N.x*Y,N.y*Y,N.z*Y,pt(T?.02:.7),e.range(.13,.2),xt*e.range(.8,1.12),{drag:1.55,grav:1.5,flick:26+e.f()*24,alpha:.96})}return}if(S==="double"){const Dt=Math.floor(O*.55),Nt=O-Dt;for(let N=0;N<Dt;N++){const T=F(),Y=rt*e.range(.86,1.06);U(X,at,k,T.x*Y,T.y*Y,T.z*Y,pt(0),e.range(.14,.2),xt*e.range(.8,1.05),{drag:1.5,grav:1.5,flick:N%5===0?24:0})}for(let N=0;N<Nt;N++){const T=F(),Y=rt*.5*e.range(.85,1.1);U(X,at,k,T.x*Y,T.y*Y,T.z*Y,pt(1),e.range(.14,.2),xt*e.range(.72,.96),{drag:1.7,grav:1.25,flick:0})}return}for(let Dt=0;Dt<O;Dt++){const Nt=F(),N=Math.pow(e.f(),.42),T=rt*(.25+N*.82)*e.range(.95,1.05),Y=pt(e.f());U(X,at,k,Nt.x*T,Nt.y*T,Nt.z*T,Y,e.range(.13,.2)*(.8+N*.3),xt*e.range(.78,1.12),{drag:1.5,grav:1.5,flick:Dt%7===0?26:0})}for(let Dt=0;Dt<22;Dt++){const Nt=F(),N=rt*e.range(.2,.5);U(X,at,k,Nt.x*N,Nt.y*N,Nt.z*N,C("#fff0c8",2.6),.11,xt*e.range(.9,1.3),{drag:2.2,grav:1.2,flick:34})}}function F(){const X=e.f()*2-1,at=e.f()*Zt,k=Math.sqrt(Math.max(0,1-X*X));return{x:Math.cos(at)*k,y:X,z:Math.sin(at)*k}}function j(X,at,k,J="#ffd9a0",S=2){for(let O=0;O<S;O++)U(X+e.range(-.03,.03),at+e.range(-.03,.03),k+e.range(-.03,.03),e.range(-.35,.35),e.range(-1.1,-.25),e.range(-.35,.35),C(J,2.2),e.range(.08,.13),e.range(.35,.7),{drag:2.2,grav:.9,flick:20,alpha:.9})}const H=[],lt=(()=>{const X=document.createElement("canvas");X.width=X.height=64;const at=X.getContext("2d"),k=at.createRadialGradient(32,32,0,32,32,32);return k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.3,"rgba(255,230,180,.7)"),k.addColorStop(1,"rgba(255,200,120,0)"),at.fillStyle=k,at.fillRect(0,0,64,64),new th(X)})(),ot=[{type:"peony",speed:3.7,life:1.9,count:130},{type:"ring",speed:3.4,life:1.9,count:115},{type:"willow",speed:3,life:2.7,count:150},{type:"palm",speed:4.2,life:2,arms:13},{type:"crackle",speed:3.6,life:1.9,count:150},{type:"double",speed:3.5,life:1.9,count:150},{type:"peony",speed:4.4,life:2.1,count:150}];function _t(X={}){const at=X.x??e.range(-9.5,9.5),k=X.z??e.range(8.6,12.4),J=X.y??-.32,S=X.tx??se(at+e.range(-1.2,1.2),-11.5,11.5),O=X.tz??e.range(8.2,12),G=X.ty??e.range(4.6,8.2),it=X.dur??e.range(.85,1.25),Q={...e.pick(ot),...X.style||{}},pt=X.colors||e.pick(_i),rt=new kn({map:lt,color:16773584,transparent:!0,opacity:1,depthWrite:!1,blending:Hn,fog:!1}),xt=new ei(rt);xt.scale.setScalar(.34),xt.position.set(at,J,k),i.add(xt),H.push({sp:xt,matR:rt,sx:at,sy:J,sz:k,tx:S,ty:G,tz:O,t:0,dur:it,style:Q,colors:pt,px:at,py:J,pz:k,trail:0})}const q=[];function B(X=8){const at=K,k=q.length?Math.max(at,q[q.length-1].t)+.15:at+.05;for(let J=0;J<X;J++){const S=J*.34+e.range(0,.22),O=J===X-1||J===Math.floor(X/2);q.push({t:k+S,fn:()=>{if(O){_t({style:{type:"double",speed:4.2,life:2.2,count:200},colors:_i[2],ty:e.range(6.4,8)});for(const G of[-4.2,4.2])q.push({t:K+.28,fn:()=>_t({tx:G,tz:e.range(9.2,11.2),ty:e.range(5.6,7.2),style:{type:e.chance(.5)?"palm":"crackle",speed:3.8,life:2},colors:_i[3]})})}else _t({colors:J%2?_i[3]:_i[2]})}})}}function V(X,at,k,J=_i[3]){const S=J.map(O=>C(O,2.3));for(let O=0;O<40;O++){const G=e.f()*Zt,it=e.range(.7,1.9),Q=e.range(.6,2.1);U(X,at,k,Math.cos(G)*it,Q,Math.sin(G)*it,S[O%S.length],e.range(.1,.16),e.range(.9,1.6),{drag:1.9,grav:2.1,flick:22,alpha:.95})}U(X,at,k,0,0,0,C("#fff6e0",2.6),.9,.16,{drag:0,grav:0})}function et(X,at,k,J=12){for(let S=0;S<J;S++){const O=e.f()*Zt,G=e.range(.05,.32);U(X+Math.cos(O)*G,at+e.range(0,.05),k+Math.sin(O)*G,e.range(-.14,.14),e.range(.3,.62),e.range(-.14,.14),new Tt("#a8f0e4").multiplyScalar(.9),e.range(.06,.12),e.range(1,1.8),{drag:.6,grav:-.25,alpha:.55,flick:0})}for(let S=0;S<10;S++){const O=S/10*Zt,G=e.range(.5,.8);U(X,at+.02,k,Math.cos(O)*G,e.range(.9,1.4),Math.sin(O)*G,new Tt("#d8f4f0").multiplyScalar(1),.08,e.range(.4,.7),{drag:2,grav:3.2,alpha:.7})}}function W(X,at,k,J=_i[2]){const S=J.map(O=>C(O,2.5));for(let O=0;O<46;O++){const G=F(),it=e.range(.5,1.5);U(X,at,k,G.x*it,Math.abs(G.y)*it*.9+.3,G.z*it,S[O%S.length],e.range(.09,.15),e.range(.6,1.3),{drag:2.1,grav:1.2,flick:26,alpha:.95})}U(X,at,k,0,0,0,C("#fff4d8",2.8),1,.2,{drag:0,grav:0})}let K=0;function dt(X,at,k){if(K+=X,q.length){for(let S=q.length-1;S>=0;S--)if(K>=q[S].t){const O=q[S].fn;q.splice(S,1),O()}}for(let S=H.length-1;S>=0;S--){const O=H[S];O.t+=X;const G=Math.min(1,O.t/O.dur),it=1-Math.pow(1-G,2.2),Q=Math.sin(O.t*9+S)*.1*(1-G),pt=O.sx+(O.tx-O.sx)*it+Q,rt=O.sy+(O.ty-O.sy)*(1-Math.pow(1-G,1.6)),xt=O.sz+(O.tz-O.sz)*it;for(O.px=pt,O.py=rt,O.pz=xt,O.sp.position.set(pt,rt-.12,xt),O.matR.opacity=.85+.15*Math.sin(O.t*40),O.sp.scale.setScalar(.32+.08*Math.sin(O.t*30)),O.trail+=X;O.trail>.016;)O.trail-=.016,j(pt+e.range(-.02,.02),rt-.15,xt,"#ffd596",1);if(G>=1){i.remove(O.sp),O.matR.dispose(),H.splice(S,1);const Dt=O.style;D(O.tx,O.ty,O.tz,{...Dt,colors:O.colors}),D(O.tx,O.ty,O.tz,{type:"peony",count:46,speed:Dt.speed*.42,life:Dt.life*.72,colors:O.colors,mul:3})}}let J=0;for(let S=0;S<y.length;S++){const O=y[S];if(l[O]-=X,l[O]<=0){r[O]=0,o[O]=0,v[M++]=O,A--;continue}y[J++]=O;const G=O*3,it=Math.exp(-u[O]*X);c[G]*=it,c[G+1]=c[G+1]*it-f[O]*X,c[G+2]*=it,g[O]>0&&(c[G]+=Math.sin(at*g[O]+d[O])*.9*X,c[G+2]+=Math.cos(at*g[O]*.8+d[O]*1.3)*.7*X),s[G]+=c[G]*X,s[G+1]+=c[G+1]*X,s[G+2]+=c[G+2]*X,s[G+1]<-.55&&(s[G+1]=-.55,c[G+1]*=-.15,c[G]*=.7,c[G+2]*=.7);const Q=l[O]/h[O],pt=1-Q;let rt=p[O]*Math.min(1,pt*12)*(Q<.42?Math.pow(Q/.42,1.35):1);x[O]>0&&(rt*=.45+.55*Math.pow(.5+.5*Math.sin(at*x[O]+d[O]*7),2)),r[O]=rt,o[O]=m[O]*(.65+.5*Math.pow(Q,.6))*(x[O]>0?.85+.3*Math.sin(at*x[O]*.7+d[O]):1)}y.length=J,(A>0||dt._hadAlive)&&(E.needsUpdate=!0,I.needsUpdate=!0,b.needsUpdate=!0,_.needsUpdate=!0),dt._hadAlive=A>0}return{points:P,group:i,burst:D,launch:_t,show:B,spill:j,beads:V,bubbles:et,sparkle:W,update:dt,get active(){return A},get pending(){return H.length+q.length}}}function rx(n){const t=n.scene,e=new ze(31415),i=new ce;i.name="atmosphere",t.add(i);const s=ua(),a=[],o=new ce;o.name="lampHalos",i.add(o);for(const P of n.lamps){const U=new Tt(P.color||"#ffd9a0"),C=new kn({map:s,color:U,transparent:!0,opacity:0,depthWrite:!1,blending:Hn,toneMapped:!0,fog:!1}),D=new ei(C);D.position.set(P.x,P.y,P.z);const F=(P.size??.06)*(P.halo??1)*8.6;D.scale.setScalar(F),D.userData.baseScale=F,D.userData.ph=e.range(0,Zt),D.userData.speed=e.range(2.2,4.2),o.add(D),a.push({sp:D,mat:C,color:U})}const r=[],c=new ce;c.name="cityLights",i.add(c);for(const P of n.lightSpots){const U=new Ff(new Tt(P.color||"#ffd9a0"),0,P.distance??4.5,2);U.position.set(P.x,P.y,P.z),U.userData.base=P.intensity,c.add(U),r.push(U)}const l=[],h=(P,U,C,D,F,j=.3,H=.95,lt="#e9ff8a")=>{for(let ot=0;ot<F;ot++)l.push({x:e.range(P,U),y:e.range(j,H),z:e.range(C,D),ax:e.range(.12,.42),az:e.range(.12,.42),ay:e.range(.05,.2),sx:e.range(.25,.7),sz:e.range(.25,.7),sy:e.range(.5,1.1),ph:e.range(0,100),color:new Tt(lt)})};h(-13.3,-11,-5.2,2.6,12,.25,.9,"#e9ff8a"),h(11,13.4,-5.2,2.6,10,.25,.9,"#ecff96"),h(10.8,13.5,-9.1,-6,14,.2,.95,"#e4ff9a"),h(-9.5,-6.6,-.5,2.1,8,.28,.85,"#f2ff9c"),h(6.6,9.5,-.5,2.1,8,.28,.85,"#f2ff9c"),h(-13.5,-10.8,-9.1,-5.6,16,.12,.85,"#d6ffb0"),h(-2.3,-1.1,.85,2.8,5,.25,.6,"#f4ffa0"),h(1.1,2.3,.85,2.8,5,.25,.6,"#f4ffa0"),h(-11,-3.2,6.2,8.6,7,.1,.55,"#e6ff9a"),h(3.2,10.6,6.2,8.8,7,.1,.55,"#e6ff9a"),h(-5,5,-9.2,-7.6,8,.25,.8,"#e9ff8a");const u=l.length,f=new Float32Array(u*3),m=new Float32Array(u*3),p=new Float32Array(u),x=new Float32Array(u);l.forEach((P,U)=>{f[U*3]=P.x,f[U*3+1]=P.y,f[U*3+2]=P.z,m[U*3]=P.color.r,m[U*3+1]=P.color.g,m[U*3+2]=P.color.b,p[U]=e.f()*10,x[U]=e.range(.075,.13)});const g=new Ae;g.setAttribute("position",new Te(f,3).setUsage(Xs)),g.setAttribute("aColor",new Te(m,3)),g.setAttribute("aPhase",new Te(p,1)),g.setAttribute("aSize",new Te(x,1)),g.boundingSphere=new Ls(new z(0,.5,0),30);const d=new Be({uniforms:{uTime:{value:0},uOpacity:{value:0},uScale:{value:420},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uWarm:{value:0}},vertexShader:`
      attribute vec3 aColor;
      attribute float aPhase;
      attribute float aSize;
      uniform float uTime, uOpacity, uScale, uPixelRatio, uWarm;
      varying vec3 vColor;
      varying float vA;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float speed = 1.1 + fract(aPhase * 0.37) * 1.3;
        float blink = pow(0.5 + 0.5 * sin(uTime * speed + aPhase * 3.7), 3.0);
        float vis = 0.18 + 0.82 * blink;
        vA = vis * uOpacity;
        vColor = mix(aColor, vec3(1.0, 0.82, 0.42), uWarm * fract(aPhase * 0.73));
        gl_PointSize = clamp(aSize * uPixelRatio * uScale / max(1.0, -mv.z), 1.0, 22.0 * uPixelRatio);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        float core = smoothstep(0.2, 0.0, d);
        if (vA * a < 0.005) discard;
        gl_FragColor = vec4(vColor * (a * 0.55 + core * 0.9) * vA * 2.1, 1.0);
      }
    `,transparent:!0,depthWrite:!1,blending:Hn}),v=new Ql(g,d);v.frustumCulled=!1,v.renderOrder=8,v.name="fireflies",i.add(v);const M=Th(),y=[],A=[[-6.5,.55,8,5.4,.55,.12],[3.2,.5,8.4,6.2,.5,-.1],[9,.6,7.6,4.6,.48,.09],[-1.8,.42,10.6,6.6,.38,.14],[-10.4,.3,9.2,4.2,.42,.08],[13,.45,8.8,4.4,.4,-.11],[-12.22,.4,-7.42,2.9,.6,.05],[-8.05,.5,.82,2.6,.42,.05],[8.05,.5,.82,2.6,.42,-.05],[12.2,.55,-7.6,2.7,.52,.04],[-7.4,.5,5.3,2,.3,.03],[6,.45,5.2,2.2,.3,-.04],[0,.35,-6.4,4.6,.36,.1],[0,.3,1.8,2.6,.22,.04]];for(const[P,U,C,D,F,j]of A){const H=new kn({map:M,color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),lt=new ei(H);lt.position.set(P,U,C),lt.scale.set(D,D*.52,1),lt.userData={x0:P,y0:U,sc:D,op:F,sp:j,ph:e.range(0,Zt),range:e.range(1.1,2.2)},lt.renderOrder=6,i.add(lt),y.push(lt)}const R=[],E=n.cafe?.steam||[],I=new ce;I.name="cafeSteam",i.add(I);for(const P of E)for(let U=0;U<6;U++){const C=new kn({map:M,color:16774111,transparent:!0,opacity:0,depthWrite:!1}),D=new ei(C);D.position.set(P.x,P.y,P.z),D.userData={x:P.x,y:P.y,z:P.z,ph:U/6,seed:e.range(0,10)},I.add(D),R.push(D)}if(n.market)for(let P=0;P<4;P++){const U=new kn({map:M,color:16773334,transparent:!0,opacity:0,depthWrite:!1}),C=new ei(U);C.userData={x:-6.9,y:.86,z:5.15,ph:P/4,seed:e.range(0,10)},I.add(C),R.push(C)}let b=0;const _=new Tt;function w(P,U,C){const D=C.lamp;for(const lt of a){const ot=.9+.1*Math.sin(U*3.1+lt.sp.userData.ph),_t=se(.16+.28*D,0,1)*ot;lt.mat.opacity+=(_t-lt.mat.opacity)*Math.min(1,P*6);const q=lt.sp.userData.baseScale*(.9+.1*D);lt.sp.scale.setScalar(q)}for(const lt of r)lt.intensity=lt.userData.base*C.pointLights;const F=se(C.fireflies,0,1.3);if(d.uniforms.uTime.value=U,d.uniforms.uOpacity.value=F,d.uniforms.uWarm.value=se(1-C.stars,0,1)*.75,v.visible=F>.02,v.visible){for(let lt=0;lt<u;lt++){const ot=l[lt],_t=U*1+ot.ph;f[lt*3]=ot.x+Math.sin(_t*ot.sx)*ot.ax+Math.sin(_t*ot.sx*2.3+1.1)*ot.ax*.35,f[lt*3+1]=ot.y+Math.sin(_t*ot.sy+ot.ph)*ot.ay,f[lt*3+2]=ot.z+Math.cos(_t*ot.sz+ot.ph*.7)*ot.az}g.attributes.position.needsUpdate=!0}_.copy(C.sky.horizon).lerp(new Tt("#fff4e6"),.42);const j=se(C.mist,0,1.2);for(const lt of y){const ot=lt.userData,_t=Math.sin(U*.07*(ot.sp>0?1:-1)+ot.ph)*ot.range;lt.position.x=ot.x0+Math.sin(U*.035+ot.ph)*ot.range,lt.position.y=ot.y0+Math.sin(U*.22+ot.ph*2)*.08,lt.material.color.copy(_),lt.material.opacity=ot.op*j*(.78+.22*Math.sin(U*.21+ot.ph+_t))}b=Math.max(0,b-P*.45);const H=.75+b;for(const lt of R){const ot=lt.userData,_t=(U*.34*H+ot.ph)%1;lt.position.set(ot.x+Math.sin(_t*5.2+ot.seed)*.1*_t+Math.sin(U*1.3+ot.seed)*.025,ot.y+_t*.52,ot.z+Math.cos(_t*4.1+ot.seed*1.4)*.08*_t);const q=.11+_t*.36;lt.scale.set(q,q,1),lt.material.opacity=Math.sin(Math.min(1,_t*1.05)*Math.PI)*(.3+.22*b)}}return{group:i,halos:a,lights:r,flies:v,mists:y,update:w,boostSteam(){b=1.4},setPixelRatio(P){d.uniforms.uPixelRatio.value=P}}}function cx(){let n=null,t,e,i,s,a,o=!1,r=!1,c="golden";const l=new ze(9871);let h=.6,u=26,f=4,m,p,x,g,d,v,M={wave:.055,pad:0,padCut:500,breeze:.03,cricket:.1,frog:.05};function y(){if(n)return!0;const q=window.AudioContext||window.webkitAudioContext;if(!q)return!1;n=new q,t=n.createGain(),t.gain.value=0;const B=n.createDynamicsCompressor();B.threshold.value=-16,B.knee.value=18,B.ratio.value=3.2,B.attack.value=.006,B.release.value=.22,t.connect(B),B.connect(n.destination),s=n.createConvolver(),s.buffer=A(2.6,3.4),a=n.createGain(),a.gain.value=.32,s.connect(a),a.connect(t),e=n.createGain(),e.gain.value=1,e.connect(t),e.connect(s),i=n.createGain(),i.gain.value=1,i.connect(t);const V=n.createGain();return V.gain.value=.12,i.connect(V),V.connect(s),b(),!0}function A(q,B){const V=Math.floor(n.sampleRate*q),et=n.createBuffer(2,V,n.sampleRate);for(let W=0;W<2;W++){const K=et.getChannelData(W);let dt=0;for(let X=0;X<V;X++){const at=X/V,k=l.f()*2-1;dt+=(k-dt)*(.32-.24*at),K[X]=dt*Math.pow(1-at,B)*(1-Math.exp(-X/200))}}return et}function R(q=2){const B=Math.floor(n.sampleRate*q),V=n.createBuffer(1,B,n.sampleRate),et=V.getChannelData(0);let W=0,K=0,dt=0;for(let X=0;X<B;X++){const at=l.f()*2-1;W=.99765*W+at*.099046,K=.963*K+at*.2965164,dt=.57*dt+at*1.0526913,et[X]=(W+K+dt+at*.1848)*.22}return V}function E(q){const B=n.createBufferSource();return B.buffer=q,B.loop=!0,B.start(),B}function I(q,B,V,et=0){const W=n.createOscillator();W.type="sine",W.frequency.value=q;const K=n.createGain();return K.gain.value=B,W.connect(K),K.connect(V),et&&(V.value=et),W.start(),W}function b(){if(r)return;r=!0;const q=R(3.2);g=n.createGain(),g.gain.value=0,g.connect(i);const B=n.createBiquadFilter();B.type="lowpass",B.frequency.value=380,B.Q.value=.4,E(q).connect(B),B.connect(g),I(.11,120,B.frequency,380),I(.083,.016,g.gain,.04),x=n.createGain(),x.gain.value=0,x.connect(i);const V=n.createBiquadFilter();V.type="bandpass",V.frequency.value=2100,V.Q.value=.7,E(q).connect(V),V.connect(x),I(.19,.007,x.gain,.012),I(.07,500,V.frequency,2100),d=n.createGain(),d.gain.value=0,d.connect(i);const et=n.createBiquadFilter();et.type="bandpass",et.frequency.value=760,et.Q.value=.55,E(q).connect(et),et.connect(d),I(.13,260,et.frequency,760),I(.21,.014,d.gain,.028),v=n.createGain(),v.gain.value=.012,v.connect(i);const W=n.createBiquadFilter();W.type="lowpass",W.frequency.value=1200,E(q).connect(W),W.connect(v),I(.05,.008,v.gain,.014),m=n.createGain(),m.gain.value=0,m.connect(i),p=n.createBiquadFilter(),p.type="lowpass",p.frequency.value=500,p.Q.value=.3,p.connect(m);const K=[73.42,110,146.83,174.61,220],dt=[.5,.4,.34,.26,.2];K.forEach((X,at)=>{for(const k of[-4,3]){const J=n.createOscillator();J.type=at<2?"sine":"triangle",J.frequency.value=X,J.detune.value=k+l.range(-2,2);const S=n.createGain();S.gain.value=dt[at]/2,J.connect(S),S.connect(p),J.start();const O=n.createOscillator();O.type="sine",O.frequency.value=.05+at*.031+l.range(0,.04);const G=n.createGain();G.gain.value=dt[at]*.28,O.connect(G),G.connect(S.gain),O.start()}}),I(.037,130,p.frequency,520)}function _(){return n.currentTime}function w(q,B,V,et,{type:W="sine",attack:K=.004,release:dt=null,bus:X=null,pan:at=0,lp:k=null}={}){const J=n.createOscillator();J.type=W,J.frequency.setValueAtTime(q,B);const S=n.createGain();S.gain.setValueAtTime(1e-4,B),S.gain.linearRampToValueAtTime(et,B+K),S.gain.exponentialRampToValueAtTime(1e-4,B+V);let O=J;if(k){const G=n.createBiquadFilter();G.type="lowpass",G.frequency.value=k,O.connect(G),O=G}if(O.connect(S),n.createStereoPanner){const G=n.createStereoPanner();G.pan.value=at,S.connect(G),G.connect(X||e)}else S.connect(X||e);return J.start(B),J.stop(B+V+.03),{o:J,g:S}}function P(q,B,V,et,W,{type:K="sine",attack:dt=.01,lp:X=null,bus:at=null,exp:k=!0}={}){const J=n.createOscillator();J.type=K,J.frequency.setValueAtTime(q,V),k?J.frequency.exponentialRampToValueAtTime(Math.max(1,B),V+et):J.frequency.linearRampToValueAtTime(B,V+et);const S=n.createGain();S.gain.setValueAtTime(1e-4,V),S.gain.linearRampToValueAtTime(W,V+dt),S.gain.exponentialRampToValueAtTime(1e-4,V+et);let O=J;if(X){const G=n.createBiquadFilter();G.type="lowpass",G.frequency.value=X,O.connect(G),O=G}return O.connect(S),S.connect(at||e),J.start(V),J.stop(V+et+.03),{o:J,g:S}}function U(q,B,V,{type:et="bandpass",f0:W=1e3,f1:K=null,q:dt=.8,attack:X=.01,bus:at=null}={}){const k=Math.max(1,Math.floor(n.sampleRate*(B+.05))),J=n.createBuffer(1,k,n.sampleRate),S=J.getChannelData(0);for(let Q=0;Q<k;Q++)S[Q]=l.f()*2-1;const O=n.createBufferSource();O.buffer=J;const G=n.createBiquadFilter();G.type=et,G.Q.value=dt,G.frequency.setValueAtTime(W,q),K&&G.frequency.exponentialRampToValueAtTime(K,q+B);const it=n.createGain();it.gain.setValueAtTime(1e-4,q),it.gain.linearRampToValueAtTime(V,q+X),it.gain.exponentialRampToValueAtTime(1e-4,q+B),O.connect(G),G.connect(it),it.connect(at||e),O.start(q),O.stop(q+B+.05)}function C(q,B,{vol:V=.18,dur:et=3.4,bright:W=1,bus:K=null}={}){const dt=[.5,1,1.19,1.5,2,2.52,3.01,4.07],X=[.55,1,.5,.42,.34,.2*W,.14*W,.08*W],at=[1.15,1,.72,.6,.46,.32,.24,.18];dt.forEach((k,J)=>{w(q*k,B,et*at[J],V*X[J]*.5,{bus:K})}),U(B,.05,V*.3,{f0:q*3,q:1.2,bus:K,type:"bandpass"})}function D(q,B,{vol:V=.12,dur:et=.9,type:W="sawtooth",lp0:K=3200,lp1:dt=420,bus:X=null,pan:at=0}={}){const k=n.createOscillator();k.type=W,k.frequency.setValueAtTime(q,B);const J=n.createOscillator();J.type="triangle",J.frequency.setValueAtTime(q*2.002,B);const S=n.createBiquadFilter();S.type="lowpass",S.Q.value=1.2,S.frequency.setValueAtTime(K,B),S.frequency.exponentialRampToValueAtTime(Math.max(120,dt),B+et*.7);const O=n.createGain();O.gain.setValueAtTime(1e-4,B),O.gain.linearRampToValueAtTime(V,B+.005),O.gain.exponentialRampToValueAtTime(1e-4,B+et),k.connect(S);const G=n.createGain();if(G.gain.value=.3,J.connect(G),G.connect(S),S.connect(O),n.createStereoPanner){const it=n.createStereoPanner();it.pan.value=at,O.connect(it),it.connect(X||e)}else O.connect(X||e);k.start(B),k.stop(B+et+.05),J.start(B),J.stop(B+et+.05)}function F(q,B,V=.1,et=0){w(q,B,1.5,V*.6,{pan:et}),w(q*2,B,.9,V*.22,{pan:et}),w(q*3.01,B,.4,V*.1,{pan:et}),w(q*.5,B,1.1,V*.2,{pan:et,type:"triangle"})}const j=q=>440*Math.pow(2,q/12),H={bell(){const q=_();C(146.83,q,{vol:.42,dur:5.2,bright:1}),C(220,q+.02,{vol:.24,dur:4,bright:.8}),C(293.66,q+.05,{vol:.16,dur:3.6,bright:1.1}),C(146.83,q+2.3,{vol:.18,dur:3.6,bright:.7}),C(220,q+2.32,{vol:.1,dur:2.8,bright:.6})},chime(){const q=_();[523.25,659.25,783.99,1046.5].forEach((B,V)=>F(B,q+V*.16,.13,V%2?.25:-.25)),C(783.99,q+.02,{vol:.12,dur:3,bright:.8})},streetcarDing(){const q=_();for(const B of[0,.21]){const V=q+B,et=B?.16:.2;for(const[W,K]of[[1,1],[2.31,.55],[3.86,.34],[5.12,.18],[.5,.28]])w(1568*W,V,B?.55:.75,et*K,{pan:-.1});U(V,.035,et*.5,{f0:5200,q:1.2,type:"bandpass"})}U(q+.5,.07,.05,{f0:260,q:1,type:"lowpass"}),U(q+.72,.07,.04,{f0:220,q:1,type:"lowpass"})},boatWhistle(q=1,B=.5){const V=_(),et=233.08,W=[et,et*Math.pow(2,4/12),et*Math.pow(2,7/12),et*2],K=1.9;for(const dt of W)for(const[X,at,k]of[[1,.2,"sawtooth"],[1.005,.14,"triangle"],[2,.05,"sine"]]){const J=n.createOscillator();J.type=k;const S=V+.02*l.f();J.frequency.setValueAtTime(dt*X*.965,S),J.frequency.linearRampToValueAtTime(dt*X,S+.22),J.frequency.setValueAtTime(dt*X,S+K-.45),J.frequency.linearRampToValueAtTime(dt*X*.93,S+K);const O=n.createGain();O.gain.setValueAtTime(1e-4,S),O.gain.linearRampToValueAtTime(at*q,S+.16),O.gain.setValueAtTime(at*q,S+K-.4),O.gain.exponentialRampToValueAtTime(1e-4,S+K);const G=n.createBiquadFilter();G.type="lowpass",G.frequency.value=1500*B+700,J.connect(G),G.connect(O),O.connect(e),J.start(S),J.stop(S+K+.05)}U(V,K,.06*q,{f0:1800,f1:900,q:.6,attack:.12}),P(et*2,et*1.7,V+K-.05,.22,.07*q,{type:"sawtooth",lp:1400,attack:.02})},jazz(q=1){const B=_()+.03,V=132,et=60/V,W=[[0,3,.17],[.6,6,.14],[1,5,.24],[1.6,6,.14],[2,3,.17],[2.5,7,.17],[3,8,.3],[3.9,5,.17],[4.45,3,.4],[5.2,1,.2],[5.7,3,.2],[6.1,5,.18],[6.6,8,.2],[7.2,7,.2],[7.6,-2,.6]];for(const[dt,X,at]of W){const k=j(X),J=B+dt*et*.82,S=Math.max(.12,at*et);for(const[O,G,it]of[[1,.15,"sawtooth"],[2,.045,"square"],[.5,.04,"triangle"]]){const Q=n.createOscillator();Q.type=it,Q.frequency.setValueAtTime(k*O*.985,J),Q.frequency.linearRampToValueAtTime(k*O,J+.035);const pt=n.createOscillator();pt.frequency.value=5.6;const rt=n.createGain();rt.gain.value=O===1?k*.007:0,pt.connect(rt),rt.connect(Q.frequency),pt.start(J+.1),pt.stop(J+S+.1);const xt=n.createBiquadFilter();xt.type="lowpass",xt.Q.value=1.5,xt.frequency.setValueAtTime(900,J),xt.frequency.linearRampToValueAtTime(2600,J+.05),xt.frequency.exponentialRampToValueAtTime(1100,J+S);const Dt=n.createGain();Dt.gain.setValueAtTime(1e-4,J),Dt.gain.linearRampToValueAtTime(G*q,J+.025),Dt.gain.setValueAtTime(G*q*.85,J+Math.max(.04,S-.06)),Dt.gain.exponentialRampToValueAtTime(1e-4,J+S+.09),Q.connect(xt),xt.connect(Dt),Dt.connect(e),Q.start(J),Q.stop(J+S+.12)}}[[0,-19],[1,-16],[2,-14],[3,-12],[4,-14],[5,-16],[6,-17],[7,-19]].forEach(([dt,X],at)=>{const k=B+dt*et*.82*1.1+0,J=j(X),S=n.createOscillator();S.type="triangle",S.frequency.setValueAtTime(J,k);const O=n.createOscillator();O.type="sine",O.frequency.setValueAtTime(J*2,k);const G=n.createGain();G.gain.setValueAtTime(1e-4,k),G.gain.linearRampToValueAtTime(.2*q,k+.015),G.gain.exponentialRampToValueAtTime(1e-4,k+et*.9),S.connect(G);const it=n.createGain();it.gain.value=.25,O.connect(it),it.connect(G),G.connect(e),S.start(k),S.stop(k+et),O.start(k),O.stop(k+et)});for(let dt=0;dt<16;dt++){const X=B+dt*et*.41;U(X,dt%2?.06:.035,(dt%2?.045:.03)*q,{f0:dt%2?2200:5200,q:1,type:dt%2?"bandpass":"highpass"})}for(const dt of[1,3,5,7])w(2980,B+dt*et*.82,.25,.03*q,{type:"triangle"})},gator(q=1){const B=_();for(const[V,et,W,K,dt]of[[0,74,52,.55,.5],[.62,82,58,.42,.34]]){const X=B+V,at=n.createOscillator();at.type="sawtooth",at.frequency.setValueAtTime(et,X),at.frequency.exponentialRampToValueAtTime(W,X+K);const k=n.createOscillator();k.type="square",k.frequency.setValueAtTime(et*1.5,X),k.frequency.exponentialRampToValueAtTime(W*1.4,X+K);const J=n.createBiquadFilter();J.type="lowpass",J.frequency.value=340,J.Q.value=2;const S=n.createBiquadFilter();S.type="peaking",S.frequency.value=128,S.gain.value=12,S.Q.value=1.2;const O=n.createGain();O.gain.value=1e-4;const G=n.createGain();G.gain.value=.35;const it=n.createOscillator();it.type="sawtooth",it.frequency.value=27+V*6;const Q=n.createGain();Q.gain.value=.45,it.connect(Q),Q.connect(O.gain);const pt=n.createGain();pt.gain.setValueAtTime(1e-4,X),pt.gain.linearRampToValueAtTime(dt*q,X+.06),pt.gain.setValueAtTime(dt*q,X+K*.7),pt.gain.exponentialRampToValueAtTime(1e-4,X+K),at.connect(J),k.connect(G),G.connect(J),J.connect(S),S.connect(O),O.connect(pt),pt.connect(e),at.start(X),at.stop(X+K+.05),k.start(X),k.stop(X+K+.05),it.start(X),it.stop(X+K+.05),V===0&&U(X+.42,.34,.09*q,{f0:480,f1:1500,q:.7,type:"bandpass"})}},boom(q=1,B=0){const V=_()+B;P(112,36,V,.55,.6*q,{attack:.005,lp:300}),P(70,30,V+.01,.85,.32*q,{type:"triangle",attack:.005}),U(V,.75,.4*q,{f0:780,f1:160,q:.5,type:"lowpass",attack:.004}),U(V+.05,1.1,.11*q,{f0:3200,f1:5200,q:1,type:"highpass",attack:.25});for(let et=0;et<5;et++)U(V+.12+l.f()*.55,.035,.12*q*l.range(.5,1),{f0:3600+l.f()*2500,q:2,type:"bandpass"})},launch(q=1){const B=_();U(B,.95,.1*q,{f0:420,f1:3400,q:1.6,type:"bandpass",attack:.4}),P(900,2800,B,.9,.025*q,{attack:.5})},fortune(){const q=_();[587.33,739.99,880,1108.73,1318.5,1479.98].forEach((B,V)=>F(B,q+V*.085,.11,-.3+V*.12)),[1174.66,1479.98,1760].forEach((B,V)=>F(B,q+.62+V*.12,.07,.3-V*.2)),U(q,1.2,.025,{f0:5e3,f1:8e3,q:.8,type:"bandpass",attack:.4})},sparkle(q=1){const B=_();for(let V=0;V<9;V++)F(j(14+Math.floor(l.f()*14)),B+V*.045+l.f()*.02,.06*q,l.range(-.5,.5))},beads(q=1){const B=_();for(let V=0;V<8;V++)P(700+l.f()*900,1500+l.f()*900,B+V*.035+l.f()*.03,.07,.07*q,{type:"triangle"});[1046.5,1318.5,1568,2093].forEach((V,et)=>F(V,B+.12+et*.06,.07*q,l.range(-.4,.4))),U(B+.1,.5,.04*q,{f0:6e3,q:.8,type:"highpass",attack:.05})},ding(){const q=_();for(const[B,V,et]of[[1,.16,.9],[2.02,.08,.6],[3.1,.04,.35],[4.2,.025,.25]])w(1568*B,q,et,V);F(783.99,q+.16,.08)},strum(q=1){const B=_();[196,246.94,293.66,392,493.88].forEach((V,et)=>D(V,B+et*.035,{vol:.105*q,dur:1.7,type:"sawtooth",lp0:2600,lp1:380,pan:-.3+et*.15})),[440,523.25,587.33,523.25].forEach((V,et)=>D(V,B+.42+et*.15,{vol:.07*q,dur:.9,type:"triangle",lp0:2800,lp1:600,pan:.15}))},horn(){const q=_();for(const B of[0,.34])for(const V of[392,494])for(const et of[-5,5]){const W=n.createOscillator();W.type="square",W.frequency.value=V,W.detune.value=et;const K=n.createBiquadFilter();K.type="lowpass",K.frequency.value=1500;const dt=n.createGain();dt.gain.setValueAtTime(1e-4,q+B),dt.gain.linearRampToValueAtTime(.075,q+B+.012),dt.gain.setValueAtTime(.075,q+B+.2),dt.gain.exponentialRampToValueAtTime(1e-4,q+B+.28),W.connect(K),K.connect(dt),dt.connect(e),W.start(q+B),W.stop(q+B+.32)}},artist(){const q=_();F(659.25,q,.09,-.2),F(987.77,q+.11,.08,.2),U(q,.5,.03,{f0:2600,q:1.4,type:"bandpass",attack:.08})},goal(){const q=_();[523.25,659.25,783.99,1046.5,1318.5].forEach((B,V)=>F(B,q+V*.07,.11))}};function lt(q,B,V){const et=3+Math.floor(l.f()*4);for(let W=0;W<et;W++){const K=q+W*.042;w(V,K,.034,B,{attack:.006,pan:l.range(-.6,.6),bus:null})}}function ot(q,B){for(let V=0;V<2;V++){const et=n.createOscillator();et.type="sawtooth",et.frequency.setValueAtTime(150-V*18,q+V*.13);const W=n.createBiquadFilter();W.type="bandpass",W.frequency.value=560,W.Q.value=3.2;const K=n.createGain();K.gain.setValueAtTime(1e-4,q+V*.13),K.gain.linearRampToValueAtTime(B,q+V*.13+.02),K.gain.exponentialRampToValueAtTime(1e-4,q+V*.13+.09),et.connect(W),W.connect(K),K.connect(i),et.start(q+V*.13),et.stop(q+V*.13+.12)}}function _t(q){if(!n||!o)return;const B=n.currentTime,V=c,et=V==="night"?{wave:.06,pad:.036,padCut:620,breeze:.022,cricket:.032,frog:.035,ripple:.014}:V==="blue"?{wave:.062,pad:.03,padCut:540,breeze:.028,cricket:.018,frog:.02,ripple:.012}:{wave:.056,pad:.018,padCut:470,breeze:.036,cricket:.004,frog:.006,ripple:.01},W=1-Math.exp(-q*1.4);M.wave+=(et.wave-M.wave)*W,M.pad+=(et.pad-M.pad)*W,M.padCut+=(et.padCut-M.padCut)*W,M.breeze+=(et.breeze-M.breeze)*W,M.cricket+=(et.cricket-M.cricket)*W,M.frog+=(et.frog-M.frog)*W;const K=et.ripple;if(g.gain.setTargetAtTime(M.wave,B,.25),m.gain.setTargetAtTime(M.pad,B,.3),p.frequency.setTargetAtTime(M.padCut,B,.3),d.gain.setTargetAtTime(M.breeze,B,.25),x.gain.setTargetAtTime(K,B,.3),h-=q,h<=0){if(M.cricket>.006){const dt=1+Math.floor(l.f()*3);for(let X=0;X<dt;X++)lt(B+X*.035+l.f()*.05,M.cricket*l.range(.6,1.1),l.range(3700,4700))}h=l.range(.35,1.7)}if(f-=q,f<=0&&(M.frog>.008&&ot(B+.02,M.frog*l.range(.6,1)),f=l.range(1.6,5.2)),u-=q,u<=0){if(o){const dt=V==="night"?.11:.075,X=B+.05,at=196;for(const k of[at,at*1.26,at*1.5]){const J=n.createOscillator();J.type="triangle",J.frequency.setValueAtTime(k*.97,X),J.frequency.linearRampToValueAtTime(k,X+.25),J.frequency.setValueAtTime(k,X+1),J.frequency.linearRampToValueAtTime(k*.95,X+1.5);const S=n.createBiquadFilter();S.type="lowpass",S.frequency.value=620;const O=n.createGain();O.gain.setValueAtTime(1e-4,X),O.gain.linearRampToValueAtTime(dt*.3,X+.3),O.gain.setValueAtTime(dt*.3,X+1),O.gain.exponentialRampToValueAtTime(1e-4,X+1.5),J.connect(S),S.connect(O),O.connect(i),O.connect(s),J.start(X),J.stop(X+1.55)}}u=l.range(32,58)}}return{get enabled(){return o},get ctx(){return n},setMood(q){c=q},toggle(){return y()?(o=!o,o?(n.state==="suspended"&&n.resume(),t.gain.cancelScheduledValues(n.currentTime),t.gain.setTargetAtTime(.85,n.currentTime,.12),setTimeout(()=>{o&&n&&H.artist()},120)):(t.gain.cancelScheduledValues(n.currentTime),t.gain.setTargetAtTime(1e-4,n.currentTime,.08)),o):!1},play(q,...B){if(!(!n||!o||!H[q]))try{H[q](...B)}catch{}},update:_t}}const co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const lx=new Uc(-1,1,1,-1,0,1);class hx extends Ae{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const ux=new hx;class kc{constructor(t){this._mesh=new Xt(ux,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Lh extends Ns{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=na.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new kc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class _l extends Ns{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class fx extends Ns{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new gt);this._width=i.width,this._height=i.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lh(co),this.copyPass.material.blending=si,this.clock=new Bf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,a=this.passes.length;s<a;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}_l!==void 0&&(o instanceof _l?i=!0:o instanceof fx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class px extends Ns{constructor(t,e,i=null,s=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Tt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const mx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ds extends Ns{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new Tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(a,o,{type:Gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new bn(a,o,{type:Gn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new bn(a,o,{type:Gn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),o=Math.round(o/2)}const r=mx;this.highPassUniforms=na.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new gt(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=na.clone(co.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Tt,this._oldClearAlpha=1,this._basic=new Le,this._fsQuad=new kc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new gt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),r=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ds.BlurDirectionX=new gt(1,0);Ds.BlurDirectionY=new gt(0,1);const Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gx extends Ns{constructor(){super(),this.uniforms=na.clone(Qa.uniforms),this.material=new Pf({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new kc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Al?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const xx={uniforms:{tDiffuse:{value:null},uResolution:{value:new gt(1,1)},uFocus:{value:.52},uBand:{value:.16},uBlur:{value:2.4},uVignette:{value:.45},uSaturation:{value:1.16},uContrast:{value:1.04},uWarmth:{value:.2}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocus, uBand, uBlur, uVignette, uSaturation, uContrast, uWarmth;
    varying vec2 vUv;

    void main() {
      // ── tilt-shift: blur grows with vertical distance from a focus line ──
      float d = abs(vUv.y - uFocus) + 0.09 * abs(vUv.x - 0.5);
      float b = smoothstep(uBand, uBand + 0.36, d);
      b = pow(b, 1.55);
      float r = b * uBlur;                       // blur radius in buffer pixels
      vec2 texel = 1.0 / uResolution;

      vec4 col = vec4(0.0);
      if (r < 0.05) {
        col = texture2D(tDiffuse, vUv);
      } else {
        float wsum = 0.0;
        for (int j = -2; j <= 2; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 off = vec2(float(i) * r * 0.72, float(j) * r * 1.22) * texel;
            float w = exp(-(float(i) * float(i) * 0.34 + float(j) * float(j) * 0.22));
            col += texture2D(tDiffuse, vUv + off) * w;
            wsum += w;
          }
        }
        col /= wsum;
      }

      col.rgb = max(col.rgb, vec3(0.0));
      // ── colour grade ──
      col.rgb *= vec3(1.0 + uWarmth * 0.075, 1.0 + uWarmth * 0.024, 1.0 - uWarmth * 0.082);
      float lum = dot(col.rgb, vec3(0.2126, 0.7152, 0.0722));
      col.rgb = mix(vec3(lum), col.rgb, uSaturation);
      col.rgb = (col.rgb - 0.18) * uContrast + 0.18;
      // ── vignette ──
      vec2 q = (vUv - 0.5) * vec2(1.06, 1.0);
      float vig = 1.0 - uVignette * smoothstep(0.26, 0.80, length(q));
      col.rgb *= vig;
      gl_FragColor = vec4(max(col.rgb, vec3(0.0)), col.a);
    }
  `};function _x(n,t,e){const i=n.getDrawingBufferSize(new gt),s=n.getPixelRatio(),a=new bn(Math.max(2,i.x),Math.max(2,i.y),{type:Gn,samples:4,depthBuffer:!0}),o=new dx(n,a);o.setPixelRatio(s),o.setSize(i.x/s,i.y/s);const r=new px(t,e);o.addPass(r);const c=new Ds(new gt(i.x/s,i.y/s),.55,.62,.64);o.addPass(c);const l=new Lh(xx);l.uniforms.uResolution.value.set(i.x,i.y),o.addPass(l);const h=new gx;o.addPass(h);let u=s;function f(p,x,g){g&&(u=g,o.setPixelRatio(g)),o.setSize(p,x),c.resolution.set(p,x),l.uniforms.uResolution.value.set(Math.round(p*u),Math.round(x*u)),c.setSize(Math.round(p*u),Math.round(x*u))}function m(p,x=u){c.strength=p.bloom,c.threshold=p.bloomThreshold,c.radius=.62;const g=l.uniforms;g.uFocus.value=p.grade.focus,g.uBand.value=p.grade.band,g.uBlur.value=p.grade.blur*x,g.uVignette.value=p.grade.vignette,g.uSaturation.value=p.grade.saturation,g.uContrast.value=p.grade.contrast,g.uWarmth.value=p.grade.warmth}return{composer:o,bloomPass:c,tiltPass:l,renderPass:r,outputPass:h,setSize:f,applyMood:m,get pixelRatio(){return u},render(){o.render()}}}const Tn=n=>document.querySelector(n),vx=Tn("#app"),Mx=Tn("#loader"),yx=Tn("#loader-fill"),gc=Tn("#loader-phase"),Pn=Tn("#scene"),vi=Tn("#tooltip"),vl=Tn("#tooltip-text"),js=Tn("#toast"),bx=Tn("#compass-needle"),to=Tn("#btn-fireworks"),gr=Tn("#btn-audio"),eo=Tn("#btn-orbit"),Ml=Array.from(document.querySelectorAll("[data-mood]")),yl=Array.from(document.querySelectorAll("[data-view]"));js.setAttribute("role","status");js.setAttribute("aria-live","polite");const _n=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0)));function sn(n,t){yx.style.transform=`scaleX(${Math.max(0,Math.min(1,n))})`,t&&(gc.textContent=t)}let bl=0;function We(n,t=3400){js.textContent=n,js.classList.add("show"),clearTimeout(bl),bl=setTimeout(()=>js.classList.remove("show"),t)}const xr={overview:{pos:[0,20.6,29.6],target:[0,.35,.9]},square:{pos:[1,5.4,13.2],target:[-.05,1.25,.45]},bourbon:{pos:[9.6,3.05,-5.1],target:[-8.2,.72,-6.55]},river:{pos:[3.4,6.6,25.8],target:[.4,.6,9.4]}},Sx=["A brass band will find you before sundown — follow the trumpet.","You will meet a stranger wearing purple, green and gold. Lend them a nickel.","Three beignets are in your future. Powdered sugar is inevitable.","The river remembers every name it has ever carried. Yours is next.","A streetcar named Desire passes twice; the second time, get on.","Beneath the live oak, an old secret is waiting for a new listener.","Good luck follows you like Spanish moss — lightly, and everywhere.","Tonight the gator will smile at you. Do not smile back.","Your fortune is written in café au lait: sweet, strong, and best shared.","Lagniappe! A little something extra is headed your way."],Sl=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;async function wx(){const n=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=new w1({canvas:Pn,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});let e=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(e),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=an,t.toneMapping=_c,t.toneMappingExposure=Ya.golden.exposure,t.shadowMap.enabled=!0,t.shadowMap.type=Tl,t.info.autoReset=!0;const i=new Xu;i.background=new Tt("#0b0c1e"),i.fog=new Ac("#7a4c56",.008);const s=new fn(38,window.innerWidth/window.innerHeight,.1,420);s.position.fromArray(xr.overview.pos);const a=new E1(s,Pn);a.target.fromArray(xr.overview.target),a.enableDamping=!0,a.dampingFactor=.065,a.rotateSpeed=.55,a.zoomSpeed=.85,a.panSpeed=.8,a.minDistance=3.4,a.maxDistance=56,a.minPolarAngle=.1,a.maxPolarAngle=1.47,a.screenSpacePanning=!1,a.autoRotate=!1,a.autoRotateSpeed=.3,a.update(),Pn.style.cursor="grab";const o=new Uf(16767412,4862789,.95);i.add(o);const r=new E0(16757354,3.35);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.left=-17.5,r.shadow.camera.right=17.5,r.shadow.camera.top=17.5,r.shadow.camera.bottom=-17.5,r.shadow.camera.near=1,r.shadow.camera.far=110,r.shadow.bias=-45e-5,r.shadow.normalBias=.028,r.target.position.set(0,0,0),i.add(r,r.target);const c=new E0(8359904,.45);c.position.set(18,12,-14),i.add(c);const l={scene:i,mats:W1(),dynMats:X1(),builder:new oa,rng:new ze(1718),plantings:[],artistSpots:[],birdFlocks:[],courtyards:[],lamps:[],lightSpots:[],neonMats:[],signMats:[],proxies:[],proxyGroup:new ce,staticGroup:new ce};l.proxyGroup.name="proxies",l.staticGroup.name="city-static",i.add(l.proxyGroup,l.staticGroup),sn(.05,"Unrolling the river…"),await _n();const h=$1();i.add(h.mesh),sn(.1,"Pouring the Mississippi…"),await _n();const u=i2(l);sn(.2,"Raising the French Quarter…"),await _n(),g2(l),sn(.32,"Planting Jackson Square…"),await _n(),y2(l),sn(.4,"Crowning St. Louis Cathedral…"),await _n(),_2(l),hl(l,{x:-3.16,z:-.56,W:2.92,D:1.66,wall:"#ead7b2",roofColor:"#474b57",name:"THE CABILDO",bays:5,shutter:"#2d5a4c"}),hl(l,{x:3.16,z:-.56,W:2.92,D:1.66,wall:"#f0e2c6",roofColor:"#4b4a55",name:"THE PRESBYTÈRE",bays:5,shutter:"#355a5e"}),sn(.48,"Brick by brick along the Pontalba…"),await _n(),ul(l,{x:-3.975,z:1.82,ry:Math.PI/2,wall:"#ad5a45",roofColor:"#4a4d57",name:"PONTALBA",side:-1}),ul(l,{x:3.975,z:1.82,ry:-Math.PI/2,wall:"#b46248",roofColor:"#4e4a52",name:"PONTALBA",side:1}),sn(.56,"Opening the cafés & markets…"),await _n(),P2(l,v2),sn(.66,"Letting the gardens grow…"),await _n(),G2(l),sn(.76,"Setting the last cobblestones…"),await _n(),s2(l),l.staticMeshes=l.builder.merge(l.mats,l.staticGroup),sn(.82,"Inviting the people of New Orleans…"),await _n(),tx(l),sn(.88,"Sounding the streetcar bells…"),await _n(),l.vehicles=ax(l,u),l.trackPath=u.trackPath,sn(.93,"Lighting the lamps…"),await _n();const f=ox(l),m=rx(l),p=cx(),x=_x(t,i,s);let g="golden";const d=fc(Ya.golden);let v=null;const M=new z;function y(k,J){t.toneMappingExposure=k.exposure,r.color.copy(k.sun.color),r.intensity=k.sun.intensity,r.position.set(k.sun.pos[0],k.sun.pos[1],k.sun.pos[2]),c.color.copy(k.fill.color),c.intensity=k.fill.intensity,c.position.set(k.fill.pos[0],k.fill.pos[1],k.fill.pos[2]),o.color.copy(k.hemi.sky),o.groundColor.copy(k.hemi.ground),o.intensity=k.hemi.intensity,i.fog.color.copy(k.fog.color),i.fog.density=k.fog.density*1.7,M.set(k.sun.pos[0],k.sun.pos[1],k.sun.pos[2]).normalize();const S=.42+.58*(1-se(k.stars,0,1));Q1(h.uniforms,k,M,J,S),u.riverMat&&ol(u.riverMat.uniforms,k,M,J,.28+.42*k.glow),u.pondMat&&ol(u.pondMat.uniforms,k,M,J,.22+.5*k.glow),l.waterRiver=u.riverMat,l.waterPond=u.pondMat,l.mats.winLit.emissiveIntensity=k.winLit,l.mats.winDim.emissiveIntensity=k.winDim,l.mats.winDark.emissiveIntensity=k.winDark,l.mats.glow.color.setScalar(k.glow*.95),l.dynMats.glass.emissiveIntensity=.5+.45*k.winLit;const O=.45+k.neon*.62;for(const it of l.neonMats)it.color.setScalar((it.userData.neonBase??1.05)*O);const G=.6+.4*se(k.neon,0,2.4);for(const it of l.signMats)it.color.setScalar((it.userData.signBase??.94)*G);x.applyMood(k,t.getPixelRatio())}function A(){for(const k of Ml)k.classList.toggle("active",k.dataset.mood===g)}function R(k){if(!Ya[k]||k===g)return;v={from:fc(d),to:k,t:0,dur:2.3},g=k,p.setMood(k),A(),We({golden:"Golden Hour settles over the Quarter",blue:"Blue Hour — the lamps begin to glow",night:"Night falls on the Crescent City"}[k]||"",2400)}A(),p.setMood(g);let E=null;function I(k){for(const J of yl)J.classList.toggle("active",J.dataset.view===k)}function b(k,J=1.9){const S=xr[k];S&&(E={t:0,dur:J,p0:s.position.clone(),p1:new z().fromArray(S.pos),t0:a.target.clone(),t1:new z().fromArray(S.target)},a.enabled=!1,vi.classList.remove("show"),I(k))}let _=!n,w=0;function P(){eo.classList.toggle("on",_),eo.innerHTML=`<span class="${_?"on":"off"}">◉</span> Auto-orbit`}P(),eo.addEventListener("click",()=>{_=!_,w=0,P(),We(_?"Slow orbit resumed — sit back and watch the city turn.":"Orbit paused — drag to explore at your own pace.",2200)});const U=[];function C(k,J){U.push(setTimeout(J,k))}function D(k=!0){const J=g==="golden"?7:9;f.show(J);const S=k?1:.8;p.play("launch",S),C(520,()=>p.play("launch",S*.8)),C(1e3,()=>p.play("boom",S*.9)),C(1380,()=>p.play("boom",S*.7)),C(1720,()=>p.play("launch",S*.8)),C(2180,()=>p.play("boom",S)),C(2560,()=>p.play("boom",S*.8)),C(2900,()=>p.play("boom",S)),C(3350,()=>p.play("boom",S*1)),C(3850,()=>p.play("boom",S*.85)),k&&(to.classList.remove("spark"),to.offsetWidth,to.classList.add("spark"),We("Fireworks over the Mississippi — laissez les bons temps rouler!",3200))}to.addEventListener("click",()=>D(!0)),gr.addEventListener("click",()=>{const k=p.toggle();gr.classList.toggle("on",k),gr.innerHTML=`♪ Sound <span class="${k?"on":"off"}">${k?"on":"off"}</span>`,k?We("Sound on — river breeze, crickets on the bayou & soft city jazz",2800):We("Sound off",1400)});const F=new kf,j=new gt,H={x:0,y:0,inside:!1,down:!1,moved:!1,downT:0,downX:0,downY:0};let lt=[];function ot(k,J){const S=Pn.getBoundingClientRect();j.x=(k-S.left)/S.width*2-1,j.y=-((J-S.top)/S.height)*2+1,F.setFromCamera(j,s);const O=F.intersectObjects(lt,!1);for(const G of O){const it=G.object.userData.proxy;if(it)return{info:it,object:G.object}}return null}const _t=k=>k[Math.floor(Math.random()*k.length)%k.length],q=["#a55cff","#f2c14e","#c08bff"],B=["#a55cff","#3fe39a","#f2c14e"];function V(k,J){switch(k.id){case"cafe":{m.boostSteam(),p.play("ding");const S=l.cafe;f.sparkle(S.cx,(S.y??.03)+.95,S.cz-.05,["#f2c14e","#fff0c8","#ffc27a"]),We("Café du Monde — café au lait, hot beignets, and a little powdered sugar on your shoes.",3200);break}case"market":{p.play("jazz",.85),p.play("beads",.9);const S=l.market;f.beads((S.x0+S.x1)/2,1,S.z+.1,B),We("The French Market — pralines, oysters, peppers & a trumpet riff drift down the stalls.",3200);break}case"gazebo":{p.play("strum",.95);const S=l.gazebo;f.sparkle(S.x,S.y+1.05,S.z,q),We("The gazebo band swings into “When the Saints Go Marching In.”",3e3);break}case"chapel":{p.play("chime",.95),p.play("bell",.55);const S=l.chapel;f.sparkle(S.x,1.42,S.z,["#fff0c8","#f2c14e","#c08bff"]),We("St. Mary’s Chapel rings the Angelus across its garden of ivy and old stones.",3200);break}case"gator":{l.nature.gator.react(),p.play("gator",1);const S=l.nature.gator.pos;f.bubbles(S.x,S.y+.04,S.z,16),We("The bayou gator grunts, rolls his golden eyes, and slips under the duckweed.",3200);break}case"fortune":{p.play("fortune");const S=l.fortuneSpot;f.sparkle(S.x,.72,S.z,q),We("Madame Laveau turns the cards: “"+_t(Sx)+"”",4200);break}case"artists":{p.play("artist"),l.artistSpots.forEach((S,O)=>{const G=O%2?q:B;f.sparkle(S.x+.05,.52,S.z-.1,G)}),We("The Jackson Square painters touch up their canvases — fresh purple, green & gold.",3200);break}case"band":{const S=l.people.band;S.excite=2.8,p.play("jazz",1),p.play("beads",.85);const O=S.proxy?S.proxy.position:{x:0,z:1.8};f.beads(O.x,.95,O.z+.25,B),We("The second line picks up the beat — let the good times roll!",3200);break}case"streetcar":{p.play("streetcarDing"),f.sparkle(J.parent.position.x,.86,J.parent.position.z,["#f2c14e","#ffd9a0","#ffb347"]),We("Ding-ding! The St. Charles streetcar rolls around the Quarter on its overhead wire.",3e3);break}case"boat":{p.play("boatWhistle",1);const S=l.boat.root.position;f.sparkle(S.x,S.y+2.25,S.z,["#f2c14e","#fff0c8","#ff9c58"]),We("The S.S. Natchez sounds her calliope whistle — all aboard for a river cruise!",3400);break}case"taxi":{p.play("horn"),We("Beep-beep! The yellow taxi weaves around Jackson Square like it owns St. Ann Street.",2900);break}default:We(k.label||"Good times roll here.",2400)}}Pn.addEventListener("pointerdown",k=>{H.down=!0,H.moved=!1,H.downT=performance.now(),H.downX=k.clientX,H.downY=k.clientY,w=W+6.5}),window.addEventListener("pointermove",k=>{H.x=k.clientX,H.y=k.clientY,H.down&&Math.abs(k.clientX-H.downX)+Math.abs(k.clientY-H.downY)>6&&(H.moved=!0)}),Pn.addEventListener("pointerenter",()=>{H.inside=!0}),Pn.addEventListener("pointerleave",()=>{H.inside=!1,vi.classList.remove("show")}),window.addEventListener("pointerup",k=>{if(!H.down)return;H.down=!1;const J=performance.now()-H.downT;if(Math.abs(k.clientX-H.downX)+Math.abs(k.clientY-H.downY),!H.moved&&J<650&&J>8){const S=ot(k.clientX,k.clientY);S&&V(S.info,S.object)}}),window.addEventListener("blur",()=>{H.down=!1});for(const k of Ml)k.addEventListener("click",()=>R(k.dataset.mood));for(const k of yl)k.addEventListener("click",()=>b(k.dataset.view));window.addEventListener("keydown",k=>{if(k.metaKey||k.ctrlKey||k.altKey)return;const J=k.target&&k.target.tagName||"";J==="INPUT"||J==="TEXTAREA"||(k.key>="1"&&k.key<="4"?b(["overview","square","bourbon","river"][Number(k.key)-1]):k.key==="f"||k.key==="F"?D(!0):(k.key==="o"||k.key==="O")&&eo.click())});function et(){const k=window.innerWidth,J=window.innerHeight;e=Math.min(window.devicePixelRatio||1,2),t.setPixelRatio(e),t.setSize(k,J,!1),s.aspect=k/J;const S=k/J;s.fov=S<1.1?38+(1.1-S)*30:38,s.updateProjectionMatrix(),x.setSize(k,J,e),m.setPixelRatio(e),f.points.material.uniforms.uPixelRatio.value=e,x.applyMood(d,e)}window.addEventListener("resize",et),et();let W=0,K=performance.now(),dt=0,X=!1;y(d,0);function at(k){requestAnimationFrame(at);const J=(k-K)/1e3;K=k;const S=se(J||.016,1e-4,.05),O=se(J||.016,1e-4,.3);W+=S;const G=W;if(E){E.t+=O/E.dur;const Q=Sl(se(E.t,0,1));s.position.lerpVectors(E.p0,E.p1,Q),s.position.y+=Math.sin(Math.PI*Q)*1.4,a.target.lerpVectors(E.t0,E.t1,Q),s.lookAt(a.target),E.t>=1&&(s.position.copy(E.p1),a.target.copy(E.t1),E=null,a.enabled=!0,a.update())}else{a.autoRotate=_&&G>w&&!H.down,a.update();const Q=a.target,pt=se(Q.x,-11,11),rt=se(Q.y,0,4.2),xt=se(Q.z,-8.6,9.8);(pt!==Q.x||rt!==Q.y||xt!==Q.z)&&(s.position.x+=pt-Q.x,s.position.y+=rt-Q.y,s.position.z+=xt-Q.z,Q.set(pt,rt,xt))}if(h.mesh.position.copy(s.position),v){v.t+=O/v.dur;const Q=Sl(se(v.t,0,1));Mh(d,v.from,Ya[v.to],Q),y(d,G),v.t>=1&&(v=null)}h.uniforms.uTime.value=G,u.riverMat&&(u.riverMat.uniforms.uTime.value=G),u.pondMat&&(u.pondMat.uniforms.uTime.value=G),l.nature.update(S,G),l.people.update(S,G),l.vehicles.update(S,G,{mood:d}),f.update(S,G),m.update(S,G,d),p.update(S);const it=Math.atan2(s.position.x-a.target.x,s.position.z-a.target.z);if(bx.setAttribute("transform",`rotate(${it*180/Math.PI} 32 32)`),H.inside&&!H.down&&!E&&X){lt.length===0&&(lt=l.proxies.map(pt=>pt.mesh));const Q=ot(H.x,H.y);Q?(Q.info,vl.textContent!==Q.info.label&&(vl.textContent=Q.info.label),vi.style.left=H.x+"px",vi.style.top=H.y+"px",vi.classList.add("show"),Pn.style.cursor="pointer"):(vi.classList.remove("show"),Pn.style.cursor="grab")}else H.down?(vi.classList.remove("show"),Pn.style.cursor="grabbing"):(vi.classList.remove("show"),Pn.style.cursor=E?"default":"grab");x.render(),dt++,!X&&dt>=2&&(X=!0,sn(1,"Welcome to New Orleans"),vx.classList.add("ready"),Mx.classList.add("done"))}lt=l.proxies.map(k=>k.mesh),window.__city={world:l,renderer:t,scene:i,camera:s,controls:a,fireworks:f,atmosphere:m,audio:p,post:x,sky:h,setMood:R,flyTo:b,showFireworks:D,toast:We,get mood(){return g},get time(){return W},get ready(){return X},trigger:k=>{const J=l.proxies.find(S=>S.info.id===k);J&&V(J.info,J.mesh)}},sn(.97,"Lighting the lamps…"),K=performance.now(),requestAnimationFrame(at)}wx().catch(n=>{console.error(n),gc&&(gc.textContent="The river would not unroll — "+(n&&n.message?n.message:"unknown error"))});
