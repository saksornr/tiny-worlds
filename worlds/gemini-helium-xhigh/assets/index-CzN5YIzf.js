(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const ml="184",_s={ROTATE:0,DOLLY:1,PAN:2},ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iu=0,jl=1,su=2,Ko=1,_h=2,Ys=3,Mi=0,nn=1,Ie=2,zn=0,xs=1,Ms=2,Jl=3,$l=4,ou=5,Pi=100,ru=101,au=102,lu=103,cu=104,hu=200,uu=201,du=202,fu=203,ga=204,_a=205,pu=206,mu=207,gu=208,_u=209,xu=210,vu=211,Mu=212,Su=213,yu=214,xa=0,va=1,Ma=2,Ss=3,Sa=4,ya=5,ba=6,wa=7,gl=0,bu=1,wu=2,kn=0,_l=1,xl=2,vl=3,pr=4,Ml=5,Sl=6,yl=7,xh=300,Fi=301,ys=302,br=303,wr=304,mr=306,$s=1e3,Pn=1001,Ea=1002,$e=1003,Eu=1004,fo=1005,Ke=1006,Er=1007,Di=1008,_n=1009,vh=1010,Mh=1011,Qs=1012,bl=1013,Hn=1014,In=1015,xn=1016,wl=1017,El=1018,to=1020,Sh=35902,yh=35899,bh=1021,wh=1022,bn=1023,si=1026,Ui=1027,Tl=1028,Al=1029,Oi=1030,Cl=1031,Rl=1033,jo=33776,Jo=33777,$o=33778,Qo=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Pa=36196,Ia=37492,La=37496,Da=37488,Ua=37489,ir=37490,Na=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Ga=37813,Ha=37814,Va=37815,Wa=37816,Xa=37817,Ya=37818,qa=37819,Za=37820,Ka=37821,ja=36492,Ja=36494,$a=36495,Qa=36283,tl=36284,sr=36285,el=36286,Tu=3200,or=0,Au=1,ti="",Ge="srgb",rr="srgb-linear",ar="linear",Se="srgb",qi=7680,Ql=519,Cu=512,Ru=513,Pu=514,Pl=515,Iu=516,Lu=517,Il=518,Du=519,nl=35044,tc="300 es",Bn=2e3,eo=2001;function Uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){const i=lr("canvas");return i.style.display="block",i}const ec={};function cr(...i){const t="THREE."+i.shift();console.log(t,...i)}function Eh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Eh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=Eh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function il(...i){const t=i.join(" ");t in ec||(ec[t]=!0,se(...i))}function Fu(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const Ou={[xa]:va,[Ma]:ba,[Sa]:wa,[Ss]:ya,[va]:xa,[ba]:Ma,[wa]:Sa,[ya]:Ss};class yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tr=Math.PI/180,sl=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Bu(i,t){return(i%t+t)%t}function Tr(i,t,e){return(1-e)*i+e*t}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zu={DEG2RAD:tr},Vl=class Vl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vl.prototype.isVector2=!0;let rt=Vl;class Si{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=o[r+0],d=o[r+1],g=o[r+2],y=o[r+3];if(f!==y||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*y;m<0&&(h=-h,d=-d,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){const x=Math.acos(m),v=Math.sin(x);p=Math.sin(p*x)/v,a=Math.sin(a*x)/v,l=l*p+h*a,c=c*p+d*a,u=u*p+g*a,f=f*p+y*a}else{l=l*p+h*a,c=c*p+d*a,u=u*p+g*a,f=f*p+y*a;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=o[r],h=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+u*f+l*d-c*h,t[e+1]=l*g+u*h+c*f-a*d,t[e+2]=c*g+u*d+a*h-l*f,t[e+3]=u*g-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(o/2),h=l(n/2),d=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(o-c)*d,this._z=(r-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(o-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(r-s)/d,this._x=(o+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Wl=class Wl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),u=2*(a*e-o*s),f=2*(o*n-r*e);return this.x=e+l*c+r*f-a*u,this.y=n+l*u+a*c-o*f,this.z=s+l*f+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wl.prototype.isVector3=!0;let T=Wl;const Ar=new T,nc=new Si,Xl=class Xl{constructor(t,e,n,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],x=s[1],v=s[4],M=s[7],C=s[2],w=s[5],R=s[8];return o[0]=r*y+a*x+l*C,o[3]=r*m+a*v+l*w,o[6]=r*p+a*M+l*R,o[1]=c*y+u*x+f*C,o[4]=c*m+u*v+f*w,o[7]=c*p+u*M+f*R,o[2]=h*y+d*x+g*C,o[5]=h*m+d*v+g*w,o[8]=h*p+d*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*r-a*c,h=a*l-u*o,d=c*o-r*l,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return t[0]=f*y,t[1]=(s*c-u*n)*y,t[2]=(a*n-s*r)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*o-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cr.makeScale(t,e)),this}rotate(t){return this.premultiply(Cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xl.prototype.isMatrix3=!0;let le=Xl;const Cr=new le,ic=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){const i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Se&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Se&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return il("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return il("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}const _e=ku();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zi;class Gu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=lr("canvas")),Zi.width=t.width,Zi.height=t.height;const s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ni(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hu=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Rr(s[r].image)):o.push(Rr(s[r]))}else o=Rr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Rr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}let Vu=0;const Pr=new T;class sn extends yi{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Pn,s=Pn,o=Ke,r=Di,a=bn,l=_n,c=sn.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ei(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Pr).x}get height(){return this.source.getSize(Pr).y}get depth(){return this.source.getSize(Pr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=xh;sn.DEFAULT_ANISOTROPY=1;const Yl=class Yl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,M=(d+1)/2,C=(p+1)/2,w=(u+h)/4,R=(f+y)/4,_=(g+m)/4;return v>M&&v>C?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=w/n,o=R/n):M>C?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=w/s,o=_/s):C<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),n=R/o,s=_/o),this.set(n,s,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-y)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yl.prototype.isVector4=!0;let De=Yl;class Wu extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},o=new sn(s),r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends Wu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Th extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fr=class fr{constructor(t,e,n,s,o,r,a,l,c,u,f,h,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,u,f,h,d,g,y,m)}set(t,e,n,s,o,r,a,l,c,u,f,h,d,g,y,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),o=1/Ki.setFromMatrixColumn(t,1).length(),r=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const h=r*u,d=r*f,g=a*u,y=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*u,d=l*f,g=c*u,y=c*f;e[0]=h+y*a,e[4]=g*a-d,e[8]=r*c,e[1]=r*f,e[5]=r*u,e[9]=-a,e[2]=d*a-g,e[6]=y+h*a,e[10]=r*l}else if(t.order==="ZXY"){const h=l*u,d=l*f,g=c*u,y=c*f;e[0]=h-y*a,e[4]=-r*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*u,e[9]=y-h*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const h=r*u,d=r*f,g=a*u,y=a*f;e[0]=l*u,e[4]=g*c-d,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,d=r*c,g=a*l,y=a*c;e[0]=l*u,e[4]=y-h*f,e[8]=g*f+d,e[1]=f,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+g,e[10]=h-y*f}else if(t.order==="XZY"){const h=r*l,d=r*c,g=a*l,y=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+y,e[5]=r*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yu,t,qu)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),di.crossVectors(n,pn),di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),di.crossVectors(n,pn)),di.normalize(),po.crossVectors(pn,di),s[0]=di.x,s[4]=po.x,s[8]=pn.x,s[1]=di.y,s[5]=po.y,s[9]=pn.y,s[2]=di.z,s[6]=po.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],x=n[3],v=n[7],M=n[11],C=n[15],w=s[0],R=s[4],_=s[8],E=s[12],D=s[1],I=s[5],k=s[9],X=s[13],W=s[2],O=s[6],z=s[10],B=s[14],nt=s[3],it=s[7],ft=s[11],bt=s[15];return o[0]=r*w+a*D+l*W+c*nt,o[4]=r*R+a*I+l*O+c*it,o[8]=r*_+a*k+l*z+c*ft,o[12]=r*E+a*X+l*B+c*bt,o[1]=u*w+f*D+h*W+d*nt,o[5]=u*R+f*I+h*O+d*it,o[9]=u*_+f*k+h*z+d*ft,o[13]=u*E+f*X+h*B+d*bt,o[2]=g*w+y*D+m*W+p*nt,o[6]=g*R+y*I+m*O+p*it,o[10]=g*_+y*k+m*z+p*ft,o[14]=g*E+y*X+m*B+p*bt,o[3]=x*w+v*D+M*W+C*nt,o[7]=x*R+v*I+M*O+C*it,o[11]=x*_+v*k+M*z+C*ft,o[15]=x*E+v*X+M*B+C*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],x=l*d-c*h,v=a*d-c*f,M=a*h-l*f,C=r*d-c*u,w=r*h-l*u,R=r*f-a*u;return e*(y*x-m*v+p*M)-n*(g*x-m*C+p*w)+s*(g*v-y*C+p*R)-o*(g*M-y*w+m*R)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],x=e*a-n*r,v=e*l-s*r,M=e*c-o*r,C=n*l-s*a,w=n*c-o*a,R=s*c-o*l,_=u*y-f*g,E=u*m-h*g,D=u*p-d*g,I=f*m-h*y,k=f*p-d*y,X=h*p-d*m,W=x*X-v*k+M*I+C*D-w*E+R*_;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/W;return t[0]=(a*X-l*k+c*I)*O,t[1]=(s*k-n*X-o*I)*O,t[2]=(y*R-m*w+p*C)*O,t[3]=(h*w-f*R-d*C)*O,t[4]=(l*D-r*X-c*E)*O,t[5]=(e*X-s*D+o*E)*O,t[6]=(m*M-g*R-p*v)*O,t[7]=(u*R-h*M+d*v)*O,t[8]=(r*k-a*D+c*_)*O,t[9]=(n*D-e*k-o*_)*O,t[10]=(g*w-y*M+p*x)*O,t[11]=(f*M-u*w-d*x)*O,t[12]=(a*E-r*I-l*_)*O,t[13]=(e*I-n*E+s*_)*O,t[14]=(y*v-g*C-m*x)*O,t[15]=(u*C-f*v+h*x)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,f=a+a,h=o*c,d=o*u,g=o*f,y=r*u,m=r*f,p=a*f,x=l*c,v=l*u,M=l*f,C=n.x,w=n.y,R=n.z;return s[0]=(1-(y+p))*C,s[1]=(d+M)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(h+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+v)*R,s[9]=(m-x)*R,s[10]=(1-(h+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinant();if(o===0)return n.set(1,1,1),e.identity(),this;let r=Ki.set(s[0],s[1],s[2]).length();const a=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();o<0&&(r=-r),An.copy(this);const c=1/r,u=1/a,f=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,s,o,r,a=Bn,l=!1){const c=this.elements,u=2*o/(e-t),f=2*o/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let g,y;if(l)g=o/(r-o),y=r*o/(r-o);else if(a===Bn)g=-(r+o)/(r-o),y=-2*r*o/(r-o);else if(a===eo)g=-r/(r-o),y=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Bn,l=!1){const c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,y;if(l)g=1/(r-o),y=r/(r-o);else if(a===Bn)g=-2/(r-o),y=-(r+o)/(r-o);else if(a===eo)g=-1/(r-o),y=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fr.prototype.isMatrix4=!0;let Ae=fr;const Ki=new T,An=new Ae,Yu=new T(0,0,0),qu=new T(1,1,1),di=new T,po=new T,pn=new T,oc=new Ae,rc=new Si;class oi{constructor(t=0,e=0,n=0,s=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zu=0;const ac=new T,ji=new Si,qn=new Ae,mo=new T,Ns=new T,Ku=new T,ju=new Si,lc=new T(1,0,0),cc=new T(0,1,0),hc=new T(0,0,1),uc={type:"added"},Ju={type:"removed"},Ji={type:"childadded",child:null},Ir={type:"childremoved",child:null};class Fe extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new T,e=new oi,n=new Si,s=new T(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new le}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(hc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ns,mo,this.up):qn.lookAt(mo,Ns,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(qn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new T(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qt extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $u={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($u)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Dr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Bu(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Dr(r,o,t+1/3),this.g=Dr(r,o,t),this.b=Dr(r,o,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(o){o!==void 0&&parseFloat(o)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return _e.workingToColorSpace(en.copy(this),t),Math.round(ue(en.r*255,0,255))*65536+Math.round(ue(en.g*255,0,255))*256+Math.round(ue(en.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(en.copy(this),e);const n=en.r,s=en.g,o=en.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=u<=.5?f/(r+a):f/(2-r-a),r){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Ge){_e.workingToColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(go);const n=Tr(fi.h,go.h,e),s=Tr(fi.s,go.s,e),o=Tr(fi.l,go.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ut;Ut.NAMES=Ah;class Ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ch extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Cn=new T,Zn=new T,Ur=new T,Kn=new T,$i=new T,Qi=new T,dc=new T,Nr=new T,Fr=new T,Or=new T,Br=new De,zr=new De,kr=new De;class yn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Cn.subVectors(s,e),Zn.subVectors(n,e),Ur.subVectors(t,e);const r=Cn.dot(Cn),a=Cn.dot(Zn),l=Cn.dot(Ur),c=Zn.dot(Zn),u=Zn.dot(Ur),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,g=(r*u-a*l)*h;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Kn.x),l.addScaledVector(r,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Br.setScalar(0),zr.setScalar(0),kr.setScalar(0),Br.fromBufferAttribute(t,e),zr.fromBufferAttribute(t,n),kr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Br,o.x),r.addScaledVector(zr,o.y),r.addScaledVector(kr,o.z),r}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Zn.subVectors(t,e),Cn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Cn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;$i.subVectors(s,n),Qi.subVectors(o,n),Nr.subVectors(t,n);const l=$i.dot(Nr),c=Qi.dot(Nr);if(l<=0&&c<=0)return e.copy(n);Fr.subVectors(t,s);const u=$i.dot(Fr),f=Qi.dot(Fr);if(u>=0&&f<=u)return e.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector($i,r);Or.subVectors(t,o);const d=$i.dot(Or),g=Qi.dot(Or);if(g>=0&&d<=g)return e.copy(o);const y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qi,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return dc.subVectors(o,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(dc,a);const p=1/(m+y+h);return r=y*p,a=h*p,e.copy(n).addScaledVector($i,r).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ki{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Rn):Rn.fromBufferAttribute(o,r),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),xo.subVectors(this.max,Fs),ts.subVectors(t.a,Fs),es.subVectors(t.b,Fs),ns.subVectors(t.c,Fs),pi.subVectors(es,ts),mi.subVectors(ns,es),Ti.subVectors(ts,ns);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ti.z,Ti.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ti.z,0,-Ti.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ti.y,Ti.x,0];return!Gr(e,ts,es,ns,xo)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,ts,es,ns,xo))?!1:(vo.crossVectors(pi,mi),e=[vo.x,vo.y,vo.z],Gr(e,ts,es,ns,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new T,new T,new T,new T,new T,new T,new T,new T],Rn=new T,_o=new ki,ts=new T,es=new T,ns=new T,pi=new T,mi=new T,Ti=new T,Fs=new T,xo=new T,vo=new T,Ai=new T;function Gr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ai.fromArray(i,o);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ve=new T,Mo=new rt;let Qu=0;class on extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Rh extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ph extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}const td=new ki,Os=new T,Hr=new T;class Ps{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Hr)),this.expandByPoint(Os.copy(t.center).sub(Hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ed=0;const Sn=new Ae,Vr=new Fe,is=new T,mn=new ki,Bs=new ki,Ze=new T;class Le extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uu(t)?Ph:Rh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new le().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Vr.lookAt(t),Vr.updateMatrix(),this.applyMatrix4(Vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];mn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(mn.min,Bs.min),mn.expandByPoint(Ze),Ze.addVectors(mn.max,Bs.max),mn.expandByPoint(Ze)):(mn.expandByPoint(Bs.min),mn.expandByPoint(Bs.max))}mn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ze.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ze.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),Ze.add(is)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new T,l[_]=new T;const c=new T,u=new T,f=new T,h=new rt,d=new rt,g=new rt,y=new T,m=new T;function p(_,E,D){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,D),h.fromBufferAttribute(o,_),d.fromBufferAttribute(o,E),g.fromBufferAttribute(o,D),u.sub(c),f.sub(c),d.sub(h),g.sub(h);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[_].add(y),a[E].add(y),a[D].add(y),l[_].add(m),l[E].add(m),l[D].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let _=0,E=x.length;_<E;++_){const D=x[_],I=D.start,k=D.count;for(let X=I,W=I+k;X<W;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const v=new T,M=new T,C=new T,w=new T;function R(_){C.fromBufferAttribute(s,_),w.copy(C);const E=a[_];v.copy(E),v.sub(C.multiplyScalar(C.dot(E))).normalize(),M.crossVectors(w,E);const I=M.dot(l[_])<0?-1:1;r.setXYZW(_,v.x,v.y,v.z,I)}for(let _=0,E=x.length;_<E;++_){const D=x[_],I=D.start,k=D.count;for(let X=I,W=I+k;X<W;X+=3)R(t.getX(X+0)),R(t.getX(X+1)),R(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new T,o=new T,r=new T,a=new T,l=new T,c=new T,u=new T,f=new T;if(t)for(let h=0,d=t.count;h<d;h+=3){const g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new on(h,u,f)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],f=o[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new T;class hr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let id=0;class bi extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=xs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=_a,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bs extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const zs=new T,os=new T,rs=new T,as=new rt,ks=new rt,Ih=new Ae,So=new T,Gs=new T,yo=new T,fc=new rt,Wr=new rt,pc=new rt;class no extends Fe{constructor(t=new bs){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nd(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new hr(n,3,0,!1)),ss.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),Ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-rs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;bo(So.set(-.5,-.5,0),rs,r,os,s,o),bo(Gs.set(.5,-.5,0),rs,r,os,s,o),bo(yo.set(.5,.5,0),rs,r,os,s,o),fc.set(0,0),Wr.set(1,0),pc.set(1,1);let a=t.ray.intersectTriangle(So,Gs,yo,!1,zs);if(a===null&&(bo(Gs.set(-.5,.5,0),rs,r,os,s,o),Wr.set(0,1),a=t.ray.intersectTriangle(So,yo,Gs,!1,zs),a===null))return;const l=t.ray.origin.distanceTo(zs);l<t.near||l>t.far||e.push({distance:l,point:zs.clone(),uv:yn.getInterpolation(zs,So,Gs,yo,fc,Wr,pc,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function bo(i,t,e,n,s,o){as.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ks.x=o*as.x-s*as.y,ks.y=s*as.x+o*as.y):ks.copy(as),i.copy(t),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(Ih)}const Jn=new T,Xr=new T,wo=new T,gi=new T,Yr=new T,Eo=new T,qr=new T;class gr{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xr.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Xr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(wo),a=gi.dot(this.direction),l=-gi.dot(wo),c=gi.lengthSq(),u=Math.abs(1-r*r);let f,h,d,g;if(u>0)if(f=r*l-a,h=r*a-l,g=o*u,f>=0)if(h>=-g)if(h<=g){const y=1/u;f*=y,h*=y,d=f*(f+r*h+2*a)+h*(r*f+h+2*l)+c}else h=o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*l)+c;else h=-o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-r*o+a)),h=f>0?-o:Math.min(Math.max(-o,-l),o),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(f=Math.max(0,-(r*o+a)),h=f>0?o:Math.min(Math.max(-o,-l),o),d=-f*f+h*(h+2*l)+c);else h=r>0?-o:o,f=Math.max(0,-(r*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Xr).addScaledVector(wo,h),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(o=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,o){Yr.subVectors(e,t),Eo.subVectors(n,t),qr.crossVectors(Yr,Eo);let r=this.direction.dot(qr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;gi.subVectors(this.origin,t);const l=a*this.direction.dot(Eo.crossVectors(gi,Eo));if(l<0)return null;const c=a*this.direction.dot(Yr.cross(gi));if(c<0||l+c>r)return null;const u=-a*gi.dot(qr);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wn extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mc=new Ae,Ci=new gr,To=new Ps,gc=new T,Ao=new T,Co=new T,Ro=new T,Zr=new T,Po=new T,_c=new T,Io=new T;class U extends Fe{constructor(t=new Le,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Po.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],f=o[l];u!==0&&(Zr.fromBufferAttribute(f,t),r?Po.addScaledVector(Zr,u):Po.addScaledVector(Zr.sub(e),u))}e.add(Po)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(o),Ci.copy(t.ray).recast(t.near),!(To.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(To,gc)===null||Ci.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(o).invert(),Ci.copy(t.ray).applyMatrix4(mc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){const m=h[g],p=r[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,C=v;M<C;M+=3){const w=a.getX(M),R=a.getX(M+1),_=a.getX(M+2);s=Lo(this,p,t,n,c,u,f,w,R,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){const x=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=Lo(this,r,t,n,c,u,f,x,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){const m=h[g],p=r[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,C=v;M<C;M+=3){const w=M,R=M+1,_=M+2;s=Lo(this,p,t,n,c,u,f,w,R,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){const x=m,v=m+1,M=m+2;s=Lo(this,r,t,n,c,u,f,x,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function sd(i,t,e,n,s,o,r,a){let l;if(t.side===nn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Mi,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Ao),i.getVertexPosition(l,Co),i.getVertexPosition(c,Ro);const u=sd(i,t,e,n,Ao,Co,Ro,_c);if(u){const f=new T;yn.getBarycoord(_c,Ao,Co,Ro,f),s&&(u.uv=yn.getInterpolatedAttribute(s,a,l,c,f,new rt)),o&&(u.uv1=yn.getInterpolatedAttribute(o,a,l,c,f,new rt)),r&&(u.normal=yn.getInterpolatedAttribute(r,a,l,c,f,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new T,materialIndex:0};yn.getNormal(Ao,Co,Ro,h.normal),u.face=h,u.barycoord=f}return u}class Nl extends sn{constructor(t=null,e=1,n=1,s,o,r,a,l,c=$e,u=$e,f,h){super(null,r,a,l,c,u,s,o,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xc extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new Ae,vc=new Ae,Do=[],Mc=new ki,od=new Ae,Hs=new U,Vs=new Ps;class io extends U{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Mc.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Vs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ls),vc.multiplyMatrices(n,ls),Hs.matrixWorld=vc,Hs.raycast(t,Do);for(let r=0,a=Do.length;r<a;r++){const l=Do[r];l.instanceId=o,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nl(new Float32Array(s*this.count),s,this.count,Tl,In));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return o[l]=a,o.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kr=new T,rd=new T,ad=new le;class xi{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Kr.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Kr),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ad.getNormalMatrix(t),s=this.coplanarPoint(Kr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Ps,ld=new rt(.5,.5),Uo=new T;class Fl{constructor(t=new xi,e=new xi,n=new xi,s=new xi,o=new xi,r=new xi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],u=o[4],f=o[5],h=o[6],d=o[7],g=o[8],y=o[9],m=o[10],p=o[11],x=o[12],v=o[13],M=o[14],C=o[15];if(s[0].setComponents(c-r,d-u,p-g,C-x).normalize(),s[1].setComponents(c+r,d+u,p+g,C+x).normalize(),s[2].setComponents(c+a,d+f,p+y,C+v).normalize(),s[3].setComponents(c-a,d-f,p-y,C-v).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,d-h,p-m,C-M).normalize();else if(s[4].setComponents(c-l,d-h,p-m,C-M).normalize(),e===Bn)s[5].setComponents(c+l,d+h,p+m,C+M).normalize();else if(e===eo)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=ld.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ur extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sc=new Ae,ol=new gr,No=new Ps,Fo=new T;class rl extends Fe{constructor(t=new Le,e=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=o,t.ray.intersectsSphere(No)===!1)return;Sc.copy(s).invert(),ol.copy(t.ray).applyMatrix4(Sc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=h,y=d;g<y;g++){const m=c.getX(g);Fo.fromBufferAttribute(f,m),yc(Fo,m,l,s,t,e,this)}}else{const h=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let g=h,y=d;g<y;g++)Fo.fromBufferAttribute(f,g),yc(Fo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function yc(i,t,e,n,s,o,r){const a=ol.distanceSqToPoint(i);if(a<e){const l=new T;ol.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Lh extends sn{constructor(t=[],e=Fi,n,s,o,r,a,l,c,u){super(t,e,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vn extends sn{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ws extends sn{constructor(t,e,n=Hn,s,o,r,a=$e,l=$e,c,u=si,f=1){if(u!==si&&u!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cd extends ws{constructor(t,e=Hn,n=Fi,s,o,r=$e,a=$e,l,c=si){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Dh extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vt extends Le{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function g(y,m,p,x,v,M,C,w,R,_,E){const D=M/R,I=C/_,k=M/2,X=C/2,W=w/2,O=R+1,z=_+1;let B=0,nt=0;const it=new T;for(let ft=0;ft<z;ft++){const bt=ft*I-X;for(let It=0;It<O;It++){const Wt=It*D-k;it[y]=Wt*x,it[m]=bt*v,it[p]=W,c.push(it.x,it.y,it.z),it[y]=0,it[m]=0,it[p]=w>0?1:-1,u.push(it.x,it.y,it.z),f.push(It/R),f.push(1-ft/_),B+=1}}for(let ft=0;ft<_;ft++)for(let bt=0;bt<R;bt++){const It=h+bt+O*ft,Wt=h+bt+O*(ft+1),te=h+(bt+1)+O*(ft+1),$t=h+(bt+1)+O*ft;l.push(It,Wt,$t),l.push(Wt,te,$t),nt+=6}a.addGroup(d,nt,E),d+=nt,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gi extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new T,u=new rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[h]/t+1)/2,u.y=(r[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends Le{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],h=[],d=[];let g=0;const y=[],m=n/2;let p=0;x(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function x(){const M=new T,C=new T;let w=0;const R=(e-t)/n;for(let _=0;_<=o;_++){const E=[],D=_/o,I=D*(e-t)+t;for(let k=0;k<=s;k++){const X=k/s,W=X*l+a,O=Math.sin(W),z=Math.cos(W);C.x=I*O,C.y=-D*n+m,C.z=I*z,f.push(C.x,C.y,C.z),M.set(O,R,z).normalize(),h.push(M.x,M.y,M.z),d.push(X,1-D),E.push(g++)}y.push(E)}for(let _=0;_<s;_++)for(let E=0;E<o;E++){const D=y[E][_],I=y[E+1][_],k=y[E+1][_+1],X=y[E][_+1];(t>0||E!==0)&&(u.push(D,I,X),w+=3),(e>0||E!==o-1)&&(u.push(I,k,X),w+=3)}c.addGroup(p,w,0),p+=w}function v(M){const C=g,w=new rt,R=new T;let _=0;const E=M===!0?t:e,D=M===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*D,0),h.push(0,D,0),d.push(.5,.5),g++;const I=g;for(let k=0;k<=s;k++){const W=k/s*l+a,O=Math.cos(W),z=Math.sin(W);R.x=E*z,R.y=m*D,R.z=E*O,f.push(R.x,R.y,R.z),h.push(0,D,0),w.x=O*.5+.5,w.y=z*.5*D+.5,d.push(w.x,w.y),g++}for(let k=0;k<s;k++){const X=C+k,W=I+k;M===!0?u.push(W,W+1,X):u.push(W+1,W,X),_+=3}c.addGroup(p,_,M===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cn extends qt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _r extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),u(),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(o.slice(),3)),this.setAttribute("uv",new pe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new T,M=new T,C=new T;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],M),d(e[w+2],C),l(v,M,C,x)}function l(x,v,M,C){const w=C+1,R=[];for(let _=0;_<=w;_++){R[_]=[];const E=x.clone().lerp(M,_/w),D=v.clone().lerp(M,_/w),I=w-_;for(let k=0;k<=I;k++)k===0&&_===w?R[_][k]=E:R[_][k]=E.clone().lerp(D,k/I)}for(let _=0;_<w;_++)for(let E=0;E<2*(w-_)-1;E++){const D=Math.floor(E/2);E%2===0?(h(R[_][D+1]),h(R[_+1][D]),h(R[_][D])):(h(R[_][D+1]),h(R[_+1][D+1]),h(R[_+1][D]))}}function c(x){const v=new T;for(let M=0;M<o.length;M+=3)v.x=o[M+0],v.y=o[M+1],v.z=o[M+2],v.normalize().multiplyScalar(x),o[M+0]=v.x,o[M+1]=v.y,o[M+2]=v.z}function u(){const x=new T;for(let v=0;v<o.length;v+=3){x.x=o[v+0],x.y=o[v+1],x.z=o[v+2];const M=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;r.push(M,1-C)}g(),f()}function f(){for(let x=0;x<r.length;x+=6){const v=r[x+0],M=r[x+2],C=r[x+4],w=Math.max(v,M,C),R=Math.min(v,M,C);w>.9&&R<.1&&(v<.2&&(r[x+0]+=1),M<.2&&(r[x+2]+=1),C<.2&&(r[x+4]+=1))}}function h(x){o.push(x.x,x.y,x.z)}function d(x,v){const M=x*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){const x=new T,v=new T,M=new T,C=new T,w=new rt,R=new rt,_=new rt;for(let E=0,D=0;E<o.length;E+=9,D+=6){x.set(o[E+0],o[E+1],o[E+2]),v.set(o[E+3],o[E+4],o[E+5]),M.set(o[E+6],o[E+7],o[E+8]),w.set(r[D+0],r[D+1]),R.set(r[D+2],r[D+3]),_.set(r[D+4],r[D+5]),C.copy(x).add(v).add(M).divideScalar(3);const I=m(C);y(w,D+0,x,I),y(R,D+2,v,I),y(_,D+4,M,I)}}function y(x,v,M,C){C<0&&x.x===1&&(r[v]=x.x-1),M.x===0&&M.z===0&&(r[v]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.vertices,t.indices,t.radius,t.detail)}}class Bi extends _r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bi(t.radius,t.detail)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const u=n[s],h=n[s+1]-u,d=(r-u)/h;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new rt:new T);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new T,s=[],o=[],r=[],a=new T,l=new Ae;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new T)}o[0]=new T,r[0]=new T;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ue(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,g))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(ue(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ol extends Wn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hd extends Ol{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Bl(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,u,f){let h=(r-o)/c-(a-o)/(c+u)+(a-r)/u,d=(a-r)/u-(l-r)/(u+f)+(l-a)/f;h*=u,d*=u,s(r,a,h,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const bc=new T,wc=new T,jr=new Bl,Jr=new Bl,$r=new Bl;class ri extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%o]:(wc.subVectors(s[0],s[1]).add(s[0]),c=wc);const f=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(bc.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=bc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),jr.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,y,m),Jr.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,y,m),$r.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(jr.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Jr.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),$r.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(jr.calc(l),Jr.calc(l),$r.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ec(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function ud(i,t){const e=1-i;return e*e*t}function dd(i,t){return 2*(1-i)*i*t}function fd(i,t){return i*i*t}function js(i,t,e,n){return ud(i,t)+dd(i,e)+fd(i,n)}function pd(i,t){const e=1-i;return e*e*e*t}function md(i,t){const e=1-i;return 3*e*e*i*t}function gd(i,t){return 3*(1-i)*i*i*t}function _d(i,t){return i*i*i*t}function Js(i,t,e,n,s){return pd(i,t)+md(i,e)+gd(i,n)+_d(i,s)}class Uh extends Wn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Js(t,s.x,o.x,r.x,a.x),Js(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xd extends Wn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Js(t,s.x,o.x,r.x,a.x),Js(t,s.y,o.y,r.y,a.y),Js(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nh extends Wn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vd extends Wn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends Wn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(js(t,s.x,o.x,r.x),js(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oh extends Wn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(js(t,s.x,o.x,r.x),js(t,s.y,o.y,r.y),js(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bh extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(Ec(a,l.x,c.x,u.x,f.x),Ec(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var dr=Object.freeze({__proto__:null,ArcCurve:hd,CatmullRomCurve3:ri,CubicBezierCurve:Uh,CubicBezierCurve3:xd,EllipseCurve:Ol,LineCurve:Nh,LineCurve3:vd,QuadraticBezierCurve:Fh,QuadraticBezierCurve3:Oh,SplineCurve:Bh});class Md extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new dr[s.type]().fromJSON(s))}return this}}class al extends Md{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nh(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Fh(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Uh(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new Ol(t,e,n,s,o,r,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class so extends al{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new al().fromJSON(s))}return this}}function Sd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=zh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(n&&(o=Td(i,t,o,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let h=e;h<s;h+=e){const d=i[h],g=i[h+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return oo(o,r,e,a,l,c,0),r}function zh(i,t,e,n,s){let o;if(s===Od(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=Tc(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=Tc(r/n|0,i[r],i[r+1],o);return o&&Es(o,o.next)&&(ao(o),o=o.next),o}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Id(i,n,s,o);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(o?bd(i,n,s,o):yd(i)){t.push(l.i,i.i,c.i),ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=wd(zi(i),t),oo(i,t,e,n,s,o,2)):r===2&&Ed(i,t,e,n,s,o):oo(zi(i),t,e,n,s,o,1);break}}}function yd(i){const t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,o,r),f=Math.min(a,l,c),h=Math.max(s,o,r),d=Math.max(a,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&qs(s,a,o,l,r,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bd(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ue(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,u=s.y,f=o.y,h=r.y,d=Math.min(a,l,c),g=Math.min(u,f,h),y=Math.max(a,l,c),m=Math.max(u,f,h),p=ll(d,g,t,e,n),x=ll(y,m,t,e,n);let v=i.prevZ,M=i.nextZ;for(;v&&v.z>=p&&M&&M.z<=x;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&qs(a,u,l,f,c,h,v.x,v.y)&&Ue(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&qs(a,u,l,f,c,h,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==r&&qs(a,u,l,f,c,h,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&qs(a,u,l,f,c,h,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Es(n,s)&&Gh(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),ao(e),ao(e.next),e=i=s),e=e.next}while(e!==i);return zi(e)}function Ed(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ud(r,a)){let l=Hh(r,a);r=zi(r,r.next),l=zi(l,l.next),oo(r,t,e,n,s,o,0),oo(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Td(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=zh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dd(c))}s.sort(Ad);for(let o=0;o<s.length;o++)e=Cd(s[o],e);return e}function Ad(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Cd(i,t){const e=Rd(i,t);if(!e)return t;const n=Hh(e,i);return zi(n,n.next),zi(e,e.next)}function Rd(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(Es(i,e))return e;do{if(Es(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>o&&(o=f,r=e.x<e.next.x?e:e.next,f===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kh(s<c?n:o,s,l,c,s<c?o:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(f<u||f===u&&(e.x>r.x||e.x===r.x&&Pd(r,e)))&&(r=e,u=f)}e=e.next}while(e!==a);return r}function Pd(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Id(i,t,e,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ld(s)}function Ld(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kh(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function qs(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&kh(i,t,e,n,s,o,r,a)}function Ud(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Nd(i,t)&&(ro(i,t)&&ro(t,i)&&Fd(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Es(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Es(i,t){return i.x===t.x&&i.y===t.y}function Gh(i,t,e,n){const s=Bo(Ue(i,t,e)),o=Bo(Ue(i,t,n)),r=Bo(Ue(e,n,i)),a=Bo(Ue(e,n,t));return!!(s!==o&&r!==a||s===0&&Oo(i,e,t)||o===0&&Oo(i,n,t)||r===0&&Oo(e,i,n)||a===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Nd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function Fd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hh(i,t){const e=cl(i.i,i.x,i.y),n=cl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Tc(i,t,e,n){const s=cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Od(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Bd{static triangulate(t,e,n=2){return Sd(t,e,n)}}class ms{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return ms.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Ac(t),Cc(n,t);let r=t.length;e.forEach(Ac);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Cc(n,e[l]);const a=Bd.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Ac(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ts extends Le{constructor(t=new so([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:zd;let v,M=!1,C,w,R,_;if(p){v=p.getSpacedPoints(u),M=!0,h=!1;const G=p.isCatmullRomCurve3?p.closed:!1;C=p.computeFrenetFrames(u,G),w=new T,R=new T,_=new T}h||(m=0,d=0,g=0,y=0);const E=a.extractPoints(c);let D=E.shape;const I=E.holes;if(!ms.isClockWise(D)){D=D.reverse();for(let G=0,ut=I.length;G<ut;G++){const ht=I[G];ms.isClockWise(ht)&&(I[G]=ht.reverse())}}function X(G){const ht=10000000000000001e-36;let j=G[0];for(let J=1;J<=G.length;J++){const yt=J%G.length,P=G[yt],zt=P.x-j.x,Lt=P.y-j.y,Gt=zt*zt+Lt*Lt,gt=Math.max(Math.abs(P.x),Math.abs(P.y),Math.abs(j.x),Math.abs(j.y)),ie=ht*gt*gt;if(Gt<=ie){G.splice(yt,1),J--;continue}j=P}}X(D),I.forEach(X);const W=I.length,O=D;for(let G=0;G<W;G++){const ut=I[G];D=D.concat(ut)}function z(G,ut,ht){return ut||me("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(ut,ht)}const B=D.length;function nt(G,ut,ht){let j,J,yt;const P=G.x-ut.x,zt=G.y-ut.y,Lt=ht.x-G.x,Gt=ht.y-G.y,gt=P*P+zt*zt,ie=P*Gt-zt*Lt;if(Math.abs(ie)>Number.EPSILON){const A=Math.sqrt(gt),S=Math.sqrt(Lt*Lt+Gt*Gt),V=ut.x-zt/A,ot=ut.y+P/A,pt=ht.x-Gt/S,Mt=ht.y+Lt/S,Tt=((pt-V)*Gt-(Mt-ot)*Lt)/(P*Gt-zt*Lt);j=V+P*Tt-G.x,J=ot+zt*Tt-G.y;const tt=j*j+J*J;if(tt<=2)return new rt(j,J);yt=Math.sqrt(tt/2)}else{let A=!1;P>Number.EPSILON?Lt>Number.EPSILON&&(A=!0):P<-Number.EPSILON?Lt<-Number.EPSILON&&(A=!0):Math.sign(zt)===Math.sign(Gt)&&(A=!0),A?(j=-zt,J=P,yt=Math.sqrt(gt)):(j=P,J=zt,yt=Math.sqrt(gt/2))}return new rt(j/yt,J/yt)}const it=[];for(let G=0,ut=O.length,ht=ut-1,j=G+1;G<ut;G++,ht++,j++)ht===ut&&(ht=0),j===ut&&(j=0),it[G]=nt(O[G],O[ht],O[j]);const ft=[];let bt,It=it.concat();for(let G=0,ut=W;G<ut;G++){const ht=I[G];bt=[];for(let j=0,J=ht.length,yt=J-1,P=j+1;j<J;j++,yt++,P++)yt===J&&(yt=0),P===J&&(P=0),bt[j]=nt(ht[j],ht[yt],ht[P]);ft.push(bt),It=It.concat(bt)}let Wt;if(m===0)Wt=ms.triangulateShape(O,I);else{const G=[],ut=[];for(let ht=0;ht<m;ht++){const j=ht/m,J=d*Math.cos(j*Math.PI/2),yt=g*Math.sin(j*Math.PI/2)+y;for(let P=0,zt=O.length;P<zt;P++){const Lt=z(O[P],it[P],yt);Nt(Lt.x,Lt.y,-J),j===0&&G.push(Lt)}for(let P=0,zt=W;P<zt;P++){const Lt=I[P];bt=ft[P];const Gt=[];for(let gt=0,ie=Lt.length;gt<ie;gt++){const A=z(Lt[gt],bt[gt],yt);Nt(A.x,A.y,-J),j===0&&Gt.push(A)}j===0&&ut.push(Gt)}}Wt=ms.triangulateShape(G,ut)}const te=Wt.length,$t=g+y;for(let G=0;G<B;G++){const ut=h?z(D[G],It[G],$t):D[G];M?(R.copy(C.normals[0]).multiplyScalar(ut.x),w.copy(C.binormals[0]).multiplyScalar(ut.y),_.copy(v[0]).add(R).add(w),Nt(_.x,_.y,_.z)):Nt(ut.x,ut.y,0)}for(let G=1;G<=u;G++)for(let ut=0;ut<B;ut++){const ht=h?z(D[ut],It[ut],$t):D[ut];M?(R.copy(C.normals[G]).multiplyScalar(ht.x),w.copy(C.binormals[G]).multiplyScalar(ht.y),_.copy(v[G]).add(R).add(w),Nt(_.x,_.y,_.z)):Nt(ht.x,ht.y,f/u*G)}for(let G=m-1;G>=0;G--){const ut=G/m,ht=d*Math.cos(ut*Math.PI/2),j=g*Math.sin(ut*Math.PI/2)+y;for(let J=0,yt=O.length;J<yt;J++){const P=z(O[J],it[J],j);Nt(P.x,P.y,f+ht)}for(let J=0,yt=I.length;J<yt;J++){const P=I[J];bt=ft[J];for(let zt=0,Lt=P.length;zt<Lt;zt++){const Gt=z(P[zt],bt[zt],j);M?Nt(Gt.x,Gt.y+v[u-1].y,v[u-1].x+ht):Nt(Gt.x,Gt.y,f+ht)}}}lt(),St();function lt(){const G=s.length/3;if(h){let ut=0,ht=B*ut;for(let j=0;j<te;j++){const J=Wt[j];jt(J[2]+ht,J[1]+ht,J[0]+ht)}ut=u+m*2,ht=B*ut;for(let j=0;j<te;j++){const J=Wt[j];jt(J[0]+ht,J[1]+ht,J[2]+ht)}}else{for(let ut=0;ut<te;ut++){const ht=Wt[ut];jt(ht[2],ht[1],ht[0])}for(let ut=0;ut<te;ut++){const ht=Wt[ut];jt(ht[0]+B*u,ht[1]+B*u,ht[2]+B*u)}}n.addGroup(G,s.length/3-G,0)}function St(){const G=s.length/3;let ut=0;vt(O,ut),ut+=O.length;for(let ht=0,j=I.length;ht<j;ht++){const J=I[ht];vt(J,ut),ut+=J.length}n.addGroup(G,s.length/3-G,1)}function vt(G,ut){let ht=G.length;for(;--ht>=0;){const j=ht;let J=ht-1;J<0&&(J=G.length-1);for(let yt=0,P=u+m*2;yt<P;yt++){const zt=B*yt,Lt=B*(yt+1),Gt=ut+j+zt,gt=ut+J+zt,ie=ut+J+Lt,A=ut+j+Lt;Kt(Gt,gt,ie,A)}}}function Nt(G,ut,ht){l.push(G),l.push(ut),l.push(ht)}function jt(G,ut,ht){mt(G),mt(ut),mt(ht);const j=s.length/3,J=x.generateTopUV(n,s,j-3,j-2,j-1);xt(J[0]),xt(J[1]),xt(J[2])}function Kt(G,ut,ht,j){mt(G),mt(ut),mt(j),mt(ut),mt(ht),mt(j);const J=s.length/3,yt=x.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);xt(yt[0]),xt(yt[1]),xt(yt[3]),xt(yt[1]),xt(yt[2]),xt(yt[3])}function mt(G){s.push(l[G*3+0]),s.push(l[G*3+1]),s.push(l[G*3+2])}function xt(G){o.push(G.x),o.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kd(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dr[s.type]().fromJSON(s)),new Ts(n,t.options)}}const zd={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new rt(o,r),new rt(a,l),new rt(c,u)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-u)<Math.abs(r-c)?[new rt(r,1-l),new rt(c,1-f),new rt(h,1-g),new rt(y,1-p)]:[new rt(a,1-l),new rt(u,1-f),new rt(d,1-g),new rt(m,1-p)]}};function kd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class As extends _r{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new As(t.radius,t.detail)}}class zl extends Le{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],u=1/e,f=new T,h=new rt,d=new T,g=new T,y=new T;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let x=0;x<=e;x++){const v=n+x*u*s,M=Math.sin(v),C=Math.cos(v);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*M,f.y=t[w].y,f.z=t[w].x*C,r.push(f.x,f.y,f.z),h.x=x/e,h.y=w/(t.length-1),a.push(h.x,h.y);const R=l[3*w+0]*M,_=l[3*w+1],E=l[3*w+0]*C;c.push(R,_,E)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const M=v+x*t.length,C=M,w=M+t.length,R=M+t.length+1,_=M+1;o.push(C,w,_),o.push(R,_,w)}this.setIndex(o),this.setAttribute("position",new pe(r,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.points,t.segments,t.phiStart,t.phiLength)}}class Gn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){const x=p*h-r;for(let v=0;v<c;v++){const M=v*f-o;g.push(M,-x,0),y.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const v=x+c*p,M=x+c*(p+1),C=x+1+c*(p+1),w=x+1+c*p;d.push(v,M,w),d.push(M,C,w)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Me extends Le{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],f=new T,h=new T,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let M=0;p===0&&r===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){const w=C/e;f.x=-t*Math.cos(s+w*o)*Math.sin(r+v*a),f.y=t*Math.cos(r+v*a),f.z=t*Math.sin(s+w*o)*Math.sin(r+v*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(w+M,1-v),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const v=u[p][x+1],M=u[p][x],C=u[p+1][x],w=u[p+1][x+1];(p!==0||r>0)&&d.push(v,M,w),(p!==n-1||l<Math.PI)&&d.push(M,C,w)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ii extends Le{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new T,d=new T,g=new T;for(let y=0;y<=n;y++){const m=r+y/n*a;for(let p=0;p<=s;p++){const x=p/s*o;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){const p=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,v=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(p,x,M),l.push(x,v,M)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xr extends Le{constructor(t=new Oh(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new T,l=new T,c=new rt;let u=new T;const f=[],h=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function y(){for(let v=0;v<e;v++)m(v);m(o===!1?e:0),x(),p()}function m(v){u=t.getPointAt(v/e,u);const M=r.normals[v],C=r.binormals[v];for(let w=0;w<=s;w++){const R=w/s*Math.PI*2,_=Math.sin(R),E=-Math.cos(R);l.x=E*M.x+_*C.x,l.y=E*M.y+_*C.y,l.z=E*M.z+_*C.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){const C=(s+1)*(v-1)+(M-1),w=(s+1)*v+(M-1),R=(s+1)*v+M,_=(s+1)*(v-1)+M;g.push(C,w,_),g.push(w,R,_)}}function x(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)c.x=v/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xr(new dr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Rc(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rc(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function Rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const lo={clone:Cs,merge:an};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wh extends Xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ht extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=or,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wd extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=or,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xd extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yd extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vr extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class qd extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Qr=new Ae,Pc=new T,Ic=new T;class Xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ic),e.updateMatrixWorld(),Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qr,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===eo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zo=new T,ko=new Si,Un=new T;class Yh extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,ko,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(zo,ko,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,ko,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _i=new T,Lc=new rt,Dc=new rt;class gn extends Yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Dc),e.subVectors(Dc,Lc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Zd extends Xh{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}}class gs extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Mr extends Yh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kd extends Xh{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ta extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Kd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class jd extends vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const cs=-90,hs=1;class Jd extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(cs,hs,t,e);s.layers=this.layers,this.add(s);const o=new gn(cs,hs,t,e);o.layers=this.layers,this.add(o);const r=new gn(cs,hs,t,e);r.layers=this.layers,this.add(r);const a=new gn(cs,hs,t,e);a.layers=this.layers,this.add(a);const l=new gn(cs,hs,t,e);l.layers=this.layers,this.add(l);const c=new gn(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $d extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Qd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=tf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function tf(){this._document.hidden===!1&&this.reset()}const Uc=new Ae;class ef{constructor(t,e,n=0,s=1/0){this.ray=new gr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(Nc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)hl(t[s],this,n,e);return n.sort(Nc),n}}function Nc(i,t){return i.distance-t.distance}function hl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)hl(o[r],t,e,!0)}}class nf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,se("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class Fc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ql=class ql{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=s,this}};ql.prototype.isMatrix2=!0;let Oc=ql;class sf extends yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){se("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Bc(i,t,e,n){const s=of(n);switch(e){case bh:return i*t;case Tl:return i*t/s.components*s.byteLength;case Al:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case wh:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Rl:return i*t*4/s.components*s.byteLength;case jo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:case Ra:return Math.max(i,16)*Math.max(t,8)/4;case Ta:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case Ia:case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case ir:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Ja:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qa:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sr:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function of(i){switch(i){case _n:case vh:return{byteLength:1,components:1};case Qs:case Mh:case xn:return{byteLength:2,components:1};case wl:case El:return{byteLength:2,components:4};case Hn:case bl:case In:return{byteLength:4,components:1};case Sh:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);function qh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function rf(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,f[h]=y)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const y=f[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,If=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,op=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Yp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,E0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,C0=`#define NORMAL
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
}`,R0=`#define PHONG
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
}`,P0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,I0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,U0=`#define TOON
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
}`,N0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:af,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:df,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:_f,beginnormal_vertex:xf,bsdfs:vf,iridescence_fragment:Mf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Cf,color_vertex:Rf,common:Pf,cube_uv_reflection_fragment:If,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Uf,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:kf,envmap_pars_fragment:Gf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:Yf,fog_pars_fragment:qf,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:Kf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Jf,lights_pars_begin:$f,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:op,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:_p,metalnessmap_fragment:xp,metalnessmap_pars_fragment:vp,morphinstance_vertex:Mp,morphcolor_vertex:Sp,morphnormal_vertex:yp,morphtarget_pars_vertex:bp,morphtarget_vertex:wp,normal_fragment_begin:Ep,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Up,opaque_fragment:Np,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:zp,dithering_pars_fragment:kp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Yp,skinbase_vertex:qp,skinning_pars_vertex:Zp,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:Jp,specularmap_pars_fragment:$p,tonemapping_fragment:Qp,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:o0,worldpos_vertex:r0,background_vert:a0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:d0,depth_vert:f0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:_0,equirect_frag:x0,linedashed_vert:v0,linedashed_frag:M0,meshbasic_vert:S0,meshbasic_frag:y0,meshlambert_vert:b0,meshlambert_frag:w0,meshmatcap_vert:E0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:C0,meshphong_vert:R0,meshphong_frag:P0,meshphysical_vert:I0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:U0,points_vert:N0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:z0,sprite_frag:k0},Bt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new T},probesMax:{value:new T},probesResolution:{value:new T}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Fn={basic:{uniforms:an([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:an([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:an([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:an([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:an([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:an([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:an([Bt.points,Bt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:an([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:an([Bt.common,Bt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:an([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:an([Bt.sprite,Bt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:an([Bt.common,Bt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:an([Bt.lights,Bt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Fn.physical={uniforms:an([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Go={r:0,b:0,g:0},G0=new Ae,Zh=new le;Zh.set(-1,0,0,0,1,0,0,0,1);function H0(i,t,e,n,s,o){const r=new Ut(0);let a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){const M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function g(x){let v=!1;const M=d(x);M===null?m(r,a):M&&M.isColor&&(m(M,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,v){const M=d(v);M&&(M.isCubeTexture||M.mapping===mr)?(c===void 0&&(c=new U(new Vt(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Cs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zh),c.material.toneMapped=_e.getTransfer(M.colorSpace)!==Se,(u!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new U(new Gn(2,2),new Xe({name:"BackgroundMaterial",uniforms:Cs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=_e.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Go,Vh(i)),e.buffers.color.setClear(Go.r,Go.g,Go.b,v,o)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,v=1){r.set(x),a=v,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(r,a)},render:g,addToRenderList:y,dispose:p}}function V0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,r=!1;function a(I,k,X,W,O){let z=!1;const B=f(I,W,X,k);o!==B&&(o=B,c(o.object)),z=d(I,W,X,O),z&&g(I,W,X,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,M(I,k,X,W),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,k,X,W){const O=W.wireframe===!0;let z=n[k.id];z===void 0&&(z={},n[k.id]=z);const B=I.isInstancedMesh===!0?I.id:0;let nt=z[B];nt===void 0&&(nt={},z[B]=nt);let it=nt[X.id];it===void 0&&(it={},nt[X.id]=it);let ft=it[O];return ft===void 0&&(ft=h(l()),it[O]=ft),ft}function h(I){const k=[],X=[],W=[];for(let O=0;O<e;O++)k[O]=0,X[O]=0,W[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:W,object:I,attributes:{},index:null}}function d(I,k,X,W){const O=o.attributes,z=k.attributes;let B=0;const nt=X.getAttributes();for(const it in nt)if(nt[it].location>=0){const bt=O[it];let It=z[it];if(It===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(It=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(It=I.instanceColor)),bt===void 0||bt.attribute!==It||It&&bt.data!==It.data)return!0;B++}return o.attributesNum!==B||o.index!==W}function g(I,k,X,W){const O={},z=k.attributes;let B=0;const nt=X.getAttributes();for(const it in nt)if(nt[it].location>=0){let bt=z[it];bt===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(bt=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(bt=I.instanceColor));const It={};It.attribute=bt,bt&&bt.data&&(It.data=bt.data),O[it]=It,B++}o.attributes=O,o.attributesNum=B,o.index=W}function y(){const I=o.newAttributes;for(let k=0,X=I.length;k<X;k++)I[k]=0}function m(I){p(I,0)}function p(I,k){const X=o.newAttributes,W=o.enabledAttributes,O=o.attributeDivisors;X[I]=1,W[I]===0&&(i.enableVertexAttribArray(I),W[I]=1),O[I]!==k&&(i.vertexAttribDivisor(I,k),O[I]=k)}function x(){const I=o.newAttributes,k=o.enabledAttributes;for(let X=0,W=k.length;X<W;X++)k[X]!==I[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function v(I,k,X,W,O,z,B){B===!0?i.vertexAttribIPointer(I,k,X,O,z):i.vertexAttribPointer(I,k,X,W,O,z)}function M(I,k,X,W){y();const O=W.attributes,z=X.getAttributes(),B=k.defaultAttributeValues;for(const nt in z){const it=z[nt];if(it.location>=0){let ft=O[nt];if(ft===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),ft!==void 0){const bt=ft.normalized,It=ft.itemSize,Wt=t.get(ft);if(Wt===void 0)continue;const te=Wt.buffer,$t=Wt.type,lt=Wt.bytesPerElement,St=$t===i.INT||$t===i.UNSIGNED_INT||ft.gpuType===bl;if(ft.isInterleavedBufferAttribute){const vt=ft.data,Nt=vt.stride,jt=ft.offset;if(vt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<it.locationSize;Kt++)p(it.location+Kt,vt.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Kt=0;Kt<it.locationSize;Kt++)m(it.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Kt=0;Kt<it.locationSize;Kt++)v(it.location+Kt,It/it.locationSize,$t,bt,Nt*lt,(jt+It/it.locationSize*Kt)*lt,St)}else{if(ft.isInstancedBufferAttribute){for(let vt=0;vt<it.locationSize;vt++)p(it.location+vt,ft.meshPerAttribute);I.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let vt=0;vt<it.locationSize;vt++)m(it.location+vt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let vt=0;vt<it.locationSize;vt++)v(it.location+vt,It/it.locationSize,$t,bt,It*lt,It/it.locationSize*vt*lt,St)}}else if(B!==void 0){const bt=B[nt];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(it.location,bt);break;case 3:i.vertexAttrib3fv(it.location,bt);break;case 4:i.vertexAttrib4fv(it.location,bt);break;default:i.vertexAttrib1fv(it.location,bt)}}}}x()}function C(){E();for(const I in n){const k=n[I];for(const X in k){const W=k[X];for(const O in W){const z=W[O];for(const B in z)u(z[B].object),delete z[B];delete W[O]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const X in k){const W=k[X];for(const O in W){const z=W[O];for(const B in z)u(z[B].object),delete z[B];delete W[O]}}delete n[I.id]}function R(I){for(const k in n){const X=n[k];for(const W in X){const O=X[W];if(O[I.id]===void 0)continue;const z=O[I.id];for(const B in z)u(z[B].object),delete z[B];delete O[I.id]}}}function _(I){for(const k in n){const X=n[k],W=I.isInstancedMesh===!0?I.id:0,O=X[W];if(O!==void 0){for(const z in O){const B=O[z];for(const nt in B)u(B[nt].object),delete B[nt];delete O[z]}delete X[W],Object.keys(X).length===0&&delete n[k]}}}function E(){D(),r=!0,o!==s&&(o=s,c(o.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function W0(i,t,e){let n;function s(l){n=l}function o(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function X0(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const _=R===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==_n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!_)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:C,samples:w}}function Y0(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new xi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||o&&!m)o?u(null):c();else{const x=o?0:n,v=x*4;let M=p.clippingState||null;l.value=M,M=u(g,h,v,d);for(let C=0;C!==v;++C)M[C]=e[C];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const p=d+y*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=d;v!==y;++v,M+=4)r.copy(f[v]).applyMatrix4(x,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}const vi=4,zc=[.125,.215,.35,.446,.526,.582],Ii=20,q0=256,Ws=new Mr,kc=new Ut;let ea=null,na=0,ia=0,sa=!1;const Z0=new T;class ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Z0}=o;ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,na,ia),this._renderer.xr.enabled=sa,t.scissorTest=!1,us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:xn,format:bn,colorSpace:rr,depthBuffer:!1},s=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=K0(o)),this._blurMaterial=J0(o,t,e),this._ggxMaterial=j0(o,t,e)}return s}_compileMaterial(t){const e=new U(new Le,t);this._renderer.compile(e,Ws)}_sceneToCubeUV(t,e,n,s,o){const l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(kc),f.toneMapping=kn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new U(new Vt,new wn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,m=y.material;let p=!1;const x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,p=!0):(m.color.copy(kc),p=!0);for(let v=0;v<6;v++){const M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[v],o.y,o.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[v],o.z)):(l.up.set(0,c[v],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[v]));const C=this._cubeSize;us(s,M*C,v>2?C:0,C,C),f.setRenderTarget(s),p&&f.render(y,l),f.render(t,l)}f.toneMapping=d,f.autoClear=h,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Fi||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;us(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ws)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;const l=r.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,d=f*h,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-vi?n-g+vi:0),p=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,us(o,m,p,3*y,2*y),s.setRenderTarget(o),s.render(a,Ws),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-n,us(t,m,p,3*y,2*y),s.setRenderTarget(t),s.render(a,Ws)}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&me("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[s];f.material=c;const h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),y=o/g,m=isFinite(o)?1+Math.floor(u*y):Ii;m>Ii&&se(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);const p=[];let x=0;for(let R=0;R<Ii;++R){const _=R/y,E=Math.exp(-_*_/2);p.push(E),R===0?x+=E:R<m&&(x+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;const M=this._sizeLods[s],C=3*M*(s>v-vi?s-v+vi:0),w=4*(this._cubeSize-M);us(e,C,w,3*M,2*M),l.setRenderTarget(e),l.render(f,Ws)}}function K0(i){const t=[],e=[],n=[];let s=i;const o=i-vi+1+zc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let l=1/a;r>i-vi?l=zc[r-i+vi-1]:r===0&&(l=0),e.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*d),v=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let w=0;w<d;w++){const R=w%3*2/3-1,_=w>2?0:-1,E=[R,_,0,R+2/3,_,0,R+2/3,_+1,0,R,_,0,R+2/3,_+1,0,R,_+1,0];x.set(E,y*g*w),v.set(h,m*g*w);const D=[w,w,w,w,w,w];M.set(D,p*g*w)}const C=new Le;C.setAttribute("position",new on(x,y)),C.setAttribute("uv",new on(v,m)),C.setAttribute("faceIndex",new on(M,p)),n.push(new U(C,null)),s>vi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Gc(i,t,e){const n=new dn(i,t,e);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function us(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function j0(i,t,e){return new Xe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:q0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function J0(i,t,e){const n=new Float32Array(Ii),s=new T(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sr(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Hc(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sr(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Vc(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Sr(){return`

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
	`}class Kh extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vt(5,5,5),o=new Xe({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:zn});o.uniforms.tEquirect.value=e;const r=new U(s,o),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Ke),new Jd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}function $0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?r(h):o(h)}function o(h){if(h&&h.isTexture){const d=h.mapping;if(d===br||d===wr)if(t.has(h)){const g=t.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const y=new Kh(g.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture){const d=h.mapping,g=d===br||d===wr,y=d===Fi||d===ys;if(g||y){let m=e.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ul(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const x=h.image;return g&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new ul(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===br?h.mapping=Fi:d===wr&&(h.mapping=ys),h}function l(h){let d=0;const g=6;for(let y=0;y<g;y++)h[y]!==void 0&&d++;return d===g}function c(h){const d=h.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Q0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&il("WebGLRenderer: "+n+" extension not supported."),s}}}function tm(i,t,e,n){const s={},o=new WeakMap;function r(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete s[h.id];const d=o.get(h);d&&(t.remove(d),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const d in h)t.update(h[d],i.ARRAY_BUFFER)}function c(f){const h=[],d=f.index,g=f.attributes.position;let y=0;if(g===void 0)return;if(d!==null){const x=d.array;y=d.version;for(let v=0,M=x.length;v<M;v+=3){const C=x[v+0],w=x[v+1],R=x[v+2];h.push(C,w,w,R,R,C)}}else{const x=g.array;y=g.version;for(let v=0,M=x.length/3-1;v<M;v+=3){const C=v+0,w=v+1,R=v+2;h.push(C,w,w,R,R,C)}}const m=new(g.count>=65535?Ph:Rh)(h,1);m.version=y;const p=o.get(f);p&&t.remove(p),o.set(f,m)}function u(f){const h=o.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function em(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,h){i.drawElements(n,h,o,f*r),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,o,f*r,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function nm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:me("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function im(i,t,e){const n=new WeakMap,s=new De;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};var d=D;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),y===!0&&(M=2),m===!0&&(M=3);let C=a.attributes.position.count*M,w=1;C>t.maxTextureSize&&(w=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*w*4*f),_=new Th(R,C,w,f);_.type=In,_.needsUpdate=!0;const E=M*4;for(let I=0;I<f;I++){const k=p[I],X=x[I],W=v[I],O=C*w*4*I;for(let z=0;z<k.count;z++){const B=z*E;g===!0&&(s.fromBufferAttribute(k,z),R[O+B+0]=s.x,R[O+B+1]=s.y,R[O+B+2]=s.z,R[O+B+3]=0),y===!0&&(s.fromBufferAttribute(X,z),R[O+B+4]=s.x,R[O+B+5]=s.y,R[O+B+6]=s.z,R[O+B+7]=0),m===!0&&(s.fromBufferAttribute(W,z),R[O+B+8]=s.x,R[O+B+9]=s.y,R[O+B+10]=s.z,R[O+B+11]=W.itemSize===4?s.w:1)}}h={count:f,texture:_,size:new rt(C,w)},n.set(a,h),a.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function sm(i,t,e,n,s){let o=new WeakMap;function r(c){const u=s.render.frame,f=c.geometry,h=t.get(c,f);if(o.get(h)!==u&&(t.update(h),o.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==u&&(d.update(),o.set(d,u))}return h}function a(){o=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}const om={[_l]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[vl]:"CINEON_TONE_MAPPING",[pr]:"ACES_FILMIC_TONE_MAPPING",[Sl]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[Ml]:"CUSTOM_TONE_MAPPING"};function rm(i,t,e,n,s){const o=new dn(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new ws(t,e):void 0}),r=new dn(t,e,{type:xn,depthBuffer:!1,stencilBuffer:!1}),a=new Le;a.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new pe([0,2,0,0,2,0],2));const l=new Wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new U(a,l),u=new Mr(-1,1,1,-1,0,1);let f=null,h=null,d=!1,g,y=null,m=[],p=!1;this.setSize=function(x,v){o.setSize(x,v),r.setSize(x,v);for(let M=0;M<m.length;M++){const C=m[M];C.setSize&&C.setSize(x,v)}},this.setEffects=function(x){m=x,p=m.length>0&&m[0].isRenderPass===!0;const v=o.width,M=o.height;for(let C=0;C<m.length;C++){const w=m[C];w.setSize&&w.setSize(v,M)}},this.begin=function(x,v){if(d||x.toneMapping===kn&&m.length===0)return!1;if(y=v,v!==null){const M=v.width,C=v.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return p===!1&&x.setRenderTarget(o),g=x.toneMapping,x.toneMapping=kn,!0},this.hasRenderPass=function(){return p},this.end=function(x,v){x.toneMapping=g,d=!0;let M=o,C=r;for(let w=0;w<m.length;w++){const R=m[w];if(R.enabled!==!1&&(R.render(x,C,M,v),R.needsSwap!==!1)){const _=M;M=C,C=_}}if(f!==x.outputColorSpace||h!==x.toneMapping){f=x.outputColorSpace,h=x.toneMapping,l.defines={},_e.getTransfer(f)===Se&&(l.defines.SRGB_TRANSFER="");const w=om[h];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=M.texture,x.setRenderTarget(y),x.render(c,u),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),r.dispose(),a.dispose(),l.dispose()}}const jh=new sn,dl=new ws(1,1),Jh=new Th,$h=new Xu,Qh=new Lh,Wc=[],Xc=[],Yc=new Float32Array(16),qc=new Float32Array(9),Zc=new Float32Array(4);function Is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Wc[s];if(o===void 0&&(o=new Float32Array(s),Wc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yr(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),qe(e,n)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;qc.set(n),i.uniformMatrix3fv(this.addr,!1,qc),qe(e,n)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Yc.set(n),i.uniformMatrix4fv(this.addr,!1,Yc),qe(e,n)}}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(dl.compareFunction=e.isReversedDepthBuffer()?Il:Pl,o=dl):o=jh,e.setTexture2D(t||o,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$h,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qh,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jh,s)}function Tm(i){switch(i){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){const e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function Rm(i,t){const e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){const e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function Im(i,t){const e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lm(i,t){const e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dm(i,t){const e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Nm(i,t){i.uniform2iv(this.addr,t)}function Fm(i,t){i.uniform3iv(this.addr,t)}function Om(i,t){i.uniform4iv(this.addr,t)}function Bm(i,t){i.uniform1uiv(this.addr,t)}function zm(i,t){i.uniform2uiv(this.addr,t)}function km(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){const n=this.cache,s=t.length,o=yr(e,s);Ye(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=dl:r=jh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Vm(i,t,e){const n=this.cache,s=t.length,o=yr(e,s);Ye(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||$h,o[r])}function Wm(i,t,e){const n=this.cache,s=t.length,o=yr(e,s);Ye(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Qh,o[r])}function Xm(i,t,e){const n=this.cache,s=t.length,o=yr(e,s);Ye(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Jh,o[r])}function Ym(i){switch(i){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Pm;case 35674:return Im;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return km;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}}class Km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function Kc(i,t){i.seq.push(t),i.map[t.id]=t}function jm(i,t,e){const n=i.name,s=n.length;for(oa.lastIndex=0;;){const o=oa.exec(n),r=oa.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Kc(e,c===void 0?new qm(a,i,t):new Zm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Km(a),Kc(e,f)),e=f}}}class er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);jm(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jm=37297;let $m=0;function Qm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Jc=new le;function tg(i){_e._getMatrix(Jc,_e.workingColorSpace,i);const t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Qm(i.getShaderSource(t),a)}else return o}function eg(i,t){const e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const ng={[_l]:"Linear",[xl]:"Reinhard",[vl]:"Cineon",[pr]:"ACESFilmic",[Sl]:"AgX",[yl]:"Neutral",[Ml]:"Custom"};function ig(i,t){const e=ng[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ho=new T;function sg(){_e.getLuminanceCoefficients(Ho);const i=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function rg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Zs(i){return i!==""}function Qc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(i){return i.replace(lg,hg)}const cg=new Map;function hg(i,t){let e=he[t];if(e===void 0){const n=cg.get(t);if(n!==void 0)e=he[n],se('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(ug,dg)}function dg(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const fg={[Ko]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function pg(i){return fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mg={[Fi]:"ENVMAP_TYPE_CUBE",[ys]:"ENVMAP_TYPE_CUBE",[mr]:"ENVMAP_TYPE_CUBE_UV"};function gg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":mg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const _g={[ys]:"ENVMAP_MODE_REFRACTION"};function xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vg={[gl]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[wu]:"ENVMAP_BLENDING_ADD"};function Mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Sg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yg(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=pg(e),c=gg(e),u=xg(e),f=Mg(e),h=Sg(e),d=og(e),g=rg(o),y=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(m=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?he.tonemapping_pars_fragment:"",e.toneMapping!==kn?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),r=fl(r),r=Qc(r,e),r=th(r,e),a=fl(a),a=Qc(a,e),a=th(a,e),r=eh(r),a=eh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+r,M=x+p+a,C=jc(s,s.VERTEX_SHADER,v),w=jc(s,s.FRAGMENT_SHADER,M);s.attachShader(y,C),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(I){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(y)||"",X=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(w)||"",O=k.trim(),z=X.trim(),B=W.trim();let nt=!0,it=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,w);else{const ft=$c(s,C,"vertex"),bt=$c(s,w,"fragment");me("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ft+`
`+bt)}else O!==""?se("WebGLProgram: Program Info Log:",O):(z===""||B==="")&&(it=!1);it&&(I.diagnostics={runnable:nt,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(C),s.deleteShader(w),_=new er(s,y),E=ag(s,y)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(y,Jm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=w,this}let bg=0;class wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Eg(t),e.set(t,n)),n}}class Eg{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}}function Tg(i){return i===Oi||i===ir||i===sr}function Ag(i,t,e,n,s,o){const r=new Dl,a=new wg,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function y(_,E,D,I,k,X){const W=I.fog,O=k.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,nt=t.get(_.envMap||z,B),it=nt&&nt.mapping===mr?nt.image.height:null,ft=d[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&se("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const bt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,It=bt!==void 0?bt.length:0;let Wt=0;O.morphAttributes.position!==void 0&&(Wt=1),O.morphAttributes.normal!==void 0&&(Wt=2),O.morphAttributes.color!==void 0&&(Wt=3);let te,$t,lt,St;if(ft){const Jt=Fn[ft];te=Jt.vertexShader,$t=Jt.fragmentShader}else te=_.vertexShader,$t=_.fragmentShader,a.update(_),lt=a.getVertexShaderID(_),St=a.getFragmentShaderID(_);const vt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),jt=k.isInstancedMesh===!0,Kt=k.isBatchedMesh===!0,mt=!!_.map,xt=!!_.matcap,G=!!nt,ut=!!_.aoMap,ht=!!_.lightMap,j=!!_.bumpMap,J=!!_.normalMap,yt=!!_.displacementMap,P=!!_.emissiveMap,zt=!!_.metalnessMap,Lt=!!_.roughnessMap,Gt=_.anisotropy>0,gt=_.clearcoat>0,ie=_.dispersion>0,A=_.iridescence>0,S=_.sheen>0,V=_.transmission>0,ot=Gt&&!!_.anisotropyMap,pt=gt&&!!_.clearcoatMap,Mt=gt&&!!_.clearcoatNormalMap,Tt=gt&&!!_.clearcoatRoughnessMap,tt=A&&!!_.iridescenceMap,ct=A&&!!_.iridescenceThicknessMap,Dt=S&&!!_.sheenColorMap,Ot=S&&!!_.sheenRoughnessMap,Ct=!!_.specularMap,Et=!!_.specularColorMap,oe=!!_.specularIntensityMap,Q=V&&!!_.transmissionMap,Rt=V&&!!_.thicknessMap,L=!!_.gradientMap,dt=!!_.alphaMap,et=_.alphaTest>0,Z=!!_.alphaHash,N=!!_.extensions;let $=kn;_.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&($=i.toneMapping);const wt={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:$t,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Kt,batchingColor:Kt&&k._colorsTexture!==null,instancing:jt,instancingColor:jt&&k.instanceColor!==null,instancingMorph:jt&&k.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:xt,envMap:G,envMapMode:G&&nt.mapping,envMapCubeUVHeight:it,aoMap:ut,lightMap:ht,bumpMap:j,normalMap:J,displacementMap:yt,emissiveMap:P,normalMapObjectSpace:J&&_.normalMapType===Au,normalMapTangentSpace:J&&_.normalMapType===or,packedNormalMap:J&&_.normalMapType===or&&Tg(_.normalMap.format),metalnessMap:zt,roughnessMap:Lt,anisotropy:Gt,anisotropyMap:ot,clearcoat:gt,clearcoatMap:pt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Tt,dispersion:ie,iridescence:A,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:S,sheenColorMap:Dt,sheenRoughnessMap:Ot,specularMap:Ct,specularColorMap:Et,specularIntensityMap:oe,transmission:V,transmissionMap:Q,thicknessMap:Rt,gradientMap:L,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:et,alphaHash:Z,combine:_.combine,mapUv:mt&&g(_.map.channel),aoMapUv:ut&&g(_.aoMap.channel),lightMapUv:ht&&g(_.lightMap.channel),bumpMapUv:j&&g(_.bumpMap.channel),normalMapUv:J&&g(_.normalMap.channel),displacementMapUv:yt&&g(_.displacementMap.channel),emissiveMapUv:P&&g(_.emissiveMap.channel),metalnessMapUv:zt&&g(_.metalnessMap.channel),roughnessMapUv:Lt&&g(_.roughnessMap.channel),anisotropyMapUv:ot&&g(_.anisotropyMap.channel),clearcoatMapUv:pt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&g(_.sheenRoughnessMap.channel),specularMapUv:Ct&&g(_.specularMap.channel),specularColorMapUv:Et&&g(_.specularColorMap.channel),specularIntensityMapUv:oe&&g(_.specularIntensityMap.channel),transmissionMapUv:Q&&g(_.transmissionMap.channel),thicknessMapUv:Rt&&g(_.thicknessMap.channel),alphaMapUv:dt&&g(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(J||Gt),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(mt||dt),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&J===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Nt,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Wt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:P&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:N&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&_.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function m(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)E.push(D),E.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(E,_),x(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function x(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),_.push(r.mask)}function v(_){const E=d[_.type];let D;if(E){const I=Fn[E];D=lo.clone(I.uniforms)}else D=_.uniforms;return D}function M(_,E){let D=u.get(E);return D!==void 0?++D.usedTimes:(D=new yg(i,E,_,s),c.push(D),u.set(E,D)),D}function C(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function R(){a.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:C,releaseShaderCache:w,programs:c,dispose:R}}function Cg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,y,m,p){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:g,materialVariant:r(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=g,x.materialVariant=r(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=m,x.group=p),t++,x}function l(h,d,g,y,m,p){const x=a(h,d,g,y,m,p);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):e.push(x)}function c(h,d,g,y,m,p){const x=a(h,d,g,y,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,d){e.length>1&&e.sort(h||Rg),n.length>1&&n.sort(d||ih),s.length>1&&s.sort(d||ih)}function f(){for(let h=t,d=i.length;h<d;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:l,unshift:c,finish:f,sort:u}}function Pg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new sh,i.set(n,[r])):s>=o.length?(r=new sh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Ut};break;case"SpotLight":e={position:new T,direction:new T,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function Lg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Dg=0;function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ng(i){const t=new Ig,e=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const s=new T,o=new Ae,r=new Ae;function a(c){let u=0,f=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,x=0,v=0,M=0,C=0,w=0,R=0;c.sort(Ug);for(let E=0,D=c.length;E<D;E++){const I=c[E],k=I.color,X=I.intensity,W=I.distance;let O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Oi?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*X,f+=k.g*X,h+=k.b*X;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],X);R++}else if(I.isDirectionalLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=I.shadow.matrix,x++}n.directional[d]=z,d++}else if(I.isSpotLight){const z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(k).multiplyScalar(X),z.distance=W,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[y]=z;const B=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,B.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[y]=B.matrix,I.castShadow){const nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=O,M++}y++}else if(I.isRectAreaLight){const z=t.get(I);z.color.copy(k).multiplyScalar(X),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const B=I.shadow,nt=e.get(I);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,nt.shadowCameraNear=B.camera.near,nt.shadowCameraFar=B.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=z,g++}else if(I.isHemisphereLight){const z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(X),z.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const _=n.hash;(_.directionalLength!==d||_.pointLength!==g||_.spotLength!==y||_.rectAreaLength!==m||_.hemiLength!==p||_.numDirectionalShadows!==x||_.numPointShadows!==v||_.numSpotShadows!==M||_.numSpotMaps!==C||_.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,_.directionalLength=d,_.pointLength=g,_.spotLength=y,_.rectAreaLength=m,_.hemiLength=p,_.numDirectionalShadows=x,_.numPointShadows=v,_.numSpotShadows=M,_.numSpotMaps=C,_.numLightProbes=R,n.version=Dg++)}function l(c,u){let f=0,h=0,d=0,g=0,y=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const v=c[p];if(v.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(v.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const M=n.point[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const M=n.hemi[y];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function oh(i){const t=new Ng(i),e=[],n=[],s=[];function o(h){f.camera=h,e.length=0,n.length=0,s.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function l(h){s.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:c,setupLightsView:u,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Fg(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new oh(i),t.set(s,[a])):o>=r.length?(a=new oh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zg=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],kg=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],rh=new Ae,Xs=new T,ra=new T;function Gg(i,t,e){let n=new Fl;const s=new rt,o=new rt,r=new De,a=new Xd,l=new Yd,c={},u=e.maxTextureSize,f={[Mi]:nn,[nn]:Mi,[Ie]:Ie},h=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new U(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let p=this.type;this.render=function(w,R,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===_h&&(se("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ko);const E=i.getRenderTarget(),D=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(zn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const X=p!==this.type;X&&R.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(O=>O.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,O=w.length;W<O;W++){const z=w[W],B=z.shadow;if(B===void 0){se("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const nt=B.getFrameExtents();s.multiply(nt),o.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/nt.x),s.x=o.x*nt.x,B.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/nt.y),s.y=o.y*nt.y,B.mapSize.y=o.y));const it=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=it,B.map===null||X===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ys){if(z.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new dn(s.x,s.y,{format:Oi,type:xn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new ws(s.x,s.y,In),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=si,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else z.isPointLight?(B.map=new Kh(s.x),B.map.depthTexture=new cd(s.x,Hn)):(B.map=new dn(s.x,s.y),B.map.depthTexture=new ws(s.x,s.y,Hn)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=si,this.type===Ko?(B.map.depthTexture.compareFunction=it?Il:Pl,B.map.depthTexture.minFilter=Ke,B.map.depthTexture.magFilter=Ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}const ft=B.map.isWebGLCubeRenderTarget?6:1;for(let bt=0;bt<ft;bt++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(B.map),i.clear());const It=B.getViewport(bt);r.set(o.x*It.x,o.y*It.y,o.x*It.z,o.y*It.w),k.viewport(r)}if(z.isPointLight){const It=B.camera,Wt=B.matrix,te=z.distance||It.far;te!==It.far&&(It.far=te,It.updateProjectionMatrix()),Xs.setFromMatrixPosition(z.matrixWorld),It.position.copy(Xs),ra.copy(It.position),ra.add(zg[bt]),It.up.copy(kg[bt]),It.lookAt(ra),It.updateMatrixWorld(),Wt.makeTranslation(-Xs.x,-Xs.y,-Xs.z),rh.multiplyMatrices(It.projectionMatrix,It.matrixWorldInverse),B._frustum.setFromProjectionMatrix(rh,It.coordinateSystem,It.reversedDepth)}else B.updateMatrices(z);n=B.getFrustum(),M(R,_,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Ys&&x(B,_),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,D,I)};function x(w,R){const _=t.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new dn(s.x,s.y,{format:Oi,type:xn})),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,_,h,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,_,d,y,null)}function v(w,R,_,E){let D=null;const I=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)D=I;else if(D=_.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const k=D.uuid,X=R.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let O=W[X];O===void 0&&(O=D.clone(),W[X]=O,R.addEventListener("dispose",C)),D=O}if(D.visible=R.visible,D.wireframe=R.wireframe,E===Ys?D.side=R.shadowSide!==null?R.shadowSide:R.side:D.side=R.shadowSide!==null?R.shadowSide:f[R.side],D.alphaMap=R.alphaMap,D.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,D.map=R.map,D.clipShadows=R.clipShadows,D.clippingPlanes=R.clippingPlanes,D.clipIntersection=R.clipIntersection,D.displacementMap=R.displacementMap,D.displacementScale=R.displacementScale,D.displacementBias=R.displacementBias,D.wireframeLinewidth=R.wireframeLinewidth,D.linewidth=R.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const k=i.properties.get(D);k.light=_}return D}function M(w,R,_,E,D){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ys)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);const X=t.update(w),W=w.material;if(Array.isArray(W)){const O=X.groups;for(let z=0,B=O.length;z<B;z++){const nt=O[z],it=W[nt.materialIndex];if(it&&it.visible){const ft=v(w,it,E,D);w.onBeforeShadow(i,w,R,_,X,ft,nt),i.renderBufferDirect(_,null,X,ft,w,nt),w.onAfterShadow(i,w,R,_,X,ft,nt)}}}else if(W.visible){const O=v(w,W,E,D);w.onBeforeShadow(i,w,R,_,X,O,null),i.renderBufferDirect(_,null,X,O,w,null),w.onAfterShadow(i,w,R,_,X,O,null)}}const k=w.children;for(let X=0,W=k.length;X<W;X++)M(k[X],R,_,E,D)}function C(w){w.target.removeEventListener("dispose",C);for(const _ in c){const E=c[_],D=w.target.uuid;D in E&&(E[D].dispose(),delete E[D])}}}function Hg(i,t){function e(){let L=!1;const dt=new De;let et=null;const Z=new De(0,0,0,0);return{setMask:function(N){et!==N&&!L&&(i.colorMask(N,N,N,N),et=N)},setLocked:function(N){L=N},setClear:function(N,$,wt,Jt,fe){fe===!0&&(N*=Jt,$*=Jt,wt*=Jt),dt.set(N,$,wt,Jt),Z.equals(dt)===!1&&(i.clearColor(N,$,wt,Jt),Z.copy(dt))},reset:function(){L=!1,et=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,dt=!1,et=null,Z=null,N=null;return{setReversed:function($){if(dt!==$){const wt=t.get("EXT_clip_control");$?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),dt=$;const Jt=N;N=null,this.setClear(Jt)}},getReversed:function(){return dt},setTest:function($){$?vt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function($){et!==$&&!L&&(i.depthMask($),et=$)},setFunc:function($){if(dt&&($=Ou[$]),Z!==$){switch($){case xa:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=$}},setLocked:function($){L=$},setClear:function($){N!==$&&(N=$,dt&&($=1-$),i.clearDepth($))},reset:function(){L=!1,et=null,Z=null,N=null,dt=!1}}}function s(){let L=!1,dt=null,et=null,Z=null,N=null,$=null,wt=null,Jt=null,fe=null;return{setTest:function(ae){L||(ae?vt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(ae){dt!==ae&&!L&&(i.stencilMask(ae),dt=ae)},setFunc:function(ae,Oe,je){(et!==ae||Z!==Oe||N!==je)&&(i.stencilFunc(ae,Oe,je),et=ae,Z=Oe,N=je)},setOp:function(ae,Oe,je){($!==ae||wt!==Oe||Jt!==je)&&(i.stencilOp(ae,Oe,je),$=ae,wt=Oe,Jt=je)},setLocked:function(ae){L=ae},setClear:function(ae){fe!==ae&&(i.clearStencil(ae),fe=ae)},reset:function(){L=!1,dt=null,et=null,Z=null,N=null,$=null,wt=null,Jt=null,fe=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h={},d=new WeakMap,g=[],y=null,m=!1,p=null,x=null,v=null,M=null,C=null,w=null,R=null,_=new Ut(0,0,0),E=0,D=!1,I=null,k=null,X=null,W=null,O=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,nt=0;const it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(it)[1]),B=nt>=1):it.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),B=nt>=2);let ft=null,bt={};const It=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),te=new De().fromArray(It),$t=new De().fromArray(Wt);function lt(L,dt,et,Z){const N=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<et;wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(dt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return $}const St={};St[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),r.setFunc(Ss),j(!1),J(jl),vt(i.CULL_FACE),ut(zn);function vt(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Nt(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function jt(L,dt){return h[L]!==dt?(i.bindFramebuffer(L,dt),h[L]=dt,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Kt(L,dt){let et=g,Z=!1;if(L){et=d.get(dt),et===void 0&&(et=[],d.set(dt,et));const N=L.textures;if(et.length!==N.length||et[0]!==i.COLOR_ATTACHMENT0){for(let $=0,wt=N.length;$<wt;$++)et[$]=i.COLOR_ATTACHMENT0+$;et.length=N.length,Z=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,Z=!0);Z&&i.drawBuffers(et)}function mt(L){return y!==L?(i.useProgram(L),y=L,!0):!1}const xt={[Pi]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};xt[lu]=i.MIN,xt[cu]=i.MAX;const G={[hu]:i.ZERO,[uu]:i.ONE,[du]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(L,dt,et,Z,N,$,wt,Jt,fe,ae){if(L===zn){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),L!==ou){if(L!==p||ae!==D){if((x!==Pi||C!==Pi)&&(i.blendEquation(i.FUNC_ADD),x=Pi,C=Pi),ae)switch(L){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",L);break}else switch(L){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",L);break}v=null,M=null,w=null,R=null,_.set(0,0,0),E=0,p=L,D=ae}return}N=N||dt,$=$||et,wt=wt||Z,(dt!==x||N!==C)&&(i.blendEquationSeparate(xt[dt],xt[N]),x=dt,C=N),(et!==v||Z!==M||$!==w||wt!==R)&&(i.blendFuncSeparate(G[et],G[Z],G[$],G[wt]),v=et,M=Z,w=$,R=wt),(Jt.equals(_)===!1||fe!==E)&&(i.blendColor(Jt.r,Jt.g,Jt.b,fe),_.copy(Jt),E=fe),p=L,D=!1}function ht(L,dt){L.side===Ie?Nt(i.CULL_FACE):vt(i.CULL_FACE);let et=L.side===nn;dt&&(et=!et),j(et),L.blending===xs&&L.transparent===!1?ut(zn):ut(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),o.setMask(L.colorWrite);const Z=L.stencilWrite;a.setTest(Z),Z&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),P(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function J(L){L!==iu?(vt(i.CULL_FACE),L!==k&&(L===jl?i.cullFace(i.BACK):L===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),k=L}function yt(L){L!==X&&(B&&i.lineWidth(L),X=L)}function P(L,dt,et){L?(vt(i.POLYGON_OFFSET_FILL),(W!==dt||O!==et)&&(W=dt,O=et,r.getReversed()&&(dt=-dt),i.polygonOffset(dt,et))):Nt(i.POLYGON_OFFSET_FILL)}function zt(L){L?vt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Lt(L){L===void 0&&(L=i.TEXTURE0+z-1),ft!==L&&(i.activeTexture(L),ft=L)}function Gt(L,dt,et){et===void 0&&(ft===null?et=i.TEXTURE0+z-1:et=ft);let Z=bt[et];Z===void 0&&(Z={type:void 0,texture:void 0},bt[et]=Z),(Z.type!==L||Z.texture!==dt)&&(ft!==et&&(i.activeTexture(et),ft=et),i.bindTexture(L,dt||St[L]),Z.type=L,Z.texture=dt)}function gt(){const L=bt[ft];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function S(){try{i.texSubImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function V(){try{i.texSubImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function Mt(){try{i.texStorage2D(...arguments)}catch(L){me("WebGLState:",L)}}function Tt(){try{i.texStorage3D(...arguments)}catch(L){me("WebGLState:",L)}}function tt(){try{i.texImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function ct(){try{i.texImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function Dt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function Ot(L,dt){f[L]!==dt&&(i.pixelStorei(L,dt),f[L]=dt)}function Ct(L){te.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function Et(L){$t.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),$t.copy(L))}function oe(L,dt){let et=c.get(dt);et===void 0&&(et=new WeakMap,c.set(dt,et));let Z=et.get(L);Z===void 0&&(Z=i.getUniformBlockIndex(dt,L.name),et.set(L,Z))}function Q(L,dt){const Z=c.get(dt).get(L);l.get(dt)!==Z&&(i.uniformBlockBinding(dt,Z,L.__bindingPointIndex),l.set(dt,Z))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ft=null,bt={},h={},d=new WeakMap,g=[],y=null,m=!1,p=null,x=null,v=null,M=null,C=null,w=null,R=null,_=new Ut(0,0,0),E=0,D=!1,I=null,k=null,X=null,W=null,O=null,te.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:vt,disable:Nt,bindFramebuffer:jt,drawBuffers:Kt,useProgram:mt,setBlending:ut,setMaterial:ht,setFlipSided:j,setCullFace:J,setLineWidth:yt,setPolygonOffset:P,setScissorTest:zt,activeTexture:Lt,bindTexture:Gt,unbindTexture:gt,compressedTexImage2D:ie,compressedTexImage3D:A,texImage2D:tt,texImage3D:ct,pixelStorei:Ot,getParameter:Dt,updateUBOMapping:oe,uniformBlockBinding:Q,texStorage2D:Mt,texStorage3D:Tt,texSubImage2D:S,texSubImage3D:V,compressedTexSubImage2D:ot,compressedTexSubImage3D:pt,scissor:Ct,viewport:Et,reset:Rt}}function Vg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,f=new Set;let h;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(A,S){return g?new OffscreenCanvas(A,S):lr("canvas")}function m(A,S,V){let ot=1;const pt=ie(A);if((pt.width>V||pt.height>V)&&(ot=V/Math.max(pt.width,pt.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Mt=Math.floor(ot*pt.width),Tt=Math.floor(ot*pt.height);h===void 0&&(h=y(Mt,Tt));const tt=S?y(Mt,Tt):h;return tt.width=Mt,tt.height=Tt,tt.getContext("2d").drawImage(A,0,0,Mt,Tt),se("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Mt+"x"+Tt+")."),tt}else return"data"in A&&se("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),A;return A}function p(A){return A.generateMipmaps}function x(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,V,ot,pt,Mt=!1){if(A!==null){if(i[A]!==void 0)return i[A];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Tt;ot&&(Tt=t.get("EXT_texture_norm16"),Tt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=S;if(S===i.RED&&(V===i.FLOAT&&(tt=i.R32F),V===i.HALF_FLOAT&&(tt=i.R16F),V===i.UNSIGNED_BYTE&&(tt=i.R8),V===i.UNSIGNED_SHORT&&Tt&&(tt=Tt.R16_EXT),V===i.SHORT&&Tt&&(tt=Tt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.R8UI),V===i.UNSIGNED_SHORT&&(tt=i.R16UI),V===i.UNSIGNED_INT&&(tt=i.R32UI),V===i.BYTE&&(tt=i.R8I),V===i.SHORT&&(tt=i.R16I),V===i.INT&&(tt=i.R32I)),S===i.RG&&(V===i.FLOAT&&(tt=i.RG32F),V===i.HALF_FLOAT&&(tt=i.RG16F),V===i.UNSIGNED_BYTE&&(tt=i.RG8),V===i.UNSIGNED_SHORT&&Tt&&(tt=Tt.RG16_EXT),V===i.SHORT&&Tt&&(tt=Tt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RG8UI),V===i.UNSIGNED_SHORT&&(tt=i.RG16UI),V===i.UNSIGNED_INT&&(tt=i.RG32UI),V===i.BYTE&&(tt=i.RG8I),V===i.SHORT&&(tt=i.RG16I),V===i.INT&&(tt=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),V===i.UNSIGNED_INT&&(tt=i.RGB32UI),V===i.BYTE&&(tt=i.RGB8I),V===i.SHORT&&(tt=i.RGB16I),V===i.INT&&(tt=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),V===i.UNSIGNED_INT&&(tt=i.RGBA32UI),V===i.BYTE&&(tt=i.RGBA8I),V===i.SHORT&&(tt=i.RGBA16I),V===i.INT&&(tt=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&Tt&&(tt=Tt.RGB16_EXT),V===i.SHORT&&Tt&&(tt=Tt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),S===i.RGBA){const ct=Mt?ar:_e.getTransfer(pt);V===i.FLOAT&&(tt=i.RGBA32F),V===i.HALF_FLOAT&&(tt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(tt=ct===Se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Tt&&(tt=Tt.RGBA16_EXT),V===i.SHORT&&Tt&&(tt=Tt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function C(A,S){let V;return A?S===null||S===Hn||S===to?V=i.DEPTH24_STENCIL8:S===In?V=i.DEPTH32F_STENCIL8:S===Qs&&(V=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hn||S===to?V=i.DEPTH_COMPONENT24:S===In?V=i.DEPTH_COMPONENT32F:S===Qs&&(V=i.DEPTH_COMPONENT16),V}function w(A,S){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==Ke?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){const S=A.target;S.removeEventListener("dispose",R),E(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&f.delete(S)}function _(A){const S=A.target;S.removeEventListener("dispose",_),I(S)}function E(A){const S=n.get(A);if(S.__webglInit===void 0)return;const V=A.source,ot=d.get(V);if(ot){const pt=ot[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&D(A),Object.keys(ot).length===0&&d.delete(V)}n.remove(A)}function D(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const V=A.source,ot=d.get(V);delete ot[S.__cacheKey],r.memory.textures--}function I(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(S.__webglFramebuffer[ot]))for(let pt=0;pt<S.__webglFramebuffer[ot].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[ot][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[ot]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ot])}else{if(Array.isArray(S.__webglFramebuffer))for(let ot=0;ot<S.__webglFramebuffer.length;ot++)i.deleteFramebuffer(S.__webglFramebuffer[ot]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ot=0;ot<S.__webglColorRenderbuffer.length;ot++)S.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ot]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=A.textures;for(let ot=0,pt=V.length;ot<pt;ot++){const Mt=n.get(V[ot]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),r.memory.textures--),n.remove(V[ot])}n.remove(A)}let k=0;function X(){k=0}function W(){return k}function O(A){k=A}function z(){const A=k;return A>=s.maxTextures&&se("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),k+=1,A}function B(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function nt(A,S){const V=n.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const ot=A.image;if(ot===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(V,A,S);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function it(A,S){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Nt(V,A,S);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function ft(A,S){const V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Nt(V,A,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function bt(A,S){const V=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&V.__version!==A.version){jt(V,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}const It={[$s]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},Wt={[$e]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Er]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},te={[Cu]:i.NEVER,[Du]:i.ALWAYS,[Ru]:i.LESS,[Pl]:i.LEQUAL,[Pu]:i.EQUAL,[Il]:i.GEQUAL,[Iu]:i.GREATER,[Lu]:i.NOTEQUAL};function $t(A,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ke||S.magFilter===Er||S.magFilter===fo||S.magFilter===Di||S.minFilter===Ke||S.minFilter===Er||S.minFilter===fo||S.minFilter===Di)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,It[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,It[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,It[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Wt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Wt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==fo&&S.minFilter!==Di||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function lt(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));const ot=S.source;let pt=d.get(ot);pt===void 0&&(pt={},d.set(ot,pt));const Mt=B(S);if(Mt!==A.__cacheKey){pt[Mt]===void 0&&(pt[Mt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),pt[Mt].usedTimes++;const Tt=pt[A.__cacheKey];Tt!==void 0&&(pt[A.__cacheKey].usedTimes--,Tt.usedTimes===0&&D(S)),A.__cacheKey=Mt,A.__webglTexture=pt[Mt].texture}return V}function St(A,S,V){return Math.floor(Math.floor(A/V)/S)}function vt(A,S,V,ot){const Mt=A.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,ot,S.data);else{Mt.sort((Ot,Ct)=>Ot.start-Ct.start);let Tt=0;for(let Ot=1;Ot<Mt.length;Ot++){const Ct=Mt[Tt],Et=Mt[Ot],oe=Ct.start+Ct.count,Q=St(Et.start,S.width,4),Rt=St(Ct.start,S.width,4);Et.start<=oe+1&&Q===Rt&&St(Et.start+Et.count-1,S.width,4)===Q?Ct.count=Math.max(Ct.count,Et.start+Et.count-Ct.start):(++Tt,Mt[Tt]=Et)}Mt.length=Tt+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ot=0,Ct=Mt.length;Ot<Ct;Ot++){const Et=Mt[Ot],oe=Math.floor(Et.start/4),Q=Math.ceil(Et.count/4),Rt=oe%S.width,L=Math.floor(oe/S.width),dt=Q,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Rt,L,dt,et,V,ot,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function Nt(A,S,V){let ot=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ot=i.TEXTURE_3D);const pt=lt(A,S),Mt=S.source;e.bindTexture(ot,A.__webglTexture,i.TEXTURE0+V);const Tt=n.get(Mt);if(Mt.version!==Tt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const et=_e.getPrimaries(_e.workingColorSpace),Z=S.colorSpace===ti?null:_e.getPrimaries(S.colorSpace),N=S.colorSpace===ti||et===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ct=m(S.image,!1,s.maxTextureSize);ct=gt(S,ct);const Dt=o.convert(S.format,S.colorSpace),Ot=o.convert(S.type);let Ct=M(S.internalFormat,Dt,Ot,S.normalized,S.colorSpace,S.isVideoTexture);$t(ot,S);let Et;const oe=S.mipmaps,Q=S.isVideoTexture!==!0,Rt=Tt.__version===void 0||pt===!0,L=Mt.dataReady,dt=w(S,ct);if(S.isDepthTexture)Ct=C(S.format===Ui,S.type),Rt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Ct,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ct,ct.width,ct.height,0,Dt,Ot,null));else if(S.isDataTexture)if(oe.length>0){Q&&Rt&&e.texStorage2D(i.TEXTURE_2D,dt,Ct,oe[0].width,oe[0].height);for(let et=0,Z=oe.length;et<Z;et++)Et=oe[et],Q?L&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Et.width,Et.height,Dt,Ot,Et.data):e.texImage2D(i.TEXTURE_2D,et,Ct,Et.width,Et.height,0,Dt,Ot,Et.data);S.generateMipmaps=!1}else Q?(Rt&&e.texStorage2D(i.TEXTURE_2D,dt,Ct,ct.width,ct.height),L&&vt(S,ct,Dt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Ct,ct.width,ct.height,0,Dt,Ot,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Q&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ct,oe[0].width,oe[0].height,ct.depth);for(let et=0,Z=oe.length;et<Z;et++)if(Et=oe[et],S.format!==bn)if(Dt!==null)if(Q){if(L)if(S.layerUpdates.size>0){const N=Bc(Et.width,Et.height,S.format,S.type);for(const $ of S.layerUpdates){const wt=Et.data.subarray($*N/Et.data.BYTES_PER_ELEMENT,($+1)*N/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,$,Et.width,Et.height,1,Dt,wt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Et.width,Et.height,ct.depth,Dt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Ct,Et.width,Et.height,ct.depth,0,Et.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Et.width,Et.height,ct.depth,Dt,Ot,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Ct,Et.width,Et.height,ct.depth,0,Dt,Ot,Et.data)}else{Q&&Rt&&e.texStorage2D(i.TEXTURE_2D,dt,Ct,oe[0].width,oe[0].height);for(let et=0,Z=oe.length;et<Z;et++)Et=oe[et],S.format!==bn?Dt!==null?Q?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Et.width,Et.height,Dt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Ct,Et.width,Et.height,0,Et.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?L&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Et.width,Et.height,Dt,Ot,Et.data):e.texImage2D(i.TEXTURE_2D,et,Ct,Et.width,Et.height,0,Dt,Ot,Et.data)}else if(S.isDataArrayTexture)if(Q){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ct,ct.width,ct.height,ct.depth),L)if(S.layerUpdates.size>0){const et=Bc(ct.width,ct.height,S.format,S.type);for(const Z of S.layerUpdates){const N=ct.data.subarray(Z*et/ct.data.BYTES_PER_ELEMENT,(Z+1)*et/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ct.width,ct.height,1,Dt,Ot,N)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Dt,Ot,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,ct.width,ct.height,ct.depth,0,Dt,Ot,ct.data);else if(S.isData3DTexture)Q?(Rt&&e.texStorage3D(i.TEXTURE_3D,dt,Ct,ct.width,ct.height,ct.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Dt,Ot,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,ct.width,ct.height,ct.depth,0,Dt,Ot,ct.data);else if(S.isFramebufferTexture){if(Rt)if(Q)e.texStorage2D(i.TEXTURE_2D,dt,Ct,ct.width,ct.height);else{let et=ct.width,Z=ct.height;for(let N=0;N<dt;N++)e.texImage2D(i.TEXTURE_2D,N,Ct,et,Z,0,Dt,Ot,null),et>>=1,Z>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const et=i.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),ct.parentNode!==et){et.appendChild(ct),f.add(S),et.onpaint=Jt=>{const fe=Jt.changedElements;for(const ae of f)fe.includes(ae.image)&&(ae.needsUpdate=!0)},et.requestPaint();return}const Z=0,N=i.RGBA,$=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,Z,N,$,wt,ct),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(Q&&Rt){const et=ie(oe[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ct,et.width,et.height)}for(let et=0,Z=oe.length;et<Z;et++)Et=oe[et],Q?L&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt,Ot,Et):e.texImage2D(i.TEXTURE_2D,et,Ct,Dt,Ot,Et);S.generateMipmaps=!1}else if(Q){if(Rt){const et=ie(ct);e.texStorage2D(i.TEXTURE_2D,dt,Ct,et.width,et.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Ot,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ct,Dt,Ot,ct);p(S)&&x(ot),Tt.__version=Mt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function jt(A,S,V){if(S.image.length!==6)return;const ot=lt(A,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);const Mt=n.get(pt);if(pt.version!==Mt.__version||ot===!0){e.activeTexture(i.TEXTURE0+V);const Tt=_e.getPrimaries(_e.workingColorSpace),tt=S.colorSpace===ti?null:_e.getPrimaries(S.colorSpace),ct=S.colorSpace===ti||Tt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ot=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let $=0;$<6;$++)!Dt&&!Ot?Ct[$]=m(S.image[$],!0,s.maxCubemapSize):Ct[$]=Ot?S.image[$].image:S.image[$],Ct[$]=gt(S,Ct[$]);const Et=Ct[0],oe=o.convert(S.format,S.colorSpace),Q=o.convert(S.type),Rt=M(S.internalFormat,oe,Q,S.normalized,S.colorSpace),L=S.isVideoTexture!==!0,dt=Mt.__version===void 0||ot===!0,et=pt.dataReady;let Z=w(S,Et);$t(i.TEXTURE_CUBE_MAP,S);let N;if(Dt){L&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Rt,Et.width,Et.height);for(let $=0;$<6;$++){N=Ct[$].mipmaps;for(let wt=0;wt<N.length;wt++){const Jt=N[wt];S.format!==bn?oe!==null?L?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,0,0,Jt.width,Jt.height,oe,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,Rt,Jt.width,Jt.height,0,Jt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,0,0,Jt.width,Jt.height,oe,Q,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt,Rt,Jt.width,Jt.height,0,oe,Q,Jt.data)}}}else{if(N=S.mipmaps,L&&dt){N.length>0&&Z++;const $=ie(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Z,Rt,$.width,$.height)}for(let $=0;$<6;$++)if(Ot){L?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ct[$].width,Ct[$].height,oe,Q,Ct[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Rt,Ct[$].width,Ct[$].height,0,oe,Q,Ct[$].data);for(let wt=0;wt<N.length;wt++){const fe=N[wt].image[$].image;L?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,0,0,fe.width,fe.height,oe,Q,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,Rt,fe.width,fe.height,0,oe,Q,fe.data)}}else{L?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,oe,Q,Ct[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Rt,oe,Q,Ct[$]);for(let wt=0;wt<N.length;wt++){const Jt=N[wt];L?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,0,0,oe,Q,Jt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt+1,Rt,oe,Q,Jt.image[$])}}}p(S)&&x(i.TEXTURE_CUBE_MAP),Mt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Kt(A,S,V,ot,pt,Mt){const Tt=o.convert(V.format,V.colorSpace),tt=o.convert(V.type),ct=M(V.internalFormat,Tt,tt,V.normalized,V.colorSpace),Dt=n.get(S),Ot=n.get(V);if(Ot.__renderTarget=S,!Dt.__hasExternalTextures){const Ct=Math.max(1,S.width>>Mt),Et=Math.max(1,S.height>>Mt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Mt,ct,Ct,Et,S.depth,0,Tt,tt,null):e.texImage2D(pt,Mt,ct,Ct,Et,0,Tt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,pt,Ot.__webglTexture,0,zt(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,pt,Ot.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(A,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const ot=S.depthTexture,pt=ot&&ot.isDepthTexture?ot.type:null,Mt=C(S.stencilBuffer,pt),Tt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),Mt,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,A)}else{const ot=S.textures;for(let pt=0;pt<ot.length;pt++){const Mt=ot[pt],Tt=o.convert(Mt.format,Mt.colorSpace),tt=o.convert(Mt.type),ct=M(Mt.internalFormat,Tt,tt,Mt.normalized,Mt.colorSpace);Lt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ct,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(A,S,V){const ot=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(S.depthTexture);if(pt.__renderTarget=S,(!pt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ot){if(pt.__webglInit===void 0&&(pt.__webglInit=!0,S.depthTexture.addEventListener("dispose",R)),pt.__webglTexture===void 0){pt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),$t(i.TEXTURE_CUBE_MAP,S.depthTexture);const Dt=o.convert(S.depthTexture.format),Ot=o.convert(S.depthTexture.type);let Ct;S.depthTexture.format===si?Ct=i.DEPTH_COMPONENT24:S.depthTexture.format===Ui&&(Ct=i.DEPTH24_STENCIL8);for(let Et=0;Et<6;Et++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Ct,S.width,S.height,0,Dt,Ot,null)}}else nt(S.depthTexture,0);const Mt=pt.__webglTexture,Tt=zt(S),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ct=S.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===si)Lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,tt,Mt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,ct,tt,Mt,0);else if(S.depthTexture.format===Ui)Lt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,tt,Mt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,ct,tt,Mt,0);else throw new Error("Unknown depthTexture format")}function G(A){const S=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ot=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ot){const pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ot.removeEventListener("dispose",pt)};ot.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=ot}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let ot=0;ot<6;ot++)xt(S.__webglFramebuffer[ot],A,ot);else{const ot=A.texture.mipmaps;ot&&ot.length>0?xt(S.__webglFramebuffer[0],A,0):xt(S.__webglFramebuffer,A,0)}else if(V){S.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ot]),S.__webglDepthbuffer[ot]===void 0)S.__webglDepthbuffer[ot]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[ot],A,!1);else{const pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Mt)}}else{const ot=A.texture.mipmaps;if(ot&&ot.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,A,!1);else{const pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Mt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(A,S,V){const ot=n.get(A);S!==void 0&&Kt(ot.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&G(A)}function ht(A){const S=A.texture,V=n.get(A),ot=n.get(S);A.addEventListener("dispose",_);const pt=A.textures,Mt=A.isWebGLCubeRenderTarget===!0,Tt=pt.length>1;if(Tt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=S.version,r.memory.textures++),Mt){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let ct=0;ct<S.mipmaps.length;ct++)V.__webglFramebuffer[tt][ct]=i.createFramebuffer()}else V.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<S.mipmaps.length;tt++)V.__webglFramebuffer[tt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let tt=0,ct=pt.length;tt<ct;tt++){const Dt=n.get(pt[tt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&Lt(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<pt.length;tt++){const ct=pt[tt];V.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);const Dt=o.convert(ct.format,ct.colorSpace),Ot=o.convert(ct.type),Ct=M(ct.internalFormat,Dt,Ot,ct.normalized,ct.colorSpace,A.isXRRenderTarget===!0),Et=zt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),$t(i.TEXTURE_CUBE_MAP,S);for(let tt=0;tt<6;tt++)if(S.mipmaps&&S.mipmaps.length>0)for(let ct=0;ct<S.mipmaps.length;ct++)Kt(V.__webglFramebuffer[tt][ct],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ct);else Kt(V.__webglFramebuffer[tt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);p(S)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let tt=0,ct=pt.length;tt<ct;tt++){const Dt=pt[tt],Ot=n.get(Dt);let Ct=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Ot.__webglTexture),$t(Ct,Dt),Kt(V.__webglFramebuffer,A,Dt,i.COLOR_ATTACHMENT0+tt,Ct,0),p(Dt)&&x(Ct)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),$t(tt,S),S.mipmaps&&S.mipmaps.length>0)for(let ct=0;ct<S.mipmaps.length;ct++)Kt(V.__webglFramebuffer[ct],A,S,i.COLOR_ATTACHMENT0,tt,ct);else Kt(V.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,tt,0);p(S)&&x(tt),e.unbindTexture()}A.depthBuffer&&G(A)}function j(A){const S=A.textures;for(let V=0,ot=S.length;V<ot;V++){const pt=S[V];if(p(pt)){const Mt=v(A),Tt=n.get(pt).__webglTexture;e.bindTexture(Mt,Tt),x(Mt),e.unbindTexture()}}}const J=[],yt=[];function P(A){if(A.samples>0){if(Lt(A)===!1){const S=A.textures,V=A.width,ot=A.height;let pt=i.COLOR_BUFFER_BIT;const Mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(A),tt=S.length>1;if(tt)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const ct=A.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Dt]);const Ot=n.get(S[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,V,ot,0,0,V,ot,pt,i.NEAREST),l===!0&&(J.length=0,yt.length=0,J.push(i.COLOR_ATTACHMENT0+Dt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(Mt),yt.push(Mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,yt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Dt]);const Ot=n.get(S[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(A){return Math.min(s.maxSamples,A.samples)}function Lt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(A){const S=r.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function gt(A,S){const V=A.colorSpace,ot=A.format,pt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==rr&&V!==ti&&(_e.getTransfer(V)===Se?(ot!==bn||pt!==_n)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",V)),S}function ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.getTextureUnits=W,this.setTextureUnits=O,this.setTexture2D=nt,this.setTexture2DArray=it,this.setTexture3D=ft,this.setTextureCube=bt,this.rebindTextures=ut,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Wg(i,t){function e(n,s=ti){let o;const r=_e.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===wh)return i.RGB;if(n===bn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===jo||n===Jo||n===$o||n===Qo)if(r===Se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Aa||n===Ca||n===Ra)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Aa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Ua||n===ir||n===Na)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Pa||n===Ia)return r===Se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===La)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return o.COMPRESSED_R11_EAC;if(n===Ua)return o.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return o.COMPRESSED_RG11_EAC;if(n===Na)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===Za||n===Ka)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Fa)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return r===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Ja||n===$a)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ja)return r===Se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===tl||n===sr||n===el)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Qa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Dh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xe({vertexShader:Xg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zg extends yi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null;const y=typeof XRWebGLBinding<"u",m=new qg,p={},x=e.getContextAttributes();let v=null,M=null;const C=[],w=[],R=new rt;let _=null;const E=new gn;E.viewport=new De;const D=new gn;D.viewport=new De;const I=[E,D],k=new $d;let X=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let St=C[lt];return St===void 0&&(St=new Lr,C[lt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(lt){let St=C[lt];return St===void 0&&(St=new Lr,C[lt]=St),St.getGripSpace()},this.getHand=function(lt){let St=C[lt];return St===void 0&&(St=new Lr,C[lt]=St),St.getHandSpace()};function O(lt){const St=w.indexOf(lt.inputSource);if(St===-1)return;const vt=C[St];vt!==void 0&&(vt.update(lt.inputSource,lt.frame,c||r),vt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let lt=0;lt<C.length;lt++){const St=w[lt];St!==null&&(w[lt]=null,C[lt].disconnect(St))}X=null,W=null,m.reset();for(const lt in p)delete p[lt];t.setRenderTarget(v),d=null,h=null,f=null,s=null,M=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){o=lt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Nt=null,jt=null;x.depth&&(jt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?Ui:si,Nt=x.stencil?to:Hn);const Kt={colorFormat:e.RGBA8,depthFormat:jt,scaleFactor:o};f=this.getBinding(),h=f.createProjectionLayer(Kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new dn(h.textureWidth,h.textureHeight,{format:bn,type:_n,depthTexture:new ws(h.textureWidth,h.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:bn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(lt){for(let St=0;St<lt.removed.length;St++){const vt=lt.removed[St],Nt=w.indexOf(vt);Nt>=0&&(w[Nt]=null,C[Nt].disconnect(vt))}for(let St=0;St<lt.added.length;St++){const vt=lt.added[St];let Nt=w.indexOf(vt);if(Nt===-1){for(let Kt=0;Kt<C.length;Kt++)if(Kt>=w.length){w.push(vt),Nt=Kt;break}else if(w[Kt]===null){w[Kt]=vt,Nt=Kt;break}if(Nt===-1)break}const jt=C[Nt];jt&&jt.connect(vt)}}const nt=new T,it=new T;function ft(lt,St,vt){nt.setFromMatrixPosition(St.matrixWorld),it.setFromMatrixPosition(vt.matrixWorld);const Nt=nt.distanceTo(it),jt=St.projectionMatrix.elements,Kt=vt.projectionMatrix.elements,mt=jt[14]/(jt[10]-1),xt=jt[14]/(jt[10]+1),G=(jt[9]+1)/jt[5],ut=(jt[9]-1)/jt[5],ht=(jt[8]-1)/jt[0],j=(Kt[8]+1)/Kt[0],J=mt*ht,yt=mt*j,P=Nt/(-ht+j),zt=P*-ht;if(St.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(zt),lt.translateZ(P),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),jt[10]===-1)lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{const Lt=mt+P,Gt=xt+P,gt=J-zt,ie=yt+(Nt-zt),A=G*xt/Gt*Lt,S=ut*xt/Gt*Lt;lt.projectionMatrix.makePerspective(gt,ie,A,S,Lt,Gt),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function bt(lt,St){St===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(St.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let St=lt.near,vt=lt.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),k.near=D.near=E.near=St,k.far=D.far=E.far=vt,(X!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,W=k.far),k.layers.mask=lt.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;const Nt=lt.parent,jt=k.cameras;bt(k,Nt);for(let Kt=0;Kt<jt.length;Kt++)bt(jt[Kt],Nt);jt.length===2?ft(k,E,D):k.projectionMatrix.copy(E.projectionMatrix),It(lt,k,Nt)};function It(lt,St,vt){vt===null?lt.matrix.copy(St.matrixWorld):(lt.matrix.copy(vt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(St.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=sl*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(lt){l=lt,h!==null&&(h.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(lt){return p[lt]};let Wt=null;function te(lt,St){if(u=St.getViewerPose(c||r),g=St,u!==null){const vt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Nt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,Nt=!0);for(let xt=0;xt<vt.length;xt++){const G=vt[xt];let ut=null;if(d!==null)ut=d.getViewport(G);else{const j=f.getViewSubImage(h,G);ut=j.viewport,xt===0&&(t.setRenderTargetTextures(M,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(M))}let ht=I[xt];ht===void 0&&(ht=new gn,ht.layers.enable(xt),ht.viewport=new De,I[xt]=ht),ht.matrix.fromArray(G.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(G.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ut.x,ut.y,ut.width,ut.height),xt===0&&(k.matrix.copy(ht.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Nt===!0&&k.cameras.push(ht)}const jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();const xt=f.getDepthInformation(vt[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(jt&&jt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let xt=0;xt<vt.length;xt++){const G=vt[xt].camera;if(G){let ut=p[G];ut||(ut=new Dh,p[G]=ut);const ht=f.getCameraImage(G);ut.sourceTexture=ht}}}}for(let vt=0;vt<C.length;vt++){const Nt=w[vt],jt=C[vt];Nt!==null&&jt!==void 0&&jt.update(Nt,St,c||r)}Wt&&Wt(lt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}const $t=new qh;$t.setAnimationLoop(te),this.setAnimationLoop=function(lt){Wt=lt},this.dispose=function(){}}}const Kg=new Ae,tu=new le;tu.set(-1,0,0,0,1,0,0,0,1);function jg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?o(m,p):p.isMeshLambertMaterial?(o(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(o(m,p),f(m,p)):p.isMeshPhongMaterial?(o(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(o(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),y(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),v=x.envMap,M=x.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const M=v.program;n.uniformBlockBinding(x,M)}function c(x,v){let M=s[x.id];M===void 0&&(g(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",m));const C=v.program;n.updateUBOMapping(x,C);const w=t.render.frame;o[x.id]!==w&&(h(x),o[x.id]=w)}function u(x){const v=f();x.__bindingPointIndex=v;const M=i.createBuffer(),C=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function f(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const v=s[x.id],M=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,R=M.length;w<R;w++){const _=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,D=_.length;E<D;E++){const I=_[E];if(d(I,w,E,C)===!0){const k=I.__offset,X=Array.isArray(I.value)?I.value:[I.value];let W=0;for(let O=0;O<X.length;O++){const z=X[O],B=y(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,k+W,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):ArrayBuffer.isView(z)?I.__data.set(new z.constructor(z.buffer,z.byteOffset,I.__data.length)):(z.toArray(I.__data,W),W+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,M,C){const w=x.value,R=v+"_"+M;if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:ArrayBuffer.isView(w)?C[R]=w.slice():C[R]=w.clone(),!0;{const _=C[R];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return C[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(_.equals(w)===!1)return _.copy(w),!0}}return!1}function g(x){const v=x.uniforms;let M=0;const C=16;for(let R=0,_=v.length;R<_;R++){const E=Array.isArray(v[R])?v[R]:[v[R]];for(let D=0,I=E.length;D<I;D++){const k=E[D],X=Array.isArray(k.value)?k.value:[k.value];for(let W=0,O=X.length;W<O;W++){const z=X[W],B=y(z),nt=M%C,it=nt%B.boundary,ft=nt+it;M+=it,ft!==0&&C-ft<B.storage&&(M+=C-ft),k.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=B.storage}}}const w=M%C;return w>0&&(M+=C-w),x.__size=M,x.__cache={},this}function y(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):se("WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const M=r.indexOf(v.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}const $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Qg(){return Nn===null&&(Nn=new Nl($g,16,16,Oi,xn),Nn.name="DFG_LUT",Nn.minFilter=Ke,Nn.magFilter=Ke,Nn.wrapS=Pn,Nn.wrapT=Pn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class t_{constructor(t={}){const{canvas:e=Nu(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const y=d,m=new Set([Rl,Cl,Al]),p=new Set([_n,Hn,Qs,to,wl,El]),x=new Uint32Array(4),v=new Int32Array(4),M=new T;let C=null,w=null;const R=[],_=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let I=!1,k=null;this._outputColorSpace=Ge;let X=0,W=0,O=null,z=-1,B=null;const nt=new De,it=new De;let ft=null;const bt=new Ut(0);let It=0,Wt=e.width,te=e.height,$t=1,lt=null,St=null;const vt=new De(0,0,Wt,te),Nt=new De(0,0,Wt,te);let jt=!1;const Kt=new Fl;let mt=!1,xt=!1;const G=new Ae,ut=new T,ht=new De,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function yt(){return O===null?$t:1}let P=n;function zt(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Jt,!1),P===null){const F="webgl2";if(P=zt(F,b),P===null)throw zt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw me("WebGLRenderer: "+b.message),b}let Lt,Gt,gt,ie,A,S,V,ot,pt,Mt,Tt,tt,ct,Dt,Ot,Ct,Et,oe,Q,Rt,L,dt,et;function Z(){Lt=new Q0(P),Lt.init(),L=new Wg(P,Lt),Gt=new X0(P,Lt,t,L),gt=new Hg(P,Lt),Gt.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),ie=new nm(P),A=new Cg,S=new Vg(P,Lt,gt,A,Gt,L,ie),V=new $0(D),ot=new rf(P),dt=new V0(P,ot),pt=new tm(P,ot,ie,dt),Mt=new sm(P,pt,ot,dt,ie),oe=new im(P,Gt,S),Ot=new Y0(A),Tt=new Ag(D,V,Lt,Gt,dt,Ot),tt=new jg(D,A),ct=new Pg,Dt=new Fg(Lt),Et=new H0(D,V,gt,Mt,g,l),Ct=new Gg(D,Mt,Gt),et=new Jg(P,ie,Gt,gt),Q=new W0(P,Lt,ie),Rt=new em(P,Lt,ie),ie.programs=Tt.programs,D.capabilities=Gt,D.extensions=Lt,D.properties=A,D.renderLists=ct,D.shadowMap=Ct,D.state=gt,D.info=ie}Z(),y!==_n&&(E=new rm(y,e.width,e.height,s,o));const N=new Zg(D,P);this.xr=N,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=Lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $t},this.setPixelRatio=function(b){b!==void 0&&($t=b,this.setSize(Wt,te,!1))},this.getSize=function(b){return b.set(Wt,te)},this.setSize=function(b,F,Y=!0){if(N.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=b,te=F,e.width=Math.floor(b*$t),e.height=Math.floor(F*$t),Y===!0&&(e.style.width=b+"px",e.style.height=F+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Wt*$t,te*$t).floor()},this.setDrawingBufferSize=function(b,F,Y){Wt=b,te=F,$t=Y,e.width=Math.floor(b*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(y===_n){me("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){se("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(nt)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,F,Y,H){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,F,Y,H),gt.viewport(nt.copy(vt).multiplyScalar($t).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,F,Y,H){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,F,Y,H),gt.scissor(it.copy(Nt).multiplyScalar($t).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(b){gt.setScissorTest(jt=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let H=0;if(b){let q=!1;if(O!==null){const At=O.texture.format;q=m.has(At)}if(q){const At=O.texture.type,kt=p.has(At),Ft=Et.getClearColor(),Yt=Et.getClearAlpha(),ee=Ft.r,ce=Ft.g,de=Ft.b;kt?(x[0]=ee,x[1]=ce,x[2]=de,x[3]=Yt,P.clearBufferuiv(P.COLOR,0,x)):(v[0]=ee,v[1]=ce,v[2]=de,v[3]=Yt,P.clearBufferiv(P.COLOR,0,v))}else H|=P.COLOR_BUFFER_BIT}F&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Jt,!1),Et.dispose(),ct.dispose(),Dt.dispose(),A.dispose(),V.dispose(),Mt.dispose(),dt.dispose(),et.dispose(),Tt.dispose(),N.dispose(),N.removeEventListener("sessionstart",Tn),N.removeEventListener("sessionend",wi),Ln.stop()};function $(b){b.preventDefault(),cr("WebGLRenderer: Context Lost."),I=!0}function wt(){cr("WebGLRenderer: Context Restored."),I=!1;const b=ie.autoReset,F=Ct.enabled,Y=Ct.autoUpdate,H=Ct.needsUpdate,q=Ct.type;Z(),ie.autoReset=b,Ct.enabled=F,Ct.autoUpdate=Y,Ct.needsUpdate=H,Ct.type=q}function Jt(b){me("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){const F=b.target;F.removeEventListener("dispose",fe),ae(F)}function ae(b){Oe(b),A.remove(b)}function Oe(b){const F=A.get(b).programs;F!==void 0&&(F.forEach(function(Y){Tt.releaseProgram(Y)}),b.isShaderMaterial&&Tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,H,q,At){F===null&&(F=j);const kt=q.isMesh&&q.matrixWorld.determinant()<0,Ft=st(b,F,Y,H,q);gt.setMaterial(H,kt);let Yt=Y.index,ee=1;if(H.wireframe===!0){if(Yt=pt.getWireframeAttribute(Y),Yt===void 0)return;ee=2}const ce=Y.drawRange,de=Y.attributes.position;let ne=ce.start*ee,be=(ce.start+ce.count)*ee;At!==null&&(ne=Math.max(ne,At.start*ee),be=Math.min(be,(At.start+At.count)*ee)),Yt!==null?(ne=Math.max(ne,0),be=Math.min(be,Yt.count)):de!=null&&(ne=Math.max(ne,0),be=Math.min(be,de.count));const Be=be-ne;if(Be<0||Be===1/0)return;dt.setup(q,H,Ft,Y,Yt);let Ne,Ce=Q;if(Yt!==null&&(Ne=ot.get(Yt),Ce=Rt,Ce.setIndex(Ne)),q.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*yt()),Ce.setMode(P.LINES)):Ce.setMode(P.TRIANGLES);else if(q.isLine){let Qe=H.linewidth;Qe===void 0&&(Qe=1),gt.setLineWidth(Qe*yt()),q.isLineSegments?Ce.setMode(P.LINES):q.isLineLoop?Ce.setMode(P.LINE_LOOP):Ce.setMode(P.LINE_STRIP)}else q.isPoints?Ce.setMode(P.POINTS):q.isSprite&&Ce.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Qe=q._multiDrawStarts,Xt=q._multiDrawCounts,fn=q._multiDrawCount,xe=Yt?ot.get(Yt).bytesPerElement:1,Mn=A.get(H).currentProgram.getUniforms();for(let Dn=0;Dn<fn;Dn++)Mn.setValue(P,"_gl_DrawID",Dn),Ce.render(Qe[Dn]/xe,Xt[Dn])}else if(q.isInstancedMesh)Ce.renderInstances(ne,Be,q.count);else if(Y.isInstancedBufferGeometry){const Qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xt=Math.min(Y.instanceCount,Qe);Ce.renderInstances(ne,Be,Xt)}else Ce.render(ne,Be)};function je(b,F,Y){b.transparent===!0&&b.side===Ie&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,li(b,F,Y),b.side=Mi,b.needsUpdate=!0,li(b,F,Y),b.side=Ie):li(b,F,Y)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),w=Dt.get(Y),w.init(F),_.push(w),Y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),b!==Y&&b.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights();const H=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const At=q.material;if(At)if(Array.isArray(At))for(let kt=0;kt<At.length;kt++){const Ft=At[kt];je(Ft,Y,q),H.add(Ft)}else je(At,Y,q),H.add(At)}),w=_.pop(),H},this.compileAsync=function(b,F,Y=null){const H=this.compile(b,F,Y);return new Promise(q=>{function At(){if(H.forEach(function(kt){A.get(kt).currentProgram.isReady()&&H.delete(kt)}),H.size===0){q(b);return}setTimeout(At,10)}Lt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Xn=null;function Ds(b){Xn&&Xn(b)}function Tn(){Ln.stop()}function wi(){Ln.start()}const Ln=new qh;Ln.setAnimationLoop(Ds),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(b){Xn=b,N.setAnimationLoop(b),b===null?Ln.stop():Ln.start()},N.addEventListener("sessionstart",Tn),N.addEventListener("sessionend",wi),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(b,F);const Y=N.enabled===!0&&N.isPresenting===!0,H=E!==null&&(O===null||Y)&&E.begin(D,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(F),F=N.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,F,O),w=Dt.get(b,_.length),w.init(F),w.state.textureUnits=S.getTextureUnits(),_.push(w),G.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Kt.setFromProjectionMatrix(G,Bn,F.reversedDepth),xt=this.localClippingEnabled,mt=Ot.init(this.clippingPlanes,xt),C=ct.get(b,R.length),C.init(),R.push(C),N.enabled===!0&&N.isPresenting===!0){const kt=D.xr.getDepthSensingMesh();kt!==null&&Ei(kt,F,-1/0,D.sortObjects)}Ei(b,F,0,D.sortObjects),C.finish(),D.sortObjects===!0&&C.sort(lt,St),J=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,J&&Et.addToRenderList(C,b),this.info.render.frame++,mt===!0&&Ot.beginShadows();const q=w.state.shadowsArray;if(Ct.render(q,b,F),mt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(H&&E.hasRenderPass())===!1){const kt=C.opaque,Ft=C.transmissive;if(w.setupLights(),F.isArrayCamera){const Yt=F.cameras;if(Ft.length>0)for(let ee=0,ce=Yt.length;ee<ce;ee++){const de=Yt[ee];ho(kt,Ft,b,de)}J&&Et.render(b);for(let ee=0,ce=Yt.length;ee<ce;ee++){const de=Yt[ee];Vi(C,b,de,de.viewport)}}else Ft.length>0&&ho(kt,Ft,b,F),J&&Et.render(b),Vi(C,b,F)}O!==null&&W===0&&(S.updateMultisampleRenderTarget(O),S.updateRenderTargetMipmap(O)),H&&E.end(D),b.isScene===!0&&b.onAfterRender(D,b,F),dt.resetDefaultState(),z=-1,B=null,_.pop(),_.length>0?(w=_[_.length-1],S.setTextureUnits(w.state.textureUnits),mt===!0&&Ot.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?C=R[R.length-1]:C=null,k!==null&&k.renderEnd()};function Ei(b,F,Y,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLightProbeGrid)w.pushLightProbeGrid(b);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Kt.intersectsSprite(b)){H&&ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(G);const kt=Mt.update(b),Ft=b.material;Ft.visible&&C.push(b,kt,Ft,Y,ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Kt.intersectsObject(b))){const kt=Mt.update(b),Ft=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ht.copy(b.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ht.copy(kt.boundingSphere.center)),ht.applyMatrix4(b.matrixWorld).applyMatrix4(G)),Array.isArray(Ft)){const Yt=kt.groups;for(let ee=0,ce=Yt.length;ee<ce;ee++){const de=Yt[ee],ne=Ft[de.materialIndex];ne&&ne.visible&&C.push(b,kt,ne,Y,ht.z,de)}}else Ft.visible&&C.push(b,kt,Ft,Y,ht.z,null)}}const At=b.children;for(let kt=0,Ft=At.length;kt<Ft;kt++)Ei(At[kt],F,Y,H)}function Vi(b,F,Y,H){const{opaque:q,transmissive:At,transparent:kt}=b;w.setupLightsView(Y),mt===!0&&Ot.setGlobalState(D.clippingPlanes,Y),H&&gt.viewport(nt.copy(H)),q.length>0&&Yn(q,F,Y),At.length>0&&Yn(At,F,Y),kt.length>0&&Yn(kt,F,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ho(b,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const ne=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new dn(1,1,{generateMipmaps:!0,type:ne?xn:_n,minFilter:Di,samples:Math.max(4,Gt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace})}const At=w.state.transmissionRenderTarget[H.id],kt=H.viewport||nt;At.setSize(kt.z*D.transmissionResolutionScale,kt.w*D.transmissionResolutionScale);const Ft=D.getRenderTarget(),Yt=D.getActiveCubeFace(),ee=D.getActiveMipmapLevel();D.setRenderTarget(At),D.getClearColor(bt),It=D.getClearAlpha(),It<1&&D.setClearColor(16777215,.5),D.clear(),J&&Et.render(Y);const ce=D.toneMapping;D.toneMapping=kn;const de=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),mt===!0&&Ot.setGlobalState(D.clippingPlanes,H),Yn(b,Y,H),S.updateMultisampleRenderTarget(At),S.updateRenderTargetMipmap(At),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let be=0,Be=F.length;be<Be;be++){const Ne=F[be],{object:Ce,geometry:Qe,material:Xt,group:fn}=Ne;if(Xt.side===Ie&&Ce.layers.test(H.layers)){const xe=Xt.side;Xt.side=nn,Xt.needsUpdate=!0,uo(Ce,Y,H,Qe,Xt,fn),Xt.side=xe,Xt.needsUpdate=!0,ne=!0}}ne===!0&&(S.updateMultisampleRenderTarget(At),S.updateRenderTargetMipmap(At))}D.setRenderTarget(Ft,Yt,ee),D.setClearColor(bt,It),de!==void 0&&(H.viewport=de),D.toneMapping=ce}function Yn(b,F,Y){const H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,At=b.length;q<At;q++){const kt=b[q],{object:Ft,geometry:Yt,group:ee}=kt;let ce=kt.material;ce.allowOverride===!0&&H!==null&&(ce=H),Ft.layers.test(Y.layers)&&uo(Ft,F,Y,Yt,ce,ee)}}function uo(b,F,Y,H,q,At){b.onBeforeRender(D,F,Y,H,q,At),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(D,F,Y,H,b,At),q.transparent===!0&&q.side===Ie&&q.forceSinglePass===!1?(q.side=nn,q.needsUpdate=!0,D.renderBufferDirect(Y,F,H,q,b,At),q.side=Mi,q.needsUpdate=!0,D.renderBufferDirect(Y,F,H,q,b,At),q.side=Ie):D.renderBufferDirect(Y,F,H,q,b,At),b.onAfterRender(D,F,Y,H,q,At)}function li(b,F,Y){F.isScene!==!0&&(F=j);const H=A.get(b),q=w.state.lights,At=w.state.shadowsArray,kt=q.state.version,Ft=Tt.getParameters(b,q.state,At,F,Y,w.state.lightProbeGridArray),Yt=Tt.getProgramCacheKey(Ft);let ee=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;const ce=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=V.get(b.envMap||H.environment,ce),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,ee===void 0&&(b.addEventListener("dispose",fe),ee=new Map,H.programs=ee);let de=ee.get(Yt);if(de!==void 0){if(H.currentProgram===de&&H.lightsStateVersion===kt)return Us(b,Ft),de}else Ft.uniforms=Tt.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,Y,Ft),b.onBeforeCompile(Ft,D),de=Tt.acquireProgram(Ft,Yt),ee.set(Yt,de),H.uniforms=Ft.uniforms;const ne=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ne.clippingPlanes=Ot.uniform),Us(b,Ft),H.needsLights=_t(b),H.lightsStateVersion=kt,H.needsLights&&(ne.ambientLightColor.value=q.state.ambient,ne.lightProbe.value=q.state.probe,ne.directionalLights.value=q.state.directional,ne.directionalLightShadows.value=q.state.directionalShadow,ne.spotLights.value=q.state.spot,ne.spotLightShadows.value=q.state.spotShadow,ne.rectAreaLights.value=q.state.rectArea,ne.ltc_1.value=q.state.rectAreaLTC1,ne.ltc_2.value=q.state.rectAreaLTC2,ne.pointLights.value=q.state.point,ne.pointLightShadows.value=q.state.pointShadow,ne.hemisphereLights.value=q.state.hemi,ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ne.spotLightMatrix.value=q.state.spotLightMatrix,ne.spotLightMap.value=q.state.spotLightMap,ne.pointShadowMatrix.value=q.state.pointShadowMatrix),H.lightProbeGrid=w.state.lightProbeGridArray.length>0,H.currentProgram=de,H.uniformsList=null,de}function Wi(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=er.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Us(b,F){const Y=A.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Zl(b,F){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;M.setFromMatrixPosition(F.matrixWorld);for(let Y=0,H=b.length;Y<H;Y++){const q=b[Y];if(q.texture!==null&&q.boundingBox.containsPoint(M))return q}return null}function st(b,F,Y,H,q){F.isScene!==!0&&(F=j),S.resetTextureUnits();const At=F.fog,kt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,Ft=O===null?D.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:_e.workingColorSpace,Yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ee=V.get(H.envMap||kt,Yt),ce=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,de=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ne=!!Y.morphAttributes.position,be=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color;let Ne=kn;H.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ne=D.toneMapping);const Ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qe=Ce!==void 0?Ce.length:0,Xt=A.get(H),fn=w.state.lights;if(mt===!0&&(xt===!0||b!==B)){const Pe=b===B&&H.id===z;Ot.setState(H,b,Pe)}let xe=!1;H.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==fn.state.version||Xt.outputColorSpace!==Ft||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==ee||H.fog===!0&&Xt.fog!==At||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Ot.numPlanes||Xt.numIntersection!==Ot.numIntersection)||Xt.vertexAlphas!==ce||Xt.vertexTangents!==de||Xt.morphTargets!==ne||Xt.morphNormals!==be||Xt.morphColors!==Be||Xt.toneMapping!==Ne||Xt.morphTargetsCount!==Qe||!!Xt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(xe=!0):(xe=!0,Xt.__version=H.version);let Mn=Xt.currentProgram;xe===!0&&(Mn=li(H,F,q),k&&H.isNodeMaterial&&k.onUpdateProgram(H,Mn,Xt));let Dn=!1,ci=!1,Xi=!1;const Re=Mn.getUniforms(),ze=Xt.uniforms;if(gt.useProgram(Mn.program)&&(Dn=!0,ci=!0,Xi=!0),H.id!==z&&(z=H.id,ci=!0),Xt.needsLights){const Pe=Zl(w.state.lightProbeGridArray,q);Xt.lightProbeGrid!==Pe&&(Xt.lightProbeGrid=Pe,ci=!0)}if(Dn||B!==b){gt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Re.setValue(P,"projectionMatrix",b.projectionMatrix),Re.setValue(P,"viewMatrix",b.matrixWorldInverse);const ui=Re.map.cameraPosition;ui!==void 0&&ui.setValue(P,ut.setFromMatrixPosition(b.matrixWorld)),Gt.logarithmicDepthBuffer&&Re.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Re.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),B!==b&&(B=b,ci=!0,Xi=!0)}if(Xt.needsLights&&(fn.state.directionalShadowMap.length>0&&Re.setValue(P,"directionalShadowMap",fn.state.directionalShadowMap,S),fn.state.spotShadowMap.length>0&&Re.setValue(P,"spotShadowMap",fn.state.spotShadowMap,S),fn.state.pointShadowMap.length>0&&Re.setValue(P,"pointShadowMap",fn.state.pointShadowMap,S)),q.isSkinnedMesh){Re.setOptional(P,q,"bindMatrix"),Re.setOptional(P,q,"bindMatrixInverse");const Pe=q.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),Re.setValue(P,"boneTexture",Pe.boneTexture,S))}q.isBatchedMesh&&(Re.setOptional(P,q,"batchingTexture"),Re.setValue(P,"batchingTexture",q._matricesTexture,S),Re.setOptional(P,q,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",q._indirectTexture,S),Re.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(P,"batchingColorTexture",q._colorsTexture,S));const hi=Y.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&oe.update(q,Y,Mn),(ci||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,Re.setValue(P,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(ze.envMapIntensity.value=F.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Qg()),ci){if(Re.setValue(P,"toneMappingExposure",D.toneMappingExposure),Xt.needsLights&&at(ze,Xi),At&&H.fog===!0&&tt.refreshFogUniforms(ze,At),tt.refreshMaterialUniforms(ze,H,$t,te,w.state.transmissionRenderTarget[b.id]),Xt.needsLights&&Xt.lightProbeGrid){const Pe=Xt.lightProbeGrid;ze.probesSH.value=Pe.texture,ze.probesMin.value.copy(Pe.boundingBox.min),ze.probesMax.value.copy(Pe.boundingBox.max),ze.probesResolution.value.copy(Pe.resolution)}er.upload(P,Wi(Xt),ze,S)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(er.upload(P,Wi(Xt),ze,S),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Re.setValue(P,"center",q.center),Re.setValue(P,"modelViewMatrix",q.modelViewMatrix),Re.setValue(P,"normalMatrix",q.normalMatrix),Re.setValue(P,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){const Pe=H.uniformsGroups;for(let ui=0,Yi=Pe.length;ui<Yi;ui++){const Kl=Pe[ui];et.update(Kl,Mn),et.bind(Kl,Mn)}}return Mn}function at(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function _t(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,F,Y){const H=A.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),A.get(b.texture).__webglTexture=F,A.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const Y=A.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0};const Pt=P.createFramebuffer();this.setRenderTarget=function(b,F=0,Y=0){O=b,X=F,W=Y;let H=null,q=!1,At=!1;if(b){const Ft=A.get(b);if(Ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(P.FRAMEBUFFER,Ft.__webglFramebuffer),nt.copy(b.viewport),it.copy(b.scissor),ft=b.scissorTest,gt.viewport(nt),gt.scissor(it),gt.setScissorTest(ft),z=-1;return}else if(Ft.__webglFramebuffer===void 0)S.setupRenderTarget(b);else if(Ft.__hasExternalTextures)S.rebindTextures(b,A.get(b.texture).__webglTexture,A.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ce=b.depthTexture;if(Ft.__boundDepthTexture!==ce){if(ce!==null&&A.has(ce)&&(b.width!==ce.image.width||b.height!==ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(b)}}const Yt=b.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(At=!0);const ee=A.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ee[F])?H=ee[F][Y]:H=ee[F],q=!0):b.samples>0&&S.useMultisampledRTT(b)===!1?H=A.get(b).__webglMultisampledFramebuffer:Array.isArray(ee)?H=ee[Y]:H=ee,nt.copy(b.viewport),it.copy(b.scissor),ft=b.scissorTest}else nt.copy(vt).multiplyScalar($t).floor(),it.copy(Nt).multiplyScalar($t).floor(),ft=jt;if(Y!==0&&(H=Pt),gt.bindFramebuffer(P.FRAMEBUFFER,H)&&gt.drawBuffers(b,H),gt.viewport(nt),gt.scissor(it),gt.setScissorTest(ft),q){const Ft=A.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ft.__webglTexture,Y)}else if(At){const Ft=F;for(let Yt=0;Yt<b.textures.length;Yt++){const ee=A.get(b.textures[Yt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Yt,ee.__webglTexture,Y,Ft)}}else if(b!==null&&Y!==0){const Ft=A.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,Y)}z=-1},this.readRenderTargetPixels=function(b,F,Y,H,q,At,kt,Ft=0){if(!(b&&b.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=A.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(Yt=Yt[kt]),Yt){gt.bindFramebuffer(P.FRAMEBUFFER,Yt);try{const ee=b.textures[Ft],ce=ee.format,de=ee.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ft),!Gt.textureFormatReadable(ce)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(de)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-q&&P.readPixels(F,Y,H,q,L.convert(ce),L.convert(de),At)}finally{const ee=O!==null?A.get(O).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,H,q,At,kt,Ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=A.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(Yt=Yt[kt]),Yt)if(F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-q){gt.bindFramebuffer(P.FRAMEBUFFER,Yt);const ee=b.textures[Ft],ce=ee.format,de=ee.type;if(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ft),!Gt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.bufferData(P.PIXEL_PACK_BUFFER,At.byteLength,P.STREAM_READ),P.readPixels(F,Y,H,q,L.convert(ce),L.convert(de),0);const be=O!==null?A.get(O).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,be);const Be=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Fu(P,Be,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,At),P.deleteBuffer(ne),P.deleteSync(Be),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){const H=Math.pow(2,-Y),q=Math.floor(b.image.width*H),At=Math.floor(b.image.height*H),kt=F!==null?F.x:0,Ft=F!==null?F.y:0;S.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,kt,Ft,q,At),gt.unbindTexture()};const Zt=P.createFramebuffer(),re=P.createFramebuffer();this.copyTextureToTexture=function(b,F,Y=null,H=null,q=0,At=0){let kt,Ft,Yt,ee,ce,de,ne,be,Be;const Ne=b.isCompressedTexture?b.mipmaps[At]:b.image;if(Y!==null)kt=Y.max.x-Y.min.x,Ft=Y.max.y-Y.min.y,Yt=Y.isBox3?Y.max.z-Y.min.z:1,ee=Y.min.x,ce=Y.min.y,de=Y.isBox3?Y.min.z:0;else{const ze=Math.pow(2,-q);kt=Math.floor(Ne.width*ze),Ft=Math.floor(Ne.height*ze),b.isDataArrayTexture?Yt=Ne.depth:b.isData3DTexture?Yt=Math.floor(Ne.depth*ze):Yt=1,ee=0,ce=0,de=0}H!==null?(ne=H.x,be=H.y,Be=H.z):(ne=0,be=0,Be=0);const Ce=L.convert(F.format),Qe=L.convert(F.type);let Xt;F.isData3DTexture?(S.setTexture3D(F,0),Xt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(S.setTexture2DArray(F,0),Xt=P.TEXTURE_2D_ARRAY):(S.setTexture2D(F,0),Xt=P.TEXTURE_2D),gt.activeTexture(P.TEXTURE0),gt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),gt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),gt.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const fn=gt.getParameter(P.UNPACK_ROW_LENGTH),xe=gt.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=gt.getParameter(P.UNPACK_SKIP_PIXELS),Dn=gt.getParameter(P.UNPACK_SKIP_ROWS),ci=gt.getParameter(P.UNPACK_SKIP_IMAGES);gt.pixelStorei(P.UNPACK_ROW_LENGTH,Ne.width),gt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ne.height),gt.pixelStorei(P.UNPACK_SKIP_PIXELS,ee),gt.pixelStorei(P.UNPACK_SKIP_ROWS,ce),gt.pixelStorei(P.UNPACK_SKIP_IMAGES,de);const Xi=b.isDataArrayTexture||b.isData3DTexture,Re=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const ze=A.get(b),hi=A.get(F),Pe=A.get(ze.__renderTarget),ui=A.get(hi.__renderTarget);gt.bindFramebuffer(P.READ_FRAMEBUFFER,Pe.__webglFramebuffer),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let Yi=0;Yi<Yt;Yi++)Xi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,A.get(b).__webglTexture,q,de+Yi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,A.get(F).__webglTexture,At,Be+Yi)),P.blitFramebuffer(ee,ce,kt,Ft,ne,be,kt,Ft,P.DEPTH_BUFFER_BIT,P.NEAREST);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||A.has(b)){const ze=A.get(b),hi=A.get(F);gt.bindFramebuffer(P.READ_FRAMEBUFFER,Zt),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,re);for(let Pe=0;Pe<Yt;Pe++)Xi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,q,de+Pe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ze.__webglTexture,q),Re?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,hi.__webglTexture,At,Be+Pe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,hi.__webglTexture,At),q!==0?P.blitFramebuffer(ee,ce,kt,Ft,ne,be,kt,Ft,P.COLOR_BUFFER_BIT,P.NEAREST):Re?P.copyTexSubImage3D(Xt,At,ne,be,Be+Pe,ee,ce,kt,Ft):P.copyTexSubImage2D(Xt,At,ne,be,ee,ce,kt,Ft);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Re?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Xt,At,ne,be,Be,kt,Ft,Yt,Ce,Qe,Ne.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Xt,At,ne,be,Be,kt,Ft,Yt,Ce,Ne.data):P.texSubImage3D(Xt,At,ne,be,Be,kt,Ft,Yt,Ce,Qe,Ne):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,At,ne,be,kt,Ft,Ce,Qe,Ne.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,At,ne,be,Ne.width,Ne.height,Ce,Ne.data):P.texSubImage2D(P.TEXTURE_2D,At,ne,be,kt,Ft,Ce,Qe,Ne);gt.pixelStorei(P.UNPACK_ROW_LENGTH,fn),gt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xe),gt.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),gt.pixelStorei(P.UNPACK_SKIP_ROWS,Dn),gt.pixelStorei(P.UNPACK_SKIP_IMAGES,ci),At===0&&F.generateMipmaps&&P.generateMipmap(Xt),gt.unbindTexture()},this.initRenderTarget=function(b){A.get(b).__webglFramebuffer===void 0&&S.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?S.setTextureCube(b,0):b.isData3DTexture?S.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?S.setTexture2DArray(b,0):S.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){X=0,W=0,O=null,gt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const ah={type:"change"},kl={type:"start"},eu={type:"end"},Vo=new gr,lh=new xi,e_=Math.cos(70*zu.DEG2RAD),We=new T,hn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},aa=1e-6;class n_ extends sf{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:ps.ROTATE,TWO:ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new Si,this._lastTargetPosition=new T,this._quat=new Si().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fc,this._sphericalDelta=new Fc,this._scale=1,this._panOffset=new T,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new T,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s_.bind(this),this._onPointerDown=i_.bind(this),this._onPointerUp=o_.bind(this),this._onContextMenu=d_.bind(this),this._onMouseWheel=l_.bind(this),this._onKeyDown=c_.bind(this),this._onTouchStart=h_.bind(this),this._onTouchMove=u_.bind(this),this._onMouseDown=r_.bind(this),this._onMouseMove=a_.bind(this),this._interceptControlDown=f_.bind(this),this._interceptControlUp=p_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ah),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=We.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Vo.origin.copy(this.object.position),Vo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vo.direction))<e_?this.object.lookAt(this.target):(lh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vo.intersectPlane(lh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>aa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>aa||this._lastTargetPosition.distanceToSquared(this.target)>aa?(this.dispatchEvent(ah),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hn/60*this.autoRotateSpeed*t:hn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;We.copy(s).sub(this.target);let o=We.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function i_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function s_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function o_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(eu),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function r_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(kl)}function a_(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function l_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(kl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(eu))}function c_(i){this.enabled!==!1&&this._handleKeyDown(i)}function h_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ps.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case ps.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(kl)}function u_(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function d_(i){this.enabled!==!1&&i.preventDefault()}function f_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const m_=new Mr(-1,1,1,-1,0,1);class g_ extends Le{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}}const __=new g_;class Gl{constructor(t){this._mesh=new U(__,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,m_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class x_ extends Ls{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lo.clone(t.uniforms),this.material=new Xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Gl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ch extends Ls{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class v_ extends Ls{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class M_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new x_(nr),this.copyPass.material.blending=zn,this.timer=new Qd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ch!==void 0&&(r instanceof ch?n=!0:r instanceof v_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class S_ extends Ls{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const y_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rs extends Ls{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(o,r,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new dn(o,r,{type:xn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new dn(o,r,{type:xn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),o=Math.round(o/2),r=Math.round(r/2)}const a=y_;this.highPassUniforms=lo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lo.clone(nr.uniforms),this.blendMaterial=new Xe({uniforms:this.copyUniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,premultipliedAlpha:!0,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new wn,this._fsQuad=new Gl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`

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
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Rs.BlurDirectionX=new rt(1,0);Rs.BlurDirectionY=new rt(0,1);const Wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class b_ extends Ls{constructor(){super(),this.isOutputPass=!0,this.uniforms=lo.clone(Wo.uniforms),this.material=new Wh({name:Wo.name,uniforms:this.uniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader}),this._fsQuad=new Gl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_e.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_l?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ml&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class w_ extends Ch{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new Vt;t.deleteAttribute("uv");const e=new Ht({side:nn}),n=new Ht,s=new gs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new U(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new io(t,n,6),a=new Fe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);const l=new U(t,ds(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new U(t,ds(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new U(t,ds(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new U(t,ds(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new U(t,ds(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const d=new U(t,ds(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ds(i){return new Wd({color:0,emissive:16777215,emissiveIntensity:i})}const we={morning:{key:"morning",label:"Morning Mist",chineseLabel:"晨雾",caption:"Morning Mist · 晨雾 — Pale pearl dawn over tranquil waters",skyTop:"#7ea8b8",skyHorizon:"#e9ede6",skyBottom:"#c9d1cb",fogColor:"#dce4df",fogDensity:.0115,sunPos:[26,20,-14],sunColor:"#fff2de",sunIntensity:2.35,hemiSky:"#d4e8ee",hemiGround:"#8b8373",hemiIntensity:1.15,fillColor:"#c3dbe4",fillIntensity:.65,rimColor:"#fff4e0",rimIntensity:.55,ambientColor:"#d0dde0",ambientIntensity:.25,exposure:1.05,bloomStrength:.18,bloomThreshold:.92,lanternGlow:.55,windowGlow:.45,moonVisibility:.08,starsVisibility:0,fireflyVisibility:.08,skyLanternAutoRate:0,waterShallow:"#5d9f94",waterDeep:"#245258",waterSunSpec:"#fff6e2",waterFoam:"#eef6f2",tableColor:"#2d3431",tableRoughness:.72,cloudColor:"#f6f8f5"},day:{key:"day",label:"Daylight",chineseLabel:"晴昼",caption:"Daylight · 晴昼 — Crisp celadon sky & shimmering koi caustics",skyTop:"#5690b8",skyHorizon:"#d9ebf0",skyBottom:"#b8c8cc",fogColor:"#d4e5ea",fogDensity:.007,sunPos:[20,32,16],sunColor:"#fff9ef",sunIntensity:3.1,hemiSky:"#bce0f2",hemiGround:"#7f7865",hemiIntensity:1.12,fillColor:"#b8d7e8",fillIntensity:.58,rimColor:"#d9efff",rimIntensity:.42,ambientColor:"#d2e2e8",ambientIntensity:.2,exposure:1.02,bloomStrength:.14,bloomThreshold:.95,lanternGlow:.25,windowGlow:.15,moonVisibility:0,starsVisibility:0,fireflyVisibility:0,skyLanternAutoRate:0,waterShallow:"#48a69a",waterDeep:"#1b5a68",waterSunSpec:"#fffdf2",waterFoam:"#f3fbfa",tableColor:"#36322c",tableRoughness:.68,cloudColor:"#ffffff"},golden:{key:"golden",label:"Golden Hour",chineseLabel:"暮金",caption:"Golden Hour · 暮金 — Amber light kissing upturned jade eaves",skyTop:"#314461",skyHorizon:"#e99c62",skyBottom:"#2d2320",fogColor:"#8d6552",fogDensity:.0082,sunPos:[-28,12.5,16],sunColor:"#ffb56c",sunIntensity:3.25,hemiSky:"#ffba85",hemiGround:"#4a382c",hemiIntensity:.85,fillColor:"#6985b2",fillIntensity:.68,rimColor:"#ffcb88",rimIntensity:.9,ambientColor:"#5e463a",ambientIntensity:.24,exposure:1.06,bloomStrength:.34,bloomThreshold:.82,lanternGlow:1.75,windowGlow:1.45,moonVisibility:.22,starsVisibility:.15,fireflyVisibility:.55,skyLanternAutoRate:.08,waterShallow:"#3d7d74",waterDeep:"#153540",waterSunSpec:"#ffd48a",waterFoam:"#f2dfcc",tableColor:"#211915",tableRoughness:.56,cloudColor:"#ffd7b0"},night:{key:"night",label:"Lantern Night",chineseLabel:"灯夜",caption:"Lantern Night · 灯夜 — Jade moonlight, fireflies & drifting wish lanterns",skyTop:"#081124",skyHorizon:"#1c2f4f",skyBottom:"#0b1019",fogColor:"#121d33",fogDensity:.009,sunPos:[18,25,-24],sunColor:"#a8c6f0",sunIntensity:1.45,hemiSky:"#3b5882",hemiGround:"#241a14",hemiIntensity:.55,fillColor:"#364d78",fillIntensity:.45,rimColor:"#90b6f0",rimIntensity:.72,ambientColor:"#1e283c",ambientIntensity:.35,exposure:1.12,bloomStrength:.52,bloomThreshold:.68,lanternGlow:3.1,windowGlow:2.55,moonVisibility:1,starsVisibility:1,fireflyVisibility:1,skyLanternAutoRate:.45,waterShallow:"#1d4f58",waterDeep:"#091e2b",waterSunSpec:"#b7d4ff",waterFoam:"#7ba4b8",tableColor:"#0e1116",tableRoughness:.5,cloudColor:"#3a4e6d"}};function ai(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ke=15.6,Xo=15.5,Yo=17.55,ge=0,K={northPavilion:{x:.3,z:-7.6,y:1.68},southPavilion:{x:1.15,z:5.05,y:.78},pagoda:{x:-7.9,z:-8,y:4.8},waterfallPool:{x:-5.2,z:-2.4},waterwheel:{x:-4.2,z:-3.8,y:.55},moonBridge:{x:-1.65,zStart:-2.75,zEnd:2.75,width:1.9,peakY:2.42,baseY:.72},eastArchBridge:{xStart:3.85,xEnd:8.65,z:6,width:1.48,peakY:2.12,baseY:.74},zigzagBridge:[{x:4.3,z:-3.7},{x:5.5,z:-2.8},{x:5,z:-1.6},{x:6.8,z:-1.3},{x:7.4,z:-2.4},{x:9.1,z:-2.2},{x:10.1,z:-1.2}],moonGate:{x:10.5,z:2.6,rotY:.25},goTable:{x:10.8,z:5.6},boatDock:{x:-12.15,z:3.6},taiChiCenter:{x:9.8,z:-5.2},incenseBurner:{x:.3,z:-4.05},corridorCenter:{x:5.8,z:-7.5}};function ve(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function ln(i,t,e){return i+(t-i)*e}function qo(i,t,e){const n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25}function Hl(i,t,e,n,s,o,r){const a=i-e,l=t-n,c=s-e,u=o-n,f=c*c+u*u,h=f>1e-6?Math.max(0,Math.min(1,(a*c+l*u)/f)):0,d=a-c*h,g=l-u*h;return Math.hypot(d,g)-r}function la(i,t,e,n,s,o){const r=(i-e)/s,a=(t-n)/o;return(Math.hypot(r,a)-1)*Math.min(s,o)}function Zo(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177)>>>0,((e^e>>>16)>>>0)/4294967296}function ca(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,o=t-n,r=s*s*(3-2*s),a=o*o*(3-2*o),l=Zo(e,n),c=Zo(e+1,n),u=Zo(e,n+1),f=Zo(e+1,n+1);return ln(ln(l,c,r),ln(u,f,r),a)}function co(i,t){return ca(i,t)*.56+ca(i*2.13+11.7,t*2.13-4.3)*.28+ca(i*4.41-7.1,t*4.41+9.2)*.16}const hh=[[-8.6,.7,-4.8,.15,2.05],[-4.8,.15,-.9,.05,1.95],[-.9,.05,3.3,.1,2.05],[5.8,.9,6.45,5.2,1.95],[6.45,5.2,5.4,8.6,1.95],[5.4,8.6,.2,9.75,1.88],[.2,9.75,-5.2,9.2,1.85],[-5.2,9.2,-8.5,6.4,1.88],[-8.5,6.4,-9.2,3.2,1.95],[-9.2,3.2,-8.6,.7,2]];function En(i,t){let e=1e6;for(let c=0;c<hh.length;c++){const[u,f,h,d,g]=hh[c];e=qo(e,Hl(i,t,u,f,h,d,g),.95)}e=qo(e,la(i,t,5.8,-.2,3.9,2.75),1),e=qo(e,la(i,t,7.1,-2.35,3,2),.85),e=qo(e,la(i,t,-5.4,-2.1,2.55,1.95),.8);const n=Math.exp(-((i+1.65)*(i+1.65))/4.2),s=Math.exp(-((t-6)*(t-6))/3.8)*(i>2.5&&i<9.5?1:0),o=1-Math.max(n,s)*.75,r=(co(i*.38+3.1,t*.38-2.2)-.5)*.42*o;e+=r;const a=Math.hypot(i,t);return a-(ke-1.15)>-.8&&(e=Math.max(e,-(ke-1.15-a)+.55)),e}function ye(i,t){const e=En(i,t),n=Math.hypot(i,t),s=.72+(co(i*.16+7.2,t*.16+1.9)-.5)*.22;let o=-.35-ve(0,-2.1,e)*.82;const r=Math.exp(-((i-7.1)*(i-7.1))/9-(t+2.35)*(t+2.35)/5.5);o+=r*.28;let a=ln(o,s,ve(-.32,.28,e));if(e>.05){const c=Math.hypot((i-.3)/6.2,(t+7.6)/4.2),u=(1-ve(.72,1.38,c))*.96;a=Math.max(a,.72+u);const f=ve(7.5,14.5,i)*(1-ve(-1.5,5.5,t))*.55;a+=f;const h=Math.exp(-((i+7.8)*(i+7.8)/18.5+(t+7.6)*(t+7.6)/18))*4.25,d=Math.exp(-((i+11.2)*(i+11.2)/12+(t+4.4)*(t+4.4)/10.5))*2.95,g=Math.exp(-((i+4.5)*(i+4.5)/10+(t+10.5)*(t+10.5)/9.5))*2.65,y=(co(i*.48-3.4,t*.48+5.1)-.35)*1.15,m=Math.max(h,d*.92,g*.88)+Math.min(h,d)*.22,p=ve(.35,1.3,e)*ve(-2.4,-4.6,t);a+=Math.max(0,(m+y*ve(.5,2.2,m))*p);const x=Math.exp(-((i-10.6)*(i-10.6)/18+(t+9.2)*(t+9.2)/14))*1.55;a+=x*ve(.4,1.4,e);const v=1-ve(3.4,4.9,Math.max(Math.abs(i-.3)*.86,Math.abs(t+7.6)));a=ln(a,K.northPavilion.y,v);const M=1-ve(2,3.8,Math.hypot((i-.65)*.8,t-5.15));a=ln(a,K.southPavilion.y,M*ve(.15,.65,e));const C=Math.hypot(i-K.taiChiCenter.x,t-K.taiChiCenter.z),w=1-ve(1.9,3.5,C);a=ln(a,.98,w*ve(.15,.65,e));const R=Math.hypot(i-K.goTable.x,t-K.goTable.z);a=ln(a,.86,(1-ve(2.1,3.4,R))*ve(.1,.5,e));const _=Math.hypot(i-K.pagoda.x,t-K.pagoda.z);_<2.2&&(a=ln(a,K.pagoda.y,1-ve(1.15,2.2,_)));const E=Hl(i,t,-6.4,-5.6,-5.3,-2.9,.72);if(E<.75){const D=Math.max(0,Math.min(1,(t+5.6)/2.7)),I=ln(4,.35,D)+Math.sin(D*Math.PI*3)*.14;a=ln(a,Math.min(a,I),1-ve(0,.75,E))}}const l=ve(ke-1.3,ke+.15,n);return a=ln(a,Math.min(a,.72),l*.72),a}function Qn(i){const{zStart:t,zEnd:e,peakY:n,baseY:s}=K.moonBridge,o=(i-t)/(e-t);if(o<=0||o>=1)return s;const r=Math.sin(o*Math.PI);return s+Math.pow(r,.88)*(n-s)}function Ni(i){const{xStart:t,xEnd:e,peakY:n,baseY:s}=K.eastArchBridge,o=(i-t)/(e-t);if(o<=0||o>=1)return s;const r=Math.sin(o*Math.PI);return s+Math.pow(r,.86)*(n-s)}function E_(){const i=[new T(-4.3,ge,.25),new T(-.9,ge,.08),new T(2.8,ge,.12),new T(5.6,ge,.85),new T(6.45,ge,3.65),new T(6.42,ge,6),new T(5.2,ge,8.65),new T(.4,ge,9.75),new T(-4.8,ge,9.15),new T(-8.2,ge,6.65),new T(-8.95,ge,3.55),new T(-8.2,ge,.9)];return new ri(i,!0,"centripetal",.5)}function T_(){const i=[new T(-4.7,ge,-.35),new T(-.9,ge,-.22),new T(2.9,ge,-.35),new T(6.8,ge,-.45),new T(6.85,ge,3.2),new T(6.65,ge,6),new T(5.55,ge,8.55),new T(.2,ge,9.55),new T(-5.4,ge,9),new T(-8.6,ge,6.3),new T(-9.15,ge,3.2),new T(-8.65,ge,.6)];return new ri(i,!0,"centripetal",.5)}function A_(){const i=[new T(5.8,ge,1.3),new T(8.1,ge,.25),new T(7.6,ge,-1),new T(4.5,ge,-1.05),new T(3.4,ge,.55),new T(4.3,ge,1.55)];return new ri(i,!0,"centripetal",.5)}function C_(){return[{x:-1.8,z:5.8,y:K.southPavilion.y+.04},{x:-1.7,z:3.45,y:K.southPavilion.y+.03},{x:-1.65,z:2.75,y:K.moonBridge.baseY+.02},{x:-1.65,z:1.4,y:Qn(1.4)+.02},{x:-1.65,z:0,y:Qn(0)+.02},{x:-1.65,z:-1.4,y:Qn(-1.4)+.02},{x:-1.65,z:-2.75,y:K.moonBridge.baseY+.02},{x:-.6,z:-3.55,y:ye(-.6,-3.55)+.02},{x:2,z:-3.85,y:ye(2,-3.85)+.02},{x:4.3,z:-3.7,y:.58},...K.zigzagBridge.slice(1).map(i=>({x:i.x,z:i.z,y:.58})),{x:10.65,z:.8,y:ye(10.65,.8)+.02},{x:10.5,z:2.6,y:ye(10.5,2.6)+.02},{x:9.75,z:4.6,y:ye(9.75,4.6)+.02},{x:8.65,z:6,y:K.eastArchBridge.baseY+.02},{x:7.45,z:6,y:Ni(7.45)+.02},{x:6.25,z:6,y:Ni(6.25)+.02},{x:5.05,z:6,y:Ni(5.05)+.02},{x:3.85,z:6,y:K.eastArchBridge.baseY+.02},{x:2.4,z:6.95,y:K.southPavilion.y+.03},{x:-.6,z:6.85,y:K.southPavilion.y+.03}]}function R_(){return[{x:-11.6,z:1.2},{x:-11.7,z:3.6},{x:-11.3,z:6.5},{x:-9.8,z:9.1},{x:-6.8,z:11.4},{x:-2.2,z:12.6},{x:2.6,z:12.4},{x:6.8,z:11.1},{x:9.8,z:8.2},{x:11.2,z:6.8},{x:10.6,z:9.5},{x:7.8,z:12},{x:2.6,z:13},{x:-2.4,z:13.1},{x:-7.5,z:11.8},{x:-10.8,z:9.2},{x:-12.3,z:5.8},{x:-12.3,z:2.2}]}function P_(){return[{x:-3.2,z:5.2,y:K.southPavilion.y+.03},{x:-2,z:3.85,y:K.southPavilion.y+.03},{x:-1.1,z:6.85,y:K.southPavilion.y+.03},{x:2.8,z:6.85,y:K.southPavilion.y+.03},{x:3.55,z:5.1,y:K.southPavilion.y+.03},{x:2.65,z:3.25,y:K.southPavilion.y+.03},{x:-1.25,z:3.3,y:K.southPavilion.y+.03},{x:-3.1,z:4.15,y:K.southPavilion.y+.03}]}function I_(i,t){return!(Math.hypot(i,t)>ke-1.35||En(i,t)<.72||Math.abs(i-K.northPavilion.x)<4.5&&Math.abs(t-K.northPavilion.z)<4.2||Math.hypot(i-K.southPavilion.x,t-K.southPavilion.z)<3.4||Math.abs(i-K.moonBridge.x)<1.9&&t>-4.2&&t<4||Math.abs(t-K.eastArchBridge.z)<1.75&&i>2.6&&i<9.8||Math.hypot(i-4.3,t+3.7)<1.6||Math.hypot(i-10.1,t+1.2)<1.7||Math.hypot(i-K.moonGate.x,t-K.moonGate.z)<2.2||Math.hypot(i-K.goTable.x,t-K.goTable.z)<2.3||Math.hypot(i-K.taiChiCenter.x,t-K.taiChiCenter.z)<2.8||Math.hypot(i-K.boatDock.x,t-K.boatDock.z)<2.3||Math.hypot(i-K.pagoda.x,t-K.pagoda.z)<2.4||Hl(i,t,-6.5,-5.8,-5.1,-2.5,1.45)<0)}function ha(i,t){return Math.hypot(i,t)>ke-1.6?!1:En(i,t)<-.55}function He(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function vn(i,t=1,e=1,n=!0){const s=new Vn(i);return s.wrapS=$s,s.wrapT=$s,s.repeat.set(t,e),s.anisotropy=4,s.colorSpace=n?Ge:ti,s.needsUpdate=!0,s}function uh(i,t,e,n=6,s=3){const[a,l]=He(512,512),[c,u]=He(512,512),[f,h]=He(512,512),d=ai(1042);l.fillStyle=e,l.fillRect(0,0,512,512),u.fillStyle="#303030",u.fillRect(0,0,512,512),h.fillStyle="#555555",h.fillRect(0,0,512,512);const g=16,y=10,m=512/g,p=512/y,x=new Ut(i),v=new Ut(t),M=new Ut(e);for(let C=0;C<y;C++)for(let w=0;w<g;w++){const R=w*m,_=C*p,E=(d()-.5)*.1,D=x.clone().offsetHSL(E*.06,E*.12,E*.16),I=v.clone().offsetHSL(E*.04,0,E*.12),k=M.clone().offsetHSL(0,0,E*.08),X=l.createLinearGradient(R,_,R+m,_);X.addColorStop(0,`#${k.getHexString()}`),X.addColorStop(.24,`#${D.getHexString()}`),X.addColorStop(.5,`#${I.getHexString()}`),X.addColorStop(.76,`#${D.getHexString()}`),X.addColorStop(1,`#${k.getHexString()}`),l.fillStyle=X,l.fillRect(R,_,m+.5,p+.5);const W=l.createLinearGradient(R,_+p*.72,R,_+p);W.addColorStop(0,"rgba(0,0,0,0)"),W.addColorStop(.68,"rgba(0,0,0,0.28)"),W.addColorStop(1,"rgba(0,0,0,0.48)"),l.fillStyle=W,l.fillRect(R,_+p*.72,m,p*.28),l.fillStyle="rgba(255,255,245,0.08)",l.fillRect(R+m*.42,_+2,m*.14,p*.85),d()>.65&&(l.fillStyle=`rgba(92,108,64,${.08+d()*.12})`,l.fillRect(R+d()*4,_+p-12,m*(.2+d()*.4),10));const O=u.createLinearGradient(R,_,R+m,_);O.addColorStop(0,"#181818"),O.addColorStop(.28,"#888888"),O.addColorStop(.5,"#f4f4f4"),O.addColorStop(.72,"#888888"),O.addColorStop(1,"#181818"),u.fillStyle=O,u.fillRect(R,_,m+.5,p-3),u.fillStyle="#0c0c0c",u.fillRect(R,_+p-3,m+.5,3);const z=Math.floor(68+d()*45),B=h.createLinearGradient(R,_,R+m,_);B.addColorStop(0,"#969696"),B.addColorStop(.5,`rgb(${z},${z},${z})`),B.addColorStop(1,"#969696"),h.fillStyle=B,h.fillRect(R,_,m+.5,p)}return{map:vn(a,n,s,!0),bumpMap:vn(c,n,s,!1),roughnessMap:vn(f,n,s,!1)}}function L_(){const[i,t]=He(512,512),[e,n]=He(512,512),s=ai(7719);t.fillStyle="#3b2116",t.fillRect(0,0,512,512),n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let o=0;o<512;o++){const r=Math.sin(o*.045)*.5+Math.sin(o*.13+1.2)*.25,a=Math.floor(42+r*18+(s()-.5)*10);t.fillStyle=`rgb(${a+18}, ${Math.max(12,a-6)}, ${Math.max(8,a-15)})`,t.fillRect(0,o,512,1);const l=Math.floor(124+r*28+(s()-.5)*14);n.fillStyle=`rgb(${l},${l},${l})`,n.fillRect(0,o,512,1)}for(let o=0;o<65;o++){t.strokeStyle=`rgba(22, 9, 5, ${.15+s()*.25})`,t.lineWidth=1+s()*2.5,t.beginPath();const r=s()*512;t.moveTo(0,r),t.bezierCurveTo(170,r+(s()-.5)*28,340,r+(s()-.5)*28,512,r),t.stroke()}return{map:vn(i,2,1,!0),bumpMap:vn(e,2,1,!1)}}function D_(){const[i,t]=He(512,64);t.fillStyle="#2d1a11",t.fillRect(0,0,512,64),t.fillStyle="#c89b4d",t.fillRect(0,4,512,4),t.fillRect(0,56,512,4),t.strokeStyle="#d3a858",t.lineWidth=4;const e=64;for(let n=0;n<512;n+=e)t.beginPath(),t.moveTo(n+2,50),t.lineTo(n+2,14),t.lineTo(n+48,14),t.lineTo(n+48,42),t.lineTo(n+18,42),t.lineTo(n+18,24),t.lineTo(n+36,24),t.lineTo(n+36,32),t.stroke(),t.beginPath(),t.moveTo(n+56,14),t.lineTo(n+56,50),t.lineTo(n+e+2,50),t.stroke();return vn(i,12,1,!0)}function U_(){const[i,t]=He(512,512),[e,n]=He(512,512),s=ai(3311);t.fillStyle="#ece6d9",t.fillRect(0,0,512,512),n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let r=0;r<240;r++){const a=s()*512,l=s()*512,c=18+s()*68,u=t.createRadialGradient(a,l,0,a,l,c),f=s()>.5;u.addColorStop(0,f?"rgba(218,208,190,0.14)":"rgba(255,252,245,0.18)"),u.addColorStop(1,"rgba(236,230,217,0)"),t.fillStyle=u,t.fillRect(a-c,l-c,c*2,c*2);const h=n.createRadialGradient(a,l,0,a,l,c*.7),d=s()>.5?160:95;h.addColorStop(0,`rgba(${d},${d},${d},0.16)`),h.addColorStop(1,"rgba(128,128,128,0)"),n.fillStyle=h,n.fillRect(a-c,l-c,c*2,c*2)}const o=t.createLinearGradient(0,340,0,512);return o.addColorStop(0,"rgba(92,98,84,0)"),o.addColorStop(1,"rgba(84,90,74,0.28)"),t.fillStyle=o,t.fillRect(0,340,512,172),{map:vn(i,2,1,!0),bumpMap:vn(e,2,1,!1)}}function dh(i="#cdc7ba",t="#8c8679",e=3,n=2){const[s,o]=He(512,512),[r,a]=He(512,512),l=ai(5521);o.fillStyle=t,o.fillRect(0,0,512,512),a.fillStyle="#383838",a.fillRect(0,0,512,512);const c=new Ut(i),u=8,f=512/u;for(let h=0;h<u;h++){const y=h%2*64;for(let m=-1;m<=4;m++){const p=m*128+y,x=h*f,v=c.clone().offsetHSL(0,(l()-.5)*.04,(l()-.5)*.1);o.fillStyle=`#${v.getHexString()}`,o.fillRect(p+3,x+3,122,f-6),o.fillStyle="rgba(255,255,255,0.08)",o.fillRect(p+3,x+3,122,4);for(let C=0;C<18;C++)o.fillStyle=l()>.5?"rgba(60,55,48,0.09)":"rgba(255,252,245,0.09)",o.fillRect(p+4+l()*118,x+4+l()*(f-10),2+l()*3,2+l()*2);const M=Math.floor(175+l()*48);a.fillStyle=`rgb(${M},${M},${M})`,a.fillRect(p+4,x+4,120,f-8)}}return{map:vn(s,e,n,!0),bumpMap:vn(r,e,n,!1)}}function N_(){const[i,t]=He(512,96);t.fillStyle="#1b504d",t.fillRect(0,0,512,96),t.fillStyle="#a82c22",t.fillRect(0,0,512,10),t.fillRect(0,86,512,10),t.fillStyle="#2d7657",t.fillRect(10,14,96,68),t.fillRect(406,14,96,68),t.strokeStyle="#e5bd67",t.lineWidth=3,t.strokeRect(10,14,492,68),t.strokeRect(114,18,284,60);const e=256,n=48;for(let s=0;s<8;s++){const o=s/8*Math.PI*2;t.fillStyle=s%2===0?"#e5bd67":"#d86648",t.beginPath(),t.ellipse(e+Math.cos(o)*18,n+Math.sin(o)*12,9,5,o,0,Math.PI*2),t.fill()}t.fillStyle="#f8dfa0",t.beginPath(),t.arc(e,n,8,0,Math.PI*2),t.fill(),t.strokeStyle="#ecd084",t.lineWidth=2.5;for(const s of[-1,1])t.beginPath(),t.moveTo(e+s*42,n),t.bezierCurveTo(e+s*72,n-18,e+s*96,n+18,e+s*124,n),t.stroke(),t.beginPath(),t.arc(e+s*84,n,7,0,Math.PI*2),t.stroke();return vn(i,1,1,!0)}function fh(i,t="#192a2c"){const[e,n]=He(320,160);n.fillStyle=t,n.fillRect(0,0,320,160),n.strokeStyle="#dca94e",n.lineWidth=10,n.strokeRect(8,8,304,144),n.lineWidth=2.5,n.strokeStyle="#f2ce7e",n.strokeRect(20,20,280,120);const s=n.createLinearGradient(0,0,320,160);s.addColorStop(0,"rgba(255,228,160,0.08)"),s.addColorStop(.5,"rgba(255,228,160,0.01)"),s.addColorStop(1,"rgba(0,0,0,0.18)"),n.fillStyle=s,n.fillRect(0,0,320,160),n.fillStyle="#f6d482",n.font='bold 84px "Songti SC", "STSong", "Noto Serif SC", "SimSun", Georgia, serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,0,0,0.65)",n.shadowBlur=6,n.shadowOffsetY=3,n.fillText(i,160,84);const o=new Vn(e);return o.colorSpace=Ge,o.anisotropy=4,o}function F_(){const[i,t]=He(640,160),e=t.createLinearGradient(0,0,0,160);e.addColorStop(0,"#d8b467"),e.addColorStop(.45,"#be9344"),e.addColorStop(1,"#8c6626"),t.fillStyle=e,t.fillRect(0,0,640,160),t.strokeStyle="rgba(255,244,210,0.09)",t.lineWidth=1;for(let s=0;s<160;s+=3)t.beginPath(),t.moveTo(0,s),t.lineTo(640,s),t.stroke();t.strokeStyle="#3c2910",t.lineWidth=5,t.strokeRect(14,14,612,132),t.strokeStyle="rgba(255,235,175,0.45)",t.lineWidth=2,t.strokeRect(20,20,600,120);for(const[s,o]of[[32,32],[608,32],[32,128],[608,128]])t.fillStyle="#473114",t.beginPath(),t.arc(s,o,5,0,Math.PI*2),t.fill(),t.fillStyle="#edd18b",t.beginPath(),t.arc(s-1,o-1,2.6,0,Math.PI*2),t.fill();t.textAlign="center",t.textBaseline="middle",t.fillStyle="#2d1c08",t.font='bold 54px "Songti SC", "STSong", "Noto Serif SC", Georgia, serif',t.fillText("南 北 阁",320,66),t.font='600 20px "Palatino Linotype", Georgia, serif',t.fillStyle="#3e2910",t.fillText("NANBEIGE  ·  THE MINIATURE CHINESE WORLD",320,114);const n=new Vn(i);return n.colorSpace=Ge,n.anisotropy=4,n}function O_(){const[i,t]=He(512,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#efe7d2"),e.addColorStop(.6,"#e7dcbf"),e.addColorStop(1,"#d8cba9"),t.fillStyle=e,t.fillRect(0,0,512,256),t.fillStyle="rgba(72,88,88,0.28)",t.beginPath(),t.moveTo(0,195),t.bezierCurveTo(95,110,160,145,225,92),t.bezierCurveTo(285,42,345,125,420,88),t.lineTo(512,130),t.lineTo(512,256),t.lineTo(0,256),t.fill(),t.fillStyle="rgba(42,52,54,0.48)",t.beginPath(),t.moveTo(0,220),t.bezierCurveTo(60,150,120,185,185,138),t.bezierCurveTo(255,100,290,195,360,165),t.bezierCurveTo(425,138,460,180,512,160),t.lineTo(512,256),t.lineTo(0,256),t.fill();const n=t.createLinearGradient(0,165,0,225);n.addColorStop(0,"rgba(240,232,210,0)"),n.addColorStop(.5,"rgba(240,232,210,0.68)"),n.addColorStop(1,"rgba(240,232,210,0)"),t.fillStyle=n,t.fillRect(0,165,512,60),t.fillStyle="rgba(28,32,30,0.75)",t.beginPath(),t.moveTo(0,256),t.lineTo(0,200),t.quadraticCurveTo(85,192,155,256),t.fill(),t.fillStyle="#b93528",t.fillRect(452,42,18,22),t.strokeStyle="#6c4928",t.lineWidth=4;for(let o=1;o<4;o++)t.beginPath(),t.moveTo(o*128,0),t.lineTo(o*128,256),t.stroke();const s=new Vn(i);return s.colorSpace=Ge,s}function B_(){const[i,t]=He(256,256),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#a62619"),e.addColorStop(.28,"#df4825"),e.addColorStop(.52,"#f57636"),e.addColorStop(.76,"#df4825"),e.addColorStop(1,"#962015"),t.fillStyle=e,t.fillRect(0,0,256,256),t.strokeStyle="rgba(65, 15, 8, 0.35)",t.lineWidth=3;for(let n=0;n<256;n+=24)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke();return t.strokeStyle="rgba(248, 204, 118, 0.38)",t.lineWidth=4,t.beginPath(),t.moveTo(0,56),t.lineTo(256,56),t.moveTo(0,200),t.lineTo(256,200),t.stroke(),t.fillStyle="rgba(255, 224, 132, 0.7)",t.font='bold 46px "Songti SC", "STSong", serif',t.textAlign="center",t.textBaseline="middle",t.fillText("福",64,128),t.fillText("安",192,128),vn(i,1,1,!0)}function z_(){const[i,t]=He(256,256);t.fillStyle="#d4c39e",t.fillRect(0,0,256,256),t.strokeStyle="#3e3326",t.lineWidth=2;const e=22,n=9,s=(256-e*2)/(n-1);for(let a=0;a<n;a++){const l=e+a*s;t.beginPath(),t.moveTo(e,l),t.lineTo(256-e,l),t.stroke(),t.beginPath(),t.moveTo(l,e),t.lineTo(l,256-e),t.stroke()}const o=[[2,2,!0],[3,2,!1],[2,3,!1],[3,3,!0],[4,2,!0],[5,4,!0],[6,4,!1],[6,5,!0],[5,5,!1],[4,5,!0],[2,6,!1],[3,6,!0],[6,2,!1],[7,3,!0],[4,4,!1]];for(const[a,l,c]of o){const u=e+a*s,f=e+l*s;t.fillStyle=c?"#1d2021":"#f4f0e4",t.beginPath(),t.arc(u,f,8.5,0,Math.PI*2),t.fill(),t.fillStyle=c?"rgba(255,255,255,0.28)":"rgba(0,0,0,0.12)",t.beginPath(),t.arc(u-2.5,f-2.5,3,0,Math.PI*2),t.fill()}const r=new Vn(i);return r.colorSpace=Ge,r}function k_(i){const[t,e]=He(256,128),n=ai(900+i*137),s=["#faf4e8","#f5e4bc","#f8f2e4","#e86820"];if(e.fillStyle=s[i%s.length],e.fillRect(0,0,256,128),i%4===0){e.fillStyle="#e0421e";for(const[r,a,l,c]of[[55,64,34,30],[138,54,42,32],[198,72,28,22]])e.beginPath(),e.ellipse(r,a,l,c,(n()-.5)*.4,0,Math.PI*2),e.fill()}else if(i%4===1){const r=e.createLinearGradient(0,0,256,0);r.addColorStop(0,"#f4b534"),r.addColorStop(.5,"#ffd45e"),r.addColorStop(1,"#e8931a"),e.fillStyle=r,e.fillRect(0,0,256,128),e.fillStyle="rgba(255,248,210,0.4)",e.fillRect(0,48,256,32)}else if(i%4===2){e.fillStyle="#d93d1f",e.beginPath(),e.ellipse(68,62,38,30,.2,0,Math.PI*2),e.ellipse(158,68,40,28,-.15,0,Math.PI*2),e.fill(),e.fillStyle="#1e2022";for(const[r,a,l,c]of[[108,52,16,14],[182,46,14,12],[42,82,12,10]])e.beginPath(),e.ellipse(r,a,l,c,0,0,Math.PI*2),e.fill()}else{const r=e.createLinearGradient(0,0,256,0);r.addColorStop(0,"#d8381c"),r.addColorStop(.65,"#f27824"),r.addColorStop(1,"#fbf3e0"),e.fillStyle=r,e.fillRect(0,0,256,128),e.fillStyle="rgba(255,255,255,0.55)",e.beginPath(),e.ellipse(122,64,24,18,0,0,Math.PI*2),e.fill()}e.fillStyle="#141414",e.beginPath(),e.arc(28,36,4.5,0,Math.PI*2),e.arc(28,92,4.5,0,Math.PI*2),e.fill();const o=new Vn(t);return o.colorSpace=Ge,o}function G_(){const[i,t]=He(256,256);t.clearRect(0,0,256,256);const e=128,n=128,s=t.createRadialGradient(e,n,4,e,n,122);s.addColorStop(0,"#729e5a"),s.addColorStop(.6,"#487444"),s.addColorStop(.95,"#355936"),s.addColorStop(1,"#587b46"),t.fillStyle=s,t.beginPath(),t.arc(e,n,120,.14,Math.PI*2-.14),t.lineTo(e,n),t.closePath(),t.fill(),t.strokeStyle="rgba(176,204,136,0.34)",t.lineWidth=2;for(let r=0;r<16;r++){const a=.25+r/15*(Math.PI*2-.5);t.beginPath(),t.moveTo(e,n),t.lineTo(e+Math.cos(a)*110,n+Math.sin(a)*110),t.stroke()}const o=new Vn(i);return o.colorSpace=Ge,o}function ph(i="rgba(255,240,200,1)",t="rgba(255,180,90,0)"){const[e,n]=He(128,128),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,i),s.addColorStop(.32,i.replace(/,[^,]+\)$/,",0.55)")),s.addColorStop(.68,t.replace(/,[^,]+\)$/,",0.14)")),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,128,128);const o=new Vn(e);return o.colorSpace=Ge,o}function H_(){const[i,t]=He(64,64);t.clearRect(0,0,64,64);const e=t.createRadialGradient(32,34,4,32,32,28);e.addColorStop(0,"#ffeef2"),e.addColorStop(.7,"#f7bfd0"),e.addColorStop(1,"#e893ae"),t.fillStyle=e,t.beginPath(),t.moveTo(32,54),t.bezierCurveTo(8,42,8,14,24,12),t.quadraticCurveTo(32,18,32,16),t.quadraticCurveTo(32,18,40,12),t.bezierCurveTo(56,14,56,42,32,54),t.fill();const n=new Vn(i);return n.colorSpace=Ge,n}function V_(i="#6c4932",t=2,e=2){const[n,s]=He(256,256),o=ai(8181),r=new Ut(i);s.fillStyle="#362115",s.fillRect(0,0,256,256);const a=8,l=256/a;for(let c=0;c<a;c++){const u=r.clone().offsetHSL(0,(o()-.5)*.06,(o()-.5)*.1);s.fillStyle=`#${u.getHexString()}`,s.fillRect(c*l+1.5,0,l-3,256);for(let f=0;f<14;f++)s.fillStyle="rgba(30,14,6,0.12)",s.fillRect(c*l+2+o()*(l-5),o()*256,1.5,40+o()*90)}return vn(n,t,e,!0)}function W_(){const i=uh("#215d58","#337d75","#103431",4,3),t=uh("#303d46","#455561","#1a2328",4,3),e=L_(),n=U_(),s=dh("#d8d2c6","#9a9386",3,2),o=dh("#9a968b","#5e5b54",3,2),r=V_("#6e482e",2,2),a=B_(),l=D_(),c=ph("rgba(255,222,150,1)","rgba(255,140,45,0)"),u=ph("rgba(244,247,246,0.9)","rgba(218,228,226,0)"),f=H_(),h=new Ht({map:a,roughness:.55,metalness:.02,emissive:new Ut("#ff6e2a"),emissiveMap:a,emissiveIntensity:1.5}),d=new Ht({color:"#ffe3a8",roughness:.65,metalness:0,emissive:new Ut("#ffb54a"),emissiveIntensity:1.6}),g=new Ht({color:"#f7d89c",roughness:.45,metalness:.05,emissive:new Ut("#ffad52"),emissiveIntensity:1.3}),y=new Ht({color:"#ffd98e",roughness:.5,metalness:0,emissive:new Ut("#ff9d3b"),emissiveIntensity:1.5}),m=new Ht({color:"#ffe6b3",roughness:.72,metalness:0,emissive:new Ut("#ff9e38"),emissiveIntensity:2,side:Ie}),p=new Ht({color:"#fff1cc",roughness:.4,metalness:0,emissive:new Ut("#ffad55"),emissiveIntensity:1.8}),x={roofJade:new Ht({map:i.map,bumpMap:i.bumpMap,bumpScale:.08,roughnessMap:i.roughnessMap,roughness:.58,metalness:.14,side:Ie}),roofSlate:new Ht({map:t.map,bumpMap:t.bumpMap,bumpScale:.075,roughnessMap:t.roughnessMap,roughness:.66,metalness:.08,side:Ie}),roofRidgeGold:new Ht({color:"#cfa149",roughness:.34,metalness:.72}),roofRidgeSlate:new Ht({color:"#253038",roughness:.62,metalness:.12}),vermilion:new Ht({color:"#ad2c20",roughness:.38,metalness:.06}),darkWood:new Ht({color:"#462b1c",roughness:.68,metalness:.04}),warmWoodDeck:new Ht({map:r,roughness:.74,metalness:.02}),plaster:new Ht({map:n.map,bumpMap:n.bumpMap,bumpScale:.035,roughness:.88,metalness:0}),marble:new Ht({map:s.map,bumpMap:s.bumpMap,bumpScale:.045,roughness:.52,metalness:.04}),granite:new Ht({map:o.map,bumpMap:o.bumpMap,bumpScale:.07,roughness:.84,metalness:.02}),limestone:new Ht({color:"#7a8082",roughness:.88,metalness:.02,flatShading:!1}),lintelPaint:new Ht({map:N_(),roughness:.52,metalness:.12}),gold:new Ht({color:"#deb25a",roughness:.26,metalness:.86}),bronze:new Ht({color:"#5a4932",roughness:.42,metalness:.74}),inkScreen:new Ht({map:O_(),roughness:.78,metalness:0,side:Ie}),goBoard:new Ht({map:z_(),roughness:.62,metalness:.02}),plaqueNorth:new Ht({map:fh("北阁","#162d2b"),roughness:.35,metalness:.2}),plaqueSouth:new Ht({map:fh("南阁","#25262f"),roughness:.35,metalness:.2}),porcelainCeladon:new Ht({color:"#9dbcae",roughness:.22,metalness:.06}),porcelainWhite:new Ht({color:"#ebe7de",roughness:.24,metalness:.05}),rosewood:new Ht({map:e.map,bumpMap:e.bumpMap,bumpScale:.04,roughness:.36,metalness:.08}),huiwenBrass:new Ht({map:l,roughness:.36,metalness:.58}),brassNameplate:new Ht({map:F_(),roughness:.3,metalness:.82}),lanternSilk:h,lanternWarmPaper:d,windowGlow:g,stoneLanternCore:y,skyLanternPaper:m,lotusLanternCore:p,lotusLeaf:new Ht({map:G_(),alphaTest:.35,roughness:.58,metalness:.02,side:Ie}),bambooCulm:new Ht({color:"#5a7f46",roughness:.42,metalness:.04}),barkDark:new Ht({color:"#433329",roughness:.92,metalness:0}),glowSpriteTex:c,mistSpriteTex:u,petalTex:f,lanternHandles:[],flickerMeshes:[],haloSprites:[],lanternPulseBoost:0,updateGlow(v,M,C){const w=1+x.lanternPulseBoost,R=.94+Math.sin(C*4.3)*.04+Math.sin(C*9.1+1.4)*.02;x.lanternSilk.emissiveIntensity=v*1.15*R*w,x.lanternWarmPaper.emissiveIntensity=v*1.05*R*w,x.stoneLanternCore.emissiveIntensity=v*1.1*R*w,x.lotusLanternCore.emissiveIntensity=(.35+v*.95)*R*w,x.windowGlow.emissiveIntensity=M*1.05*w,x.skyLanternPaper.emissiveIntensity=Math.max(1.25,v*1.35)*w;for(let _=0;_<x.lanternHandles.length;_++){const E=x.lanternHandles[_];if(!E.light)continue;const D=.92+Math.sin(C*3.8+E.phase)*.05+Math.sin(C*7.7+E.phase*1.7)*.03;E.light.intensity=E.baseIntensity*v*D*w}for(let _=0;_<x.haloSprites.length;_++){const E=x.haloSprites[_],D=.9+Math.sin(C*3.2+E.phase)*.1,I=Math.min(.88,E.baseOpacity*(.18+v*.42)*D*w);E.sprite.material.opacity=I,E.sprite.visible=I>.03}}};return x}function Hi(i,t,e=.72,n=.55,s=0,o="#ffbb66"){const r=new bs({map:t.glowSpriteTex,color:new Ut(o),transparent:!0,opacity:n,blending:Ms,depthWrite:!1}),a=new no(r);return a.scale.set(e,e,1),i.add(a),t.haloSprites.push({sprite:a,baseOpacity:n,phase:s}),a}function X_(i){const t=new Qt;t.name="PlinthAndTerrain";const e=new Gi(140,64);e.rotateX(-Math.PI/2);const n=new Ht({color:"#211915",roughness:.56,metalness:.06}),s=new U(e,n);s.position.y=-2.75,s.receiveShadow=!0,s.name="StudyTable",t.add(s);const o=[new rt(0,-2.05),new rt(16.6,-2.05),new rt(17.1,-1.9),new rt(17.28,-1.55),new rt(16.95,-1.25),new rt(16.95,-.35),new rt(17.35,-.05),new rt(Yo,.35),new rt(Yo-.12,.68),new rt(Yo-.45,.92),new rt(Xo+.35,.96),new rt(Xo+.05,.78),new rt(Xo-.1,-1.65),new rt(0,-1.65)],r=new zl(o,96),a=new U(r,i.rosewood);a.castShadow=!0,a.receiveShadow=!0,a.name="RosewoodPlinth",t.add(a);const l=new ii(Xo+.36,.07,14,96);l.rotateX(Math.PI/2);const c=new U(l,i.gold);c.position.y=.96,t.add(c);const u=new ii(Yo-.12,.065,14,96);u.rotateX(Math.PI/2);const f=new U(u,i.gold);f.position.y=.68,t.add(f);const h=new ii(17.28,.055,12,96);h.rotateX(Math.PI/2);const d=new U(h,i.gold);d.position.y=-1.52,t.add(d);const g=new qt(16.99,16.99,.86,96,1,!0),y=new U(g,i.huiwenBrass);y.position.y=-.8,t.add(y);for(let j=0;j<4;j++){const J=Math.PI*.25+j*(Math.PI*.5),yt=new Qt,P=14.35;yt.position.set(Math.cos(J)*P,-2.02,Math.sin(J)*P),yt.rotation.y=-J;const zt=new U(new Vt(2.3,.48,3.6),i.rosewood);zt.position.set(.25,-.18,0),zt.castShadow=!0,zt.receiveShadow=!0,yt.add(zt);const Lt=new U(new Vt(1.75,.34,2.75),i.rosewood);Lt.position.set(.05,-.56,0),Lt.castShadow=!0,Lt.receiveShadow=!0,yt.add(Lt);const Gt=new U(new Vt(1.88,.14,2.86),i.gold);Gt.position.set(.05,-.68,0),yt.add(Gt),t.add(yt)}const m=new Qt,p=new U(new Vt(5.2,1.32,.24),i.rosewood);m.add(p);const x=new U(new Vt(4.85,1.12,.08),i.brassNameplate);x.position.z=.14,m.add(x),m.position.set(0,-.68,17.36),m.rotation.x=-.12,m.castShadow=!0,t.add(m);for(const j of[Math.PI*.5,Math.PI,Math.PI*1.5]){const J=new U(new Me(.26,16,12),i.gold);J.scale.set(1.4,.85,.6),J.position.set(Math.cos(j)*17.05,-.8,Math.sin(j)*17.05),J.rotation.y=-j+Math.PI*.5,t.add(J)}const v=152,M=ke*2.02,C=new Gn(M,M,v,v);C.rotateX(-Math.PI/2);const w=C.attributes.position,R=w.count,_=new Float32Array(R*3);for(let j=0;j<R;j++){let J=w.getX(j),yt=w.getZ(j);const P=Math.hypot(J,yt);let zt;if(P>ke-.02){const Lt=(ke-.02)/P;J*=Lt,yt*=Lt;const Gt=ye(J,yt),gt=ve(ke-.02,ke+.35,P);zt=ln(Gt,-1.55,gt)}else zt=ye(J,yt);w.setXYZ(j,J,zt,yt)}C.computeVertexNormals();const E=C.attributes.normal,D=new Ut("#2c3c3a"),I=new Ut("#807556"),k=new Ut("#5a5b50"),X=new Ut("#47673f"),W=new Ut("#5b7a4a"),O=new Ut("#395638"),z=new Ut("#838888"),B=new Ut("#4e5459"),nt=new Ut("#b6ac99"),it=new Ut("#9e957c"),ft=new Ut;for(let j=0;j<R;j++){const J=w.getX(j),yt=w.getY(j),P=w.getZ(j),zt=E.getY(j),Lt=En(J,P),Gt=co(J*.42+2.5,P*.42-1.3),gt=co(J*.85-4.1,P*.85+6.7);if(yt<0){const ie=ve(-.1,-1.15,yt);ft.copy(I).lerp(D,ie),ft.offsetHSL(0,0,(gt-.5)*.08)}else if(Lt<.36){const ie=ve(-.08,.36,Lt);ft.copy(k).lerp(X,ie*.72)}else{ft.copy(X).lerp(W,ve(.32,.72,Gt)),ft.lerp(O,ve(.62,.9,gt)*.45);const ie=1-ve(2.8,4.9,Math.hypot((J-.3)*.78,P+5.8)),A=1-ve(1.8,3.2,Math.hypot((J-.3)*.82,P-5.1)),S=1-ve(1.5,2.7,Math.hypot(J-K.taiChiCenter.x,P-K.taiChiCenter.z)),V=1-ve(1.4,2.4,Math.hypot(J-K.goTable.x,P-K.goTable.z)),ot=Math.max(ie*.48,A*.55,S*.65,V*.68);ft.lerp(it,ot),ft.lerp(nt,ot*.25);const pt=ve(.84,.56,zt),Mt=ve(2.1,4.2,yt)*.55,Tt=Math.min(1,Math.max(pt,Mt));if(Tt>.01){const ct=Math.sin(yt*3.8+Gt*3.2)*.5+.5,Dt=B.clone().lerp(z,ct*.65+gt*.28);ft.lerp(Dt,Tt),zt>.78&&yt>1.8&&ft.lerp(O,ve(.78,.92,zt)*.52)}const tt=ve(ke-.85,ke+.05,Math.hypot(J,P));ft.multiplyScalar(1-tt*.26)}_[j*3]=ft.r,_[j*3+1]=ft.g,_[j*3+2]=ft.b}C.setAttribute("color",new on(_,3));const bt=new Ht({vertexColors:!0,roughness:.9,metalness:.01}),It=new U(C,bt);It.receiveShadow=!0,It.castShadow=!0,It.name="SculptedTerrain",t.add(It);const Wt=ai(2026),te=[];for(let j=0;j<620;j++){const J=(Wt()-.5)*(ke*1.9),yt=(Wt()-.5)*(ke*1.9);if(Math.hypot(J,yt)>ke-.95)continue;const P=En(J,yt);if(P<-.05||P>.42||Math.abs(J-K.moonBridge.x)<1.35&&Math.abs(yt)<3.1||Math.abs(yt-K.eastArchBridge.z)<1.15&&J>3.5&&J<8.9||Math.hypot(J+5.6,yt+3.4)<1.2)continue;let zt=!1;for(let Gt=Math.max(0,te.length-40);Gt<te.length;Gt++){const gt=te[Gt];if(Math.hypot(gt.x-J,gt.z-yt)<.58){zt=!0;break}}if(zt)continue;const Lt=ye(J,yt);te.push({x:J,y:Math.max(.05,Lt-.14),z:yt,sx:.42+Wt()*.48,sy:.28+Wt()*.3,sz:.38+Wt()*.42,ry:Wt()*Math.PI*2})}const $t=new Bi(.55,1),lt=$t.attributes.position;for(let j=0;j<lt.count;j++){const J=lt.getX(j),yt=lt.getY(j),P=lt.getZ(j),zt=yt>0?.62:.92;lt.setXYZ(j,J*(.94+Math.sin(P*5)*.08),yt*zt,P*(.94+Math.cos(J*5)*.08))}$t.computeVertexNormals();const St=new Ht({color:"#88887f",roughness:.86,metalness:.02}),vt=new io($t,St,te.length);vt.castShadow=!0,vt.receiveShadow=!0;const Nt=new Fe,jt=new Ut;te.forEach((j,J)=>{Nt.position.set(j.x,j.y,j.z),Nt.rotation.set((Wt()-.5)*.18,j.ry,(Wt()-.5)*.18),Nt.scale.set(j.sx,j.sy,j.sz),Nt.updateMatrix(),vt.setMatrixAt(J,Nt.matrix),jt.setHex(J%3===0?8093042:J%3===1?9473153:7107176),vt.setColorAt(J,jt)}),vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0),t.add(vt);const Kt=[],mt=(j,J=.66,yt)=>{for(let P=0;P<j.length-1;P++){const[zt,Lt]=j[P],[Gt,gt]=j[P+1],ie=Math.hypot(Gt-zt,gt-Lt),A=Math.max(1,Math.round(ie/J));for(let S=0;S<A;S++){const V=S/A,ot=ln(zt,Gt,V)+(Wt()-.5)*.14,pt=ln(Lt,gt,V)+(Wt()-.5)*.14;if(En(ot,pt)<.25&&yt===void 0)continue;const Mt=yt!==void 0?yt:ye(ot,pt)+.025;Kt.push([ot,Mt,pt])}}};mt([[.3,-5],[-.6,-4.05],[-1.65,-2.9]]),mt([[.9,-4.4],[2.6,-4.1],[4.2,-3.75]]),mt([[-1.65,2.95],[-1.75,4.3],[-1.6,5.95],[.3,6.85],[2.4,6.8],[3.75,6]],.64,K.southPavilion.y+.025),mt([[8.75,6],[9.9,5.4],[10.75,4.1],[10.5,2.6],[10.65,.8],[10.15,-1.1]]),mt([[10.65,.8],[10.3,-2.1],[9.95,-4.4]]),mt([[-11.4,3.6],[-11.6,5.8],[-10.4,8.8],[-7.5,11.4],[-3.2,12.7],[1.8,12.6],[6.6,11.3],[9.9,8.4],[10.8,6.2]]);const xt=new qt(.32,.36,.08,7),G=new Ht({color:"#c9c2b2",roughness:.78,metalness:.02}),ut=new io(xt,G,Kt.length);ut.receiveShadow=!0,ut.castShadow=!1;const ht=new Ut;return Kt.forEach(([j,J,yt],P)=>{Nt.position.set(j,J,yt),Nt.rotation.set(0,Wt()*Math.PI*2,0),Nt.scale.set(.85+Wt()*.55,1,.72+Wt()*.45),Nt.updateMatrix(),ut.setMatrixAt(P,Nt.matrix),ht.setHex(P%4===0?12761767:P%4===1?13814712:P%4===2?11841440:13091510),ut.setColorAt(P,ht)}),ut.instanceMatrix.needsUpdate=!0,ut.instanceColor&&(ut.instanceColor.needsUpdate=!0),t.add(ut),{group:t,tableMesh:s,terrainMesh:It}}function Y_(){const t=new Uint8Array(262144),e=ke*2;for(let s=0;s<256;s++){const o=(s/255-.5)*e;for(let r=0;r<256;r++){const a=(r/255-.5)*e,l=En(a,o),c=ye(a,o),u=Math.max(0,Math.min(1,-c/1.2)),f=Math.max(0,Math.min(1,1+l/.85)),h=Math.hypot(a-K.waterfallPool.x,o-K.waterfallPool.z),d=Math.max(0,Math.min(1,1-h/2.6)),g=(s*256+r)*4;t[g]=Math.round(u*255),t[g+1]=Math.round(f*255),t[g+2]=Math.round(d*255),t[g+3]=255}}const n=new Nl(t,256,256,bn);return n.minFilter=Ke,n.magFilter=Ke,n.wrapS=Pn,n.wrapT=Pn,n.needsUpdate=!0,n}function q_(i){const t=new Qt;t.name="WaterSystem";const e=Y_(),n=Array.from({length:8},()=>new De(0,0,-99,0)),s=Array.from({length:3},()=>new De(0,0,1,0));let o=0;[new T(K.northPavilion.x,-4.1,1),new T(K.southPavilion.x,3,1.1),new T(K.moonBridge.x,0,.85),new T(K.eastArchBridge.z,6.2,.72)][3].set(6.25,6,.72);const a={uTime:{value:0},uFieldTex:{value:e},uBasinRadius:{value:ke},uShallowColor:{value:new Ut("#3d7d74")},uDeepColor:{value:new Ut("#153540")},uSunSpecColor:{value:new Ut("#ffd48a")},uFoamColor:{value:new Ut("#f2dfcc")},uSkyHorizon:{value:new Ut("#e99c62")},uSunDir:{value:new T(-.7,.35,.45).normalize()},uLanternGlow:{value:1.5},uRipples:{value:n},uBoats:{value:s}},l=new Xe({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWorldPos;
      uniform float uTime;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        // Subtle living vertical undulation
        float w = sin(wp.x * 1.45 + uTime * 1.35) * 0.012
                + cos(wp.z * 1.85 - uTime * 1.12) * 0.011
                + sin((wp.x + wp.z) * 2.2 + uTime * 1.9) * 0.006;
        wp.y += w;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;

      uniform float uTime;
      uniform sampler2D uFieldTex;
      uniform float uBasinRadius;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform vec3 uSunSpecColor;
      uniform vec3 uFoamColor;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSunDir;
      uniform float uLanternGlow;
      uniform vec4 uRipples[8];
      uniform vec4 uBoats[3];

      // Compact procedural hash/noise for shimmering ripples & caustics
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
      float causticPattern(vec2 uv, float t) {
        float c1 = noise(uv * 2.4 + vec2(t * 0.25, -t * 0.19));
        float c2 = noise(uv * 3.1 - vec2(t * 0.22, t * 0.27));
        float ridge = 1.0 - abs(c1 - c2) * 2.6;
        return pow(clamp(ridge, 0.0, 1.0), 3.4);
      }

      void main() {
        vec2 uv = (vWorldPos.xz / (uBasinRadius * 2.0)) + 0.5;
        if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;

        vec4 field = texture2D(uFieldTex, uv);
        float depth = field.r;
        float shore = field.g;
        float churn = field.b;

        // Animated multi-layer wave normal
        vec2 p = vWorldPos.xz;
        float n1 = noise(p * 1.65 + vec2(uTime * 0.28, uTime * 0.14));
        float n2 = noise(p * 2.9 - vec2(uTime * 0.24, -uTime * 0.31));
        float n3 = noise(p * 1.65 + vec2(0.08, 0.0) + vec2(uTime * 0.28, uTime * 0.14));
        float n4 = noise(p * 1.65 + vec2(0.0, 0.08) + vec2(uTime * 0.28, uTime * 0.14));

        // Perturb normal with interactive ripples & boat wakes
        vec2 rippleSlope = vec2(0.0);
        float rippleFoam = 0.0;
        for (int i = 0; i < 8; i++) {
          vec4 rip = uRipples[i];
          float age = uTime - rip.z;
          if (age > 0.0 && age < 4.2 && rip.w > 0.01) {
            vec2 dv = p - rip.xy;
            float dist = length(dv) + 0.0001;
            float waveRadius = age * 1.45;
            float ring = exp(-pow((dist - waveRadius) * 2.8, 2.0));
            float env = exp(-age * 0.85) * rip.w;
            float osc = sin((dist - waveRadius) * 14.0);
            rippleSlope += (dv / dist) * osc * ring * env * 0.6;
            rippleFoam += ring * env * 0.55;
          }
        }

        // Boat V-wake trails behind the 3 moving vessels
        float boatWake = 0.0;
        for (int b = 0; b < 3; b++) {
          vec4 bt = uBoats[b];
          vec2 dir = normalize(bt.zw + vec2(0.0001, 0.0));
          vec2 perp = vec2(-dir.y, dir.x);
          vec2 rel = p - bt.xy;
          float back = -dot(rel, dir);
          float side = abs(dot(rel, perp));
          if (back > -0.35 && back < 2.9) {
            float spread = 0.2 + back * 0.34;
            float arm = exp(-pow((side - spread) * 5.2, 2.0)) * smoothstep(2.9, 0.1, back);
            float core = exp(-side * side * 9.0) * smoothstep(2.2, 0.0, back) * smoothstep(-0.35, 0.15, back);
            boatWake += (arm * 0.65 + core * 0.35);
          }
        }

        vec3 normal = normalize(vec3((n1 - n3) * 1.35 + rippleSlope.x, 1.0, (n2 - n4) * 1.35 + rippleSlope.y));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Fresnel reflectance
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);
        fresnel = clamp(fresnel, 0.06, 0.78);

        // Depth-based water tint
        vec3 waterCol = mix(uShallowColor, uDeepColor, smoothstep(0.06, 0.85, depth));

        // Subtle shimmering caustics over shallow riverbed & koi
        float caust = causticPattern(p * 0.95, uTime) * (1.0 - depth * 0.55);
        waterCol += mix(uShallowColor, vec3(0.95, 0.98, 0.92), 0.55) * caust * 0.26;

        // Soft sky horizon reflection
        vec3 skyRefl = mix(uSkyHorizon, uSunSpecColor, 0.28);
        waterCol = mix(waterCol, skyRefl, fresnel * 0.52);

        // Sun / Moon specular glints
        vec3 halfVec = normalize(uSunDir + viewDir);
        float specTight = pow(max(dot(normal, halfVec), 0.0), 96.0);
        float specSoft = pow(max(dot(normal, halfVec), 0.0), 18.0);
        waterCol += uSunSpecColor * (specTight * 1.25 + specSoft * 0.22);

        // Warm shimmering lantern reflections reflected onto the water surface!
        float lanternRefl = 0.0;
        vec2 l0 = vec2(0.3, -2.6); // North Pav reflection
        vec2 l1 = vec2(0.3, 2.3);  // South Pav reflection
        vec2 l2 = vec2(-0.9, 0.0); // Moon bridge reflection
        vec2 l3 = vec2(6.25, 6.0); // East bridge reflection
        lanternRefl += exp(-dot(p - l0, p - l0) / 5.5) * 0.45;
        lanternRefl += exp(-dot(p - l1, p - l1) / 3.8) * 0.52;
        lanternRefl += exp(-dot(p - l2, p - l2) / 3.2) * 0.35;
        lanternRefl += exp(-dot(p - l3, p - l3) / 3.0) * 0.28;
        // Boat lantern reflection glow
        for (int b = 0; b < 3; b++) {
          vec2 d = p - uBoats[b].xy;
          lanternRefl += exp(-dot(d, d) / 1.45) * 0.72;
        }
        float shimmer = 0.75 + 0.25 * sin(p.x * 5.0 + uTime * 3.1) * cos(p.y * 4.5 - uTime * 2.4);
        waterCol += vec3(1.0, 0.62, 0.26) * lanternRefl * uLanternGlow * 0.28 * shimmer;

        // Shoreline gentle lapping foam
        float foamWave = sin(shore * 20.0 - uTime * 2.2 + n1 * 4.0) * 0.5 + 0.5;
        float shoreFoam = smoothstep(0.76, 0.96, shore) * (0.45 + foamWave * 0.55);

        // Waterfall churn foam rings
        float wfRing = sin(churn * 16.0 - uTime * 5.2 + n2 * 3.0) * 0.5 + 0.5;
        float wfFoam = smoothstep(0.18, 0.88, churn) * (0.55 + wfRing * 0.45);

        float totalFoam = clamp(shoreFoam * 0.62 + wfFoam * 0.78 + rippleFoam * 0.85 + boatWake * 0.55, 0.0, 1.0);
        waterCol = mix(waterCol, uFoamColor, totalFoam * 0.72);

        // Alpha: translucent in shallows so submerged koi & pebbles shine through!
        float alpha = mix(0.62, 0.84, smoothstep(0.05, 0.78, depth));
        alpha = max(alpha, totalFoam * 0.86);
        alpha = max(alpha, fresnel * 0.75);

        gl_FragColor = vec4(waterCol, clamp(alpha, 0.52, 0.94));
      }
    `}),c=new Gi(ke-.12,96);c.rotateX(-Math.PI/2);const u=new U(c,l);u.position.y=ge,u.renderOrder=2,u.name="CanalWater",t.add(u);const f={uTime:{value:0},uTint:{value:new Ut("#eef7f5")}},h=new Xe({uniforms:f,transparent:!0,depthWrite:!1,side:Ie,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uTint;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        float s1 = noise(vec2(vUv.x * 10.0, vUv.y * 4.5 + uTime * 2.6));
        float s2 = noise(vec2(vUv.x * 18.0 + 3.1, vUv.y * 7.5 + uTime * 3.8));
        float streaks = smoothstep(0.28, 0.82, s1 * 0.65 + s2 * 0.35);
        float sideFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
        float tipFoam = smoothstep(0.28, 0.0, vUv.y) * 0.55 + smoothstep(0.84, 1.0, vUv.y) * 0.35;
        vec3 col = mix(vec3(0.45, 0.72, 0.74), uTint, clamp(streaks * 0.85 + tipFoam, 0.0, 1.0));
        float alpha = sideFade * clamp(0.48 + streaks * 0.45 + tipFoam, 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `}),d=new ri([new T(-6.4,4.35,-5.6),new T(-6.05,3.6,-4.95),new T(-5.8,2.35,-4.25),new T(-5.45,1.15,-3.55),new T(-5.25,.06,-2.75)]),g=d.getPoints(32),y=[],m=[],p=[],x=new T(0,1,0);for(let z=0;z<g.length;z++){const B=z/(g.length-1),nt=g[z],it=d.getTangent(B).normalize(),ft=new T().crossVectors(it,x).normalize(),bt=.46+B*.36+Math.sin(B*Math.PI*2)*.06,It=nt.clone().addScaledVector(ft,-bt),Wt=nt.clone().addScaledVector(ft,bt);if(y.push(It.x,It.y,It.z,Wt.x,Wt.y,Wt.z),m.push(0,1-B,1,1-B),z<g.length-1){const te=z*2;p.push(te,te+1,te+2,te+1,te+3,te+2)}}const v=new Le;v.setAttribute("position",new pe(y,3)),v.setAttribute("uv",new pe(m,2)),v.setIndex(p),v.computeVertexNormals();const M=new U(v,h);M.renderOrder=3,t.add(M);const C=[];for(let z=0;z<8;z++){const B=new bs({map:i.mistSpriteTex,color:"#eaf3f0",transparent:!0,opacity:.25,depthWrite:!1}),nt=new no(B),it=new T(K.waterfallPool.x+(Math.random()-.5)*1.6,.32+Math.random()*.35,K.waterfallPool.z-.25+(Math.random()-.5)*1.2);nt.position.copy(it);const ft=1.2+Math.random()*1;nt.scale.set(ft,ft*.72,1),t.add(nt),C.push({sprite:nt,phase:Math.random()*Math.PI*2,basePos:it})}const w=new Qt;w.position.set(K.waterwheel.x,K.waterwheel.y+.58,K.waterwheel.z),w.rotation.y=.52;const R=new ii(.88,.06,8,24),_=new U(R,i.darkWood);_.position.z=-.22;const E=new U(R,i.darkWood);E.position.z=.22,_.castShadow=!0,E.castShadow=!0,w.add(_,E);const D=new U(new qt(.14,.14,.85,10),i.darkWood);D.rotation.x=Math.PI/2,w.add(D);const I=new Vt(.07,1.72,.06),k=new Vt(.28,.04,.52);for(let z=0;z<10;z++){const B=z/10*Math.PI*2;if(z<5){const it=new U(I,i.darkWood);it.position.z=-.22,it.rotation.z=B;const ft=new U(I,i.darkWood);ft.position.z=.22,ft.rotation.z=B,w.add(it,ft)}const nt=new U(k,i.warmWoodDeck);nt.position.set(Math.cos(B)*.88,Math.sin(B)*.88,0),nt.rotation.z=B,nt.castShadow=!0,w.add(nt)}t.add(w);const X=new Qt;X.position.set(K.waterwheel.x,K.waterwheel.y,K.waterwheel.z),X.rotation.y=.52;for(const z of[-.4,.4]){const B=new U(new Vt(.12,1.25,.12),i.darkWood);B.position.set(0,.05,z),B.castShadow=!0,X.add(B)}const W=new U(new Vt(.95,.12,.36),i.darkWood);W.position.set(-.65,1.28,0),W.rotation.z=-.18,X.add(W),t.add(X);let O=0;return{group:t,waterMesh:u,addRipple(z,B,nt,it=1){n[o].set(z,B,nt,it),o=(o+1)%n.length},setBoatState(z,B,nt,it,ft){z>=0&&z<3&&s[z].set(B,nt,it,ft)},applyMood(z,B){a.uShallowColor.value.set(z.waterShallow),a.uDeepColor.value.set(z.waterDeep),a.uSunSpecColor.value.set(z.waterSunSpec),a.uFoamColor.value.set(z.waterFoam),a.uSkyHorizon.value.set(z.skyHorizon),a.uSunDir.value.set(z.sunPos[0],z.sunPos[1],z.sunPos[2]).normalize(),a.uLanternGlow.value=B,f.uTint.value.set(z.waterFoam)},update(z,B){a.uTime.value=z,f.uTime.value=z,w.rotation.z-=B*.68,O+=B,O>1.35&&(O=0,this.addRipple(K.waterfallPool.x+(Math.random()-.5)*.5,K.waterfallPool.z+(Math.random()-.5)*.4,z,.65));for(let nt=0;nt<C.length;nt++){const it=C[nt],bt=(z*.28+it.phase)%(Math.PI*2)/(Math.PI*2);it.sprite.position.y=it.basePos.y+bt*1.15,it.sprite.position.x=it.basePos.x+Math.sin(z*.6+it.phase)*.25;const It=it.sprite.material;It.opacity=Math.sin(bt*Math.PI)*.26}}}}function Ks(i,t,e,n,s,o,r=12,a=8){const l=[],c=[],u=[],f=a+1;for(let d=0;d<i;d++){const g=d/i*Math.PI*2+Math.PI/i,y=(d+1)/i*Math.PI*2+Math.PI/i,m=new rt(Math.cos(g),Math.sin(g)),p=new rt(Math.cos(y),Math.sin(y)),x=d*(r+1)*f;for(let v=0;v<=r;v++){const M=v/r,C=n*Math.pow(1-M,1.56),w=t+(e-t)*Math.pow(M,.94);for(let R=0;R<=a;R++){const _=R/a,E=m.x+(p.x-m.x)*_,D=m.y+(p.y-m.y)*_,I=Math.pow(Math.abs(_*2-1),2.35),k=1+o*Math.pow(M,2.15)*I,X=s*Math.pow(M,2.45)*I;l.push(E*w*k,C+X,D*w*k),c.push(_*1.4,M*1.35)}}for(let v=0;v<r;v++)for(let M=0;M<a;M++){const C=x+v*f+M,w=C+1,R=C+f,_=R+1;u.push(C,w,R,w,_,R)}}const h=new Le;return h.setAttribute("position",new pe(l,3)),h.setAttribute("uv",new pe(c,2)),h.setIndex(u),h.computeVertexNormals(),h}function ua(i,t,e,n,s,o,r,a,l=.065){const c=new Qt,u=[];for(let f=0;f<i;f++){const h=f/i*Math.PI*2+Math.PI/i,d=Math.cos(h),g=Math.sin(h),y=[];for(let M=0;M<=10;M++){const C=M/10,w=n*Math.pow(1-C,1.56)+s*Math.pow(C,2.45)+l*.65,R=(t+(e-t)*Math.pow(C,.94))*(1+o*Math.pow(C,2.15));y.push(new T(d*R,w,g*R))}const m=new ri(y),p=new U(new xr(m,14,l,6,!1),r);p.castShadow=!0,c.add(p);const x=y[y.length-1];u.push(x.clone());const v=new U(new cn(l*1.1,l*4.2,6),a);v.position.set(x.x+d*.05,x.y+l*1.35,x.z+g*.05),v.rotation.z=-d*.45,v.rotation.x=g*.45,c.add(v)}return{group:c,cornerTips:u}}function Li(i,t=.14,e=.24,n=0,s=!0){const o=new Qt,r=new U(new qt(.012,.012,e,5),i.darkWood);r.position.y=-e*.5,o.add(r);const a=-e-t*.95,l=new U(new Me(t,14,12),i.lanternSilk);l.scale.set(1,1.12,1),l.position.y=a,o.add(l);const c=new qt(t*.52,t*.58,t*.24,10),u=new U(c,i.gold);u.position.y=a+t*1.05;const f=new U(c,i.gold);f.position.y=a-t*1.05,o.add(u,f);const h=new U(new qt(.012,.028,t*1.15,6),i.vermilion);if(h.position.y=a-t*1.65,o.add(h),s){const d=Hi(o,i,t*5.4,.5,n);d.position.y=a}return o}function mh(i,t=1,e=0){const n=new Qt,s=new U(new qt(.24,.3,.14,6),i.granite);s.position.y=.07,s.castShadow=!0,s.receiveShadow=!0;const o=new U(new qt(.09,.12,.52,6),i.granite);o.position.y=.4,o.castShadow=!0;const r=new U(new qt(.28,.16,.12,6),i.granite);r.position.y=.69;const a=new U(new qt(.14,.14,.22,6),i.stoneLanternCore);a.position.y=.86;for(let h=0;h<6;h++){const d=h/6*Math.PI*2,g=new U(new Vt(.04,.24,.04),i.granite);g.position.set(Math.cos(d)*.16,.86,Math.sin(d)*.16),n.add(g)}const l=Ks(6,.04,.38,.22,.07,.08,4,3),c=new U(l,i.granite);c.position.y=.96,c.castShadow=!0;const u=new U(new Me(.055,8,8),i.granite);u.position.y=1.2;const f=Hi(n,i,.72,.42,e,"#ffaa55");return f.position.y=.86,n.add(s,o,r,a,c,u),n.scale.setScalar(t),n}function da(i,t,e,n,s){for(let o=0;o<n;o++){const r=o/n*Math.PI*2+Math.PI/n,a=new Qt;a.position.set(Math.cos(r)*t,e,Math.sin(r)*t),a.rotation.y=-r+Math.PI*.5;const l=new U(new Vt(.28,.1,.26),s.vermilion),c=new U(new Vt(.42,.09,.36),s.lintelPaint);c.position.y=.09;const u=new U(new Vt(.56,.08,.44),s.gold);u.position.y=.17,a.add(l,c,u),i.add(a)}}function fs(i,t,e,n,s){const o=new T().subVectors(e,t),r=o.length(),a=new T().addVectors(t,e).multiplyScalar(.5),l=Math.atan2(o.x,o.z),c=new Qt;c.position.set(a.x,a.y,a.z),c.rotation.y=l;const u=new U(new Vt(.08,.075,r),s);u.position.y=n,u.castShadow=!0;const f=new U(new Vt(.07,.06,r),s);f.position.y=n*.28,c.add(u,f);const h=Math.max(2,Math.floor(r/.26));for(let d=1;d<h;d++){const g=-r*.5+d/h*r,y=new U(new Vt(.04,n*.72,.04),s);y.position.set(0,n*.64,g),c.add(y)}i.add(c)}function Z_(i){const t=new Qt;t.name="Architecture";const e=[],n=new Qt;n.name="NorthPavilion",n.position.set(K.northPavilion.x,K.northPavilion.y,K.northPavilion.z);const s=new U(new qt(3.45,3.68,.42,8),i.marble);s.rotation.y=Math.PI/8,s.position.y=.06,s.receiveShadow=!0,s.castShadow=!0,n.add(s);const o=new U(new qt(2.95,3.12,.38,8),i.marble);o.rotation.y=Math.PI/8,o.position.y=.42,o.receiveShadow=!0,o.castShadow=!0,n.add(o);const r=new U(new qt(2.88,2.88,.06,8),i.warmWoodDeck);r.rotation.y=Math.PI/8,r.position.y=.62,r.receiveShadow=!0,n.add(r);for(let st=0;st<6;st++){const at=new U(new Vt(1.78,.13,.28),i.marble);at.position.set(0,.56-st*.125,2.95+st*.23),at.castShadow=!0,at.receiveShadow=!0,n.add(at)}for(const st of[-.98,.98]){const at=new U(new Vt(.18,.36,1.55),i.marble);at.position.set(st,.34,3.45),at.rotation.x=.42,at.castShadow=!0,n.add(at);const _t=new U(new Vt(.22,.52,.22),i.marble);_t.position.set(st,.14,4.18),_t.castShadow=!0,n.add(_t);const Pt=new U(new Me(.12,10,8),i.marble);Pt.scale.set(1,1.25,1),Pt.position.set(st,.46,4.18),n.add(Pt)}const a=3.24;for(let st=0;st<8;st++){const at=st/8*Math.PI*2+Math.PI/8,_t=(st+1)/8*Math.PI*2+Math.PI/8,Pt=new T(Math.cos(at)*a,.27,Math.sin(at)*a),Zt=new T(Math.cos(_t)*a,.27,Math.sin(_t)*a),re=(at+_t)*.5;if(Math.sin(re)>.85)continue;fs(n,Pt,Zt,.44,i.marble);const b=new U(new Vt(.15,.54,.15),i.marble);b.position.set(Pt.x,.5,Pt.z);const F=new U(new Me(.08,8,8),i.marble);F.position.set(Pt.x,.82,Pt.z),n.add(b,F)}const l=2.42,c=2.15;for(let st=0;st<8;st++){const at=st/8*Math.PI*2+Math.PI/8,_t=Math.cos(at)*l,Pt=Math.sin(at)*l,Zt=new U(new qt(.18,.22,.14,12),i.marble);Zt.position.set(_t,.69,Pt),n.add(Zt);const re=new U(new qt(.11,.135,c,14),i.vermilion);re.position.set(_t,.72+c*.5,Pt),re.castShadow=!0,n.add(re)}for(let st=0;st<8;st++){const at=st/8*Math.PI*2+Math.PI/8,_t=(st+1)/8*Math.PI*2+Math.PI/8,Pt=new rt(Math.cos(at)*l,Math.sin(at)*l),Zt=new rt(Math.cos(_t)*l,Math.sin(_t)*l),re=Pt.distanceTo(Zt),b=Pt.clone().add(Zt).multiplyScalar(.5),F=new U(new Vt(re,.26,.18),i.lintelPaint);F.position.set(b.x,2.74,b.y),F.rotation.y=-Math.atan2(Zt.y-Pt.y,Zt.x-Pt.x),n.add(F)}da(n,l+.08,2.86,8,i);const u=[Math.PI*1.125,Math.PI*1.375,Math.PI*1.625,Math.PI*1.875];for(const st of u){const at=new U(new Vt(1.58,1.55,.09),i.darkWood);at.position.set(Math.cos(st)*1.95,1.62,Math.sin(st)*1.95),at.rotation.y=-st+Math.PI*.5,n.add(at);const _t=new U(new Gn(1.38,1.28),i.windowGlow);_t.position.set(Math.cos(st)*1.9,1.62,Math.sin(st)*1.9),_t.rotation.y=-st+Math.PI*.5,n.add(_t);const Pt=_t.clone();Pt.position.set(Math.cos(st)*2,1.62,Math.sin(st)*2),Pt.rotation.y=-st-Math.PI*.5,n.add(Pt)}const f=new U(new Gn(1.8,1.2),i.inkScreen);f.position.set(0,1.32,-.75),n.add(f);const h=new U(new Vt(1.25,.07,.48),i.darkWood);h.position.set(0,1.06,.12),n.add(h);for(const st of[-.5,.5]){const at=new U(new Vt(.08,.42,.42),i.darkWood);at.position.set(st,.84,.12),n.add(at)}const d=new U(new Vt(.88,.04,.16),i.rosewood);d.position.set(0,1.12,.12),n.add(d);const g=new gs("#ffaa55",6.5,9.5,1.6);g.position.set(0,2.15,.65),n.add(g),i.lanternHandles.push({light:g,baseIntensity:4.5,phase:.4});const y=Ks(8,1.85,3.92,1.22,.58,.14,12,8),m=new U(y,i.roofJade);m.position.y=2.95,m.castShadow=!0,m.receiveShadow=!0,n.add(m);const p=ua(8,1.85,3.92,1.22,.58,.14,i.roofRidgeGold,i.gold,.068);p.group.position.y=2.95,n.add(p.group),p.cornerTips.forEach((st,at)=>{const _t=Li(i,.14,.25,at*.9,!0);_t.position.set(st.x*.95,2.95+st.y-.12,st.z*.95),n.add(_t),e.push(new T(K.northPavilion.x+st.x*.95,K.northPavilion.y+2.95+st.y-.4,K.northPavilion.z+st.z*.95))});const x=new U(new Vt(1.28,.64,.08),i.plaqueNorth);x.position.set(0,2.58,2.74),n.add(x);const v=new U(new qt(1.92,1.92,.26,8),i.darkWood);v.rotation.y=Math.PI/8,v.position.y=4.02,n.add(v);const M=new U(new qt(1.42,1.42,1.55,8),i.windowGlow);M.rotation.y=Math.PI/8,M.position.y=4.86,n.add(M);for(let st=0;st<8;st++){const at=st/8*Math.PI*2+Math.PI/8,_t=new U(new qt(.085,.095,1.62,10),i.vermilion);_t.position.set(Math.cos(at)*1.55,4.9,Math.sin(at)*1.55),_t.castShadow=!0,n.add(_t);const Pt=(st+1)/8*Math.PI*2+Math.PI/8,Zt=(at+Pt)*.5,re=new U(new Vt(.055,1.48,.04),i.darkWood);re.position.set(Math.cos(Zt)*1.38,4.86,Math.sin(Zt)*1.38),re.rotation.y=-Zt+Math.PI*.5,n.add(re);for(const Y of[4.55,4.86,5.18]){const H=new U(new Vt(1.06,.045,.04),i.darkWood);H.position.set(Math.cos(Zt)*1.38,Y,Math.sin(Zt)*1.38),H.rotation.y=-Zt+Math.PI*.5,n.add(H)}const b=new T(Math.cos(at)*1.88,4.15,Math.sin(at)*1.88),F=new T(Math.cos(Pt)*1.88,4.15,Math.sin(Pt)*1.88);fs(n,b,F,.42,i.vermilion)}da(n,1.62,5.56,8,i);const C=Ks(8,.14,2.95,2.15,.62,.18,14,8),w=new U(C,i.roofJade);w.position.y=5.64,w.castShadow=!0,w.receiveShadow=!0,n.add(w);const R=ua(8,.14,2.95,2.15,.62,.18,i.roofRidgeGold,i.gold,.062);R.group.position.y=5.64,n.add(R.group);const _=new U(new qt(.28,.42,.25,12),i.gold);_.position.y=7.82;const E=new U(new Me(.24,14,12),i.gold);E.position.y=8.12;const D=new U(new Me(.14,12,10),i.gold);D.position.y=8.48;const I=new U(new cn(.08,.56,10),i.gold);I.position.y=8.85,n.add(_,E,D,I);const k=new gs("#ffaa50",4,6.5,1.8);k.position.set(0,5,.4),n.add(k),i.lanternHandles.push({light:k,baseIntensity:2.8,phase:2.1}),t.add(n);const X=new U(new qt(3.2,3.6,8.2,8),new wn({visible:!1}));X.position.set(K.northPavilion.x,K.northPavilion.y+4.1,K.northPavilion.z),t.add(X);const W=new Qt;W.name="SouthPavilion",W.position.set(K.southPavilion.x,K.southPavilion.y,K.southPavilion.z);for(const[st,at]of[[-1.4,-1.75],[0,-1.95],[1.4,-1.75],[-1.95,-.75],[1.95,-.75]]){const _t=new U(new qt(.18,.22,1.55,8),i.granite);_t.position.set(st,-.75,at),_t.castShadow=!0,W.add(_t)}const O=new U(new qt(2.35,2.48,.34,6),i.marble);O.rotation.y=Math.PI/6,O.position.y=.08,O.receiveShadow=!0,O.castShadow=!0,W.add(O);const z=new U(new qt(2.22,2.22,.07,6),i.warmWoodDeck);z.rotation.y=Math.PI/6,z.position.y=.27,z.receiveShadow=!0,W.add(z);const B=1.92,nt=2.02;for(let st=0;st<6;st++){const at=st/6*Math.PI*2+Math.PI/6,_t=Math.cos(at)*B,Pt=Math.sin(at)*B,Zt=new U(new qt(.13,.16,.11,10),i.marble);Zt.position.set(_t,.34,Pt),W.add(Zt);const re=new U(new qt(.09,.11,nt,12),i.vermilion);re.position.set(_t,.34+nt*.5,Pt),re.castShadow=!0,W.add(re);const b=(st+1)/6*Math.PI*2+Math.PI/6,F=Math.cos(b)*B,Y=Math.sin(b)*B,H=Math.hypot(F-_t,Y-Pt),q=new U(new Vt(H,.2,.14),i.lintelPaint);if(q.position.set((_t+F)*.5,2.26,(Pt+Y)*.5),q.rotation.y=-Math.atan2(Y-Pt,F-_t),W.add(q),st!==0&&st!==1){fs(W,new T(_t,.3,Pt),new T(F,.3,Y),.48,i.vermilion);const At=new U(new Vt(H-.18,.08,.32),i.darkWood);At.position.set((_t+F)*.44,.56,(Pt+Y)*.44),At.rotation.y=-Math.atan2(Y-Pt,F-_t),W.add(At)}}da(W,B+.06,2.38,6,i);const it=new U(new qt(.58,.55,.07,16),i.rosewood);it.position.set(0,.68,0),it.castShadow=!0,W.add(it);const ft=new U(new qt(.18,.28,.36,12),i.rosewood);ft.position.set(0,.48,0),W.add(ft);const bt=new U(new Me(.11,12,10),i.porcelainCeladon);bt.scale.set(1,.85,1),bt.position.set(0,.78,0);const It=new U(new Me(.04,8,8),i.porcelainCeladon);It.position.set(0,.88,0),W.add(bt,It);for(let st=0;st<4;st++){const at=st/4*Math.PI*2+.4,_t=new U(new qt(.042,.028,.055,10),i.porcelainWhite);_t.position.set(Math.cos(at)*.28,.74,Math.sin(at)*.28),W.add(_t)}const Wt=new T(K.southPavilion.x,K.southPavilion.y+.9,K.southPavilion.z),te=Li(i,.16,.36,1.7,!0);te.position.set(0,2.38,0),W.add(te);const $t=new gs("#ffaa4d",5.2,8.2,1.6);$t.position.set(0,1.85,0),W.add($t),i.lanternHandles.push({light:$t,baseIntensity:4,phase:1.7});const lt=Ks(6,.12,2.86,1.76,.54,.15,12,8),St=new U(lt,i.roofJade);St.position.y=2.46,St.castShadow=!0,St.receiveShadow=!0,W.add(St);const vt=ua(6,.12,2.86,1.76,.54,.15,i.roofRidgeGold,i.gold,.056);vt.group.position.y=2.46,W.add(vt.group);const Nt=new U(new Me(.18,12,10),i.gold);Nt.position.y=4.32;const jt=new U(new cn(.08,.4,10),i.gold);jt.position.y=4.58,W.add(Nt,jt),vt.cornerTips.forEach((st,at)=>{const _t=Li(i,.12,.22,3.2+at*.7,!0);_t.position.set(st.x*.94,2.46+st.y-.1,st.z*.94),W.add(_t),e.push(new T(K.southPavilion.x+st.x*.94,K.southPavilion.y+2.46+st.y-.35,K.southPavilion.z+st.z*.94))});const Kt=new U(new Vt(.95,.48,.06),i.plaqueSouth);Kt.position.set(0,2.16,1.72),W.add(Kt),t.add(W);const mt=new U(new qt(2.8,3,4.8,6),new wn({visible:!1}));mt.position.set(K.southPavilion.x,K.southPavilion.y+2.4,K.southPavilion.z),t.add(mt);const xt=new Qt;xt.name="MoonBridge";const G=K.moonBridge,ut=22;for(let st=0;st<ut;st++){const at=st/ut,_t=(st+1)/ut,Pt=G.zStart+(G.zEnd-G.zStart)*at,Zt=G.zStart+(G.zEnd-G.zStart)*_t,re=Qn(Pt),b=Qn(Zt),F=(Pt+Zt)*.5,Y=(re+b)*.5,H=Math.hypot(Zt-Pt,b-re),q=Math.atan2(b-re,Zt-Pt),At=new U(new Vt(G.width,.24,H+.05),i.marble);At.position.set(G.x,Y-.12,F),At.rotation.x=-q,At.castShadow=!0,At.receiveShadow=!0,xt.add(At);for(const Ft of[-1,1]){const Yt=new U(new Vt(.16,.16,H+.06),i.marble);Yt.position.set(G.x+Ft*(G.width*.5-.05),Y+.06,F),Yt.rotation.x=-q,xt.add(Yt)}const kt=new U(new Vt(G.width-.28,.055,H*.8),i.granite);kt.position.set(G.x,Y+.01,F),xt.add(kt)}for(const st of[-1,1]){const at=new so,_t=24;for(let re=0;re<=_t;re++){const b=G.zStart+(G.zEnd-G.zStart)*(re/_t),F=Qn(b)+.08;re===0?at.moveTo(b,F):at.lineTo(b,F)}for(let re=_t;re>=0;re--){const b=G.zStart+(G.zEnd-G.zStart)*(re/_t),F=Qn(b)-.24;at.lineTo(b,F)}at.closePath();const Pt=new Ts(at,{depth:.16,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:1});Pt.rotateY(-Math.PI/2),Pt.translate(G.x+st*(G.width*.5-.02)+.08,0,0);const Zt=new U(Pt,i.marble);Zt.castShadow=!0,Zt.receiveShadow=!0,xt.add(Zt)}for(const st of[G.zStart-.18,G.zEnd+.18]){const at=new U(new Vt(G.width+.35,1.4,.72),i.marble);at.position.set(G.x,.12,st),at.castShadow=!0,at.receiveShadow=!0,xt.add(at)}const ht=[0,3,7,11,15,19,22];for(const st of[-1,1]){const at=G.x+st*(G.width*.5-.06);for(let _t=0;_t<ht.length;_t++){const Pt=G.zStart+(G.zEnd-G.zStart)*(ht[_t]/ut),Zt=Qn(Pt),re=new U(new Vt(.14,.58,.14),i.marble);re.position.set(at,Zt+.28,Pt),re.castShadow=!0,xt.add(re);const b=new U(new Me(.085,8,8),i.marble);if(b.scale.set(1,1.28,1),b.position.set(at,Zt+.62,Pt),xt.add(b),_t<ht.length-1){const F=G.zStart+(G.zEnd-G.zStart)*(ht[_t+1]/ut),Y=Qn(F);fs(xt,new T(at,Zt+.02,Pt),new T(at,Y+.02,F),.46,i.marble)}}}for(const[st,at,_t]of[[G.x-1.25,G.zStart-.25,.3],[G.x+1.25,G.zStart-.25,1.1],[G.x-1.25,G.zEnd+.25,2.2],[G.x+1.25,G.zEnd+.25,3.4]]){const Pt=mh(i,.78,_t);Pt.position.set(st,Math.max(.68,ye(st,at)),at),xt.add(Pt)}t.add(xt);const j=new Qt;j.name="EastArchBridge";const J=K.eastArchBridge,yt=18;for(let st=0;st<yt;st++){const at=J.xStart+(J.xEnd-J.xStart)*(st/yt),_t=J.xStart+(J.xEnd-J.xStart)*((st+1)/yt),Pt=Ni(at),Zt=Ni(_t),re=(at+_t)*.5,b=(Pt+Zt)*.5,F=Math.hypot(_t-at,Zt-Pt),Y=Math.atan2(Zt-Pt,_t-at),H=new U(new Vt(F+.04,.2,J.width),i.warmWoodDeck);H.position.set(re,b-.1,J.z),H.rotation.z=Y,H.castShadow=!0,H.receiveShadow=!0,j.add(H);for(const q of[-1,1]){const At=new U(new Vt(F+.05,.14,.12),i.vermilion);At.position.set(re,b-.14,J.z+q*(J.width*.5-.04)),At.rotation.z=Y,j.add(At)}}for(const st of[J.xStart-.12,J.xEnd+.12]){const at=new U(new Vt(.6,1.3,J.width+.22),i.granite);at.position.set(st,.15,J.z),j.add(at)}const P=[0,3,6,9,12,15,18];for(const st of[-1,1]){const at=J.z+st*(J.width*.5-.05);for(let _t=0;_t<P.length;_t++){const Pt=J.xStart+(J.xEnd-J.xStart)*(P[_t]/yt),Zt=Ni(Pt),re=new U(new Vt(.11,.5,.11),i.vermilion);re.position.set(Pt,Zt+.24,at),j.add(re);const b=new U(new Me(.068,8,8),i.gold);if(b.position.set(Pt,Zt+.52,at),j.add(b),_t<P.length-1){const F=J.xStart+(J.xEnd-J.xStart)*(P[_t+1]/yt),Y=Ni(F);fs(j,new T(Pt,Zt+.02,at),new T(F,Y+.02,at),.44,i.vermilion)}if(P[_t]===9){const F=new U(new Me(.1,10,8),i.lanternWarmPaper);F.position.set(Pt,Zt+.64,at),Hi(F,i,.72,.48,st+2.5,"#ffbb66"),j.add(F)}}}t.add(j);const zt=new Qt;zt.name="ZigzagBridge";const Lt=K.zigzagBridge,Gt=.52,gt=.88;for(let st=0;st<Lt.length;st++){const at=Lt[st],_t=new U(new Vt(.55,1.45,.55),i.granite);_t.position.set(at.x,Gt-.78,at.z),_t.castShadow=!0,zt.add(_t);const Pt=new U(new Vt(gt+.08,.12,gt+.08),i.warmWoodDeck);if(Pt.position.set(at.x,Gt,at.z),Pt.receiveShadow=!0,zt.add(Pt),st<Lt.length-1){const Zt=Lt[st+1],re=Zt.x-at.x,b=Zt.z-at.z,F=Math.hypot(re,b),Y=Math.atan2(re,b),H=new U(new Vt(gt,.12,F+.12),i.warmWoodDeck);H.position.set((at.x+Zt.x)*.5,Gt,(at.z+Zt.z)*.5),H.rotation.y=Y,H.castShadow=!0,H.receiveShadow=!0,zt.add(H);const q=Math.cos(Y)*(gt*.44),At=-Math.sin(Y)*(gt*.44);for(const kt of[-1,1]){const Ft=new T(at.x+q*kt,Gt+.06,at.z+At*kt),Yt=new T(Zt.x+q*kt,Gt+.06,Zt.z+At*kt);fs(zt,Ft,Yt,.36,i.vermilion)}}}t.add(zt);const ie=new Qt;ie.name="HilltopPagoda",ie.position.set(K.pagoda.x,K.pagoda.y,K.pagoda.z);const A=new U(new qt(1.2,1.38,.55,6),i.marble);A.position.y=.05,A.castShadow=!0,ie.add(A);let S=.32;for(let st=0;st<5;st++){const at=1-st*.145,_t=.72*(1-st*.08),Pt=.88*at,Zt=new U(new qt(Pt*.94,Pt,_t,6),i.plaster);Zt.position.y=S+_t*.5,Zt.castShadow=!0,ie.add(Zt);for(let F=0;F<6;F+=2){const Y=F/6*Math.PI*2,H=new U(new Gn(.24*at,.32*at),i.windowGlow);H.position.set(Math.cos(Y)*(Pt*.98),S+_t*.48,Math.sin(Y)*(Pt*.98)),H.rotation.y=-Y+Math.PI*.5,ie.add(H)}const re=Ks(6,Pt*.7,Pt*1.56,.44*at,.16*at,.12,7,5),b=new U(re,i.roofSlate);b.position.y=S+_t-.04,b.castShadow=!0,ie.add(b),S+=_t+.24*at}const V=new U(new cn(.11,.85,8),i.gold);V.position.y=S+.4,ie.add(V);const ot=new gs("#ffbb66",2.8,6.2,1.8);ot.position.set(0,2.2,.5),ie.add(ot),i.lanternHandles.push({light:ot,baseIntensity:2.2,phase:4.1}),t.add(ie);const pt=new U(new qt(1.1,1.5,4.8,6),new wn({visible:!1}));pt.position.set(K.pagoda.x,K.pagoda.y+2.4,K.pagoda.z),t.add(pt);const Mt=new Qt;Mt.name="MoonGateWall";const Tt=ye(K.moonGate.x,K.moonGate.z);Mt.position.set(K.moonGate.x,Tt,K.moonGate.z),Mt.rotation.y=K.moonGate.rotY;const tt=new so;tt.moveTo(-2.9,-.35),tt.lineTo(2.9,-.35),tt.lineTo(2.9,2.42),tt.quadraticCurveTo(1.6,2.68,0,2.75),tt.quadraticCurveTo(-1.6,2.68,-2.9,2.42),tt.closePath();const ct=new al;ct.absarc(0,1.15,1.04,0,Math.PI*2,!0),tt.holes.push(ct);const Dt=new Ts(tt,{depth:.36,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2,curveSegments:28});Dt.translate(0,0,-.18);const Ot=new U(Dt,i.plaster);Ot.castShadow=!0,Ot.receiveShadow=!0,Mt.add(Ot);const Ct=new ii(1.04,.075,10,36),Et=new U(Ct,i.roofRidgeSlate);Et.position.set(0,1.15,0),Mt.add(Et);const Q=new ri([new T(-3,2.46,0),new T(-1.5,2.68,0),new T(0,2.8,0),new T(1.5,2.68,0),new T(3,2.46,0)]).getPoints(16);for(let st=0;st<Q.length-1;st++){const at=Q[st],_t=Q[st+1],Pt=at.distanceTo(_t),Zt=new U(new Vt(Pt+.08,.14,.62),i.roofSlate);Zt.position.set((at.x+_t.x)*.5,(at.y+_t.y)*.5,0),Zt.rotation.z=Math.atan2(_t.y-at.y,_t.x-at.x),Zt.castShadow=!0,Mt.add(Zt)}const Rt=new U(new Vt(1.6,.14,.72),i.granite);Rt.position.set(0,.07,0),Mt.add(Rt),t.add(Mt);const L=new Qt;L.name="TeaCorridor";const dt=K.corridorCenter.x,et=K.corridorCenter.z,Z=Math.max(1.05,ye(dt,et));L.position.set(dt,Z,et),L.rotation.y=-.32;const N=4.6,$=1.48,wt=new U(new Vt(N,.34,$),i.marble);wt.position.y=.02,wt.receiveShadow=!0,wt.castShadow=!0,L.add(wt);for(let st=-1;st<=1;st++){for(const _t of[-.58,.58]){const Pt=new U(new qt(.075,.085,1.72,10),i.vermilion);Pt.position.set(st*1.9,1.02,_t),Pt.castShadow=!0,L.add(Pt)}const at=Li(i,.095,.2,st*1.3+5,!0);at.position.set(st*1.55,1.88,.62),L.add(at)}const Jt=new U(new Vt(N-.1,.18,$-.14),i.lintelPaint);Jt.position.y=1.84,L.add(Jt);for(const st of[-1,1]){const at=new U(new Vt(N+.72,.11,1.24),i.roofSlate);at.position.set(0,2.22,st*.48),at.rotation.x=st*.44,at.castShadow=!0,L.add(at)}const fe=new U(new Vt(N+.85,.14,.16),i.roofRidgeSlate);fe.position.y=2.52,L.add(fe),t.add(L);const ae=new Qt;ae.name="BoatDock",ae.position.set(K.boatDock.x,.68,K.boatDock.z),ae.rotation.y=.04;const Oe=new U(new Vt(2.35,.14,1.95),i.warmWoodDeck);Oe.position.set(.65,0,0),Oe.castShadow=!0,Oe.receiveShadow=!0,ae.add(Oe);const je=new U(new Vt(.32,.24,.28),i.darkWood);je.position.set(.25,.19,.56),je.castShadow=!0,ae.add(je);for(const[st,at]of[[-.35,-.82],[1.65,-.82],[-.35,.82],[1.65,.82]]){const _t=new U(new qt(.08,.095,2.05,8),i.darkWood);_t.position.set(st,-.58,at),_t.castShadow=!0,ae.add(_t)}const Xn=new U(new Vt(.68,.08,.08),i.darkWood);Xn.position.set(1.85,1.48,-.82);const Ds=new U(new qt(.065,.08,1.32,8),i.darkWood);Ds.position.set(1.65,.92,-.82);const Tn=Li(i,.13,.18,4.4,!0);Tn.position.set(2.12,1.45,-.82),ae.add(Xn,Ds,Tn),t.add(ae);const wi=new Qt;wi.position.set(K.incenseBurner.x,ye(K.incenseBurner.x,K.incenseBurner.z),K.incenseBurner.z);const Ln=new U(new qt(.32,.38,.18,8),i.marble);Ln.position.y=.09;const Ei=new U(new qt(.28,.22,.34,14),i.bronze);Ei.position.y=.44,Ei.castShadow=!0;for(let st=0;st<3;st++){const at=st/3*Math.PI*2,_t=new U(new qt(.04,.035,.22,8),i.bronze);_t.position.set(Math.cos(at)*.18,.26,Math.sin(at)*.18),wi.add(_t)}const Vi=new U(new ii(.27,.035,8,18),i.bronze);Vi.rotation.x=Math.PI/2,Vi.position.y=.6,wi.add(Ln,Ei,Vi),t.add(wi);const ho=new T(K.incenseBurner.x,ye(K.incenseBurner.x,K.incenseBurner.z)+.66,K.incenseBurner.z),Yn=new Qt,uo=ye(K.goTable.x,K.goTable.z);Yn.position.set(K.goTable.x,uo,K.goTable.z);const li=new U(new qt(.28,.38,.56,12),i.granite);li.position.y=.28,li.castShadow=!0;const Wi=new U(new qt(.68,.64,.09,18),i.marble);Wi.position.y=.58,Wi.castShadow=!0;const Us=new U(new Vt(.62,.04,.62),i.goBoard);Us.position.y=.64,Yn.add(li,Wi,Us);for(let st=0;st<4;st++){const at=st/4*Math.PI*2+Math.PI*.25,_t=new U(new qt(.2,.18,.38,12),i.porcelainCeladon);_t.scale.set(1,1,1),_t.position.set(Math.cos(at)*.96,.19,Math.sin(at)*.96),_t.castShadow=!0,Yn.add(_t)}t.add(Yn),[[-3.3,5.2,.72],[3.05,3.3,.72],[3.55,-4.1,.78],[9.4,-.5,.75],[8.6,2.2,.76],[11.8,3.9,.76],[8.2,-4.7,.75],[-4.8,11.8,.82],[.8,12.6,.84],[6.4,11.2,.82],[-10.6,8.2,.78]].forEach(([st,at,_t],Pt)=>{const Zt=mh(i,_t,Pt*.75);Zt.position.set(st,ye(st,at),at),t.add(Zt)});for(const[st,at]of[[-1.4,-4.15],[2,-4.15],[9.1,3.6],[11.6,1.5]]){const _t=ye(st,at),Pt=new U(new qt(.28,.2,.34,12),i.porcelainCeladon);Pt.position.set(st,_t+.16,at),Pt.castShadow=!0,t.add(Pt);const Zt=new U(new Bi(.26,1),new Ht({color:"#456b3f",roughness:.82}));Zt.position.set(st,_t+.42,at),t.add(Zt);const re=new U(new Me(.085,8,8),new Ht({color:"#e27c98",roughness:.55}));re.position.set(st+.08,_t+.58,at+.05),t.add(re)}return{group:t,northPavilionHitbox:X,southPavilionHitbox:mt,pagodaHitbox:pt,teaSpoutWorldPos:Wt,incenseWorldPos:ho,lanternTipPositions:e}}function pl(i,t,e,n,s,o=14){const r=new ri(t),a=new xr(r,o,1,7,!1),l=a.attributes.position,c=new T;for(let f=0;f<=o;f++){const h=f/o,d=e+(n-e)*Math.pow(h,.85);r.getPointAt(h,c);for(let g=0;g<=7;g++){const y=f*8+g;if(y>=l.count)break;const m=l.getX(y)-c.x,p=l.getY(y)-c.y,x=l.getZ(y)-c.z;l.setXYZ(y,c.x+m*d,c.y+p*d,c.z+x*d)}}a.computeVertexNormals();const u=new U(a,s);return u.castShadow=!0,u.receiveShadow=!0,i.add(u),t[t.length-1].clone()}function un(i,t,e,n,s,o,r,a){const l=ye(i,t),c=new Qt;c.position.set(i,l-.08,t);const u=(o()-.5)*.9*e,f=(o()-.5)*.9*e,h=(a==="pine"?2.5:2.35)*e,d=[new T(0,0,0),new T(u*.4,h*.38,f*.35),new T(-u*.25,h*.72,f*.68),new T(u*.35,h,f*.2)];pl(c,d,.24*e,.09*e,s.barkDark);const g=new Qt;g.position.set(u*.25,h*.75,f*.35),c.add(g),r.push({obj:g,phase:o()*Math.PI*2,amp:.025});const y=a==="pine"?5:4+Math.floor(o()*2);for(let x=0;x<y;x++){const v=x/y*Math.PI*2+o()*.5,M=(a==="pine"?1.45:1.05)*e*(.75+o()*.5),C=(.1+x/y*.65)*e,w=[new T(0,C*.45,0),new T(Math.cos(v)*M*.55,C+.16*e,Math.sin(v)*M*.55),new T(Math.cos(v)*M,C+(a==="pine"?.08:.35)*e,Math.sin(v)*M)];pl(g,w,.09*e,.03*e,s.barkDark,8);const R=w[w.length-1],_=a==="pine"?3:4;for(let E=0;E<_;E++){const D=new Ut(n[Math.floor(o()*n.length)]);D.offsetHSL((o()-.5)*.02,0,(o()-.5)*.06);const I=new Ht({color:D,roughness:a==="blossom"?.68:.78,metalness:0}),k=(a==="pine"?.52:.44)*e*(.75+o()*.42),X=new U(new As(k,1),I);X.scale.set(1.25+o()*.35,a==="pine"?.46:.72+o()*.2,1.2+o()*.3),X.position.set(R.x+(o()-.5)*.62*e,R.y+(a==="pine"?.12:.2)*e+o()*.2*e,R.z+(o()-.5)*.62*e),X.castShadow=!0,X.receiveShadow=!0,g.add(X)}}const m=new Ht({color:n[0],roughness:.72}),p=new U(new As(.62*e,1),m);return p.scale.set(1.3,a==="pine"?.48:.78,1.2),p.position.set(0,h*.38,0),p.castShadow=!0,g.add(p),c}function gh(i,t,e,n,s){const o=ye(i,t),r=new Qt;r.position.set(i,o-.1,t);const a=pl(r,[new T(0,0,0),new T(.42,1.25,.12),new T(.95,2.38,-.05),new T(1.25,2.95,.18)],.26,.09,e.barkDark,16),l=new U(new As(.88,1),new Ht({color:"#648b48",roughness:.8}));l.scale.set(1.25,.65,1.15),l.position.copy(a).add(new T(0,.15,0)),l.castShadow=!0,r.add(l);const c=new Ht({color:"#7aa256",roughness:.76,side:Ie});for(let u=0;u<24;u++){const f=u/24*Math.PI*2+n()*.25,h=.45+n()*.88,d=1.65+n()*1.15,g=new Qt;g.position.set(a.x+Math.cos(f)*h,a.y+.1+n()*.25,a.z+Math.sin(f)*h);const y=new U(new Gn(.14,d),c);y.position.y=-d*.5,y.rotation.y=f,g.add(y),r.add(g),s.push({obj:g,phase:n()*Math.PI*2,amp:.09+n()*.05})}return r}function K_(i,t,e){const n=new Qt;n.name="BambooGrove";const s=new Ht({color:"#587f44",roughness:.42,metalness:.05}),o=new Ht({color:"#6b9450",roughness:.44,metalness:.04}),r=new Ht({color:"#3f5c30",roughness:.65}),a=new Ht({color:"#4d7a3b",roughness:.68,side:Ie}),l=[[9.2,-9.8,12],[11.4,-7.8,11],[12.2,-4.6,10],[12.2,-1.8,8],[8.4,-10.8,8],[12.8,.8,6],[-11.8,-1.8,7],[-10.4,-9.6,6]];for(const[c,u,f]of l)for(let h=0;h<f;h++){const d=c+(t()-.5)*2.4,g=u+(t()-.5)*2.4;if(Math.hypot(d,g)>ke-1||En(d,g)<.45||Math.hypot(d-K.taiChiCenter.x,g-K.taiChiCenter.z)<2.2||Math.hypot(d-K.moonGate.x,g-K.moonGate.z)<1.8)continue;const y=ye(d,g),m=3.2+t()*2.45,p=new Qt;p.position.set(d,y-.08,g);const x=new U(new qt(.036,.068,m,6),h%2===0?s:o);x.position.y=m*.5,x.rotation.z=(t()-.5)*.09,x.rotation.x=(t()-.5)*.09,x.castShadow=!0,p.add(x);const v=5;for(let C=1;C<=v;C++){const w=C/(v+.5)*m,R=new U(new ii(.062-C*.005,.012,4,8),r);R.rotation.x=Math.PI/2,R.position.y=w,p.add(R)}const M=3+Math.floor(t()*2);for(let C=0;C<M;C++){const w=m*(.58+C/M*.42),R=t()*Math.PI*2,_=new U(new As(.28+t()*.16,0),a);_.scale.set(1.65,.34,.85),_.position.set(Math.cos(R)*.24,w,Math.sin(R)*.24),_.rotation.y=-R,_.rotation.z=-.35,_.castShadow=!0,p.add(_)}n.add(p),e.push({obj:p,phase:t()*Math.PI*2,amp:.032+t()*.022})}return n}function j_(i){const t=new Qt,e=new Ht({color:"#7e8382",roughness:.85,metalness:.03}),n=new Ht({color:"#6b706d",roughness:.88,metalness:.02}),s=new Ht({color:"#4c6d42",roughness:.92}),o=[[-4.1,-3.1,1.3],[-6.9,-4.6,1.65],[-7.1,-2.5,1.25],[3.8,-5.8,1.25],[8.2,3.8,1.15],[12.8,7.6,1.25],[-3.1,6.6,1.1],[-12.6,2.2,1.4],[3.8,12.2,1.25],[-5.8,12.6,1.45],[-1.4,13.5,1.15],[9.2,10.6,1.2]];for(const[r,a,l]of o){const c=ye(r,a),u=new Qt;u.position.set(r,c-.12,a);const f=new U(new Bi(.45*l,1),e);f.scale.set(.75+i()*.4,1.35+i()*.65,.7+i()*.35),f.position.y=.42*l,f.rotation.set((i()-.5)*.3,i()*Math.PI*2,(i()-.5)*.3),f.castShadow=!0,f.receiveShadow=!0,u.add(f);const h=new U(new Bi(.32*l,1),n);h.scale.set(1.2,.85,.9),h.position.set(.32*l,.25*l,.15*l),h.castShadow=!0,u.add(h);const d=new U(new Me(.24*l,8,6),s);d.scale.set(1.2,.45,1),d.position.set(-.18*l,.18*l,-.1*l),u.add(d),t.add(u)}return t}function J_(i,t){const e=new Qt,n=[[4.4,-1.8,!0],[4.9,-2.4,!1],[5.8,-2,!0],[6.4,-3.1,!0],[7.8,-3.1,!1],[8.5,-1.5,!0],[8.9,-.3,!0],[9.2,-2.8,!1],[3.8,-1.9,!0],[7.9,1.2,!0],[8.4,.4,!1],[7.6,2,!0],[4.4,1.9,!0],[3.1,1.8,!1],[-4.2,-1.2,!0],[-6.8,-.9,!0],[-7.5,-1.6,!1],[-2.4,8.2,!0],[1.8,8.2,!0],[3.2,8.4,!1],[-3.8,10.6,!0],[2.8,10.8,!0],[7.8,7.6,!0]],s=new Gi(.38,18);s.rotateX(-Math.PI/2);const o=new Ht({color:"#f3adc2",roughness:.55,side:Ie}),r=new Ht({color:"#faf0e4",roughness:.52,side:Ie}),a=new Ht({color:"#f0cb54",roughness:.6});for(const[u,f,h]of n){if(En(u,f)>-.22)continue;const d=2+Math.floor(t()*3);for(let g=0;g<d;g++){const y=u+(t()-.5)*.9,m=f+(t()-.5)*.9;if(En(y,m)>-.18)continue;const p=new U(s,i.lotusLeaf),x=.65+t()*.7;p.position.set(y,ge+.025+g*.004,m),p.scale.setScalar(x),p.rotation.y=t()*Math.PI*2,p.receiveShadow=!0,e.add(p)}if(h){const g=new Qt;g.position.set(u,ge+.08,f);const y=t()>.35?o:r;for(let p=0;p<8;p++){const x=p/8*Math.PI*2,v=new U(new cn(.075,.22,5),y);v.position.set(Math.cos(x)*.09,.07,Math.sin(x)*.09),v.rotation.z=-Math.cos(x)*.72,v.rotation.x=Math.sin(x)*.72,g.add(v)}const m=new U(new Me(.055,8,6),a);m.position.y=.08,g.add(m),e.add(g)}}const l=new Ht({color:"#587842",roughness:.85}),c=new Ht({color:"#543522",roughness:.9});for(let u=0;u<65;u++){const f=(t()-.5)*28,h=(t()-.5)*28;if(Math.hypot(f,h)>ke-1.1)continue;const d=En(f,h);if(d<-.25||d>.28||Math.abs(f-K.moonBridge.x)<1.5&&Math.abs(h)<3)continue;const g=new Qt;g.position.set(f,Math.max(-.02,ye(f,h)),h);for(let y=0;y<3;y++){const m=.5+t()*.45,p=new U(new qt(.012,.024,m,4),l);if(p.position.set((t()-.5)*.18,m*.45,(t()-.5)*.18),p.rotation.z=(t()-.5)*.25,g.add(p),y===0&&t()>.55){const x=new U(new qt(.032,.032,.14,6),c);x.position.set(p.position.x,m*.82,p.position.z),g.add(x)}}e.add(g)}return e}function $_(i){const t=new Qt;t.name="Nature";const e=ai(4049),n=[],s=["#f7c6d4","#f2a4bc","#ffe6ec","#ec8fa9"],o=["#fbf4f0","#f4dde4","#ecd0da"],r=["#b83226","#d14b2e","#94241b","#e07138"],a=["#2f573a","#3c6a43","#254730","#487648"];t.add(un(-4.6,-5.6,1.15,a,i,e,n,"pine")),t.add(un(-10.4,-6.2,1.05,a,i,e,n,"pine")),t.add(un(-6.2,-10.4,1.12,a,i,e,n,"pine")),t.add(un(-10.8,.4,.92,a,i,e,n,"pine")),t.add(un(-3.8,-6.9,1.08,s,i,e,n,"blossom")),t.add(un(4.6,-5.2,.96,o,i,e,n,"blossom")),t.add(un(13.3,4.6,.9,s,i,e,n,"blossom")),t.add(un(13.2,-.35,.95,s,i,e,n,"blossom")),t.add(un(-3.6,12.2,1.02,s,i,e,n,"blossom")),t.add(un(5.2,12.1,.92,o,i,e,n,"blossom")),t.add(un(-4.4,4.9,.94,r,i,e,n,"maple")),t.add(un(1.8,-11.4,1.12,r,i,e,n,"maple")),t.add(un(8.4,7.9,.95,r,i,e,n,"maple")),t.add(un(-9.8,9.6,.88,r,i,e,n,"maple")),t.add(gh(-6.05,4.35,i,e,n)),t.add(gh(-11.2,-3.4,i,e,n)),t.add(K_(i,e,n)),t.add(j_(e)),t.add(J_(i,e));const l=new Bi(.32,1),c=new Ht({color:"#466a3f",roughness:.84}),u=[];for(let x=0;x<160;x++){const v=(e()-.5)*28,M=(e()-.5)*28;I_(v,M)&&u.push([v,ye(v,M),M])}const f=new io(l,c,u.length);f.castShadow=!0,f.receiveShadow=!0;const h=new Fe,d=new Ut;u.forEach(([x,v,M],C)=>{h.position.set(x,v+.14,M),h.scale.set(.85+e()*.75,.55+e()*.45,.85+e()*.75),h.rotation.y=e()*Math.PI*2,h.updateMatrix(),f.setMatrixAt(C,h.matrix),d.setHex(C%4===0?3890486:C%4===1?5403973:C%4===2?4548925:6192459),f.setColorAt(C,d)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),t.add(f);const g=new Me(.085,6,5),y=new Ht({color:"#e67594",roughness:.55}),m=new io(g,y,Math.min(70,u.length)),p=new Ut;for(let x=0;x<m.count;x++){const[v,M,C]=u[x];h.position.set(v+(e()-.5)*.25,M+.34,C+(e()-.5)*.25),h.scale.setScalar(.85+e()*.65),h.updateMatrix(),m.setMatrixAt(x,h.matrix),p.setHex(x%3===0?15431830:x%3===1?16172472:14241370),m.setColorAt(x,p)}return m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),t.add(m),{group:t,update(x){for(let v=0;v<n.length;v++){const M=n[v];M.obj.rotation.z=Math.sin(x*1.15+M.phase)*M.amp,M.obj.rotation.x=Math.cos(x*.85+M.phase*1.3)*(M.amp*.55)}}}}function Je(i,t,e,n={}){const s=new Qt,o=n.scale??1,r=new Ht({color:i,roughness:.72}),a=new Ht({color:t,roughness:.65}),l=new Ht({color:"#efd0b4",roughness:.62}),c=new Ht({color:"#221d1a",roughness:.75}),u=n.seated?.16:.28,f=new U(new qt(.085,.135,u,10),r);f.position.y=n.seated?.08:.14,f.castShadow=!0,s.add(f);const h=new Qt;h.position.y=u,s.add(h);const d=new U(new qt(.072,.09,.21,9),r);d.position.y=.1,d.castShadow=!0,h.add(d);const g=new U(new qt(.092,.094,.042,10),a);g.position.y=.015,h.add(g);const y=new U(new Me(.075,10,8),l);y.position.y=.28,y.castShadow=!0,h.add(y);const m=n.hat??"bun";if(m==="straw"){const w=new U(new cn(.19,.09,12),new Ht({color:"#c8a76d",roughness:.85}));w.position.y=.35,w.castShadow=!0,h.add(w)}else if(m==="scholar"){const w=new U(new Me(.078,8,6,0,Math.PI*2,0,Math.PI*.6),c);w.position.y=.29;const R=new U(new Vt(.12,.055,.13),c);R.position.y=.36,h.add(w,R)}else{const w=new U(new Me(.078,8,6,0,Math.PI*2,0,Math.PI*.58),c);w.position.y=.29;const R=new U(new Me(.042,8,6),c);R.position.set(0,.35,-.025),h.add(w,R)}const p=new Qt;p.position.set(-.09,.17,0);const x=new U(new qt(.032,.048,.18,7),r);x.position.y=-.08,p.add(x),h.add(p);const v=new Qt;v.position.set(.09,.17,0);const M=new U(new qt(.032,.048,.18,7),r);M.position.y=-.08,v.add(M),h.add(v);let C;if(n.parasolHex){C=new Qt;const w=new U(new qt(.01,.01,.42,5),e.darkWood);w.position.y=.12;const R=new U(new cn(.24,.085,10),new Ht({color:n.parasolHex,roughness:.55,side:Ie}));R.position.y=.34,R.castShadow=!0,C.add(w,R),C.position.set(0,-.08,.05),C.rotation.x=-.18,v.add(C)}if(n.lantern){const w=new U(new qt(.008,.008,.24,4),e.darkWood);w.position.set(0,-.12,.1),w.rotation.x=Math.PI*.42;const R=new U(new Me(.055,8,8),e.lanternWarmPaper);R.position.set(0,-.15,.2),Hi(R,e,.44,.5,Math.random()*6,"#ffc066").position.set(0,0,0),v.add(w,R)}if(n.fan){const w=new U(new Gi(.11,8,0,Math.PI*.8),new Ht({color:"#f5efe2",roughness:.5,side:Ie}));w.position.set(.02,-.14,.08),w.rotation.y=Math.PI*.5,v.add(w)}if(n.broom){const w=new U(new qt(.01,.01,.52,5),e.bambooCulm);w.position.set(0,-.12,.08),w.rotation.x=.55;const R=new U(new cn(.068,.14,6),new Ht({color:"#c8a862",roughness:.9}));R.position.set(0,-.32,.2),R.rotation.x=.55,v.add(w,R)}return s.scale.setScalar(o),{root:s,torso:h,leftArm:p,rightArm:v,phase:Math.random()*Math.PI*2,role:"idle",parasol:C}}function fa(i){const t=i.map(e=>{const n=e.y!==void 0?e.y:ye(e.x,e.z)+.02;return new T(e.x,n,e.z)});return{curve:new ri(t,!0,"catmullrom",.35),explicitYs:i.map(e=>e.y)}}function Q_(i){const t=new Qt;t.name="HuafangPleasureBoat";const e=new so;e.moveTo(-1.12,0),e.quadraticCurveTo(-.78,.42,0,.46),e.quadraticCurveTo(.78,.42,1.12,0),e.quadraticCurveTo(.78,-.42,0,-.46),e.quadraticCurveTo(-.78,-.42,-1.12,0);const n=new Ts(e,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.04,bevelSegments:2});n.rotateX(Math.PI/2),n.translate(0,.14,0);const s=new U(n,i.rosewood);s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=new U(new cn(.18,.44,6),i.vermilion);o.position.set(1.12,.28,0),o.rotation.z=-1.05;const r=o.clone();r.position.set(-1.12,.28,0),r.rotation.z=1.05,t.add(o,r);const a=new U(new Vt(1.56,.06,.66),i.warmWoodDeck);a.position.y=.19,t.add(a);const l=new U(new Vt(.95,.56,.56),i.windowGlow);l.position.set(.08,.5,0),t.add(l);for(const v of[-.4,.56])for(const M of[-.29,.29]){const C=new U(new qt(.032,.035,.62,6),i.vermilion);C.position.set(v,.52,M),t.add(C)}for(const v of[-1,1]){const M=new U(new Vt(1.26,.065,.46),i.roofJade);M.position.set(.08,.92,v*.19),M.rotation.x=v*.42,M.castShadow=!0,t.add(M)}const c=new U(new Vt(1.34,.08,.09),i.gold);c.position.set(.08,1.06,0),t.add(c);const u=Li(i,.085,.14,.5,!0);u.position.set(.92,.78,0);const f=new U(new qt(.015,.018,.65,5),i.darkWood);f.position.set(.86,.48,0),f.rotation.z=-.22;const h=Li(i,.075,.12,2.3,!0);h.position.set(-.62,.88,0),t.add(f,u,h);const d=new gs("#ffa64a",2.8,5.2,1.8);d.position.set(.35,.62,0),t.add(d),i.lanternHandles.push({light:d,baseIntensity:2.3,phase:.9});const g=Je("#39566f","#c9a66b",i,{hat:"straw",scale:.78});g.root.position.set(-.66,.22,0),g.root.rotation.y=Math.PI*.5,t.add(g.root);const y=new Qt;y.position.set(-.78,.3,.16);const m=new U(new qt(.014,.018,1.05,5),i.warmWoodDeck);m.position.set(-.42,-.18,.18),m.rotation.z=-1.1,m.rotation.x=.25,y.add(m),t.add(y);const p=Je("#c95868","#f2dfc0",i,{hat:"bun",fan:!0,scale:.72});p.root.position.set(.68,.22,-.06),p.root.rotation.y=Math.PI*.45,t.add(p.root);const x=new U(new Vt(2.3,1.25,1.05),new wn({visible:!1}));return x.position.y=.55,t.add(x),{group:t,oarPivot:y,hitbox:x}}function tx(i){const t=new Qt;t.name="SampanBoat";const e=new so;e.moveTo(-.92,0),e.quadraticCurveTo(-.55,.3,0,.32),e.quadraticCurveTo(.55,.3,.92,0),e.quadraticCurveTo(.55,-.3,0,-.32),e.quadraticCurveTo(-.55,-.3,-.92,0);const n=new Ts(e,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03});n.rotateX(Math.PI/2),n.translate(0,.12,0);const s=new U(n,i.darkWood);s.castShadow=!0,t.add(s);const o=new U(new qt(.32,.32,.86,12,1,!0,0,Math.PI),new Ht({color:"#2b2c2d",roughness:.82,side:Ie}));o.rotation.z=Math.PI/2,o.scale.set(1,1,1.15),o.position.set(.06,.14,0),o.castShadow=!0,t.add(o);const r=new U(new Me(.068,8,8),i.lanternWarmPaper);r.position.set(.76,.28,0),Hi(r,i,.5,.45,1.4,"#ffbb66"),t.add(r);const a=Je("#526e5c","#2a2b2e",i,{hat:"straw",scale:.78});a.root.position.set(-.55,.16,0),a.root.rotation.y=Math.PI*.5,t.add(a.root);const l=new Qt;l.position.set(-.62,.26,-.15);const c=new U(new qt(.013,.015,.92,5),i.bambooCulm);c.position.set(-.32,-.14,-.14),c.rotation.z=-1.15,l.add(c),t.add(l);const u=new U(new Vt(1.9,.9,.8),new wn({visible:!1}));return u.position.y=.4,t.add(u),{group:t,oarPivot:l,hitbox:u}}function ex(i){const t=new Qt;t.name="LanternSkiff";const e=new U(new qt(.18,.14,.82,8),i.rosewood);e.rotation.z=Math.PI/2,e.scale.set(.65,1,1.35),e.position.y=.04,e.castShadow=!0,t.add(e);for(const[s,o]of[[-.18,.95],[.05,1.15],[.24,.88]]){const r=nu(i,o);r.position.set(s,.12,0),t.add(r)}const n=new U(new Vt(1.1,.6,.65),new wn({visible:!1}));return n.position.y=.25,t.add(n),{group:t,hitbox:n}}function nu(i,t=1){const e=new Qt,n=new Ht({color:"#f7c1cf",emissive:"#ff8a6b",emissiveIntensity:.35,roughness:.5,side:Ie});for(let r=0;r<6;r++){const a=r/6*Math.PI*2,l=new U(new cn(.06,.13,4),n);l.position.set(Math.cos(a)*.065,.035,Math.sin(a)*.065),l.rotation.z=-Math.cos(a)*.88,l.rotation.x=Math.sin(a)*.88,e.add(l)}const s=new U(new Me(.05,8,8),i.lotusLanternCore);s.position.y=.065,e.add(s);const o=Hi(e,i,.48,.45,Math.random()*6.28,"#ffc575");return o.position.y=.08,e.scale.setScalar(t),e}function nx(i){const t=new Qt,e=new U(new qt(.18,.11,.36,8,1,!0),i.skyLanternPaper);e.position.y=.18;const n=new U(new Gi(.18,8),i.skyLanternPaper);n.rotation.x=-Math.PI/2,n.position.y=.36;const s=new U(new Me(.045,6,6),i.lotusLanternCore);s.position.y=.06;const o=Hi(t,i,1.05,.72,Math.random()*6,"#ffbb66");return o.position.y=.18,t.add(e,n,s),t}function pa(){const i=new Qt,t=new Ht({color:"#f7f5f0",roughness:.55}),e=new Ht({color:"#c89b44",roughness:.4}),n=new U(new Me(.12,8,6),t);n.scale.set(.75,.6,1.9);const s=new U(new qt(.028,.04,.28,6),t);s.rotation.x=Math.PI*.42,s.position.set(0,.04,.28);const o=new U(new cn(.022,.14,5),e);o.rotation.x=Math.PI*.5,o.position.set(0,.08,.45);const r=new U(new qt(.012,.012,.24,4),e);r.rotation.x=Math.PI*.5,r.position.set(0,-.04,-.32);const a=new Qt;a.position.set(-.08,.02,.04);const l=new U(new Vt(.54,.02,.24),t);l.position.set(-.27,0,-.03),a.add(l);const c=new Qt;c.position.set(.08,.02,.04);const u=new U(new Vt(.54,.02,.24),t);return u.position.set(.27,0,-.03),c.add(u),i.add(n,s,o,r,a,c),{group:i,wingL:a,wingR:c}}function ix(i,t,e,n){const s=new Qt;s.name="LivingWorld";const o=ai(6248),r=E_(),a=T_(),l=A_(),c=Q_(i),u=tx(i),f=ex(i);s.add(c.group,u.group,f.group);const h=[c.hitbox,u.hitbox,f.hitbox],d=new T,g=new T,m=[0,1,2,3].map(Q=>k_(Q)).map(Q=>new Ht({map:Q,roughness:.35,metalness:.06})),p=[];[[5.8,-.4],[6.4,-1],[5.1,-1.5],[7.2,-.2],[6,-2],[7.9,-1.4],[4.4,-.6],[3.5,.2],[8,.5],[5.2,.9],[6.8,1.5],[7.5,-2.5],[-2.1,.1],[-.2,.3],[-4.5,-.6],[-5.8,-1.4],[-3.8,.4],[1.8,9.6],[-1.5,9.7],[-4.5,9],[4.2,8.9],[-8.4,5.2]].forEach(([Q,Rt],L)=>{const dt=new Qt,et=m[L%m.length],Z=.78+o()*.42,N=new U(new Me(.11,10,8),et);N.scale.set(2.1,.55,.85),dt.add(N);for(const Jt of[-1,1]){const fe=new U(new cn(.055,.16,4),et);fe.rotation.x=Jt*Math.PI*.48,fe.rotation.z=.6,fe.scale.set(.7,1,.2),fe.position.set(.08,-.01,Jt*.11),dt.add(fe)}const $=new U(new cn(.095,.24,4),et);$.rotation.z=-Math.PI*.5,$.scale.set(.32,1,1),$.position.set(-.24,0,0),dt.add($);const wt=-.18-o()*.18;dt.position.set(Q,wt,Rt),dt.scale.setScalar(Z),s.add(dt),p.push({pivot:dt,tail:$,x:Q,z:Rt,y:wt,angle:o()*Math.PI*2,speed:.48+o()*.34,turnRate:0,phase:o()*Math.PI*2})});let v=null;const M=[],C=[],w=fa(C_()),R=fa(R_()),_=fa(P_());[{curve:w.curve,speed:.022,offset:.06,robe:"#df9ca8",sash:"#f7e5c6",hat:"bun",parasol:"#efbcc8"},{curve:w.curve,speed:.02,offset:.36,robe:"#3d637d",sash:"#d9b574",hat:"scholar",fan:!0},{curve:w.curve,speed:.021,offset:.68,robe:"#e8dec6",sash:"#9a3a2f",hat:"scholar",lantern:!0},{curve:w.curve,speed:.019,offset:.85,robe:"#6c8d74",sash:"#f0dfbe",hat:"bun"},{curve:_.curve,speed:.04,offset:.2,robe:"#b94e3f",sash:"#f2d38a",hat:"bun",parasol:"#e59d52"},{curve:_.curve,speed:.036,offset:.65,robe:"#4c5f82",sash:"#e6d8be",hat:"scholar"},{curve:R.curve,speed:.018,offset:.14,robe:"#d4a359",sash:"#4a3626",hat:"straw"},{curve:R.curve,speed:.016,offset:.52,robe:"#527c85",sash:"#efe2c6",hat:"bun",lantern:!0},{curve:R.curve,speed:.017,offset:.79,robe:"#c8727c",sash:"#f7e9cf",hat:"bun",parasol:"#f5ccd2"}].forEach((Q,Rt)=>{const L=Je(Q.robe,Q.sash,i,{hat:Q.hat,parasolHex:Q.parasol,lantern:Q.lantern,fan:Q.fan});L.phase=Rt*1.1,s.add(L.root),M.push({rig:L,curve:Q.curve,speed:Q.speed,offset:Q.offset})});const D=ye(K.goTable.x,K.goTable.z),I=Je("#2e4b62","#d7b46a",i,{seated:!0,hat:"scholar"});I.root.position.set(K.goTable.x-.68,D+.34,K.goTable.z-.68),I.root.rotation.y=Math.PI*.25,I.role="go_player_a";const k=Je("#8b3e30","#ebd7b0",i,{seated:!0,hat:"scholar"});k.root.position.set(K.goTable.x+.68,D+.34,K.goTable.z+.68),k.root.rotation.y=-Math.PI*.75,k.role="go_player_b",s.add(I.root,k.root),C.push(I,k);const X=Je("#688b82","#e9d3a3",i,{seated:!0,hat:"bun"});X.root.position.set(K.northPavilion.x,K.northPavilion.y+.68,K.northPavilion.z-.35),X.role="guqin";const W=Je("#c8a258","#3c2e21",i,{hat:"scholar",fan:!0});W.root.position.set(K.northPavilion.x+.36,K.northPavilion.y+4.18,K.northPavilion.z+1.48),W.role="fan_wave",s.add(X.root,W.root),C.push(X,W);const O=Je("#c98692","#f7ecd6",i,{seated:!0,hat:"bun"});O.root.position.set(K.southPavilion.x-.62,K.southPavilion.y+.36,K.southPavilion.z+.35),O.root.rotation.y=Math.PI*.68,O.role="tea_a";const z=Je("#446552","#e6cf99",i,{seated:!0,hat:"scholar"});z.root.position.set(K.southPavilion.x+.62,K.southPavilion.y+.36,K.southPavilion.z+.35),z.root.rotation.y=-Math.PI*.68,z.role="tea_b",s.add(O.root,z.root),C.push(O,z);const B=Je("#e6b65a","#b33f2e",i,{hat:"bun",scale:.88});B.root.position.set(6.8,.6,-1.35),B.root.rotation.y=-.3,B.role="feeder";const nt=Je("#5c8a96","#f2e0be",i,{hat:"scholar"});nt.root.position.set(5.4,.6,-2.8),nt.root.rotation.y=.5,nt.role="feeder",s.add(B.root,nt.root),C.push(B,nt);const it=ye(K.taiChiCenter.x,K.taiChiCenter.z),ft=Je("#f0ebe0","#3d695e",i,{hat:"bun"});ft.root.position.set(K.taiChiCenter.x-.62,it,K.taiChiCenter.z),ft.root.rotation.y=-.35,ft.role="taichi";const bt=Je("#f0ebe0","#8d4336",i,{hat:"scholar"});bt.root.position.set(K.taiChiCenter.x+.62,it,K.taiChiCenter.z+.28),bt.root.rotation.y=-.35,bt.role="taichi",s.add(ft.root,bt.root),C.push(ft,bt);const It=Je("#4d6272","#b99352",i,{hat:"straw"});It.root.position.set(K.boatDock.x+1.05,.75,K.boatDock.z+.1),It.root.rotation.y=Math.PI*.5,It.role="wave",s.add(It.root),C.push(It);const Wt=-3.4,te=-4.25,$t=ye(Wt,te),lt=Je("#756696","#e6d6b6",i,{hat:"scholar"});lt.root.position.set(Wt,$t,te),lt.root.rotation.y=-.6,lt.role="paint",s.add(lt.root),C.push(lt);const St=new Qt;St.position.set(Wt-.34,$t,te+.28),St.rotation.y=-.6;const vt=new U(new Vt(.42,.32,.04),i.inkScreen);vt.position.y=.58,vt.rotation.x=-.22;const Nt=new U(new qt(.02,.025,.72,5),i.darkWood);Nt.position.y=.34,St.add(vt,Nt),s.add(St);const jt=Je("#667c5c","#c8a768",i,{hat:"straw",broom:!0});jt.root.position.set(-2.35,K.southPavilion.y+.02,5.65),jt.root.rotation.y=1.1,jt.role="sweep",s.add(jt.root),C.push(jt);const Kt=[pa(),pa()];Kt.forEach(Q=>{Q.group.scale.setScalar(.92),s.add(Q.group)});const mt=pa();mt.group.position.set(8.85,.14,1.85),mt.group.rotation.y=-2.2,mt.group.scale.setScalar(.8),mt.wingL.rotation.z=.55,mt.wingR.rotation.z=-.55,s.add(mt.group);const xt=[],G=new wn({color:"#ffdf7e",side:Ie}),ut=new wn({color:"#ffd0df",side:Ie});for(let Q=0;Q<8;Q++){const Rt=new U(new Gn(.11,.075),Q%2===0?G:ut),L=new T(4.5+o()*4.5,.48+o()*.6,-2.5+o()*5);Rt.position.copy(L),s.add(Rt),xt.push({mesh:Rt,base:L,phase:o()*Math.PI*2,radius:.5+o()*.8})}const ht=90,j=new Float32Array(ht*3),J=Array.from({length:ht},(Q,Rt)=>{const L=(o()-.5)*28,dt=.6+o()*10.5,et=(o()-.5)*28;return j[Rt*3]=L,j[Rt*3+1]=dt,j[Rt*3+2]=et,{fallSpeed:.38+o()*.34,driftX:.25+o()*.3,phase:o()*Math.PI*2}}),yt=new Le;yt.setAttribute("position",new on(j,3));const P=new ur({map:i.petalTex,size:.3,transparent:!0,opacity:.88,alphaTest:.08,depthWrite:!1}),zt=new rl(yt,P);s.add(zt);const Lt=48,Gt=new Float32Array(Lt*3),gt=Array.from({length:Lt},(Q,Rt)=>{const L=(o()-.5)*24,dt=(o()-.5)*24,et=Math.max(.5,ye(L,dt))+.45+o()*1.9;return Gt[Rt*3]=L,Gt[Rt*3+1]=et,Gt[Rt*3+2]=dt,{x:L,y:et,z:dt,phase:o()*Math.PI*2,amp:.4+o()*.55}}),ie=new Le;ie.setAttribute("position",new on(Gt,3));const A=new ur({map:i.glowSpriteTex,color:"#ffe477",size:.34,transparent:!0,opacity:.65,blending:Ms,depthWrite:!1}),S=new rl(ie,A);s.add(S);const V=[];for(let Q=0;Q<6;Q++){const Rt=new bs({map:i.mistSpriteTex,color:"#f7f2e8",transparent:!0,opacity:.25,depthWrite:!1}),L=new no(Rt);s.add(L),V.push({sprite:L,origin:e,phase:Q*1.05,height:.95,baseScale:.28})}for(let Q=0;Q<8;Q++){const Rt=new bs({map:i.mistSpriteTex,color:"#e5dfd6",transparent:!0,opacity:.28,depthWrite:!1}),L=new no(Rt);s.add(L),V.push({sprite:L,origin:n,phase:Q*.85,height:2.15,baseScale:.42})}const ot=new Ht({color:"#ffd7b0",roughness:.92,metalness:0,transparent:!0,opacity:.52}),pt=[];for(let Q=0;Q<6;Q++){const Rt=new Qt,L=3+Q%2;for(let dt=0;dt<L;dt++){const et=new U(new Me(.88+(dt===1?.34:0),12,10),ot);et.scale.set(1.85,.36,.95),et.position.set((dt-1)*1.35,dt===1?.22:0,dt%2*.22),Rt.add(et)}s.add(Rt),pt.push({group:Rt,baseAngle:Math.PI*.85+Q/6*Math.PI*1.3,radius:26.5+Q%3*4.5,y:12.6+Q%3*2.1,speed:.018+o()*.012})}const Mt=[];[[4.8,.2],[5.8,-.8],[7.2,.4],[6.2,1.2],[2.6,.6],[-3.2,.5],[-6.1,-.2],[-2.5,9.4],[2.2,9.5],[4.9,8.2],[-7.8,5.2],[6.6,4.4]].forEach(([Q,Rt],L)=>{const dt=nu(i,.92+o()*.25);dt.position.set(Q,ge+.02,Rt),s.add(dt),Mt.push({mesh:dt,baseX:Q,baseZ:Rt,phase:L*.8})});const tt=[];let ct=.08,Dt=0;const Ot=(Q,Rt=1)=>{for(let L=0;L<Rt;L++){if(tt.length>26){const Z=tt.shift();s.remove(Z.group)}const dt=nx(i),et=Q?Q.clone().add(new T((Math.random()-.5)*1.4,Math.random()*.5,(Math.random()-.5)*1.4)):new T((Math.random()-.5)*10,2.2+Math.random()*1.2,(Math.random()-.5)*8);dt.position.copy(et),s.add(dt),tt.push({group:dt,age:0,maxAge:18+Math.random()*10,vx:(Math.random()-.5)*.28,vz:(Math.random()-.5)*.24,vy:.72+Math.random()*.36,phase:Math.random()*Math.PI*2})}};Ot(new T(K.northPavilion.x,7.6,K.northPavilion.z),1),Ot(new T(K.southPavilion.x+1.5,4.8,K.southPavilion.z),1);let Ct=.55,Et="golden",oe=0;return{group:s,boatHitboxes:h,attractKoiTo(Q,Rt,L){v={x:Q,z:Rt,until:L+6.5}},spawnSkyLantern:Ot,applyMood(Q){Et=Q.key,Ct=Q.fireflyVisibility,ct=Q.skyLanternAutoRate,ot.color.set(Q.cloudColor),ot.opacity=Q.key==="night"?.26:Q.key==="morning"?.76:.68;const Rt=Q.key==="golden"||Q.key==="night"?1:.38;Mt.forEach(L=>{L.mesh.scale.setScalar(.8+Rt*.22)})},update(Q,Rt){const L=(Z,N,$,wt,Jt,fe)=>{const ae=(Q*$+wt)%1;Z.getPointAt(ae,d),Z.getTangentAt(ae,g),N.position.set(d.x,ge+Math.sin(Q*2.1+wt*8)*Jt,d.z);const Oe=Math.atan2(-g.z,g.x);N.rotation.set(Math.sin(Q*1.7+wt*5)*.025,Oe,Math.cos(Q*1.4+wt*4)*.02),t.setBoatState(fe,d.x,d.z,g.x,g.z)};L(r,c.group,.026,.03,.018,0),c.oarPivot.rotation.y=Math.sin(Q*2.8)*.34,L(a,u.group,.032,.54,.022,1),u.oarPivot.rotation.y=Math.sin(Q*3.4+1.2)*.38,L(l,f.group,.038,.22,.024,2),v&&Q>v.until&&(v=null);for(let Z=0;Z<p.length;Z++){const N=p[Z],$=.72,wt=N.x+Math.cos(N.angle)*$,Jt=N.z+Math.sin(N.angle)*$;if(ha(wt,Jt))if(v){const Oe=v.x-N.x,je=v.z-N.z,Xn=Math.hypot(Oe,je);if(Xn>.35&&Xn<8.5){let Tn=Math.atan2(je,Oe)-N.angle;for(;Tn>Math.PI;)Tn-=Math.PI*2;for(;Tn<-Math.PI;)Tn+=Math.PI*2;N.angle+=Math.max(-2.6,Math.min(2.6,Tn*2.2))*Rt}}else N.turnRate+=(Math.sin(Q*.7+N.phase)*.9-N.turnRate)*Rt*1.4,N.angle+=N.turnRate*Rt;else{const Oe=ha(N.x+Math.cos(N.angle+.7)*$,N.z+Math.sin(N.angle+.7)*$);N.angle+=(Oe?1:-1)*Rt*2.8}const fe=N.x+Math.cos(N.angle)*N.speed*Rt,ae=N.z+Math.sin(N.angle)*N.speed*Rt;ha(fe,ae)?(N.x=fe,N.z=ae):N.angle+=Math.PI*.45*Rt,N.pivot.position.set(N.x,N.y+Math.sin(Q*2+N.phase)*.018,N.z),N.pivot.rotation.y=-N.angle,N.tail.rotation.y=Math.sin(Q*7.8+N.phase)*.38}for(const Z of M){const N=(Q*Z.speed+Z.offset)%1;Z.curve.getPointAt(N,d),Z.curve.getTangentAt(N,g);const $=Q*6.5+Z.rig.phase;Z.rig.root.position.set(d.x,d.y+Math.abs(Math.sin($))*.022,d.z),Z.rig.root.rotation.y=Math.atan2(g.x,g.z),Z.rig.leftArm.rotation.x=Math.sin($)*.35,Z.rig.rightArm.rotation.x=Z.rig.parasol?-.35:-Math.sin($)*.35,Z.rig.parasol&&(Z.rig.parasol.rotation.y+=Rt*.45)}oe+=Rt,oe>3.2&&(oe=0,t.addRipple(6.5,-1.75,Q,.55));for(let Z=0;Z<C.length;Z++){const N=C[Z],$=Q+N.phase;if(N.role==="taichi"){const wt=Math.sin(Q*.72),Jt=Math.cos(Q*.72);N.torso.rotation.y=wt*.35,N.leftArm.rotation.x=-.85-wt*.48,N.leftArm.rotation.z=-.25+Jt*.28,N.rightArm.rotation.x=-.85+wt*.48,N.rightArm.rotation.z=.25+Jt*.28,N.root.position.y=it+Math.sin(Q*1.44)*.025}else if(N.role==="go_player_a"||N.role==="go_player_b"){const wt=Math.sin(Q*.8+(N.role==="go_player_b"?Math.PI:0));N.torso.rotation.x=Math.max(0,wt)*.22,N.rightArm.rotation.x=-.55-Math.max(0,wt)*.55}else if(N.role==="guqin")N.torso.rotation.x=.08+Math.sin($*1.6)*.05,N.leftArm.rotation.x=-.9+Math.sin($*3.1)*.14,N.rightArm.rotation.x=-.9+Math.cos($*3.8)*.16;else if(N.role==="fan_wave")N.rightArm.rotation.x=-.85,N.rightArm.rotation.z=.2+Math.sin($*3.4)*.35;else if(N.role==="tea_a"||N.role==="tea_b"){const wt=Math.max(0,Math.sin(Q*.9+N.phase));N.rightArm.rotation.x=-.4-wt*.72,N.torso.rotation.x=wt*.1}else if(N.role==="feeder"){const wt=Math.max(0,Math.sin(Q*1.5+N.phase));N.rightArm.rotation.x=-.6-wt*.85,N.torso.rotation.x=.12}else N.role==="wave"?N.rightArm.rotation.z=1.65+Math.sin($*3.2)*.35:N.role==="paint"?(N.rightArm.rotation.x=-.95+Math.sin($*2.6)*.22,N.rightArm.rotation.z=Math.cos($*1.8)*.18):N.role==="sweep"&&(N.torso.rotation.y=Math.sin(Q*2.2)*.28,N.rightArm.rotation.z=Math.sin(Q*2.2)*.26)}Kt.forEach((Z,N)=>{const $=Q*(.24-N*.04)+N*Math.PI,wt=8.4+N*2.5,Jt=7.4+N*1.35+Math.sin(Q*.85+N)*.55;Z.group.position.set(Math.cos($)*wt,Jt,Math.sin($)*wt-1.5),Z.group.rotation.y=-$;const fe=Math.sin(Q*4.4+N*2.1)*.42;Z.wingL.rotation.z=fe,Z.wingR.rotation.z=-fe});const dt=Et!=="night";for(const Z of xt){if(Z.mesh.visible=dt,!dt)continue;const N=Q*1.4+Z.phase;Z.mesh.position.set(Z.base.x+Math.sin(N*.9)*Z.radius,Z.base.y+Math.sin(N*2.2)*.22,Z.base.z+Math.cos(N*.75)*Z.radius),Z.mesh.rotation.y=Math.atan2(Math.cos(N*.9),-Math.sin(N*.75)),Z.mesh.scale.x=.35+Math.abs(Math.sin(Q*16+Z.phase))*.65}const et=yt.attributes.position;for(let Z=0;Z<ht;Z++){const N=J[Z];let $=et.getX(Z)+(Math.sin(Q*.8+N.phase)*.28+N.driftX*.35)*Rt,wt=et.getY(Z)-N.fallSpeed*Rt,Jt=et.getZ(Z)+Math.cos(Q*.7+N.phase)*.22*Rt;wt<.15&&(wt=9.5+Math.random()*2.2,$=(Math.random()-.5)*26,Jt=(Math.random()-.5)*26),$>15&&($=-15),Jt>15&&(Jt=-15),et.setXYZ(Z,$,wt,Jt)}if(et.needsUpdate=!0,A.opacity=Ct*(.68+Math.sin(Q*2.4)*.22),S.visible=Ct>.04,S.visible){const Z=ie.attributes.position;for(let N=0;N<Lt;N++){const $=gt[N];Z.setXYZ(N,$.x+Math.sin(Q*.8+$.phase)*$.amp,$.y+Math.sin(Q*1.45+$.phase*1.3)*.26,$.z+Math.cos(Q*.65+$.phase)*$.amp)}Z.needsUpdate=!0}for(const Z of V){const N=((Q*.35+Z.phase)%1+1)%1;Z.sprite.position.set(Z.origin.x+Math.sin(Q*1.2+Z.phase)*.12*N+N*.18,Z.origin.y+N*Z.height,Z.origin.z+Math.cos(Q*.9+Z.phase)*.08*N);const $=Z.baseScale*(.55+N*1.55);Z.sprite.scale.set($,$,1),Z.sprite.material.opacity=Math.sin(N*Math.PI)*.28}for(const Z of pt){const N=Z.baseAngle+Q*Z.speed;Z.group.position.set(Math.cos(N)*Z.radius,Z.y+Math.sin(Q*.4+Z.baseAngle)*.22,Math.sin(N)*Z.radius),Z.group.rotation.y=-N+Math.PI*.5}for(const Z of Mt)Z.mesh.position.set(Z.baseX+Math.sin(Q*.45+Z.phase)*.16,ge+.02+Math.sin(Q*1.8+Z.phase)*.015,Z.baseZ+Math.cos(Q*.38+Z.phase)*.14),Z.mesh.rotation.y=Q*.15+Z.phase;if(ct>0){Dt+=Rt;const Z=1/ct;Dt>Z&&(Dt=0,Ot(void 0,1))}for(let Z=tt.length-1;Z>=0;Z--){const N=tt[Z];if(N.age+=Rt,N.age>=N.maxAge){s.remove(N.group),tt.splice(Z,1);continue}N.group.position.x+=(N.vx+Math.sin(Q*.9+N.phase)*.14)*Rt,N.group.position.y+=N.vy*Rt,N.group.position.z+=(N.vz+Math.cos(Q*.8+N.phase)*.12)*Rt,N.group.rotation.z=Math.sin(Q*1.3+N.phase)*.08;const $=N.age>N.maxAge-4?Math.max(0,(N.maxAge-N.age)/4):1;N.group.scale.setScalar(.35+$*.65)}}}}const $n=[261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99];class sx{ctx=null;masterGain=null;enabled=!1;chimeTimer=null;isEnabled(){return this.enabled}toggle(){if(this.ctx||this.init(),!this.ctx||!this.masterGain)return!1;this.enabled=!this.enabled;const t=this.ctx.currentTime;return this.enabled?(this.ctx.resume(),this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(.42,t,.45),this.startAmbientChimes()):(this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(0,t,.25),this.stopAmbientChimes()),this.enabled}init(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t,n=e.createGain();n.gain.value=0,n.connect(e.destination);const s=e.sampleRate,o=s*4,r=e.createBuffer(1,o,s),a=r.getChannelData(0);let l=0,c=0,u=0,f=0,h=0,d=0,g=0;for(let R=0;R<o;R++){const _=Math.random()*2-1;l=.99886*l+_*.0555179,c=.99332*c+_*.0750759,u=.969*u+_*.153852,f=.8665*f+_*.3104856,h=.55*h+_*.5329522,d=-.7616*d-_*.016898,a[R]=(l+c+u+f+h+d+g+_*.5362)*.04,g=_*.115926}const y=e.createBufferSource();y.buffer=r,y.loop=!0;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=620,m.Q.value=.55;const p=e.createGain();p.gain.value=.24,y.connect(m).connect(p).connect(n),y.start();const x=e.createBufferSource();x.buffer=r,x.loop=!0;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=280;const M=e.createOscillator();M.frequency.value=.11;const C=e.createGain();C.gain.value=140,M.connect(C).connect(v.frequency);const w=e.createGain();w.gain.value=.22,x.connect(v).connect(w).connect(n),M.start(),x.start(),this.ctx=e,this.masterGain=n}pluckNote(t,e=.12,n=2.8){if(!this.ctx||!this.masterGain||!this.enabled)return;const s=this.ctx.currentTime,o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(t,s);const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(t*2,s);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(t*6,s),a.frequency.exponentialRampToValueAtTime(Math.max(220,t*1.4),s+n*.7);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(e,s+.015),l.gain.exponentialRampToValueAtTime(1e-4,s+n);const c=this.ctx.createGain();c.gain.setValueAtTime(.32,s),o.connect(a),r.connect(c).connect(a),a.connect(l).connect(this.masterGain),o.start(s),r.start(s),o.stop(s+n+.05),r.stop(s+n+.05)}playRippleChime(){if(!this.enabled)return;const t=$n[3+Math.floor(Math.random()*5)];this.pluckNote(t,.09,1.9)}playLanternChime(){if(!this.enabled)return;const t=Math.floor(Math.random()*4);this.pluckNote($n[t+2],.095,3.2),window.setTimeout(()=>{this.pluckNote($n[t+4],.07,3.4)},240)}playBoatBell(){this.enabled&&(this.pluckNote($n[0]*1,.11,3.4),this.pluckNote($n[3]*1,.06,2.8))}startAmbientChimes(){this.stopAmbientChimes();const t=()=>{if(!this.enabled)return;const e=2800+Math.random()*4200;this.chimeTimer=window.setTimeout(()=>{if(!this.enabled)return;const n=$n[Math.floor(Math.random()*$n.length)];this.pluckNote(n,.055,3.2),Math.random()>.55&&window.setTimeout(()=>{const s=$n[Math.floor(Math.random()*$n.length)];this.pluckNote(s,.04,2.8)},420+Math.random()*480),t()},e)};t()}stopAmbientChimes(){this.chimeTimer!==null&&(window.clearTimeout(this.chimeTimer),this.chimeTimer=null)}}const ma={overview:{pos:[15.5,16.5,35.5],target:[0,.85,-.2]},north:{pos:[9.2,8.8,5.6],target:[.3,5.05,-7.6]},south:{pos:[-3.1,4.15,10.6],target:[1.15,2.05,4.8]},bridge:{pos:[-6.8,2.35,1.8],target:[.4,1.45,-.2]},garden:{pos:[14.2,3.35,8.4],target:[9.8,1.75,2]},scroll:{pos:[0,50,14.5],target:[0,.2,-.3]}};function ox(){const i={uTop:{value:new Ut(we.golden.skyTop)},uHorizon:{value:new Ut(we.golden.skyHorizon)},uBottom:{value:new Ut(we.golden.skyBottom)},uSunDir:{value:new T(...we.golden.sunPos).normalize()},uSunCol:{value:new Ut(we.golden.sunColor)},uSunGlow:{value:.65}},t=new Me(120,40,24),e=new Xe({uniforms:i,side:nn,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      uniform vec3 uSunDir;
      uniform vec3 uSunCol;
      uniform float uSunGlow;

      void main() {
        float h = vDir.y;
        vec3 col = h >= 0.0
          ? mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.58))
          : mix(uHorizon, uBottom, pow(clamp(-h, 0.0, 1.0), 0.45));

        float sunDot = max(dot(normalize(vDir), uSunDir), 0.0);
        float halo = pow(sunDot, 12.0) * 0.42 * uSunGlow;
        float disc = smoothstep(0.996, 0.999, sunDot) * 1.1 * uSunGlow;
        col += uSunCol * (halo + disc);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),n=new U(t,e),s=420,o=new Float32Array(s*3);for(let d=0;d<s;d++){const g=Math.random()*Math.PI*2,y=Math.acos(.12+Math.random()*.88),m=98;o[d*3]=Math.sin(y)*Math.cos(g)*m,o[d*3+1]=Math.cos(y)*m,o[d*3+2]=Math.sin(y)*Math.sin(g)*m}const r=new Le;r.setAttribute("position",new on(o,3));const a=new ur({color:"#fff6de",size:.72,transparent:!0,opacity:.15,depthWrite:!1}),l=new rl(r,a),c=new Qt;c.position.set(-28,29,-56);const u=new U(new Me(4.2,24,20),new wn({color:"#fff3d4"})),f=new Vn((()=>{const d=document.createElement("canvas");d.width=128,d.height=128;const g=d.getContext("2d"),y=g.createRadialGradient(64,64,14,64,64,64);return y.addColorStop(0,"rgba(255,244,210,0.68)"),y.addColorStop(.42,"rgba(182,212,248,0.22)"),y.addColorStop(1,"rgba(182,212,248,0)"),g.fillStyle=y,g.fillRect(0,0,128,128),d})()),h=new no(new bs({map:f,transparent:!0,opacity:.7,blending:Ms,depthWrite:!1}));return h.scale.set(22,22,1),c.add(u,h),{mesh:n,stars:l,moon:c,applyMood(d){i.uTop.value.set(d.skyTop),i.uHorizon.value.set(d.skyHorizon),i.uBottom.value.set(d.skyBottom),i.uSunDir.value.set(...d.sunPos).normalize(),i.uSunCol.value.set(d.sunColor),i.uSunGlow.value=d.key==="night"?.16:d.key==="golden"?.92:.55,a.opacity=d.starsVisibility*.9,c.visible=d.moonVisibility>.04;const g=d.moonVisibility;u.material.opacity=g,u.material.transparent=g<.99,h.material.opacity=g*.85},update(d){a.opacity>.05&&(a.size=.68+Math.sin(d*2.1)*.06)}}}function rx(){const i=document.getElementById("canvas-root"),t=new t_({antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=_h,t.toneMapping=pr,t.toneMappingExposure=we.golden.exposure,i.appendChild(t.domElement);const e=new Ch;e.fog=new Ul(we.golden.fogColor,we.golden.fogDensity);const s=new ul(t).fromScene(new w_,.04).texture;e.environment=s,e.environmentIntensity=.42;const o=new gn(38,window.innerWidth/window.innerHeight,.25,240);o.position.set(...ma.overview.pos);const r=new n_(o,t.domElement);r.enableDamping=!0,r.dampingFactor=.055,r.maxPolarAngle=Math.PI*.485,r.minPolarAngle=.14,r.minDistance=5.5,r.maxDistance=58,r.target.set(...ma.overview.target),r.autoRotate=!1,r.autoRotateSpeed=.42,r.update();const a=new M_(t);a.addPass(new S_(e,o));const l=new Rs(new rt(window.innerWidth,window.innerHeight),we.golden.bloomStrength,.55,we.golden.bloomThreshold);a.addPass(l),a.addPass(new b_);const c=ox();e.add(c.mesh,c.stars,c.moon);const u=new ta(we.golden.sunColor,we.golden.sunIntensity);u.position.set(...we.golden.sunPos),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.camera.near=2,u.shadow.camera.far=90,u.shadow.camera.left=-21,u.shadow.camera.right=21,u.shadow.camera.top=21,u.shadow.camera.bottom=-21,u.shadow.bias=-5e-4,u.shadow.normalBias=.025,e.add(u);const f=new qd(we.golden.hemiSky,we.golden.hemiGround,we.golden.hemiIntensity);e.add(f);const h=new ta(we.golden.fillColor,we.golden.fillIntensity);h.position.set(22,14,-20),e.add(h);const d=new ta(we.golden.rimColor,we.golden.rimIntensity);d.position.set(-14,16,-24),e.add(d);const g=new jd(we.golden.ambientColor,we.golden.ambientIntensity);e.add(g);const y=W_(),m=X_(y);e.add(m.group);const p=q_(y);e.add(p.group);const x=Z_(y);e.add(x.group);const v=$_(y);e.add(v.group);const M=ix(y,p,x.teaSpoutWorldPos,x.incenseWorldPos);e.add(M.group);const C=new sx;let w="golden",R=we.golden.lanternGlow,_=we.golden.windowGlow,E=we.golden;const D=document.getElementById("toast");let I=0;const k=mt=>{D.textContent=mt,D.classList.add("visible"),window.clearTimeout(I),I=window.setTimeout(()=>D.classList.remove("visible"),2300)},X=(mt,xt=!1)=>{const G=we[mt];w=mt,E=G,document.body.dataset.mood=mt;const ut=document.getElementById("mood-caption");ut&&(ut.textContent=G.caption),document.querySelectorAll(".mood-btn").forEach(ht=>{ht.classList.toggle("active",ht.dataset.mood===mt)}),xt?(c.applyMood(G),p.applyMood(G,G.lanternGlow),M.applyMood(G),u.color.set(G.sunColor),u.intensity=G.sunIntensity,u.position.set(...G.sunPos),f.color.set(G.hemiSky),f.groundColor.set(G.hemiGround),f.intensity=G.hemiIntensity,h.color.set(G.fillColor),h.intensity=G.fillIntensity,d.color.set(G.rimColor),d.intensity=G.rimIntensity,g.color.set(G.ambientColor),g.intensity=G.ambientIntensity,e.fog.color.set(G.fogColor),e.fog.density=G.fogDensity,m.tableMesh.material.color.set(G.tableColor),m.tableMesh.material.roughness=G.tableRoughness,t.toneMappingExposure=G.exposure,l.strength=G.bloomStrength,l.threshold=G.bloomThreshold,R=G.lanternGlow,_=G.windowGlow,e.environmentIntensity=mt==="night"?.16:mt==="golden"?.34:.48):(c.applyMood(G),p.applyMood(G,G.lanternGlow),M.applyMood(G))};X("golden",!0);let W=null;const O=(mt,xt=!1)=>{const G=ma[mt];if(G){if(document.querySelectorAll(".cam-btn").forEach(ut=>{ut.classList.toggle("active",ut.dataset.cam===mt)}),xt){W=null,o.position.set(...G.pos),r.target.set(...G.target),r.update();return}W={startPos:o.position.clone(),endPos:new T(...G.pos),startTarget:r.target.clone(),endTarget:new T(...G.target),t:0,duration:1.05}}};r.addEventListener("start",()=>{W=null});const z=new ef,B=new rt;let nt={x:0,y:0},it=0;t.domElement.addEventListener("pointerdown",mt=>{nt={x:mt.clientX,y:mt.clientY}}),t.domElement.addEventListener("pointerup",mt=>{if(Math.hypot(mt.clientX-nt.x,mt.clientY-nt.y)>6)return;B.x=mt.clientX/window.innerWidth*2-1,B.y=-(mt.clientY/window.innerHeight)*2+1,z.setFromCamera(B,o);const G=z.intersectObjects([x.northPavilionHitbox,x.southPavilionHitbox,x.pagodaHitbox],!1);if(G.length>0){const j=G[0].object,J=j===x.northPavilionHitbox?new T(K.northPavilion.x,7.6,K.northPavilion.z):j===x.southPavilionHitbox?new T(K.southPavilion.x,4.9,K.southPavilion.z):new T(K.pagoda.x,8.8,K.pagoda.z);M.spawnSkyLantern(J,2),y.lanternPulseBoost=.72,C.playLanternChime(),k("放灯 · Wish lantern released into the sky");return}const ut=z.intersectObjects(M.boatHitboxes,!1);if(ut.length>0){const j=ut[0].point;p.addRipple(j.x,j.z,it,1.35),y.lanternPulseBoost=.55,C.playBoatBell(),k("画舫 · Soft bell echoes across the canal");return}const ht=z.intersectObject(p.waterMesh,!1);if(ht.length>0){const j=ht[0].point;En(j.x,j.z)<-.1&&(p.addRipple(j.x,j.z,it,1.25),M.attractKoiTo(j.x,j.z,it),C.playRippleChime(),k("涟漪 · Nearby koi glide toward your ripple"))}}),document.querySelectorAll(".mood-btn").forEach(mt=>{mt.addEventListener("click",()=>{const xt=mt.dataset.mood;X(xt,!1),k(`${we[xt].chineseLabel} · ${we[xt].label}`)})}),document.querySelectorAll(".cam-btn").forEach(mt=>{mt.addEventListener("click",()=>{const xt=mt.dataset.cam;O(xt,!1)})}),document.getElementById("btn-lantern").addEventListener("click",()=>{M.spawnSkyLantern(new T(.3,6.2,-1.8),3),y.lanternPulseBoost=.78,C.playLanternChime(),k("放灯 · Three wishing lanterns rise above 南北阁")});const bt=document.getElementById("btn-orbit");bt.addEventListener("click",()=>{r.autoRotate=!r.autoRotate,bt.setAttribute("aria-pressed",String(r.autoRotate)),k(r.autoRotate?"Gentle turntable orbit on":"Turntable orbit paused")});const It=document.getElementById("btn-sound");It.addEventListener("click",()=>{const mt=C.toggle();It.setAttribute("aria-pressed",String(mt)),k(mt?"音律 · Garden brook & pentatonic chimes on":"Sound muted")});const Wt=document.getElementById("btn-hide-ui"),te=document.getElementById("btn-show-ui"),$t=mt=>{document.body.classList.toggle("ui-hidden",mt),te.hidden=!mt};Wt.addEventListener("click",()=>$t(!0)),te.addEventListener("click",()=>$t(!1)),window.addEventListener("keydown",mt=>{mt.key==="1"&&X("morning",!1),mt.key==="2"&&X("day",!1),mt.key==="3"&&X("golden",!1),mt.key==="4"&&X("night",!1),mt.key.toLowerCase()==="h"&&$t(!document.body.classList.contains("ui-hidden")),mt.key.toLowerCase()==="l"&&(M.spawnSkyLantern(new T(.3,6,-1.8),3),y.lanternPulseBoost=.72,C.playLanternChime()),mt.key===" "&&(mt.preventDefault(),r.autoRotate=!r.autoRotate,bt.setAttribute("aria-pressed",String(r.autoRotate)))}),window.addEventListener("resize",()=>{const mt=window.innerWidth,xt=window.innerHeight;o.aspect=mt/xt,o.updateProjectionMatrix(),t.setSize(mt,xt),a.setSize(mt,xt)}),window.__NANBEIGE__={setMood:(mt,xt=!0)=>X(mt,xt),setCameraPreset:(mt,xt=!0)=>O(mt,xt),setCamera:(mt,xt)=>{W=null,o.position.set(...mt),r.target.set(...xt),r.update()},releaseLantern:(mt=4)=>M.spawnSkyLantern(new T(.3,5.8,-1.5),mt),hideUi:mt=>$t(mt),getActiveMood:()=>w,getSceneStats:()=>({triangles:t.info.render.triangles,calls:t.info.render.calls})};const lt=new nf,St=new Ut,vt=new T;let Nt=!1;const jt=document.getElementById("loading-veil");function Kt(){requestAnimationFrame(Kt);const mt=Math.min(lt.getDelta(),.05);if(it+=mt,W){W.t+=mt/W.duration;const j=Math.min(1,W.t),J=j<.5?4*j*j*j:1-Math.pow(-2*j+2,3)/2;o.position.lerpVectors(W.startPos,W.endPos,J),r.target.lerpVectors(W.startTarget,W.endTarget,J),j>=1&&(W=null)}r.update();const xt=1-Math.exp(-mt*2.8);u.color.lerp(St.set(E.sunColor),xt),u.intensity+=(E.sunIntensity-u.intensity)*xt,vt.set(...E.sunPos),u.position.lerp(vt,xt),f.color.lerp(St.set(E.hemiSky),xt),f.groundColor.lerp(St.set(E.hemiGround),xt),f.intensity+=(E.hemiIntensity-f.intensity)*xt,h.color.lerp(St.set(E.fillColor),xt),h.intensity+=(E.fillIntensity-h.intensity)*xt,d.color.lerp(St.set(E.rimColor),xt),d.intensity+=(E.rimIntensity-d.intensity)*xt,g.color.lerp(St.set(E.ambientColor),xt),g.intensity+=(E.ambientIntensity-g.intensity)*xt;const G=e.fog;G.color.lerp(St.set(E.fogColor),xt),G.density+=(E.fogDensity-G.density)*xt;const ut=m.tableMesh.material;ut.color.lerp(St.set(E.tableColor),xt),ut.roughness+=(E.tableRoughness-ut.roughness)*xt,t.toneMappingExposure+=(E.exposure-t.toneMappingExposure)*xt,l.strength+=(E.bloomStrength-l.strength)*xt,l.threshold+=(E.bloomThreshold-l.threshold)*xt;const ht=E.key==="night"?.16:E.key==="golden"?.34:.48;e.environmentIntensity+=(ht-e.environmentIntensity)*xt,R+=(E.lanternGlow-R)*xt,_+=(E.windowGlow-_)*xt,y.lanternPulseBoost*=Math.exp(-mt*2.2),y.lanternPulseBoost<.005&&(y.lanternPulseBoost=0),c.update(it),y.updateGlow(R,_,it),p.update(it,mt),v.update(it),M.update(it,mt),a.render(),Nt||(Nt=!0,window.setTimeout(()=>jt.classList.add("hidden"),180))}Kt()}rx();
